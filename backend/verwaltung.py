"""Schreibende Funktionen: PIN-Anmeldung, Geräte, Umlagern, Entnahme, Regale, Firmen, Verlauf.

Alles unter /api/admin/... braucht eine gültige Anmeldung (PIN). Nur die Entnahme
ist ohne PIN möglich, damit Kunden selbst austragen können, was sie mitnehmen.
"""
from __future__ import annotations

import hashlib
import hmac
import re
import secrets
import sqlite3
import time
from contextvars import ContextVar
from typing import Dict, List, Optional

from fastapi import APIRouter, Depends, Header, HTTPException, Query
from pydantic import BaseModel, Field

from . import db, einzeln

router = APIRouter()

SITZUNG_DAUER = 30 * 60  # Sekunden ohne Aktivität bis zur automatischen Abmeldung
_sitzungen: Dict[str, dict] = {}  # Token -> {ablauf, id, name, rolle}
_fehlversuche: Dict[int, dict] = {}  # je Benutzer: Anzahl falscher PINs und Wartezeit


# ================================================================ Hilfen

def fach_kurz(con: sqlite3.Connection, fach_id: int) -> str:
    r = con.execute(
        "SELECT r.art, r.name, f.ebene, f.spalte, r.faecher FROM fach f JOIN regal r ON r.id = f.regal_id WHERE f.id = ?",
        (fach_id,),
    ).fetchone()
    if not r:
        raise HTTPException(404, "Fach nicht gefunden.")
    return db.platz_kurz(*r)


def protokoll(con: sqlite3.Connection, aktion: str, geraet: str = "", konzern: str = "",
              von: str = "", nach: str = "", anzahl: Optional[int] = None, person: str = "") -> None:
    if not person.strip():
        b = aktueller_benutzer.get()
        person = b["name"] if b else ""
    con.execute(
        "INSERT INTO verlauf (aktion, geraet, konzern, von, nach, anzahl, person) VALUES (?,?,?,?,?,?,?)",
        (aktion, geraet, konzern, von, nach, anzahl, person.strip()),
    )


def geraet_laden(con: sqlite3.Connection, gid: int) -> sqlite3.Row:
    row = con.execute(
        "SELECT g.*, k.name AS konzern_name FROM geraet g JOIN konzern k ON k.id = g.konzern_id WHERE g.id = ?",
        (gid,),
    ).fetchone()
    if not row:
        raise HTTPException(404, "Gerät nicht gefunden – vielleicht wurde es gerade entnommen.")
    return row


def konzern_name(con: sqlite3.Connection, kid: int) -> str:
    r = con.execute("SELECT name FROM konzern WHERE id = ?", (kid,)).fetchone()
    if not r:
        raise HTTPException(404, "Firma nicht gefunden.")
    return r[0]


def artikel_sichern(con: sqlite3.Connection, konzern_id: int, name: str) -> int:
    """Stammdatensatz (Artikel) zu Firma + Gerätename anlegen, falls es ihn noch nicht gibt."""
    con.execute("INSERT OR IGNORE INTO artikel (konzern_id, name) VALUES (?, ?)", (konzern_id, name))
    return con.execute("SELECT id FROM artikel WHERE konzern_id=? AND name=?", (konzern_id, name)).fetchone()[0]


def zusammenfuehren(con: sqlite3.Connection, konzern_id: int, fach_id: int, name: str,
                    anzahl: int, notiz: str = "", ausser: Optional[int] = None) -> int:
    """Gleiches Gerät von der gleichen Firma im gleichen Fach wird zusammengezählt statt doppelt geführt."""
    artikel_sichern(con, konzern_id, name)
    vorhanden = con.execute(
        "SELECT id FROM geraet WHERE konzern_id = ? AND fach_id = ? AND name = ? COLLATE NOCASE AND id IS NOT ?",
        (konzern_id, fach_id, name, ausser),
    ).fetchone()
    if vorhanden:
        con.execute(
            "UPDATE geraet SET anzahl = anzahl + ?, geaendert = datetime('now','localtime') WHERE id = ?",
            (anzahl, vorhanden[0]),
        )
        return vorhanden[0]
    cur = con.execute(
        "INSERT INTO geraet (konzern_id, fach_id, name, anzahl, notiz) VALUES (?,?,?,?,?)",
        (konzern_id, fach_id, name, anzahl, notiz),
    )
    return cur.lastrowid


# ================================================================ Benutzer & Anmeldung

# Wer gerade angemeldet ist (für den Verlauf). Wird in der async-Abhängigkeit gesetzt und
# steht dadurch auch in den synchronen Endpunkten zur Verfügung.
aktueller_benutzer: ContextVar[Optional[dict]] = ContextVar("aktueller_benutzer", default=None)


def _hash(pin: str, salz: str) -> str:
    return hashlib.pbkdf2_hmac("sha256", pin.encode(), salz.encode(), 120_000).hex()


def _einstellung(con: sqlite3.Connection, schluessel: str) -> Optional[str]:
    r = con.execute("SELECT wert FROM einstellung WHERE schluessel = ?", (schluessel,)).fetchone()
    return r[0] if r else None


def _setzen(con: sqlite3.Connection, schluessel: str, wert: str) -> None:
    con.execute("INSERT OR REPLACE INTO einstellung VALUES (?, ?)", (schluessel, wert))


async def sitzung_von(x_token: Optional[str] = Header(None), token: Optional[str] = Query(None)) -> dict:
    """Prüft die Anmeldung. Das Token kommt per Header oder – für Downloads/Druckseiten – per ?token=."""
    x_token = x_token or token
    jetzt = time.time()
    sitzung = _sitzungen.get(x_token or "")
    if not sitzung or sitzung["ablauf"] < jetzt:
        _sitzungen.pop(x_token or "", None)
        raise HTTPException(401, "Bitte mit PIN anmelden.")
    sitzung["ablauf"] = jetzt + SITZUNG_DAUER
    aktueller_benutzer.set(sitzung)
    return sitzung


async def angemeldet(sitzung: dict = Depends(sitzung_von)) -> dict:
    """Wie oben – aber wer noch die Start-PIN vom Chef benutzt, muss erst eine eigene festlegen."""
    if sitzung.get("wechsel"):
        raise HTTPException(403, {"code": "pin_wechsel", "fehler": "Bitte zuerst eine eigene PIN festlegen."})
    return sitzung


async def nur_chef(benutzer: dict = Depends(angemeldet)) -> dict:
    if benutzer["rolle"] != "chef":
        raise HTTPException(403, "Das darf nur ein Benutzer mit der Rolle „Chef“.")
    return benutzer


class PinEingabe(BaseModel):
    pin: str = Field(..., min_length=1, max_length=20)
    benutzer_id: Optional[int] = None  # wer sich anmeldet; darf fehlen, solange es nur eine Person gibt


class PinAenderung(BaseModel):
    alt: str = Field(..., max_length=20)
    neu: str = Field(..., max_length=20)


def _pin_pruefen(pin: str) -> None:
    if not re.fullmatch(r"[0-9]{4,8}", pin):
        raise HTTPException(400, "Die PIN muss aus 4 bis 8 Ziffern bestehen.")


# Angemeldet wird mit Name UND PIN. Deshalb dürfen zwei Personen zufällig dieselbe PIN haben, und niemand
# erfährt beim Vergeben einer PIN, ob sie schon jemand anderem gehört.

def _pin_setzen(con: sqlite3.Connection, bid: int, pin: str, wechsel: bool) -> None:
    salz = secrets.token_hex(8)
    con.execute("UPDATE benutzer SET pin_hash=?, pin_salz=?, pin_wechsel=? WHERE id=?", (_hash(pin, salz), salz, int(wechsel), bid))


def _warten_lassen(bid: int) -> None:
    """Bremse gegen Ausprobieren, je Person: nach 5 falschen PINs 1 Minute, nach 10 fünf, danach 15 Minuten."""
    bis = _fehlversuche.get(bid, {}).get("bis", 0)
    rest = bis - time.time()
    if rest > 0:
        minuten = max(1, round(rest / 60 + 0.49))
        raise HTTPException(429, f"Zu viele falsche Versuche. Bitte {minuten} Minute{'n' if minuten > 1 else ''} warten.")


def _falsch(bid: int) -> None:
    f = _fehlversuche.setdefault(bid, {"n": 0, "bis": 0})
    f["n"] += 1
    if f["n"] % 5 == 0:
        f["bis"] = time.time() + {5: 60, 10: 300}.get(f["n"], 900)


@router.get("/api/admin/status")
def admin_status() -> dict:
    with db.verbindung() as con:
        personen = [{"id": b["id"], "name": b["name"]}
                    for b in con.execute("SELECT id, name FROM benutzer WHERE aktiv=1 ORDER BY name COLLATE NOCASE")]
        return {"pin_gesetzt": con.execute("SELECT 1 FROM benutzer LIMIT 1").fetchone() is not None, "personen": personen}


