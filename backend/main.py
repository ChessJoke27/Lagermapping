"""Lagerverwaltung – Webserver (FastAPI).

Start: python -m backend.main   (aus dem Programmordner)
Der Server lauscht nur auf 127.0.0.1 und ist damit von anderen Rechnern
aus nicht erreichbar.
"""
from __future__ import annotations

import re
import sqlite3
import sys
import threading
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Dict, List

from fastapi import FastAPI, Header, HTTPException, Query
from fastapi.exceptions import RequestValidationError
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from . import db, einzeln
from .artikel import logo_url
from .daten_io import auto_backup_starten, einrichtung as einrichtung_router, router as daten_router
from .drucken import router as druck_router
from .netz import router as netz_router
from .verwaltung import router as verwaltung_router
from . import artikel as artikel_modul

VERSION = "2.6.1"
HOST = "127.0.0.1"
PORT = 8765
FRONTEND = db.BASIS / "frontend" / "dist"
INTERN_DATEI = db.DATEN_ORDNER / ".intern"
SERVER = None  # laufender uvicorn-Server (wird vom Starter gesetzt)
NEUSTART = False  # True = nach dem Beenden gleich wieder starten (z. B. WLAN-Einstellung geändert)
STARTART = "sonst"  # "tray" (Windows-Infobereich), "launchd" (Mac-Autostart) oder "sonst"


def _programmstand() -> str:
    """Fingerabdruck des Programmcodes: ändert sich bei jedem Update, auch ohne neue Versionsnummer."""
    import hashlib
    h = hashlib.sha1()
    for datei in sorted((db.BASIS / "backend").glob("*.py")) + [FRONTEND / "index.html"]:
        try:
            h.update(datei.name.encode() + datei.read_bytes())
        except OSError:
            pass
    return h.hexdigest()[:12]


STAND = _programmstand()

@asynccontextmanager
async def _lebenszyklus(app):
    import secrets
    db.migrieren()
    # Geheimes Wort, mit dem ein neu gestarteter Programmstand diesen hier beenden darf (Update)
    INTERN_DATEI.write_text(secrets.token_hex(16), encoding="utf-8")
    auto_backup_starten()
    from .aktualisieren import taeglich_pruefen_starten
    taeglich_pruefen_starten()
    artikel_modul.logos_zuschneiden()
    artikel_modul.piktogramme_berichtigen()
    if sys.platform == "darwin":  # Programm mit Symbol in „Programme“ und im Dock (siehe mac_app.py)
        from .mac_app import einrichten as mac_app_einrichten
        threading.Thread(target=mac_app_einrichten, daemon=True).start()
    yield


app = FastAPI(title="Lagerverwaltung", version=VERSION, docs_url=None, redoc_url=None, lifespan=_lebenszyklus)
app.include_router(verwaltung_router)
app.include_router(daten_router)
app.include_router(einrichtung_router)
app.include_router(druck_router)
app.include_router(netz_router)
artikel_modul.router_einbinden(app)
from .aktualisieren import router as update_router
from .aufraeumen import router as aufraeumen_router  # noqa: E402
app.include_router(update_router)
app.include_router(aufraeumen_router)
from .scan import router as scan_router, chef as scan_chef  # noqa: E402
app.include_router(scan_router)
app.include_router(scan_chef)


@app.middleware("http")
async def _nur_eigenes_netz(request, weiter):
    """Anfragen nur von diesem Rechner oder aus dem eigenen WLAN/LAN annehmen."""
    from fastapi.responses import PlainTextResponse
    from .netz import erlaubt
    client = request.client.host if request.client else ""
    if client and client != "testclient" and not erlaubt(client):
        return PlainTextResponse("Zugriff nur aus dem eigenen Netz.", status_code=403)
    return await weiter(request)