@router.post("/api/admin/anmelden")
def anmelden(daten: PinEingabe) -> dict:
    with db.verbindung() as con:
        if con.execute("SELECT 1 FROM benutzer LIMIT 1").fetchone() is None:
            # Erste Anmeldung überhaupt: die eingegebene PIN gehört ab jetzt dem Benutzer „Chef“.
            _pin_pruefen(daten.pin)
            cur = con.execute("INSERT INTO benutzer (name, rolle, pin_hash, pin_salz) VALUES ('Chef','chef','','')")
            _pin_setzen(con, cur.lastrowid, daten.pin, False)
            protokoll(con, "PIN festgelegt", person="Chef")
        aktive = con.execute("SELECT * FROM benutzer WHERE aktiv=1").fetchall()
        if daten.benutzer_id is None and len(aktive) != 1:
            raise HTTPException(400, {"code": "name_fehlt", "fehler": "Bitte zuerst den eigenen Namen wählen."})
        b = next((a for a in aktive if daten.benutzer_id in (None, a["id"])), None)
        if not b:
            raise HTTPException(403, "Die Anmeldung stimmt nicht.")
        _warten_lassen(b["id"])
        if not hmac.compare_digest(b["pin_hash"], _hash(daten.pin, b["pin_salz"])):
            _falsch(b["id"])
            raise HTTPException(403, "Die PIN stimmt nicht.")
    _fehlversuche.pop(b["id"], None)
    token = secrets.token_urlsafe(24)
    wechsel = bool(b["pin_wechsel"])
    _sitzungen[token] = {"ablauf": time.time() + SITZUNG_DAUER, "id": b["id"], "name": b["name"], "rolle": b["rolle"], "wechsel": wechsel}
    return {"token": token, "id": b["id"], "name": b["name"], "rolle": b["rolle"], "wechsel": wechsel}


@router.get("/api/admin/ich")
def ich(benutzer: dict = Depends(angemeldet)) -> dict:
    return {"id": benutzer["id"], "name": benutzer["name"], "rolle": benutzer["rolle"]}


@router.post("/api/admin/abmelden")
def abmelden(x_token: Optional[str] = Header(None)) -> dict:
    _sitzungen.pop(x_token or "", None)
    return {"ok": True}


@router.post("/api/admin/pin")
def pin_aendern(daten: PinAenderung, benutzer: dict = Depends(sitzung_von)) -> dict:
    """Eigene PIN ändern (auch beim ersten Anmelden mit der Start-PIN)."""
    _pin_pruefen(daten.neu)
    _warten_lassen(benutzer["id"])
    with db.verbindung() as con:
        b = con.execute("SELECT * FROM benutzer WHERE id=?", (benutzer["id"],)).fetchone()
        if not b or not hmac.compare_digest(b["pin_hash"], _hash(daten.alt, b["pin_salz"])):
            _falsch(benutzer["id"])
            raise HTTPException(403, "Die bisherige PIN stimmt nicht.")
        if daten.neu == daten.alt:
            raise HTTPException(400, "Bitte eine andere PIN als bisher wählen.")
        _pin_setzen(con, b["id"], daten.neu, False)
        protokoll(con, "PIN geändert")
    _fehlversuche.pop(b["id"], None)
    benutzer["wechsel"] = False
    for t in [t for t, s in _sitzungen.items() if s["id"] == b["id"] and s is not benutzer]:
        _sitzungen.pop(t, None)  # woanders noch mit der alten PIN angemeldet
    return {"ok": True}


class BenutzerDaten(BaseModel):
    name: str = Field(..., min_length=1, max_length=40)
    rolle: str = Field("mitarbeiter", pattern="^(chef|mitarbeiter)$")
    pin: Optional[str] = None
    aktiv: bool = True


def _chefs_uebrig(con: sqlite3.Connection, ohne: int) -> int:
    return con.execute("SELECT COUNT(*) FROM benutzer WHERE rolle='chef' AND aktiv=1 AND id<>?", (ohne,)).fetchone()[0]


@router.get("/api/admin/benutzer", dependencies=[Depends(nur_chef)])
def benutzer_liste() -> list:
    with db.verbindung() as con:
        return [{"id": b["id"], "name": b["name"], "rolle": b["rolle"], "aktiv": bool(b["aktiv"]), "angelegt": b["angelegt"],
                 "start_pin": bool(b["pin_wechsel"])}
                for b in con.execute("SELECT * FROM benutzer ORDER BY rolle, name")]


@router.post("/api/admin/benutzer", dependencies=[Depends(nur_chef)])
def benutzer_neu(d: BenutzerDaten) -> dict:
    if not d.pin:
        raise HTTPException(400, "Bitte eine Start-PIN für die neue Person festlegen.")
    _pin_pruefen(d.pin)
    with db.verbindung() as con:
        if con.execute("SELECT 1 FROM benutzer WHERE name=?", (d.name.strip(),)).fetchone():
            raise HTTPException(400, f"Den Namen „{d.name.strip()}“ gibt es schon.")
        cur = con.execute("INSERT INTO benutzer (name, rolle, pin_hash, pin_salz, aktiv) VALUES (?,?,'','',?)",
                          (d.name.strip(), d.rolle, int(d.aktiv)))
        _pin_setzen(con, cur.lastrowid, d.pin, True)
        protokoll(con, "Benutzer angelegt", nach=f"{d.name.strip()} ({d.rolle})")
    return {"id": cur.lastrowid}


@router.put("/api/admin/benutzer/{bid}", dependencies=[Depends(nur_chef)])
def benutzer_aendern(bid: int, d: BenutzerDaten, ich_selbst: dict = Depends(nur_chef)) -> dict:
    with db.verbindung() as con:
        alt = con.execute("SELECT * FROM benutzer WHERE id=?", (bid,)).fetchone()
        if not alt:
            raise HTTPException(404, "Benutzer nicht gefunden.")
        if (d.rolle != "chef" or not d.aktiv) and alt["rolle"] == "chef" and _chefs_uebrig(con, bid) == 0:
            raise HTTPException(400, "Es muss mindestens einen aktiven Chef geben.")
        if con.execute("SELECT 1 FROM benutzer WHERE name=? AND id<>?", (d.name.strip(), bid)).fetchone():
            raise HTTPException(400, f"Den Namen „{d.name.strip()}“ gibt es schon.")
        con.execute("UPDATE benutzer SET name=?, rolle=?, aktiv=? WHERE id=?", (d.name.strip(), d.rolle, int(d.aktiv), bid))
        if d.pin:
            _pin_pruefen(d.pin)
            _pin_setzen(con, bid, d.pin, bid != ich_selbst["id"])  # für andere: nur eine Start-PIN
            _fehlversuche.pop(bid, None)
            if bid != ich_selbst["id"]:
                for t in [t for t, z in _sitzungen.items() if z["id"] == bid]:
                    _sitzungen.pop(t, None)
        protokoll(con, "Benutzer geändert", von=alt["name"], nach=f"{d.name.strip()} ({d.rolle}{'' if d.aktiv else ', gesperrt'})")
    for s in _sitzungen.values():  # laufende Anmeldungen übernehmen die neue Rolle
        if s["id"] == bid:
            s.update(name=d.name.strip(), rolle=d.rolle, ablauf=s["ablauf"] if d.aktiv else 0)
    return {"ok": True}


@router.delete("/api/admin/benutzer/{bid}", dependencies=[Depends(nur_chef)])
def benutzer_loeschen(bid: int) -> dict:
    with db.verbindung() as con:
        alt = con.execute("SELECT * FROM benutzer WHERE id=?", (bid,)).fetchone()
        if not alt:
            raise HTTPException(404, "Benutzer nicht gefunden.")
        if alt["rolle"] == "chef" and _chefs_uebrig(con, bid) == 0:
            raise HTTPException(400, "Der letzte Chef kann nicht gelöscht werden.")
        con.execute("DELETE FROM benutzer WHERE id=?", (bid,))
        protokoll(con, "Benutzer gelöscht", von=alt["name"])
    for t in [t for t, s in _sitzungen.items() if s["id"] == bid]:
        _sitzungen.pop(t, None)
    return {"ok": True}


# ================================================================ Entnahme (ohne PIN)

class Entnahme(BaseModel):
    anzahl: int = Field(..., ge=1, le=10000)
    person: str = Field("", max_length=80)
    rueckgabe: bool = False  # „kommt evtl. zurück“ → unter „Unterwegs“ merken
    seriennummern: List[int] = []  # Einzelgeräte (IDs), falls bekannt ist, welche mitgehen


RUECKGAENGIG_FRIST = 15 * 60  # Sekunden
_entnahmen: Dict[str, dict] = {}


@router.post("/api/geraete/{gid}/entnahme")
def entnehmen(gid: int, daten: Entnahme) -> dict:
    with db.verbindung() as con:
        g = geraet_laden(con, gid)
        if daten.anzahl > g["anzahl"]:
            raise HTTPException(400, f"Im Fach liegen nur {g['anzahl']} Stück.")
        nummern = einzeln.im_fach(con, g["konzern_id"], g["name"], g["fach_id"])
        einzel = einzeln.auswaehlen(nummern, g["anzahl"], daten.anzahl, daten.seriennummern, g["name"])
        rest = g["anzahl"] - daten.anzahl
        if rest == 0:
            con.execute("DELETE FROM geraet WHERE id = ?", (gid,))
        else:
            con.execute("UPDATE geraet SET anzahl = ?, geaendert = datetime('now','localtime') WHERE id = ?",
                        (rest, gid))
        von = fach_kurz(con, g["fach_id"])
        unterwegs_id = None
        if daten.rueckgabe:
            unterwegs_id = con.execute(
                "INSERT INTO unterwegs (konzern_id, name, notiz, fach_id, fach_text, anzahl, person) VALUES (?,?,?,?,?,?,?)",
                (g["konzern_id"], g["name"], g["notiz"], g["fach_id"], von, daten.anzahl, daten.person.strip())).lastrowid
        einzeln.ausbuchen(con, einzel, unterwegs_id)
        sn = ", ".join(z["seriennummer"] for z in nummern if z["id"] in einzel)
        protokoll(con, "Entnahme" + (" (Rückgabe möglich)" if daten.rueckgabe else ""),
                  g["name"] + (f" (SN {sn})" if sn else ""), g["konzern_name"],
                  von=von, anzahl=daten.anzahl, person=daten.person)
        verlauf_id = con.execute("SELECT last_insert_rowid()").fetchone()[0]
    jetzt = time.time()
    for t in [t for t, e in _entnahmen.items() if e["zeit"] < jetzt - RUECKGAENGIG_FRIST]:
        _entnahmen.pop(t, None)
    token = secrets.token_urlsafe(12)
    _entnahmen[token] = {"zeit": jetzt, "konzern_id": g["konzern_id"], "fach_id": g["fach_id"], "name": g["name"],
                         "notiz": g["notiz"], "anzahl": daten.anzahl, "unterwegs_id": unterwegs_id,
                         "verlauf_id": verlauf_id, "einzel": einzel}
    return {"rest": rest, "rueckgaengig": token}


class EntnahmeZurueck(BaseModel):
    token: str


@router.post("/api/entnahme/rueckgaengig")
def entnahme_rueckgaengig(d: EntnahmeZurueck) -> dict:
    """Versehentliche Entnahme zurücknehmen (bis 15 Minuten danach)."""
    e = _entnahmen.pop(d.token, None)
    if not e or e["zeit"] < time.time() - RUECKGAENGIG_FRIST:
        raise HTTPException(400, "Diese Entnahme kann nicht mehr zurückgenommen werden.")
    with db.verbindung() as con:
        if not con.execute("SELECT 1 FROM fach WHERE id=?", (e["fach_id"],)).fetchone():
            raise HTTPException(400, "Das Fach gibt es nicht mehr.")
        # Inzwischen zurückgebracht oder zurückgescannt? Dann würde „Rückgängig“ doppelt zählen.
        u = con.execute("SELECT anzahl FROM unterwegs WHERE id=?", (e["unterwegs_id"],)).fetchone() if e["unterwegs_id"] else None
        noch_raus = all(con.execute("SELECT 1 FROM einzelgeraet WHERE id=? AND status='raus'", (i,)).fetchone() for i in e["einzel"])
        if (e["unterwegs_id"] and (not u or u[0] != e["anzahl"])) or not noch_raus:
            raise HTTPException(400, "Davon wurde inzwischen schon etwas zurückgebucht.")
        einzeln.einbuchen(con, e["einzel"], e["fach_id"])
        gid = zusammenfuehren(con, e["konzern_id"], e["fach_id"], e["name"], e["anzahl"], e["notiz"])
        if e["unterwegs_id"]:
            con.execute("DELETE FROM unterwegs WHERE id=?", (e["unterwegs_id"],))
        con.execute("DELETE FROM verlauf WHERE id=?", (e["verlauf_id"],))
    return {"ok": True, "id": gid}


# ================================================================ Geräte (PIN)

class ArtikelAngaben(BaseModel):
    """Beim Einlagern gleich mit ausgefüllt. Leer gelassenes ändert nichts an dem, was schon hinterlegt ist."""
    beschreibung: str = Field("", max_length=300)
    bereich: str = Field("", max_length=80)
    piktogramm: str = Field("", max_length=40)
    mindestbestand: Optional[int] = Field(None, ge=0, le=100000)
    sollbestand: Optional[int] = Field(None, ge=0, le=100000)


class GeraetNeu(BaseModel):
    konzern_id: int
    fach_id: int
    name: str = Field(..., min_length=1, max_length=150)
    anzahl: int = Field(1, ge=1, le=100000)
    notiz: str = Field("", max_length=300)
    nummern: List[str] = Field([], max_length=5000)        # Seriennummern der neuen Stücke
    teilenummern: List[str] = Field([], max_length=50)     # kommen zu den schon hinterlegten dazu
    artikel: Optional[ArtikelAngaben] = None


class GeraetAendern(BaseModel):
    konzern_id: int
    name: str = Field(..., min_length=1, max_length=150)
    anzahl: int = Field(..., ge=1, le=100000)
    notiz: str = Field("", max_length=300)
    seriennummern: List[int] = []  # wird die Anzahl kleiner: welche Einzelgeräte fehlen
    nummern: Optional[List[str]] = Field(None, max_length=5000)       # alle Seriennummern in diesem Fach (None = nicht ändern)
    teilenummern: Optional[List[str]] = Field(None, max_length=50)    # alle Teilenummern (None = nicht ändern)


class Nummern(BaseModel):
    nummern: Optional[List[str]] = Field(None, max_length=5000)
    teilenummern: Optional[List[str]] = Field(None, max_length=50)
    anzahl: Optional[int] = Field(None, ge=1, le=100000)   # so viele liegen wirklich da (nur nach oben)


class Umlagern(BaseModel):
    fach_id: int
    anzahl: Optional[int] = Field(None, ge=1)  # None = alle
    seriennummern: List[int] = []  # welche Einzelgeräte mitwandern


admin = APIRouter(prefix="/api/admin", dependencies=[Depends(angemeldet)])
chef = APIRouter(prefix="/api/admin", dependencies=[Depends(nur_chef)])  # Lagerplan, Firmen, Zurücksetzen


def _codes(con: sqlite3.Connection, konzern_id: int, name: str) -> str:
    r = con.execute("SELECT codes FROM artikel WHERE konzern_id=? AND name=? COLLATE NOCASE", (konzern_id, name)).fetchone()
    return r[0] if r else ""


def teilenummern_setzen(con: sqlite3.Connection, konzern_id: int, name: str, nummern: List[str], dazu: bool = False) -> None:
    artikel_sichern(con, konzern_id, name)
    a = con.execute("SELECT id, codes FROM artikel WHERE konzern_id=? AND name=? COLLATE NOCASE", (konzern_id, name)).fetchone()
    codes = einzeln.codes_pruefen(con, "\n".join(([a["codes"]] if dazu else []) + nummern), a["id"])
    if codes != a["codes"]:
        con.execute("UPDATE artikel SET codes=? WHERE id=?", (codes, a["id"]))
        protokoll(con, "Teilenummer geändert", name, konzern_name(con, konzern_id), von=a["codes"].replace("\n", ", "),
                  nach=codes.replace("\n", ", "))


def _nummern_protokoll(con: sqlite3.Connection, konzern_id: int, name: str, fach_id: int, dazu: List[str], weg: List[str]) -> None:
    """Eine Zeile je Gerät und Fach: Wer 20 Geräte hintereinander scannt, soll nicht 20 Zeilen im Verlauf haben."""
    platz, kname = fach_kurz(con, fach_id), konzern_name(con, konzern_id)
    if weg:
        protokoll(con, "Seriennummer entfernt", name, kname, von=", ".join(weg), nach=platz)
    if not dazu:
        return
    text = ", ".join(dazu)
    z = con.execute("SELECT id, aktion, geraet, konzern, von, nach, person, zeit > datetime('now','localtime','-30 minutes') AS frisch "
                    "FROM verlauf ORDER BY id DESC LIMIT 1").fetchone()
    b = aktueller_benutzer.get()
    if z and z["frisch"] and (z["aktion"], z["geraet"], z["konzern"], z["von"], z["person"]) == \
            ("Seriennummern erfasst", name, kname, platz, b["name"] if b else ""):
        con.execute("UPDATE verlauf SET nach=nach || ', ' || ?, anzahl=anzahl+?, zeit=datetime('now','localtime') WHERE id=?",
                    (text, len(dazu), z["id"]))
    else:
        protokoll(con, "Seriennummern erfasst", name, kname, von=platz, nach=text, anzahl=len(dazu))