@app.exception_handler(HTTPException)
async def _http_fehler(request, exc: HTTPException):
    from fastapi.responses import JSONResponse
    # detail darf ein dict sein (z. B. {"fehler": ..., "code": "belegt", "stueck": 12}) – für Rückfragen
    inhalt = exc.detail if isinstance(exc.detail, dict) else {"fehler": exc.detail}
    return JSONResponse(status_code=exc.status_code, content=inhalt)


@app.exception_handler(RequestValidationError)
async def _eingabe_fehler(request, exc: RequestValidationError):
    from fastapi.responses import JSONResponse
    teile = []
    for f in exc.errors():
        feld = ".".join(str(x) for x in f.get("loc", [])[1:])
        teile.append(f"{feld}: {f.get('msg')}" if feld else str(f.get("msg")))
    return JSONResponse(status_code=422, content={"fehler": "Ungültige Eingabe – " + "; ".join(teile)})


@app.exception_handler(Exception)
async def _fehler(request, exc: Exception):
    """Jeder Serverfehler wird mit Details in daten/fehler.log geschrieben und an die Oberfläche gemeldet."""
    import datetime
    import traceback

    from fastapi.responses import JSONResponse

    text = "".join(traceback.format_exception(type(exc), exc, exc.__traceback__))
    db.DATEN_ORDNER.mkdir(exist_ok=True)
    with open(db.DATEN_ORDNER / "fehler.log", "a", encoding="utf-8") as f:
        f.write(f"\n=== {datetime.datetime.now():%Y-%m-%d %H:%M:%S}  {request.url}\n{text}")
    print(text)
    return JSONResponse(status_code=500, content={"fehler": f"{type(exc).__name__}: {exc}"})


# ---------------------------------------------------------------- Hilfen

def _norm(text: str) -> str:
    """Kleinschreibung + Umlaute vereinheitlichen, damit 'kuehl' auch 'Kühl' findet."""
    t = text.lower()
    for a, b in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        t = t.replace(a, b)
    return t


def _woerter(text: str) -> List[str]:
    return [w for w in re.split(r"[\s\-_/.,]+", _norm(text)) if w]


def fach_text(row: sqlite3.Row) -> Dict[str, str]:
    # Bezeichnungen: „Fach“ = Boden von unten gezählt, „Abschnitt“ = Unterteilung nebeneinander (von links)
    kurz = db.platz_kurz(row["regal_art"], row["regal_name"], row["ebene"], row["spalte"], row["regal_faecher"])
    if row["regal_art"] == "stellflaeche":
        return {"kurz": kurz, "lang": f"Stellfläche {row['regal_name']} (auf dem Boden)"}
    oben = row["regal_ebenen"] > 1 and row["ebene"] == row["regal_ebenen"]  # oberstes Fach = oben auf dem Regal
    teile = [f"Regal {row['regal_name']}", f"Fach {row['ebene']}" + (" (oben auf dem Regal)" if oben else "")]
    if row["regal_faecher"] > 1:
        teile.append(f"Abschnitt {row['spalte']}")
    return {"kurz": kurz, "lang": " · ".join(teile)}


BESTAND_SQL = """
    SELECT g.id, g.name, g.anzahl, g.notiz, g.geaendert,
           k.id AS konzern_id, k.name AS konzern_name, k.farbe AS konzern_farbe,
           f.id AS fach_id, f.ebene, f.spalte,
           r.id AS regal_id, r.name AS regal_name, r.beschreibung AS regal_beschreibung,
           r.faecher AS regal_faecher, r.ebenen AS regal_ebenen, r.art AS regal_art,
           a.id AS artikel_id, COALESCE(a.beschreibung, '') AS beschreibung, COALESCE(a.bereich, '') AS bereich,
           COALESCE(a.codes, '') AS codes, COALESCE(a.piktogramm, '') AS piktogramm, COALESCE(a.bild, '') AS bild
    FROM geraet g
    JOIN konzern k ON k.id = g.konzern_id
    LEFT JOIN artikel a ON a.konzern_id = g.konzern_id AND a.name = g.name
    JOIN fach f ON f.id = g.fach_id
    JOIN regal r ON r.id = f.regal_id
    WHERE g.anzahl > 0
"""