@admin.put("/geraete/{gid}/nummern")
def nummern_erfassen(gid: int, d: Nummern) -> dict:
    """Seriennummern und Teilenummern eintragen, ohne sonst etwas zu ändern (Inventur: jeder Scan wird sofort gespeichert).
    Liegen mehr Geräte da, als das Programm weiß, geht die Stückzahl mit hoch."""
    with db.verbindung() as con:
        g = geraet_laden(con, gid)
        k, name, fach = g["konzern_id"], g["name"], g["fach_id"]
        if d.teilenummern is not None:
            teilenummern_setzen(con, k, name, d.teilenummern)
        anzahl = max(g["anzahl"], d.anzahl or 0)
        if d.nummern is not None:
            soll = einzeln.liste_pruefen(d.nummern, anzahl, _codes(con, k, name))
            da = einzeln.im_fach(con, k, name, fach)
            weg = [z for z in da if z["seriennummer"].lower() not in {s.lower() for s in soll}]
            neu = [s for s in soll if s.lower() not in {z["seriennummer"].lower() for z in da}]
            einzeln.vergessen(con, [z["id"] for z in weg])
            einzeln.aufnehmen(con, k, name, fach, neu, fach_kurz)
            _nummern_protokoll(con, k, name, fach, neu, [z["seriennummer"] for z in weg])
        if anzahl > g["anzahl"]:
            con.execute("UPDATE geraet SET anzahl=?, geaendert=datetime('now','localtime') WHERE id=?", (anzahl, gid))
            protokoll(con, "Inventur", name, g["konzern_name"], von=f"{g['anzahl']} Stück laut Programm",
                      nach=f"{anzahl} Stück gezählt ({fach_kurz(con, fach)})", anzahl=anzahl - g["anzahl"])
        return {"anzahl": anzahl, "seriennummern": einzeln.kurz(einzeln.im_fach(con, k, name, fach)),
                "teilenummern": einzeln.codes_liste(_codes(con, k, name))}


@admin.post("/geraete")
def geraet_neu(d: GeraetNeu) -> dict:
    name = " ".join(d.name.split())
    with db.verbindung() as con:
        kname = konzern_name(con, d.konzern_id)
        ziel = fach_kurz(con, d.fach_id)
        gid = zusammenfuehren(con, d.konzern_id, d.fach_id, name, d.anzahl, d.notiz.strip())
        protokoll(con, "Eingelagert", name, kname, nach=ziel, anzahl=d.anzahl)
        if d.teilenummern:
            teilenummern_setzen(con, d.konzern_id, name, d.teilenummern, dazu=True)
        neu = einzeln.liste_pruefen(d.nummern, d.anzahl, _codes(con, d.konzern_id, name))
        einzeln.aufnehmen(con, d.konzern_id, name, d.fach_id, neu, fach_kurz)
        _nummern_protokoll(con, d.konzern_id, name, d.fach_id, neu, [])
        aid = artikel_sichern(con, d.konzern_id, name)
        for feld, wert in (d.artikel.model_dump() if d.artikel else {}).items():
            wert = wert.strip() if isinstance(wert, str) else wert
            if wert not in ("", None):
                con.execute(f"UPDATE artikel SET {feld}=? WHERE id=?", (wert, aid))
    return {"id": gid, "artikel_id": aid}


@admin.put("/geraete/{gid}")
def geraet_aendern(gid: int, d: GeraetAendern) -> dict:
    name = " ".join(d.name.split())
    with db.verbindung() as con:
        alt = geraet_laden(con, gid)
        kname = konzern_name(con, d.konzern_id)
        nummern = einzeln.im_fach(con, alt["konzern_id"], alt["name"], alt["fach_id"])
        neue_nummern: List[str] = []
        if d.nummern is None:
            einzeln.ausbuchen(con, einzeln.auswaehlen(nummern, alt["anzahl"], alt["anzahl"] - d.anzahl, d.seriennummern, alt["name"]))
        else:
            soll = einzeln.liste_pruefen(d.nummern, d.anzahl)
            behalten, bekannt = {s.lower() for s in soll}, {z["seriennummer"].lower() for z in nummern}
            weg = [z for z in nummern if z["seriennummer"].lower() not in behalten]
            neue_nummern = [s for s in soll if s.lower() not in bekannt]
            if d.anzahl < alt["anzahl"]:  # das Gerät ist nicht mehr da
                einzeln.ausbuchen(con, [z["id"] for z in weg])
            else:                         # die Nummer war falsch
                einzeln.vergessen(con, [z["id"] for z in weg])
            _nummern_protokoll(con, alt["konzern_id"], alt["name"], alt["fach_id"], [], [z["seriennummer"] for z in weg])
        dazu, codes_dazu = 0, False
        if (alt["name"], alt["konzern_id"]) != (name, d.konzern_id):
            # Umbenannt: Stammdaten (Beschreibung, Codes, Bild …) mitnehmen, wenn sonst niemand den
            # alten Namen nutzt und es den neuen noch nicht gibt.
            andere = con.execute("SELECT COUNT(*) FROM geraet WHERE konzern_id=? AND name=? COLLATE NOCASE AND id<>?",
                                 (alt["konzern_id"], alt["name"], gid)).fetchone()[0]
            ziel = con.execute("SELECT id FROM artikel WHERE konzern_id=? AND name=?", (d.konzern_id, name)).fetchone()
            if not andere and not ziel:
                con.execute("UPDATE artikel SET konzern_id=?, name=? WHERE konzern_id=? AND name=?",
                            (d.konzern_id, name, alt["konzern_id"], alt["name"]))
            codes_dazu = bool(ziel)  # das Gerät gibt es unter dem neuen Namen schon: dessen Teilenummern behalten
            artikel_sichern(con, d.konzern_id, name)
            # Seriennummern mitnehmen: aus diesem Fach immer, alles andere (raus, Versand) nur, wenn der alte Name ausstirbt
            einzeln.umhaengen(con, (alt["konzern_id"], alt["name"]), (d.konzern_id, name), alt["fach_id"] if andere else None)
            if not andere:
                con.execute("UPDATE unterwegs SET konzern_id=?, name=? WHERE konzern_id=? AND name=? COLLATE NOCASE",
                            (d.konzern_id, name, alt["konzern_id"], alt["name"]))
            # Liegt das Gerät unter dem neuen Namen schon in diesem Fach? Dann zusammenzählen statt doppelt führen.
            for z in con.execute("SELECT id, anzahl FROM geraet WHERE konzern_id=? AND name=? COLLATE NOCASE AND fach_id=? AND id<>?",
                                 (d.konzern_id, name, alt["fach_id"], gid)).fetchall():
                dazu += z["anzahl"]
                con.execute("DELETE FROM geraet WHERE id=?", (z["id"],))
        con.execute(
            "UPDATE geraet SET konzern_id=?, name=?, anzahl=?, notiz=?, geaendert=datetime('now','localtime')"
            " WHERE id=?", (d.konzern_id, name, d.anzahl + dazu, d.notiz.strip(), gid))
        aenderungen = []
        if alt["name"] != name:
            aenderungen.append(f"Name: {alt['name']} → {name}")
        if alt["konzern_id"] != d.konzern_id:
            aenderungen.append(f"Firma: {alt['konzern_name']} → {kname}")
        if alt["anzahl"] != d.anzahl:
            aenderungen.append(f"Anzahl: {alt['anzahl']} → {d.anzahl}")
        if aenderungen:
            protokoll(con, "Geändert", name, kname, von="; ".join(aenderungen),
                      nach=fach_kurz(con, alt["fach_id"]))
        if d.teilenummern is not None:
            teilenummern_setzen(con, d.konzern_id, name, d.teilenummern, dazu=codes_dazu)
        if d.nummern is not None:
            einzeln.liste_pruefen(d.nummern, d.anzahl, _codes(con, d.konzern_id, name))
            einzeln.aufnehmen(con, d.konzern_id, name, alt["fach_id"], neue_nummern, fach_kurz)
            _nummern_protokoll(con, d.konzern_id, name, alt["fach_id"], neue_nummern, [])
    return {"ok": True}


@admin.post("/geraete/{gid}/umlagern")
def umlagern(gid: int, d: Umlagern) -> dict:
    with db.verbindung() as con:
        g = geraet_laden(con, gid)
        menge = g["anzahl"] if d.anzahl is None else d.anzahl
        if menge > g["anzahl"]:
            raise HTTPException(400, f"Im Fach liegen nur {g['anzahl']} Stück.")
        if d.fach_id == g["fach_id"]:
            raise HTTPException(400, "Das Gerät liegt bereits in diesem Fach.")
        von, nach = fach_kurz(con, g["fach_id"]), fach_kurz(con, d.fach_id)
        einzel = einzeln.auswaehlen(einzeln.im_fach(con, g["konzern_id"], g["name"], g["fach_id"]), g["anzahl"], menge,
                                    d.seriennummern, g["name"])
        if menge == g["anzahl"]:
            # Alles umlagern: Eintrag verschieben bzw. mit vorhandenem im Zielfach zusammenführen
            ziel = con.execute(
                "SELECT id FROM geraet WHERE konzern_id=? AND fach_id=? AND name=? COLLATE NOCASE",
                (g["konzern_id"], d.fach_id, g["name"])).fetchone()
            if ziel:
                con.execute("UPDATE geraet SET anzahl = anzahl + ? WHERE id = ?", (menge, ziel[0]))
                con.execute("DELETE FROM geraet WHERE id = ?", (gid,))
                neue_id = ziel[0]
            else:
                con.execute("UPDATE geraet SET fach_id=?, geaendert=datetime('now','localtime') WHERE id=?",
                            (d.fach_id, gid))
                neue_id = gid
        else:
            con.execute("UPDATE geraet SET anzahl = anzahl - ? WHERE id = ?", (menge, gid))
            neue_id = zusammenfuehren(con, g["konzern_id"], d.fach_id, g["name"], menge, g["notiz"])
        einzeln.einbuchen(con, einzel, d.fach_id)
        protokoll(con, "Umgelagert", g["name"], g["konzern_name"], von=von, nach=nach, anzahl=menge)
    return {"id": neue_id}


@admin.delete("/geraete/{gid}")
def geraet_loeschen(gid: int) -> dict:
    with db.verbindung() as con:
        g = geraet_laden(con, gid)
        con.execute("DELETE FROM geraet WHERE id = ?", (gid,))
        einzeln.loeschen(con, g["konzern_id"], g["name"], g["fach_id"])
        protokoll(con, "Gelöscht", g["name"], g["konzern_name"], von=fach_kurz(con, g["fach_id"]),
                  anzahl=g["anzahl"])
    return {"ok": True}


# ================================================================ Firmen (PIN)

class KonzernDaten(BaseModel):
    name: str = Field(..., min_length=1, max_length=60)
    farbe: str = Field("#64748b", pattern=r"^#[0-9a-fA-F]{6}$")


@chef.post("/konzerne")
def konzern_neu(d: KonzernDaten) -> dict:
    with db.verbindung() as con:
        try:
            cur = con.execute("INSERT INTO konzern (name, farbe) VALUES (?, ?)", (d.name.strip(), d.farbe))
        except sqlite3.IntegrityError:
            raise HTTPException(409, f"Die Firma „{d.name}“ gibt es schon.")
        protokoll(con, "Firma angelegt", konzern=d.name.strip())
    return {"id": cur.lastrowid}


@chef.put("/konzerne/{kid}")
def konzern_aendern(kid: int, d: KonzernDaten) -> dict:
    with db.verbindung() as con:
        alt = konzern_name(con, kid)
        try:
            con.execute("UPDATE konzern SET name=?, farbe=? WHERE id=?", (d.name.strip(), d.farbe, kid))
        except sqlite3.IntegrityError:
            raise HTTPException(409, f"Die Firma „{d.name}“ gibt es schon.")
        if alt != d.name.strip():
            protokoll(con, "Firma umbenannt", konzern=d.name.strip(), von=alt, nach=d.name.strip())
    return {"ok": True}


@chef.delete("/konzerne/{kid}")
def konzern_loeschen(kid: int, trotzdem: bool = False) -> dict:
    """Firma löschen. Sind noch Geräte außer Haus gemeldet, wird erst nachgefragt (409, code=ausser_haus)."""
    with db.verbindung() as con:
        name = konzern_name(con, kid)
        n = con.execute("SELECT COUNT(*) FROM geraet WHERE konzern_id=?", (kid,)).fetchone()[0]
        if n:
            raise HTTPException(409, f"{name} hat noch {n} Lagerplätze mit Geräten. Erst diese löschen oder umbuchen.")
        im_versand = con.execute("SELECT COUNT(*) FROM einzelgeraet WHERE konzern_id=? AND status='versand'", (kid,)).fetchone()[0]
        if im_versand:
            raise HTTPException(409, f"Von {name} liegen noch {im_versand} Geräte im Versandregal. Erst dort als „Versendet“ abhaken.")
        raus = con.execute("SELECT COUNT(*) FROM einzelgeraet WHERE konzern_id=? AND status='raus' AND unterwegs_id IS NULL",
                           (kid,)).fetchone()[0]
        raus += con.execute("SELECT COALESCE(SUM(anzahl),0) FROM unterwegs WHERE konzern_id=?", (kid,)).fetchone()[0]
        if raus and not trotzdem:
            raise HTTPException(409, {"code": "ausser_haus", "stueck": raus,
                                      "fehler": f"Von {name} {'sind' if raus > 1 else 'ist'} noch {raus} Gerät{'e' if raus > 1 else ''} als „raus“ oder „unterwegs“ gemerkt."})
        con.execute("DELETE FROM einzelgeraet WHERE konzern_id=?", (kid,))
        con.execute("DELETE FROM konzern WHERE id=?", (kid,))
        (db.LOGO_ORDNER / f"k{kid}.png").unlink(missing_ok=True)
        protokoll(con, "Firma gelöscht", konzern=name)
    return {"ok": True}


# ================================================================ Regale / Raum (PIN)

class RegalDaten(BaseModel):
    name: str = Field(..., min_length=1, max_length=20)
    beschreibung: str = Field("", max_length=120)
    x: float = Field(0, ge=0)
    y: float = Field(0, ge=0)
    breite: float = Field(100, ge=20, le=2000)
    tiefe: float = Field(50, ge=10, le=500)
    hoehe: float = Field(200, ge=20, le=600)
    drehung: int = 0
    ebenen: int = Field(4, ge=1, le=20)
    faecher: int = Field(1, ge=1, le=20)
    zugang: str = "vorne"  # vorne | beidseitig
    art: str = "regal"     # regal | stellflaeche (Platz auf dem Boden, ohne Fächer)


WORT = {"regal": "Regal", "stellflaeche": "Stellfläche"}


def _stellflaeche_glatt(d: RegalDaten) -> RegalDaten:
    """Eine Stellfläche hat immer genau einen Platz und ist von allen Seiten erreichbar."""
    if d.art not in WORT:
        raise HTTPException(400, "Unbekannte Art.")
    if d.art == "stellflaeche":
        d.ebenen = d.faecher = 1
        d.zugang = "beidseitig"
    return d


class RaumDaten(BaseModel):
    breite: float = Field(..., ge=100, le=10000)
    tiefe: float = Field(..., ge=100, le=10000)


def _drehung(d: int) -> int:
    d = d % 360
    if d not in (0, 90, 180, 270):
        raise HTTPException(400, "Drehung muss 0, 90, 180 oder 270 Grad sein.")
    return d


@chef.post("/regale")
def regal_neu(d: RegalDaten) -> dict:
    d = _stellflaeche_glatt(d)
    with db.verbindung() as con:
        try:
            cur = con.execute(
                "INSERT INTO regal (name, beschreibung, x, y, breite, tiefe, hoehe, drehung, ebenen, faecher, zugang, art)"
                " VALUES (?,?,?,?,?,?,?,?,?,?,?,?)",
                (d.name.strip(), d.beschreibung.strip(), d.x, d.y, d.breite, d.tiefe, d.hoehe,
                 _drehung(d.drehung), d.ebenen, d.faecher, _zugang(d.zugang), d.art))
        except sqlite3.IntegrityError:
            raise HTTPException(409, f"Den Namen „{d.name}“ gibt es schon.")
        db.faecher_anlegen(con, cur.lastrowid, d.ebenen, d.faecher)
        protokoll(con, f"{WORT[d.art]} angelegt", nach=d.name.strip())
    return {"id": cur.lastrowid}


def _zugang(z: str) -> str:
    if z not in ("vorne", "beidseitig"):
        raise HTTPException(400, "Zugang muss „vorne“ oder „beidseitig“ sein.")
    return z