def _natuerlich(text: str) -> list:
    return [float(t.replace(",", ".")) if re.fullmatch(r"\d+(?:,\d+)?", t) else t.lower()
            for t in re.split(r"(\d+(?:,\d+)?)", text)]


def _bestand(con: sqlite3.Connection) -> List[sqlite3.Row]:
    rows = con.execute(BESTAND_SQL).fetchall()
    return sorted(rows, key=lambda r: (r["konzern_name"].lower(), _natuerlich(r["name"]), _natuerlich(r["regal_name"]), r["ebene"]))


def _treffer(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "name": row["name"],
        "anzahl": row["anzahl"],
        "notiz": row["notiz"],
        "artikel": {
            "id": row["artikel_id"], "beschreibung": row["beschreibung"], "bereich": row["bereich"],
            "codes": row["codes"], "piktogramm": row["piktogramm"], "bild": row["bild"],
        },
        "fach": {
            "id": row["fach_id"],
            "ebene": row["ebene"],
            "spalte": row["spalte"],
            **fach_text(row),
        },
        "regal": {
            "id": row["regal_id"],
            "name": row["regal_name"],
            "beschreibung": row["regal_beschreibung"],
            "ebenen": row["regal_ebenen"],
            "faecher": row["regal_faecher"],
            "art": row["regal_art"],
        },
    }


# ---------------------------------------------------------------- API

@app.get("/api/status")
def status() -> dict:
    with db.verbindung() as con:
        z = con.execute(
            "SELECT (SELECT COUNT(*) FROM geraet WHERE anzahl > 0),"
            "       (SELECT COALESCE(SUM(anzahl),0) FROM geraet),"
            "       (SELECT COUNT(*) FROM regal),"
            "       (SELECT COUNT(*) FROM konzern),"
            "       (SELECT COUNT(*) FROM benutzer)"
        ).fetchone()
    return {"version": VERSION, "stand": STAND, "eintraege": z[0], "stueck": z[1], "regale": z[2], "konzerne": z[3],
            "neu": z[2] == 0 and z[4] == 0}  # frisch installiert → Lagerpaket ohne PIN einspielbar


@app.post("/api/intern/beenden", include_in_schema=False)
def intern_beenden(x_intern: str = Header("")) -> dict:
    """Wird von einem neueren Programmstand aufgerufen, damit er übernehmen kann."""
    import hmac
    import os
    import threading
    try:
        geheim = INTERN_DATEI.read_text(encoding="utf-8").strip()
    except OSError:
        geheim = ""
    if not geheim or not hmac.compare_digest(geheim, x_intern):
        raise HTTPException(403, "Nicht erlaubt.")
    global NEUSTART
    NEUSTART = False
    if SERVER is not None:
        SERVER.should_exit = True
    else:
        threading.Timer(0.5, lambda: os._exit(0)).start()
    return {"ok": True}


@app.get("/api/konzerne")
def konzerne() -> list:
    with db.verbindung() as con:
        rows = con.execute(
            """SELECT k.id, k.name, k.farbe,
                      COUNT(g.id) AS eintraege, COALESCE(SUM(g.anzahl), 0) AS stueck
               FROM konzern k LEFT JOIN geraet g ON g.konzern_id = k.id AND g.anzahl > 0
               GROUP BY k.id ORDER BY k.name"""
        ).fetchall()
    return [dict(r, logo=logo_url(r["id"])) for r in rows]