@chef.put("/regale/{rid}")
def regal_aendern(rid: int, d: RegalDaten, umlagern: bool = False, tauschen: bool = False) -> dict:
    """Regal ändern. Fallen belegte Fächer weg, wird erst nachgefragt (409, code=belegt);
    mit ?umlagern=true wandern die Geräte ins nächstgelegene verbleibende Fach.
    Ist der neue Name schon vergeben, kommt 409 (code=name_vergeben); mit ?tauschen=true
    bekommt das andere Regal den bisherigen Namen dieses Regals."""
    with db.verbindung() as con:
        alt = con.execute("SELECT * FROM regal WHERE id=?", (rid,)).fetchone()
        if not alt:
            raise HTTPException(404, "Regal nicht gefunden.")
        d.art = alt["art"]  # die Art bleibt, wie sie angelegt wurde
        d = _stellflaeche_glatt(d)
        neuer_name = d.name.strip()
        anderes = con.execute("SELECT id, name, art FROM regal WHERE name=? COLLATE NOCASE AND id<>?",
                              (neuer_name, rid)).fetchone()
        getauscht = None
        if anderes:
            if not tauschen:
                raise HTTPException(409, {
                    "code": "name_vergeben", "anderes_id": anderes["id"], "anderes_name": anderes["name"],
                    "alter_name": alt["name"],
                    "fehler": f"Den Namen „{anderes['name']}“ hat schon {'eine andere Stellfläche' if anderes['art'] == 'stellflaeche' else 'ein anderes Regal'}."})
            # Platz schaffen: das andere Regal bekommt den bisherigen Namen dieses Regals
            con.execute("UPDATE regal SET name=? WHERE id=?", (f"~tausch{rid}", anderes["id"]))
            getauscht = {"id": anderes["id"], "name": alt["name"], "vorher": anderes["name"]}
        belegt = con.execute(
            "SELECT g.id, g.konzern_id, g.name, g.anzahl, g.notiz, f.ebene, f.spalte"
            " FROM fach f JOIN geraet g ON g.fach_id = f.id"
            " WHERE f.regal_id=? AND (f.ebene > ? OR f.spalte > ?)", (rid, d.ebenen, d.faecher)).fetchall()
        if belegt and not umlagern:
            faecher = sorted({f"F{r['ebene']}" + (f"-A{r['spalte']}" if alt["faecher"] > 1 else "") for r in belegt})
            raise HTTPException(409, {
                "code": "belegt", "stueck": sum(r["anzahl"] for r in belegt), "plaetze": len(belegt),
                "fehler": f"In den Fächern, die wegfallen würden ({', '.join(faecher[:6])}{' …' if len(faecher) > 6 else ''}), "
                          f"liegen noch {sum(r['anzahl'] for r in belegt)} Geräte."})
        try:
            con.execute(
                "UPDATE regal SET name=?, beschreibung=?, x=?, y=?, breite=?, tiefe=?, hoehe=?, drehung=?,"
                " ebenen=?, faecher=?, zugang=? WHERE id=?",
                (d.name.strip(), d.beschreibung.strip(), d.x, d.y, d.breite, d.tiefe, d.hoehe,
                 _drehung(d.drehung), d.ebenen, d.faecher, _zugang(d.zugang), rid))
        except sqlite3.IntegrityError:
            raise HTTPException(409, f"Den Namen „{d.name}“ gibt es schon.")
        db.faecher_anlegen(con, rid, d.ebenen, d.faecher)
        # Geräte aus wegfallenden Fächern ins nächstgelegene Fach (oberste bzw. rechteste verbleibende Stelle)
        for g in belegt:
            e, s_ = min(g["ebene"], d.ebenen), min(g["spalte"], d.faecher)
            ziel = con.execute("SELECT id FROM fach WHERE regal_id=? AND ebene=? AND spalte=?", (rid, e, s_)).fetchone()[0]
            con.execute("DELETE FROM geraet WHERE id=?", (g["id"],))
            zusammenfuehren(con, g["konzern_id"], ziel, g["name"], g["anzahl"], g["notiz"])
            protokoll(con, "Umgelagert", g["name"], konzern_name(con, g["konzern_id"]),
                      von=f"{alt['name']}-F{g['ebene']}-A{g['spalte']}", nach=f"{d.name.strip()}-F{e}-A{s_}",
                      anzahl=g["anzahl"], person="Regal verkleinert")
        # Seriennummern (Lager und Versand) ziehen in dasselbe Fach um wie ihre Geräte
        for f in con.execute("SELECT id, ebene, spalte FROM fach WHERE regal_id=? AND (ebene > ? OR spalte > ?)",
                             (rid, d.ebenen, d.faecher)).fetchall():
            ziel = con.execute("SELECT id FROM fach WHERE regal_id=? AND ebene=? AND spalte=?",
                               (rid, min(f["ebene"], d.ebenen), min(f["spalte"], d.faecher))).fetchone()[0]
            con.execute("UPDATE einzelgeraet SET fach_id=? WHERE fach_id=?", (ziel, f["id"]))
            con.execute("UPDATE einzelgeraet SET letzter_fach=? WHERE letzter_fach=?", (ziel, f["id"]))
        con.execute("DELETE FROM fach WHERE regal_id=? AND (ebene > ? OR spalte > ?)", (rid, d.ebenen, d.faecher))
        if getauscht:
            con.execute("UPDATE regal SET name=? WHERE id=?", (getauscht["name"], getauscht["id"]))
            protokoll(con, "Regalnamen getauscht", von=f"{alt['name']} ↔ {getauscht['vorher']}",
                      nach=f"{neuer_name} / {getauscht['name']}")
        if (alt["ebenen"], alt["faecher"], alt["name"]) != (d.ebenen, d.faecher, d.name.strip()) and not getauscht:
            if d.art == "stellflaeche":
                protokoll(con, "Stellfläche umbenannt", von=alt["name"], nach=d.name.strip())
            else:
                protokoll(con, "Regal geändert", von=f"{alt['name']}: {alt['ebenen']} Fächer × {alt['faecher']} Abschnitte",
                          nach=f"{d.name.strip()}: {d.ebenen} Fächer × {d.faecher} Abschnitte")
    return {"ok": True, "umgelagert": len(belegt), "getauscht": getauscht}


class RegalNamen(BaseModel):
    namen: Dict[int, str]  # Regal-ID -> neuer Name


@chef.post("/regale/namen")
def regal_namen(d: RegalNamen) -> dict:
    """Mehrere Regale auf einmal umbenennen (z. B. neu nummerieren). Namen dürfen dabei
    untereinander die Plätze tauschen; am Ende muss jeder Name eindeutig sein."""
    neu = {int(k): v.strip() for k, v in d.namen.items()}
    if any(not v or len(v) > 20 for v in neu.values()):
        raise HTTPException(400, "Jeder Regalname muss 1 bis 20 Zeichen haben.")
    if len({v.lower() for v in neu.values()}) != len(neu):
        raise HTTPException(400, "Ein Name kommt doppelt vor.")
    with db.verbindung() as con:
        alt = {r["id"]: r["name"] for r in con.execute("SELECT id, name FROM regal")}
        fehlt = [k for k in neu if k not in alt]
        if fehlt:
            raise HTTPException(404, "Regal nicht gefunden.")
        for rid in neu:  # erst Platzhalter, damit Namen die Plätze tauschen können
            con.execute("UPDATE regal SET name=? WHERE id=?", (f"~umbenennen{rid}", rid))
        try:
            for rid, name in neu.items():
                con.execute("UPDATE regal SET name=? WHERE id=?", (name, rid))
        except sqlite3.IntegrityError:
            raise HTTPException(409, "Mindestens ein Name gehört schon einem anderen Regal, das nicht mit umbenannt wird.")
        geaendert = [f"{alt[k]}→{v}" for k, v in neu.items() if alt[k] != v]
        if geaendert:
            protokoll(con, "Regale umbenannt", von=f"{len(geaendert)} Regale", nach=", ".join(geaendert)[:500])
    return {"ok": True, "alt": {k: alt[k] for k in neu}, "geaendert": len(geaendert)}


@chef.delete("/regale/{rid}")
def regal_loeschen(rid: int, mit_inhalt: bool = False) -> dict:
    """Regal löschen. Liegen Geräte darin, wird erst nachgefragt (409, code=belegt);
    mit ?mit_inhalt=true werden die Geräte mitgelöscht (vorher automatisches Backup)."""
    with db.verbindung() as con:
        r = con.execute("SELECT name, art, faecher FROM regal WHERE id=?", (rid,)).fetchone()
        if not r:
            raise HTTPException(404, "Regal nicht gefunden.")
        im_versand = con.execute("SELECT COUNT(*) FROM einzelgeraet e JOIN fach f ON f.id=e.fach_id "
                                 "WHERE f.regal_id=? AND e.status='versand'", (rid,)).fetchone()[0]
        if im_versand:
            raise HTTPException(409, f"{'Auf Stellfläche' if r[1] == 'stellflaeche' else 'In Regal'} {r[0]} warten noch {im_versand} Geräte auf den Versand. Erst unter "
                                     "Verwaltung → Versand als „Versendet“ abhaken.")
        inhalt = con.execute(
            "SELECT g.id, g.name, g.anzahl, k.name AS konzern, f.ebene, f.spalte FROM geraet g"
            " JOIN fach f ON f.id=g.fach_id JOIN konzern k ON k.id=g.konzern_id WHERE f.regal_id=?", (rid,)).fetchall()
        if inhalt and not mit_inhalt:
            raise HTTPException(409, {
                "code": "belegt", "stueck": sum(g["anzahl"] for g in inhalt), "plaetze": len(inhalt),
                "fehler": f"{'Auf Stellfläche' if r[1] == 'stellflaeche' else 'In Regal'} {r[0]} liegen noch {sum(g['anzahl'] for g in inhalt)} Geräte."})
    if inhalt:
        from .daten_io import backup_erstellen
        backup_erstellen("vor-loeschen")
    with db.verbindung() as con:
        for g in inhalt:
            protokoll(con, "Gelöscht", g["name"], g["konzern"], von=db.platz_kurz(r["art"], r["name"], g["ebene"], g["spalte"], r["faecher"]),
                      anzahl=g["anzahl"], person=f"mit {WORT[r['art']]} gelöscht")
        papierkorb = _regal_sichern(con, rid)
        con.execute("DELETE FROM geraet WHERE fach_id IN (SELECT id FROM fach WHERE regal_id=?)", (rid,))
        con.execute("DELETE FROM einzelgeraet WHERE status='lager' AND fach_id IN (SELECT id FROM fach WHERE regal_id=?)", (rid,))
        con.execute("DELETE FROM einstellung WHERE schluessel='versand_regal' AND wert=?", (str(rid),))
        con.execute("DELETE FROM regal WHERE id=?", (rid,))
        protokoll(con, f"{WORT[r['art']]} gelöscht", von=r[0])
    return {"ok": True, "papierkorb": papierkorb}


def _regal_sichern(con: sqlite3.Connection, rid: int) -> dict:
    """Alles, was zum Wiederherstellen eines Regals nötig ist (für „Rückgängig“)."""
    return {
        "regal": dict(con.execute("SELECT * FROM regal WHERE id=?", (rid,)).fetchone()),
        "faecher": [dict(f) for f in con.execute("SELECT * FROM fach WHERE regal_id=?", (rid,))],
        "geraete": [dict(g) for g in con.execute(
            "SELECT g.*, k.name AS konzern, k.farbe AS konzern_farbe FROM geraet g JOIN fach f ON f.id=g.fach_id"
            " JOIN konzern k ON k.id=g.konzern_id WHERE f.regal_id=?", (rid,))],
        "einzel": [dict(e) for e in con.execute(
            "SELECT e.seriennummer, e.name, e.fach_id, k.name AS konzern FROM einzelgeraet e JOIN fach f ON f.id=e.fach_id"
            " JOIN konzern k ON k.id=e.konzern_id WHERE e.status='lager' AND f.regal_id=?", (rid,))],
        "versandregal": bool(con.execute("SELECT 1 FROM einstellung WHERE schluessel='versand_regal' AND wert=?", (str(rid),)).fetchone()),
    }


class Wiederherstellen(BaseModel):
    regale: List[dict] = []
    elemente: List[dict] = []


REGAL_SPALTEN = ("name", "beschreibung", "x", "y", "breite", "tiefe", "hoehe", "drehung", "ebenen", "faecher", "zugang", "art")
ELEMENT_SPALTEN = ("typ", "bezeichnung", "wand", "pos", "x", "y", "breite", "tiefe", "hoehe", "drehung", "anschlag", "oeffnet")


def _frei(con: sqlite3.Connection, tabelle: str, id_) -> bool:
    return isinstance(id_, int) and con.execute(f"SELECT 1 FROM {tabelle} WHERE id=?", (id_,)).fetchone() is None


@chef.post("/wiederherstellen")
def wiederherstellen(d: Wiederherstellen) -> dict:
    """Gelöschte Regale (mit Fächern und Geräten) und Raumelemente zurückholen – möglichst mit
    den alten IDs, damit Etiketten und Rückgängig-Schritte weiter passen."""
    ids = {"regale": [], "elemente": []}
    with db.verbindung() as con:
        for p in d.regale:
            r = {"art": "regal", **(p.get("regal") or {})}
            if con.execute("SELECT 1 FROM regal WHERE name=? COLLATE NOCASE", (r.get("name"),)).fetchone():
                raise HTTPException(409, f"Den Namen „{r.get('name')}“ gibt es inzwischen wieder. "
                                         "Bitte das erst umbenennen, dann noch einmal „Rückgängig“.")
            werte = [r.get(s) for s in REGAL_SPALTEN]
            if _frei(con, "regal", r.get("id")):
                cur = con.execute(f"INSERT INTO regal (id, {', '.join(REGAL_SPALTEN)}) VALUES (?{', ?' * len(REGAL_SPALTEN)})",
                                  [r["id"], *werte])
            else:
                cur = con.execute(f"INSERT INTO regal ({', '.join(REGAL_SPALTEN)}) VALUES ({', '.join('?' * len(REGAL_SPALTEN))})", werte)
            rid = cur.lastrowid
            fach_neu = {}
            for f in p.get("faecher", []):
                if _frei(con, "fach", f.get("id")):
                    c = con.execute("INSERT INTO fach (id, regal_id, ebene, spalte) VALUES (?,?,?,?)",
                                    (f["id"], rid, f["ebene"], f["spalte"]))
                else:
                    c = con.execute("INSERT INTO fach (regal_id, ebene, spalte) VALUES (?,?,?)", (rid, f["ebene"], f["spalte"]))
                fach_neu[f.get("id")] = c.lastrowid
            db.faecher_anlegen(con, rid, r["ebenen"], r["faecher"])
            for g in p.get("geraete", []):
                k = con.execute("SELECT id FROM konzern WHERE name=? COLLATE NOCASE", (g.get("konzern"),)).fetchone()
                kid = k[0] if k else con.execute("INSERT INTO konzern (name, farbe) VALUES (?,?)",
                                                 (g.get("konzern"), g.get("konzern_farbe") or "#64748b")).lastrowid
                fid = fach_neu.get(g.get("fach_id"))
                if fid is None:
                    continue
                con.execute("INSERT INTO geraet (konzern_id, fach_id, name, anzahl, notiz) VALUES (?,?,?,?,?)",
                            (kid, fid, g["name"], g["anzahl"], g.get("notiz") or ""))
                protokoll(con, "Wiederhergestellt", g["name"], g.get("konzern") or "", nach=r["name"], anzahl=g["anzahl"],
                          person="Rückgängig")
            for e in p.get("einzel", []):
                k = con.execute("SELECT id FROM konzern WHERE name=? COLLATE NOCASE", (e.get("konzern"),)).fetchone()
                if k and fach_neu.get(e.get("fach_id")):
                    con.execute("INSERT OR IGNORE INTO einzelgeraet (seriennummer, konzern_id, name, status, fach_id) VALUES (?,?,?,'lager',?)",
                                (e["seriennummer"], k[0], e["name"], fach_neu[e["fach_id"]]))
            if p.get("versandregal"):
                con.execute("INSERT OR REPLACE INTO einstellung(schluessel, wert) VALUES('versand_regal', ?)", (str(rid),))
            protokoll(con, f"{WORT.get(r['art'], 'Regal')} wiederhergestellt", nach=r["name"])
            ids["regale"].append(rid)
        for e in d.elemente:
            werte = [e.get(s) for s in ELEMENT_SPALTEN]
            spalten = ", ".join(ELEMENT_SPALTEN)
            if _frei(con, "element", e.get("id")):
                cur = con.execute(f"INSERT INTO element (id, {spalten}) VALUES (?{', ?' * len(ELEMENT_SPALTEN)})", [e["id"], *werte])
            else:
                cur = con.execute(f"INSERT INTO element ({spalten}) VALUES ({', '.join('?' * len(ELEMENT_SPALTEN))})", werte)
            protokoll(con, "Element wiederhergestellt", nach=e.get("bezeichnung") or ELEMENT_TYPEN.get(e.get("typ"), ""))
            ids["elemente"].append(cur.lastrowid)
    return {"ok": True, **ids}


class Zuruecksetzen(BaseModel):
    was: str  # geraete | alles


@chef.post("/zuruecksetzen")
def zuruecksetzen(d: Zuruecksetzen) -> dict:
    """Neu beginnen (z. B. Demodaten entfernen). Vorher wird immer ein Backup angelegt."""
    if d.was not in ("geraete", "alles"):
        raise HTTPException(400, "Unbekannte Auswahl.")
    from .daten_io import backup_erstellen
    sicherung = backup_erstellen("vor-neuanfang")
    with db.verbindung() as con:
        con.execute("DELETE FROM geraet")
        con.execute("DELETE FROM einzelgeraet")
        con.execute("DELETE FROM unterwegs")
        if d.was == "alles":
            con.execute("DELETE FROM artikel")
            con.execute("DELETE FROM fach")
            con.execute("DELETE FROM regal")
            con.execute("DELETE FROM element")
            con.execute("DELETE FROM konzern")
            con.execute("DELETE FROM verlauf")
            con.execute("DELETE FROM einstellung WHERE schluessel IN ('start_tuer', 'versand_regal', 'einraeumen', 'namen_ab')")
        protokoll(con, "Neu begonnen", nach="alle Geräte gelöscht" if d.was == "geraete" else "komplettes Lager gelöscht",
                  von=f"Sicherung: {sicherung.name}")
    return {"ok": True, "sicherung": sicherung.name}


class StartTuer(BaseModel):
    id: Optional[int] = None


@chef.put("/start-tuer")
def start_tuer(d: StartTuer) -> dict:
    """Welche Tür ist der Startpunkt für die Wegbeschreibung?"""
    with db.verbindung() as con:
        if d.id is None:
            con.execute("DELETE FROM einstellung WHERE schluessel='start_tuer'")
        else:
            if not con.execute("SELECT 1 FROM element WHERE id=? AND typ='tuer'", (d.id,)).fetchone():
                raise HTTPException(404, "Tür nicht gefunden.")
            _setzen(con, "start_tuer", str(d.id))
    return {"ok": True}


@chef.put("/raum")
def raum_aendern(d: RaumDaten) -> dict:
    with db.verbindung() as con:
        for r in con.execute("SELECT * FROM regal"):
            w, h = _grundriss(r)
            if r["x"] + w > d.breite + 0.5 or r["y"] + h > d.tiefe + 0.5:
                raise HTTPException(409, f"{r['name']} stünde dann außerhalb des Raums. Bitte erst verschieben.")
        for e in con.execute("SELECT * FROM element"):
            name = e["bezeichnung"] or ELEMENT_TYPEN.get(e["typ"], e["typ"])
            if e["typ"] in WAND_TYPEN:
                laenge = d.breite if e["wand"] in ("vorne", "hinten") else d.tiefe
                if e["pos"] + e["breite"] > laenge + 0.5:
                    raise HTTPException(409, f"{name} passt dann nicht mehr in die Wand. Bitte erst verschieben.")
            else:
                w, h = _grundriss(e)
                if e["x"] + w > d.breite + 0.5 or e["y"] + h > d.tiefe + 0.5:
                    raise HTTPException(409, f"{name} stünde dann außerhalb des Raums. Bitte erst verschieben.")
        _setzen(con, "raum_breite", str(d.breite))
        _setzen(con, "raum_tiefe", str(d.tiefe))
    return {"ok": True}


# ================================================================ Raumelemente (PIN)