@app.get("/api/regale")
def regale() -> dict:
    """Raum + alle Regale mit ihren Fächern (inkl. Belegung) – für 3D-Ansicht, Lagerplan und Fachauswahl."""
    with db.verbindung() as con:
        raum = {r["schluessel"]: r["wert"] for r in con.execute("SELECT * FROM einstellung")}
        regale = sorted([dict(r, faecherliste=[]) for r in con.execute("SELECT * FROM regal")],
                        key=lambda r: [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", r["name"])])
        nach_id = {r["id"]: r for r in regale}
        elemente = [dict(e) for e in con.execute("SELECT * FROM element ORDER BY id")]
        for f in con.execute(
            "SELECT f.id, f.regal_id, f.ebene, f.spalte, COUNT(g.id) AS eintraege, COALESCE(SUM(g.anzahl),0) AS stueck"
            " FROM fach f LEFT JOIN geraet g ON g.fach_id = f.id GROUP BY f.id ORDER BY f.ebene DESC, f.spalte"
        ):
            nach_id[f["regal_id"]]["faecherliste"].append(dict(f, firmen=[]))
        fach = {f["id"]: f for r in regale for f in r["faecherliste"]}
        for z in con.execute("SELECT g.fach_id, k.farbe, SUM(g.anzahl) AS stueck FROM geraet g JOIN konzern k ON k.id=g.konzern_id"
                             " WHERE g.anzahl>0 GROUP BY g.fach_id, k.id ORDER BY stueck DESC"):
            fach[z["fach_id"]]["firmen"].append([z["farbe"], z["stueck"]])
    return {
        "raum": {"breite": float(raum.get("raum_breite", 800)), "tiefe": float(raum.get("raum_tiefe", 600)),
                 "start_tuer": int(raum["start_tuer"]) if raum.get("start_tuer", "").isdigit() else None},
        "regale": regale,
        "elemente": elemente,
    }


@app.get("/api/faecher/{fach_id}")
def fach_inhalt(fach_id: int) -> list:
    """Was liegt in einem Fach? (für Lagerplan und Umlagern)"""
    with db.verbindung() as con:
        rows = con.execute(BESTAND_SQL + " AND f.id = ? ORDER BY k.name, g.name", (fach_id,)).fetchall()
        nummern = {r["id"]: einzeln.kurz(einzeln.im_fach(con, r["konzern_id"], r["name"], fach_id)) for r in rows}
    return [dict(_treffer(r), seriennummern=nummern[r["id"]], konzern={"id": r["konzern_id"], "name": r["konzern_name"], "farbe": r["konzern_farbe"], "logo": logo_url(r["konzern_id"])})
            for r in rows]


@app.get("/api/geraete/{gid}")
def geraet(gid: int) -> dict:
    with db.verbindung() as con:
        row = con.execute(BESTAND_SQL + " AND g.id = ?", (gid,)).fetchone()
        if not row:
            raise HTTPException(404, "Gerät nicht gefunden.")
        nummern = einzeln.kurz(einzeln.im_fach(con, row["konzern_id"], row["name"], row["fach_id"]))
    return dict(_treffer(row), seriennummern=nummern, konzern={"id": row["konzern_id"], "name": row["konzern_name"],
                                         "farbe": row["konzern_farbe"], "logo": logo_url(row["konzern_id"])})


@app.get("/api/geraetenamen")
def geraetenamen() -> list:
    """Alle je verwendeten Gerätenamen – für die Autovervollständigung beim Einlagern."""
    with db.verbindung() as con:
        rows = con.execute(
            "SELECT name FROM geraet GROUP BY name COLLATE NOCASE "
            "UNION SELECT name FROM artikel "
            "UNION SELECT geraet FROM verlauf WHERE geraet != '' AND geraet NOT LIKE '% (SN %' ORDER BY 1 COLLATE NOCASE"
        ).fetchall()
    gesehen, namen = set(), []
    for (n,) in rows:
        if n.lower() not in gesehen:
            gesehen.add(n.lower()); namen.append(n)
    return namen


@app.get("/api/vorschlaege")
def vorschlaege(q: str = Query("", max_length=100)) -> list:
    """Autovervollständigung: nur Geräte, die gerade im Lager liegen, plus Firmen."""
    eingabe = _norm(q).strip()
    if not eingabe:
        return []
    tokens = _woerter(eingabe)
    with db.verbindung() as con:
        geraete = con.execute(
            "SELECT g.name, SUM(g.anzahl) AS stueck, GROUP_CONCAT(DISTINCT k.name) AS konzerne, "
            "MAX(COALESCE(a.beschreibung, '')) AS beschreibung "
            "FROM geraet g JOIN konzern k ON k.id = g.konzern_id "
            "LEFT JOIN artikel a ON a.konzern_id = g.konzern_id AND a.name = g.name "
            "WHERE g.anzahl > 0 GROUP BY g.name COLLATE NOCASE"
        ).fetchall()
        konz = con.execute(
            "SELECT k.name, COALESCE(SUM(g.anzahl),0) AS stueck FROM konzern k "
            "JOIN geraet g ON g.konzern_id = k.id AND g.anzahl > 0 GROUP BY k.id"
        ).fetchall()

    kandidaten = [(r["name"], "geraet", r["stueck"], r["konzerne"], r["beschreibung"]) for r in geraete]
    kandidaten += [(r["name"], "konzern", r["stueck"], "", "") for r in konz]

    ergebnis = []
    for text, typ, stueck, info, beschreibung in kandidaten:
        n = _norm(text)
        woerter = _woerter(text)
        if n.startswith(eingabe):
            rang = 0
        elif all(any(w.startswith(t) for w in woerter) for t in tokens):
            rang = 1
        elif all(t in n for t in tokens):
            rang = 2
        elif beschreibung and all(t in _norm(beschreibung) for t in tokens):
            rang = 3  # gefunden über „Was ist das?“, z. B. „Netzwerkkabel“ → Patchkabel …
        elif all(any(_aehnlich(t, w) for w in woerter) for t in tokens):
            rang = 4  # mit Tippfehler
        else:
            continue
        ergebnis.append((rang, 0 if typ == "konzern" else 1, n, {
            "text": text, "typ": typ, "stueck": stueck, "info": info or "", "beschreibung": beschreibung or "",
        }))
    ergebnis.sort(key=lambda e: e[:3])
    return [e[3] for e in ergebnis[:8]]


@app.get("/api/suche")
def suche(q: str = Query("", max_length=100)) -> dict:
    """Volltextsuche über Gerätename, Firma, Regal und Fach. Ergebnis nach Firma gruppiert.
    Findet sie nichts, wird mit kleinen Tippfehlern gesucht („Lexmrk“ → „Lexmark“)."""
    tokens = _woerter(q)
    with db.verbindung() as con:
        rows = _bestand(con)
    q_n = " ".join(tokens)

    def durchsuchen(unscharf: bool) -> tuple:
        gruppen: Dict[int, dict] = {}
        anzahl = 0
        for row in rows:
            rang = 0
            if tokens:
                ft = fach_text(row)
                heu = " ".join([row["name"], row["konzern_name"], ("stellfläche boden " if row["regal_art"] == "stellflaeche" else "regal ") + row["regal_name"],
                                ft["kurz"], row["notiz"], row["beschreibung"], row["bereich"], row["codes"]])
                heu_n = _norm(heu)
                if unscharf:
                    worte = _woerter(heu)
                    if not all(t in heu_n or any(_aehnlich(t, w) for w in worte) for t in tokens):
                        continue
                    rang = 5
                elif not all(t in heu_n for t in tokens):
                    continue
                else:
                    rang = _rang(" ".join(_woerter(row["name"])), q_n, tokens)
            g = gruppen.setdefault(row["konzern_id"], {
                "konzern": {"id": row["konzern_id"], "name": row["konzern_name"], "farbe": row["konzern_farbe"], "logo": logo_url(row["konzern_id"])},
                "treffer": [],
            })
            g["treffer"].append((rang, _treffer(row)))
            anzahl += 1
        return gruppen, anzahl

    gruppen, anzahl = durchsuchen(False)
    unscharf = False
    if not anzahl and tokens:
        gruppen, anzahl = durchsuchen(True)
        unscharf = anzahl > 0

    # Beste Treffer zuerst: genau der gesuchte Name, dann Name beginnt so, dann alle Wörter im Namen, …
    for g in gruppen.values():
        g["treffer"].sort(key=lambda rt: rt[0])  # stabil: sonst bleibt die gewohnte Reihenfolge
        g["rang"] = g["treffer"][0][0]
        g["treffer"] = [t for _, t in g["treffer"]]
    ergebnis = sorted(gruppen.values(), key=lambda g: (g.pop("rang"), _norm(g["konzern"]["name"])))
    return {"anzahl": anzahl, "gruppen": ergebnis, "unscharf": unscharf}


def _abstand(a: str, b: str, grenze: int) -> int:
    """Levenshtein-Abstand (bricht ab, sobald er größer als die Grenze ist)."""
    if abs(len(a) - len(b)) > grenze:
        return grenze + 1
    vorher = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        jetzt = [i]
        for j, cb in enumerate(b, 1):
            jetzt.append(min(vorher[j] + 1, jetzt[j - 1] + 1, vorher[j - 1] + (ca != cb)))
        if min(jetzt) > grenze:
            return grenze + 1
        vorher = jetzt
    return vorher[-1]


def _aehnlich(t: str, w: str) -> bool:
    """Tippfehler verzeihen: ab 4 Buchstaben einer, ab 8 Buchstaben zwei. Auch für angefangene Wörter."""
    grenze = 2 if len(t) >= 8 else 1 if len(t) >= 4 else 0
    if not grenze:
        return False
    return _abstand(t, w, grenze) <= grenze or (len(w) > len(t) and _abstand(t, w[:len(t)], grenze) <= grenze)


def _rang(name_n: str, q_n: str, tokens: List[str]) -> int:
    if name_n == q_n:
        return 0
    if name_n.startswith(q_n):
        return 1
    worte = name_n.split()
    if all(any(w.startswith(t) for w in worte) for t in tokens):
        return 2
    if all(t in name_n for t in tokens):
        return 3
    return 4  # nur über Beschreibung, Codes, Regal o. Ä. gefunden


# ---------------------------------------------------------------- Oberfläche

if (FRONTEND / "assets").exists():
    app.mount("/assets", StaticFiles(directory=FRONTEND / "assets"), name="assets")


@app.get("/{pfad:path}", include_in_schema=False)
def oberflaeche(pfad: str):
    datei = FRONTEND / pfad
    if pfad and datei.is_file() and FRONTEND in datei.resolve().parents:
        return FileResponse(datei)
    index = FRONTEND / "index.html"
    if index.exists():
        # nie zwischenspeichern – sonst zeigt der Browser nach einem Update noch die alte Oberfläche
        return FileResponse(index, headers={"Cache-Control": "no-store"})
    return {"hinweis": "Oberfläche nicht gebaut (frontend/dist fehlt)."}


def _laeuft_schon() -> "dict | None":
    """Antwortet auf dem Anschluss schon ein Programm? Dann dessen Status (oder {} bei Fremdprogramm)."""
    import json
    import socket
    import urllib.request

    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(0.5)
        if s.connect_ex((HOST, PORT)) != 0:
            return None
    try:
        with urllib.request.urlopen(f"http://{HOST}:{PORT}/api/status", timeout=2) as r:
            return json.loads(r.read().decode("utf-8"))
    except Exception:
        return {}


def alten_stand_beenden(timeout: float = 10) -> bool:
    """Einen laufenden älteren Programmstand beenden. True, wenn der Anschluss danach frei ist."""
    import socket
    import time
    import urllib.request

    try:
        geheim = INTERN_DATEI.read_text(encoding="utf-8").strip()
        anfrage = urllib.request.Request(f"http://{HOST}:{PORT}/api/intern/beenden", data=b"", method="POST",
                                         headers={"X-Intern": geheim})
        urllib.request.urlopen(anfrage, timeout=3).read()
    except Exception:
        return False  # sehr alte Version ohne diese Funktion
    ende = time.time() + timeout
    while time.time() < ende:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.settimeout(0.3)
            if s.connect_ex((HOST, PORT)) != 0:
                return True
        time.sleep(0.2)
    return False


def vorbereiten() -> str:
    """Prüft vor dem Start den Anschluss.
    'frei' = jetzt starten · 'laeuft' = derselbe Stand läuft schon (nur Browser öffnen).
    Bei Problemen ValueError mit verständlicher Meldung."""
    vorhanden = _laeuft_schon()
    if vorhanden is None:
        return "frei"
    if vorhanden.get("stand") == STAND:
        return "laeuft"
    if vorhanden.get("version"):
        # Älterer Programmstand läuft noch → automatisch ablösen (Update)
        if alten_stand_beenden():
            return "frei"
        raise ValueError(
            f"Es läuft noch eine ältere Version ({vorhanden['version']}) der Lagerverwaltung.\n\n"
            "Bitte unten rechts neben der Uhr auf das gelbe Lager-Symbol rechtsklicken → „Beenden“ "
            "(oder ein offenes schwarzes Fenster schließen) und dann erneut starten. "
            "Notfalls hilft ein Neustart des Rechners.")
    raise ValueError(f"Ein anderes Programm belegt bereits den Anschluss {PORT}.\n\n"
                     "Bitte den Rechner neu starten und es erneut versuchen.")


def neu_starten() -> None:
    """Server kurz beenden und mit neuer Einstellung wieder starten (gleicher Prozess)."""
    global NEUSTART
    from .netz import neustart_spaeter
    if SERVER is None:
        return
    NEUSTART = True
    neustart_spaeter(SERVER)


def dauerbetrieb() -> None:
    """Server laufen lassen; bei Neustart-Wunsch mit aktueller Netz-Einstellung neu starten."""
    import time

    import uvicorn

    from .netz import bind_adresse
    global SERVER, NEUSTART
    while True:
        NEUSTART = False
        host = bind_adresse()
        print(f"Server lauscht auf {host}:{PORT}" + (" (auch Tablets im WLAN)" if host == "0.0.0.0" else " (nur dieser Rechner)"))
        for versuch in range(10):
            SERVER = uvicorn.Server(uvicorn.Config(app, host=host, port=PORT, log_level="warning"))
            SERVER.run()
            if SERVER.started or not NEUSTART:
                break
            time.sleep(0.5)  # Anschluss noch belegt – kurz warten und erneut versuchen
        if not NEUSTART:
            break
        time.sleep(0.3)


def starten() -> None:
    import sys
    import threading

    import uvicorn

    from .oeffnen import adresse, lager_oeffnen
    url = adresse(PORT)
    browser = "--kein-browser" not in sys.argv

    try:
        lage = vorbereiten()
    except ValueError as e:
        print("\n  ACHTUNG: " + str(e).replace("\n\n", "\n  ") + "\n")
        sys.exit(1)
    if lage == "laeuft":
        print(f"\n  Die Lagerverwaltung läuft bereits (im Hintergrund). Der Browser wird geöffnet: {url}\n")
        if browser:
            lager_oeffnen(PORT)
        sys.exit(0)

    print(f"\n  Lagerverwaltung {VERSION} ({STAND}) läuft auf {url}\n  Zum Beenden dieses Fenster schließen.\n")
    if browser:
        threading.Timer(1.5, lambda: lager_oeffnen(PORT)).start()
    dauerbetrieb()


if __name__ == "__main__":
    starten()