ELEMENT_TYPEN = {
    "tuer": "Tür", "fenster": "Fenster", "werkbank": "Werkbank", "computer": "Computer", "regal_eigen": "Regal (Eigenbedarf)",
    "schrank": "Schrank", "tisch": "Tisch", "saeule": "Säule", "sonstiges": "Hindernis",
}
WAND_TYPEN = {"tuer", "fenster"}
WAENDE = ("vorne", "hinten", "links", "rechts")


def _grundriss(r) -> tuple:
    quer = r["drehung"] in (90, 270)
    return (r["tiefe"], r["breite"]) if quer else (r["breite"], r["tiefe"])


class ElementDaten(BaseModel):
    typ: str
    bezeichnung: str = Field("", max_length=60)
    wand: str = ""
    pos: float = Field(0, ge=0)
    x: float = Field(0, ge=0)
    y: float = Field(0, ge=0)
    breite: float = Field(100, ge=10, le=5000)
    tiefe: float = Field(50, ge=5, le=5000)
    hoehe: float = Field(100, ge=5, le=1000)
    drehung: int = 0
    anschlag: str = "links"  # Türen: Scharnier links/rechts – vom Raum aus auf die Wand geschaut
    oeffnet: str = "innen"   # Türen: öffnet nach innen (in den Raum) oder außen


def _element_pruefen(con: sqlite3.Connection, d: ElementDaten) -> dict:
    if d.typ not in ELEMENT_TYPEN:
        raise HTTPException(400, "Unbekannte Art von Element.")
    raum = {r[0]: float(r[1]) for r in con.execute(
        "SELECT schluessel, wert FROM einstellung WHERE schluessel IN ('raum_breite','raum_tiefe')")}
    rb, rt = raum.get("raum_breite", 800), raum.get("raum_tiefe", 600)
    werte = d.model_dump()
    werte["bezeichnung"] = d.bezeichnung.strip()
    werte["drehung"] = _drehung(d.drehung)
    if d.anschlag not in ("links", "rechts") or d.oeffnet not in ("innen", "aussen"):
        raise HTTPException(400, "Türanschlag muss links/rechts sein, Öffnungsrichtung innen/außen.")
    if d.typ in WAND_TYPEN:
        if d.wand not in WAENDE:
            raise HTTPException(400, "Bitte eine Wand wählen.")
        laenge = rb if d.wand in ("vorne", "hinten") else rt
        if d.pos + d.breite > laenge + 0.5:
            raise HTTPException(400, f"Das passt nicht in die Wand ({laenge:.0f} cm lang).")
    else:
        werte["wand"] = ""
        w, h = _grundriss(werte)
        if d.x + w > rb + 0.5 or d.y + h > rt + 0.5:
            raise HTTPException(400, "Das Element ragt aus dem Raum heraus.")
    return werte


@chef.post("/elemente")
def element_neu(d: ElementDaten) -> dict:
    with db.verbindung() as con:
        w = _element_pruefen(con, d)
        cur = con.execute(
            "INSERT INTO element (typ, bezeichnung, wand, pos, x, y, breite, tiefe, hoehe, drehung, anschlag, oeffnet)"
            " VALUES (:typ, :bezeichnung, :wand, :pos, :x, :y, :breite, :tiefe, :hoehe, :drehung, :anschlag, :oeffnet)", w)
        protokoll(con, "Element angelegt", nach=w["bezeichnung"] or ELEMENT_TYPEN[d.typ])
    return {"id": cur.lastrowid}


@chef.put("/elemente/{eid}")
def element_aendern(eid: int, d: ElementDaten) -> dict:
    with db.verbindung() as con:
        if not con.execute("SELECT 1 FROM element WHERE id=?", (eid,)).fetchone():
            raise HTTPException(404, "Element nicht gefunden.")
        w = _element_pruefen(con, d)
        con.execute(
            "UPDATE element SET typ=:typ, bezeichnung=:bezeichnung, wand=:wand, pos=:pos, x=:x, y=:y,"
            " breite=:breite, tiefe=:tiefe, hoehe=:hoehe, drehung=:drehung, anschlag=:anschlag, oeffnet=:oeffnet"
            " WHERE id=:id", {**w, "id": eid})
    return {"ok": True}


@chef.delete("/elemente/{eid}")
def element_loeschen(eid: int) -> dict:
    with db.verbindung() as con:
        e = con.execute("SELECT typ, bezeichnung FROM element WHERE id=?", (eid,)).fetchone()
        if not e:
            raise HTTPException(404, "Element nicht gefunden.")
        papierkorb = dict(con.execute("SELECT * FROM element WHERE id=?", (eid,)).fetchone())
        con.execute("DELETE FROM element WHERE id=?", (eid,))
        protokoll(con, "Element gelöscht", von=e["bezeichnung"] or ELEMENT_TYPEN.get(e["typ"], e["typ"]))
    return {"ok": True, "papierkorb": papierkorb}


# ================================================================ Verlauf (PIN)

DATUM = r"^\d{4}-\d{2}-\d{2}$"


def verlauf_abfrage(con: sqlite3.Connection, q: str = "", von: str = "", bis: str = "", grenze: Optional[int] = 300) -> list:
    """Verlauf gefiltert nach Suchwort und Zeitraum (von/bis als JJJJ-MM-TT, beide einschließlich)."""
    sql, args = "SELECT * FROM verlauf WHERE 1=1", []
    if q.strip():
        muster = f"%{q.strip()}%"
        sql += " AND (geraet LIKE ? OR konzern LIKE ? OR person LIKE ? OR aktion LIKE ? OR von LIKE ? OR nach LIKE ?)"
        args += [muster] * 6
    if re.match(DATUM, von or ""):
        sql += " AND date(zeit) >= ?"; args.append(von)
    if re.match(DATUM, bis or ""):
        sql += " AND date(zeit) <= ?"; args.append(bis)
    sql += " ORDER BY id DESC"
    if grenze:
        sql += " LIMIT ?"; args.append(min(grenze, 5000))
    return [dict(r) for r in con.execute(sql, args)]


@admin.get("/verlauf")
def verlauf(grenze: int = 300, q: str = "", von: str = "", bis: str = "") -> list:
    with db.verbindung() as con:
        return verlauf_abfrage(con, q, von, bis, grenze)


@admin.get("/verlauf/excel")
def verlauf_excel(q: str = "", von: str = "", bis: str = ""):
    """Verlauf (mit denselben Filtern wie in der Ansicht) als Excel-Datei."""
    import datetime
    import io

    from fastapi.responses import Response
    from openpyxl import Workbook
    from openpyxl.styles import Font, PatternFill
    from openpyxl.utils import get_column_letter

    with db.verbindung() as con:
        zeilen = verlauf_abfrage(con, q, von, bis, grenze=None)
    wb = Workbook()
    ws = wb.active
    ws.title = "Verlauf"
    kopf = ["Datum", "Uhrzeit", "Aktion", "Gerät", "Firma", "Anzahl", "Von", "Nach", "Wer"]
    ws.append(kopf)
    for z in zeilen:
        datum, _, uhr = (z["zeit"] or "").partition(" ")
        try:
            datum = datetime.date.fromisoformat(datum)
        except ValueError:
            pass
        ws.append([datum, uhr[:5], z["aktion"], z["geraet"], z["konzern"], z["anzahl"], z["von"], z["nach"], z["person"]])
    for zelle in ws[1]:
        zelle.font = Font(bold=True)
        zelle.fill = PatternFill("solid", fgColor="E4E4E7")
    for zeile in ws.iter_rows(min_row=2, max_col=1):
        zeile[0].number_format = "DD.MM.YYYY"
    for i, breite in enumerate([12, 8, 22, 42, 14, 8, 28, 28, 18], start=1):
        ws.column_dimensions[get_column_letter(i)].width = breite
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = ws.dimensions
    puffer = io.BytesIO()
    wb.save(puffer)
    name = f"Verlauf_{datetime.date.today():%Y-%m-%d}.xlsx"
    return Response(puffer.getvalue(), media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                    headers={"Content-Disposition": f'attachment; filename="{name}"'})


class VerlaufLoeschen(BaseModel):
    bis: Optional[str] = None  # JJJJ-MM-TT: alles bis einschließlich diesem Tag; None = alles


@chef.post("/verlauf/loeschen")
def verlauf_loeschen(d: VerlaufLoeschen) -> dict:
    """Verlauf löschen (ganz oder alles bis zu einem Datum). Vorher wird automatisch gesichert."""
    if d.bis is not None and not re.match(DATUM, d.bis):
        raise HTTPException(400, "Ungültiges Datum.")
    from .daten_io import backup_erstellen
    sicherung = backup_erstellen("vor-verlauf-loeschen")
    with db.verbindung() as con:
        if d.bis:
            n = con.execute("DELETE FROM verlauf WHERE date(zeit) <= ?", (d.bis,)).rowcount
        else:
            n = con.execute("DELETE FROM verlauf").rowcount
        protokoll(con, "Verlauf gelöscht", von=f"{n} Einträge" + (f" bis {d.bis}" if d.bis else " (alles)"),
                  nach=f"Sicherung: {sicherung.name}")
    return {"ok": True, "geloescht": n, "sicherung": sicherung.name}


router.include_router(admin)
router.include_router(chef)
