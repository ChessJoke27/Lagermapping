"""Artikel-Stammdaten und alles rund ums schnelle Finden und Zurückbringen.

- Artikel: Beschreibung („Was ist das?“), Bereich, Codes (Barcode/Artikel-/Seriennummer),
  Mindest- und Sollbestand, Piktogramm, Foto – alles freiwillig.
- Code-Suche für Barcode-Scanner (Gerätecodes und QR-Codes auf Fachetiketten).
- Unterwegs: mitgenommen mit möglicher Rückgabe.
- Platzvorschläge beim Einlagern, Nachbestell-Liste, Inventur.
- Abgleich mit der Bestandsliste aus Business Central (mITs-Export).
"""
from __future__ import annotations

import base64
import io
import re
import secrets
import sqlite3
from pathlib import Path
from typing import Dict, List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Request
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field

from . import db, einzeln
from .einzeln import code_norm, codes_liste, codes_pruefen
from .verwaltung import (angemeldet, artikel_sichern, fach_kurz, konzern_name, nur_chef, protokoll,
                         zusammenfuehren)

offen = APIRouter()
admin = APIRouter(prefix="/api/admin", dependencies=[Depends(angemeldet)])
chef = APIRouter(prefix="/api/admin", dependencies=[Depends(nur_chef)])

BILD_GROESSE_MAX = 3 * 1024 * 1024


# ================================================================ Hilfen

def _artikel_dict(r: sqlite3.Row, bestand: Optional[int] = None) -> dict:
    d = {k: r[k] for k in ("id", "konzern_id", "name", "beschreibung", "bereich", "codes",
                           "mindestbestand", "sollbestand", "piktogramm", "bild")}
    if "konzern_name" in r.keys():
        d["konzern"] = {"id": r["konzern_id"], "name": r["konzern_name"], "farbe": r["konzern_farbe"]}
    if bestand is not None:
        d["bestand"] = bestand
    elif "bestand" in r.keys():
        d["bestand"] = r["bestand"]
    return d


ARTIKEL_SQL = """
    SELECT a.*, k.name AS konzern_name, k.farbe AS konzern_farbe,
           COALESCE((SELECT SUM(g.anzahl) FROM geraet g WHERE g.konzern_id = a.konzern_id AND g.name = a.name), 0) AS bestand
    FROM artikel a JOIN konzern k ON k.id = a.konzern_id
"""


def _artikel(con: sqlite3.Connection, aid: int) -> sqlite3.Row:
    r = con.execute(ARTIKEL_SQL + " WHERE a.id = ?", (aid,)).fetchone()
    if not r:
        raise HTTPException(404, "Artikel nicht gefunden.")
    return r


def _faecher_des_artikels(con: sqlite3.Connection, konzern_id: int, name: str) -> List[dict]:
    rows = con.execute(
        "SELECT g.id, g.anzahl, g.fach_id FROM geraet g WHERE g.konzern_id=? AND g.name=? COLLATE NOCASE AND g.anzahl>0",
        (konzern_id, name)).fetchall()
    return [{"geraet_id": r["id"], "anzahl": r["anzahl"], "fach_id": r["fach_id"], "fach": fach_kurz(con, r["fach_id"])}
            for r in rows]


# ================================================================ Lesen (ohne PIN)

@offen.get("/api/artikel/{aid}")
def artikel_lesen(aid: int) -> dict:
    with db.verbindung() as con:
        r = _artikel(con, aid)
        return dict(_artikel_dict(r), faecher=_faecher_des_artikels(con, r["konzern_id"], r["name"]))


@offen.get("/api/bilder/{datei}")
def bild(datei: str) -> FileResponse:
    if not re.fullmatch(r"[a-z0-9_\-]+\.jpg", datei):
        raise HTTPException(404, "Bild nicht gefunden.")
    pfad = db.BILDER_ORDNER / datei
    if not pfad.is_file():
        raise HTTPException(404, "Bild nicht gefunden.")
    return FileResponse(pfad, headers={"Cache-Control": "max-age=31536000, immutable"})


FACH_CODE = re.compile(r"(?:LAGER-F|[#/?&]fach[=/])(\d+)", re.IGNORECASE)


@offen.get("/api/code")
def code_suchen(c: str = Query(..., min_length=1, max_length=300)) -> dict:
    """Was steckt hinter einem gescannten Code? Fachetikett, Gerätecode oder unbekannt."""
    roh = c.strip()
    m = FACH_CODE.search(roh)
    with db.verbindung() as con:
        if m:
            f = con.execute("SELECT id FROM fach WHERE id=?", (int(m.group(1)),)).fetchone()
            if f:
                return {"typ": "fach", "fach_id": f["id"], "fach": fach_kurz(con, f["id"])}
        code = code_norm(roh)
        treffer = []
        for r in con.execute(ARTIKEL_SQL + " WHERE a.codes <> ''"):
            if code in codes_liste(r["codes"]):
                treffer.append(_artikel_dict(r))
        if not treffer:  # notfalls exakter Gerätename (manche Etiketten tragen den Namen)
            for r in con.execute(ARTIKEL_SQL + " WHERE a.name = ?", (roh,)):
                treffer.append(_artikel_dict(r))
        einzel = []
        if not treffer:  # Seriennummer? (Teilenummern gehen vor)
            for e in con.execute("SELECT e.*, k.name AS konzern_name, g.id AS geraet_id FROM einzelgeraet e JOIN konzern k ON k.id=e.konzern_id "
                                 "LEFT JOIN geraet g ON g.konzern_id=e.konzern_id AND g.name=e.name COLLATE NOCASE AND g.fach_id=e.fach_id "
                                 "AND e.status='lager' WHERE e.seriennummer=? ORDER BY e.status<>'lager', e.name", (einzeln.sn_norm(roh),)):
                einzel.append({"id": e["id"], "seriennummer": e["seriennummer"], "name": e["name"], "konzern": e["konzern_name"],
                               "status": e["status"], "geraet_id": e["geraet_id"]})
    if treffer:
        return {"typ": "artikel", "code": code, "artikel": treffer}
    if einzel:
        return {"typ": "seriennummer", "code": roh, "geraete": einzel}
    return {"typ": "unbekannt", "code": code_norm(roh)}


@offen.get("/api/platz")
def platz(konzern_id: int, name: str = "", bereich: str = "") -> list:
    """Vorschläge für das Einlagern: wo liegt es schon, wo liegt Ähnliches, wo ist frei."""
    with db.verbindung() as con:
        if not bereich and name:
            r = con.execute("SELECT bereich FROM artikel WHERE konzern_id=? AND name=?", (konzern_id, name)).fetchone()
            bereich = r[0] if r else ""
        belegung = {r["fach_id"]: r["n"] for r in con.execute(
            "SELECT fach_id, COUNT(*) AS n FROM geraet WHERE anzahl>0 GROUP BY fach_id")}
        vorschlaege: Dict[int, dict] = {}

        def dazu(fid: int, grund: str, rang: int) -> None:
            if fid not in vorschlaege or vorschlaege[fid]["rang"] > rang:
                vorschlaege[fid] = {"fach_id": fid, "fach": fach_kurz(con, fid), "grund": grund, "rang": rang,
                                    "eintraege": belegung.get(fid, 0)}

        for r in con.execute("SELECT fach_id FROM geraet WHERE konzern_id=? AND name=? COLLATE NOCASE AND anzahl>0",
                             (konzern_id, name)):
            dazu(r[0], "liegt hier schon", 0)
        if bereich:
            for r in con.execute(
                    "SELECT g.fach_id, COUNT(*) AS n FROM geraet g JOIN artikel a ON a.konzern_id=g.konzern_id AND a.name=g.name "
                    "WHERE g.konzern_id=? AND a.bereich=? AND g.anzahl>0 GROUP BY g.fach_id ORDER BY n DESC LIMIT 4",
                    (konzern_id, bereich)):
                dazu(r[0], f"hier liegt {bereich} von derselben Firma", 1)
        for r in con.execute("SELECT fach_id, COUNT(*) AS n FROM geraet WHERE konzern_id=? AND anzahl>0 "
                             "GROUP BY fach_id ORDER BY n DESC LIMIT 3", (konzern_id,)):
            dazu(r[0], "Fach dieser Firma", 2)
        for r in con.execute("SELECT f.id FROM fach f JOIN regal r ON r.id=f.regal_id WHERE r.art='regal' AND f.id NOT IN "
                             "(SELECT fach_id FROM geraet WHERE anzahl>0) ORDER BY r.name, f.ebene LIMIT 3"):
            dazu(r[0], "noch nichts drin", 3)
    return sorted(vorschlaege.values(), key=lambda v: (v["rang"], v["eintraege"]))[:6]


# ================================================================ Firmen-Logos (liegen in daten/logos – gehören zum Lager, nicht zum Programm)

def logo_zuschneiden(pfad) -> None:
    """Leere oder einfarbige Ränder entfernen, damit alle Logos gleich groß wirken."""
    try:
        from PIL import Image, ImageChops
        bild = Image.open(pfad).convert("RGBA")
        rahmen = bild.getchannel("A").point(lambda a: 255 if a > 16 else 0).getbbox()
        if rahmen == (0, 0, *bild.size):  # kein transparenter Rand → einfarbigen Rand (z. B. weiß) suchen
            ecke = Image.new("RGBA", bild.size, bild.getpixel((0, 0)))
            rahmen = ImageChops.difference(bild, ecke).convert("L").point(lambda v: 255 if v > 24 else 0).getbbox()
        if rahmen and rahmen != (0, 0, *bild.size):
            bild.crop(rahmen).save(pfad)
    except Exception as e:  # Pillow fehlt o. Ä. – dann bleibt das Logo, wie es ist
        print("Logo nicht zugeschnitten:", e)


def logo_vorlagen_uebernehmen() -> None:
    """Mitgelieferte Logos (Ordner backend/vorlagen/logos, Dateiname = Firmenname klein) für Firmen ohne Logo setzen.
    Jede Vorlage wird nur einmal übernommen – ein später entferntes Logo kommt also nicht wieder."""
    ordner = Path(__file__).resolve().parent / "vorlagen" / "logos"  # liegt in backend/, damit es jedes Update mitbringt
    if not ordner.is_dir():
        return
    import json
    import shutil
    with db.verbindung() as con:
        r = con.execute("SELECT wert FROM einstellung WHERE schluessel='logo_vorlagen'").fetchone()
        erledigt = set(json.loads(r["wert"])) if r else set()
        for k in con.execute("SELECT id, name FROM konzern").fetchall():
            vorlage = ordner / (re.sub(r"[^a-z0-9äöüß]", "", k["name"].lower()) + ".png")  # „flex|pos“ → flexpos.png
            ziel = db.LOGO_ORDNER / f"k{k['id']}.png"
            if vorlage.is_file() and vorlage.name not in erledigt:
                if not ziel.exists():
                    db.LOGO_ORDNER.mkdir(parents=True, exist_ok=True)
                    shutil.copyfile(vorlage, ziel)
                erledigt.add(vorlage.name)
        con.execute("INSERT OR REPLACE INTO einstellung(schluessel, wert) VALUES('logo_vorlagen', ?)",
                    (json.dumps(sorted(erledigt)),))


def logos_zuschneiden() -> None:
    logo_vorlagen_uebernehmen()
    if db.LOGO_ORDNER.is_dir():
        for pfad in db.LOGO_ORDNER.glob("k*.png"):
            logo_zuschneiden(pfad)


def logo_url(kid: int) -> Optional[str]:
    pfad = db.LOGO_ORDNER / f"k{kid}.png"
    return f"/api/logos/k{kid}.png?v={int(pfad.stat().st_mtime)}" if pfad.is_file() else None


@offen.get("/api/logos/{datei}")
def logo(datei: str) -> FileResponse:
    if not re.fullmatch(r"k\d+\.png", datei) or not (db.LOGO_ORDNER / datei).is_file():
        raise HTTPException(404, "Logo nicht gefunden.")
    return FileResponse(db.LOGO_ORDNER / datei, headers={"Cache-Control": "max-age=31536000, immutable"})


class LogoDaten(BaseModel):
    daten: str  # data:image/png;base64,…  (im Browser auf PNG gebracht)


@chef.post("/konzerne/{kid}/logo")
def logo_speichern(kid: int, d: LogoDaten) -> dict:
    m = re.fullmatch(r"data:image/png;base64,([A-Za-z0-9+/=]+)", d.daten.strip())
    roh = base64.b64decode(m.group(1)) if m else b""
    if not roh.startswith(b"\x89PNG") or len(roh) > BILD_GROESSE_MAX:
        raise HTTPException(400, "Bitte ein Bild schicken (wird im Browser als PNG gespeichert).")
    with db.verbindung() as con:
        name = konzern_name(con, kid)
        db.LOGO_ORDNER.mkdir(parents=True, exist_ok=True)
        (db.LOGO_ORDNER / f"k{kid}.png").write_bytes(roh)
        logo_zuschneiden(db.LOGO_ORDNER / f"k{kid}.png")
        protokoll(con, "Logo gesetzt", konzern=name)
    return {"ok": True, "logo": logo_url(kid)}


@chef.delete("/konzerne/{kid}/logo")
def logo_loeschen(kid: int) -> dict:
    with db.verbindung() as con:
        name = konzern_name(con, kid)
        (db.LOGO_ORDNER / f"k{kid}.png").unlink(missing_ok=True)
        protokoll(con, "Logo entfernt", konzern=name)
    return {"ok": True}


@chef.get("/logo-holen")
def logo_holen(url: str = Query(..., max_length=1000)):
    """Bild von einer Internetadresse holen (für „Logo von Internetadresse“). Nur öffentliche Adressen."""
    import ipaddress
    import socket
    import urllib.parse
    import urllib.request

    from fastapi.responses import Response

    from .aktualisieren import ssl_kontext
    teile = urllib.parse.urlparse(url.strip())
    if teile.scheme not in ("http", "https") or not teile.hostname:
        raise HTTPException(400, "Bitte eine Internetadresse angeben, die mit https:// beginnt.")
    try:
        for info in socket.getaddrinfo(teile.hostname, None):
            ip = ipaddress.ip_address(info[4][0])
            if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved:
                raise HTTPException(400, "Adressen im eigenen Netz sind nicht erlaubt.")
        anfrage = urllib.request.Request(url.strip(), headers={"User-Agent": "Mozilla/5.0 (mITs Lager)"})
        with urllib.request.urlopen(anfrage, timeout=10, context=ssl_kontext()) as r:
            typ = r.headers.get_content_type()
            roh = r.read(BILD_GROESSE_MAX + 1)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(400, f"Das Bild konnte nicht geladen werden ({e.__class__.__name__}).")
    if len(roh) > BILD_GROESSE_MAX:
        raise HTTPException(400, "Das Bild ist zu groß (max. 3 MB).")
    if not typ.startswith("image/"):
        raise HTTPException(400, "Unter dieser Adresse liegt kein Bild. Tipp: Rechtsklick aufs Logo → „Bildadresse kopieren“.")
    return Response(roh, media_type=typ, headers={"Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'"})


# ================================================================ Unterwegs (ohne PIN – wie die Entnahme)

@offen.get("/api/unterwegs")
def unterwegs() -> list:
    with db.verbindung() as con:
        rows = con.execute(
            "SELECT u.*, k.name AS konzern_name, k.farbe AS konzern_farbe FROM unterwegs u "
            "JOIN konzern k ON k.id=u.konzern_id ORDER BY u.zeit DESC").fetchall()
        nummern: Dict[int, List[dict]] = {}
        for e in con.execute("SELECT * FROM einzelgeraet WHERE unterwegs_id IS NOT NULL AND status='raus' ORDER BY seriennummer"):
            nummern.setdefault(e["unterwegs_id"], []).extend(einzeln.kurz([e]))
    return [{"id": r["id"], "name": r["name"], "anzahl": r["anzahl"], "person": r["person"], "zeit": r["zeit"],
             "fach_id": r["fach_id"], "fach": r["fach_text"], "seriennummern": nummern.get(r["id"], []),
             "konzern": {"id": r["konzern_id"], "name": r["konzern_name"], "farbe": r["konzern_farbe"]}} for r in rows]


class Rueckgabe(BaseModel):
    zurueck: int = Field(..., ge=0)          # so viele kommen zurück ins Lager
    fach_id: Optional[int] = None            # sonst ins ursprüngliche Fach
    person: str = Field("", max_length=80)
    seriennummern: List[int] = []            # welche Einzelgeräte zurückkommen


@offen.post("/api/unterwegs/{uid}/zurueck")
def zurueckbringen(uid: int, d: Rueckgabe) -> dict:
    """Erledigt einen Unterwegs-Eintrag: d.zurueck Stück kommen zurück, der Rest gilt als verbaut."""
    with db.verbindung() as con:
        u = con.execute("SELECT u.*, k.name AS konzern_name FROM unterwegs u JOIN konzern k ON k.id=u.konzern_id "
                        "WHERE u.id=?", (uid,)).fetchone()
        if not u:
            raise HTTPException(404, "Dieser Eintrag ist schon erledigt.")
        if d.zurueck > u["anzahl"]:
            raise HTTPException(400, f"Mitgenommen wurden nur {u['anzahl']} Stück.")
        gid = None
        if d.zurueck:
            fach = d.fach_id or u["fach_id"]
            if not fach or not con.execute("SELECT 1 FROM fach WHERE id=?", (fach,)).fetchone():
                raise HTTPException(400, "Das ursprüngliche Fach gibt es nicht mehr – bitte ein Fach wählen.")
            nummern = con.execute("SELECT * FROM einzelgeraet WHERE unterwegs_id=? AND status='raus' ORDER BY seriennummer", (uid,)).fetchall()
            einzeln.einbuchen(con, einzeln.auswaehlen(nummern, u["anzahl"], d.zurueck, d.seriennummern, u["name"]), fach)
            gid = zusammenfuehren(con, u["konzern_id"], fach, u["name"], d.zurueck, u["notiz"])
            protokoll(con, "Zurückgebracht", u["name"], u["konzern_name"], nach=fach_kurz(con, fach),
                      anzahl=d.zurueck, person=d.person or u["person"])
        verbaut = u["anzahl"] - d.zurueck
        if verbaut:
            protokoll(con, "Verbaut", u["name"], u["konzern_name"], von=u["fach_text"], anzahl=verbaut,
                      person=d.person or u["person"])
        con.execute("DELETE FROM unterwegs WHERE id=?", (uid,))
    return {"ok": True, "id": gid, "verbaut": verbaut}


# ================================================================ Artikel bearbeiten (Mitarbeiter)

class ArtikelDaten(BaseModel):
    beschreibung: str = Field("", max_length=300)
    bereich: str = Field("", max_length=80)
    codes: str = Field("", max_length=2000)
    mindestbestand: Optional[int] = Field(None, ge=0, le=100000)
    sollbestand: Optional[int] = Field(None, ge=0, le=100000)
    piktogramm: str = Field("", max_length=40)


@admin.get("/artikel")
def artikel_liste(q: str = "", konzern_id: Optional[int] = None, grenze: int = 500) -> list:
    sql, args = ARTIKEL_SQL + " WHERE 1=1", []
    if konzern_id:
        sql += " AND a.konzern_id = ?"; args.append(konzern_id)
    with db.verbindung() as con:
        rows = con.execute(sql + " ORDER BY k.name, a.bereich, a.name", args).fetchall()
    worte = [w for w in re.split(r"\s+", q.lower()) if w]
    erg = []
    for r in rows:
        heu = " ".join([r["name"], r["beschreibung"], r["bereich"], r["codes"], r["konzern_name"]]).lower()
        if all(w in heu for w in worte):
            erg.append(_artikel_dict(r))
    return erg[:min(grenze, 2000)]


@admin.put("/artikel/{aid}")
def artikel_aendern(aid: int, d: ArtikelDaten) -> dict:
    with db.verbindung() as con:
        alt = _artikel(con, aid)
        codes = codes_pruefen(con, d.codes, aid)
        con.execute("UPDATE artikel SET beschreibung=?, bereich=?, codes=?, mindestbestand=?, sollbestand=?, piktogramm=? "
                    "WHERE id=?", (d.beschreibung.strip(), d.bereich.strip(), codes, d.mindestbestand, d.sollbestand,
                                   d.piktogramm.strip(), aid))
        if codes != alt["codes"]:
            protokoll(con, "Teilenummer geändert", alt["name"], alt["konzern_name"], von=alt["codes"].replace("\n", ", "),
                      nach=codes.replace("\n", ", "))
    return {"ok": True, "codes": codes}


class CodeDazu(BaseModel):
    code: str = Field(..., min_length=1, max_length=200)


@admin.post("/artikel/{aid}/code")
def code_zuordnen(aid: int, d: CodeDazu) -> dict:
    """Gescannten Code einem Artikel zuordnen (damit er beim nächsten Scan sofort gefunden wird)."""
    with db.verbindung() as con:
        a = _artikel(con, aid)
        codes = codes_pruefen(con, (a["codes"] + "\n" + d.code), aid)
        con.execute("UPDATE artikel SET codes=? WHERE id=?", (codes, aid))
        protokoll(con, "Teilenummer zugeordnet", a["name"], a["konzern_name"], nach=code_norm(d.code))
    return {"ok": True, "codes": codes}


class BildDaten(BaseModel):
    daten: str  # data:image/jpeg;base64,...  (im Browser schon verkleinert)


@admin.post("/artikel/{aid}/bild")
def bild_speichern(aid: int, d: BildDaten) -> dict:
    m = re.fullmatch(r"data:image/jpeg;base64,([A-Za-z0-9+/=]+)", d.daten.strip())
    if not m:
        raise HTTPException(400, "Bitte ein Foto (JPEG) schicken.")
    roh = base64.b64decode(m.group(1))
    if len(roh) > BILD_GROESSE_MAX or not roh.startswith(b"\xff\xd8"):
        raise HTTPException(400, "Das Foto ist zu groß oder kein JPEG.")
    db.BILDER_ORDNER.mkdir(parents=True, exist_ok=True)
    with db.verbindung() as con:
        a = _artikel(con, aid)
        datei = f"a{aid}-{secrets.token_hex(4)}.jpg"
        (db.BILDER_ORDNER / datei).write_bytes(roh)
        con.execute("UPDATE artikel SET bild=? WHERE id=?", (datei, aid))
        protokoll(con, "Foto hinzugefügt", a["name"], a["konzern_name"])
    if a["bild"]:
        (db.BILDER_ORDNER / a["bild"]).unlink(missing_ok=True)
    return {"ok": True, "bild": datei}


@admin.delete("/artikel/{aid}/bild")
def bild_loeschen(aid: int) -> dict:
    with db.verbindung() as con:
        a = _artikel(con, aid)
        con.execute("UPDATE artikel SET bild='' WHERE id=?", (aid,))
        protokoll(con, "Foto entfernt", a["name"], a["konzern_name"])
    if a["bild"]:
        (db.BILDER_ORDNER / a["bild"]).unlink(missing_ok=True)
    return {"ok": True}


# Piktogramm je Bereich (Schlüssel = Bereich aus der BC-Liste bzw. Stichwort im Namen)
PIKTO_BEREICH = {
    "bondrucker": "bondrucker", "bürodrucker": "laserdrucker", "kartenzahlung": "ec-terminal",
    "kassenschublade": "kassenschublade", "tastatur": "tastatur", "kassen-pc": "kassen-pc",
    "monitore": "monitor", "netzwerk": "netzwerkkabel", "scanner": "scanner", "stromversorgung": "netzteil",
    "waagen": "waage", "audio": "headset", "selbstbedienungskasse": "sco", "server": "server",
    "kleinteile": "kleinteile", "eichung": "pruefgewicht", "kabel": "kabel",
}
PIKTO_STICHWORT = [  # genauer als der Bereich – zuerst prüfen (Name und „Was ist das?“)
    (r"kabelbinder", "kabelbinder"), (r"sicherungsmarke|instandsetzer|etikett(?!endrucker)", "etikett"),
    (r"prüfgewicht", "pruefgewicht"), (r"gummi|foot rubber|gerätefüße|geraetefuss", "gummifuss"),
    (r"keystone|rj45 modul|netzwerkdose", "modul"), (r"schraube|screw|klemme|gewindestift", "schraube"),
    (r"plombe", "plombe"), (r"bonrolle", "papierrolle"), (r"toner|belichtung", "toner"),
    (r"lwl|glasfaser|pigtail", "glasfaser"), (r"\btae|rj11|telefon|repeater", "telefon"), (r"patchkabel|netzwerkkabel|cat\.?\s?6", "netzwerkkabel"),
    (r"hdmi|displayport|\bdp\b|dvi|vga", "videokabel"), (r"netzteil|power supply", "netzteil"),
    (r"netzkabel|stromkabel|power cable|kaltger", "stromkabel"), (r"adapter|kupplung", "adapter"),
    (r"\bmaus\b|\bmouse\b", "maus"), (r"tastatur|keyboard", "tastatur"),
    (r"usb-hub|usb hub|\bhub\b", "hub"),
    (r"\busb\b.*(kabel(?!los)|cable)|(kabel(?!los)|cable).*\busb\b", "usbkabel"), (r"kabel(?!los)|cable", "kabel"),
    (r"kvm", "kvm"), (r"switch", "switch"), (r"router", "router"), (r"firewall|fortigate|barracuda", "firewall"),
    (r"access point|access-point|\bap\d", "accesspoint"),
    (r"thin client|mini-pc", "thin-client"), (r"ssd|hdd|festplatte", "festplatte"), (r"server|storeserver", "server"),
    (r"all-in-one|aio", "aio"), (r"kassen-pc|pos-pc|beetle", "kassen-pc"),
    (r"kundendisplay|customer display", "kundendisplay"), (r"touchscreen|touchmonitor|touch monitor", "touchscreen"),
    (r"display|monitor|bildschirm", "monitor"), (r"selbstbedienungskasse|\bsco\b", "sco"),
    (r"etikettendrucker", "etikettendrucker"), (r"bondrucker|kassendrucker|pos-drucker|pos-printer", "bondrucker"),
    (r"laserdrucker|tintenstrahl|drucker", "laserdrucker"), (r"geldwaage|cash scale", "geldwaage"),
    (r"waage|scale|kukowa", "waage"), (r"kassenschublade|geldlade|cash drawer|geldeinsatz|basisplatte", "kassenschublade"),
    (r"handscanner|gryphon|xenon", "handscanner"), (r"top down|kamera", "kamera"), (r"scanner|magellan", "scanner"),
    (r"ladeschale|cradle|ladegerät|ladestation", "ladeschale"), (r"nfc|rfid|legic|kartenleser|reader", "kartenleser"),
    (r"terminal|ccv|ingenico|verifone|lane|pinpad|v-box", "ec-terminal"), (r"mde|tc57", "mde"),
    (r"schloss|lock", "schloss"), (r"schlüssel", "schluessel"), 
    (r"lautsprecher", "lautsprecher"), (r"headset|vocovo|kopfhörer", "headset"), (r"halterung|vesa", "halterung"),
    (r"relais|controllerbox|controller", "relais"), (r"ampel|led", "ampel"), (r"player", "mediaplayer"),
    (r"\busb", "usbkabel"),  # erst ganz am Schluss: „USB“ steht auch bei Druckern, Mäusen und Scannern dabei
]


def pikto_vorschlag(name: str, bereich: str) -> str:
    text = name.lower()
    for muster, p in PIKTO_STICHWORT:
        if re.search(muster, text):
            return p
    b = bereich.lower()
    for schluessel, p in PIKTO_BEREICH.items():
        if b.startswith(schluessel):
            return p
    return ""


def piktogramme_berichtigen() -> None:
    """Einmalig: Geräte, die nur wegen „USB“ im Namen ein Kabelsymbol bekommen hatten (z. B. Bondrucker mit PUSB)."""
    with db.verbindung() as con:
        if con.execute("SELECT 1 FROM einstellung WHERE schluessel='pikto_usb'").fetchone():
            return
        for r in con.execute("SELECT id, name, beschreibung, bereich FROM artikel WHERE piktogramm='usbkabel'").fetchall():
            p = pikto_vorschlag(r["beschreibung"] + " " + r["name"], r["bereich"])
            if p and "kabel" not in p:
                con.execute("UPDATE artikel SET piktogramm=? WHERE id=?", (p, r["id"]))
        con.execute("INSERT INTO einstellung(schluessel, wert) VALUES('pikto_usb', '1')")


@admin.post("/piktogramme/automatisch")
def piktogramme_automatisch() -> dict:
    """Allen Artikeln ohne Piktogramm eins nach Bereich bzw. Stichwort im Namen geben."""
    n = 0
    with db.verbindung() as con:
        for r in con.execute("SELECT id, name, beschreibung, bereich FROM artikel WHERE piktogramm = ''").fetchall():
            p = pikto_vorschlag(r["beschreibung"] + " " + r["name"], r["bereich"])
            if p:
                con.execute("UPDATE artikel SET piktogramm=? WHERE id=?", (p, r["id"])); n += 1
        if n:
            protokoll(con, "Piktogramme vergeben", nach=f"{n} Artikel")
    return {"ok": True, "vergeben": n}


@admin.post("/piktogramme/entfernen")
def piktogramme_entfernen() -> dict:
    with db.verbindung() as con:
        n = con.execute("UPDATE artikel SET piktogramm='' WHERE piktogramm<>''").rowcount
        protokoll(con, "Piktogramme entfernt", nach=f"{n} Artikel")
    return {"ok": True, "entfernt": n}


@admin.get("/nachbestellen")
def nachbestellen() -> list:
    """Artikel unter Mindestbestand (rot) bzw. unter Sollbestand (gelb)."""
    with db.verbindung() as con:
        rows = con.execute(ARTIKEL_SQL + " WHERE COALESCE(a.mindestbestand,0) > 0 OR COALESCE(a.sollbestand,0) > 0 "
                                         "ORDER BY k.name, a.bereich, a.name").fetchall()
    erg = []
    for r in rows:
        mind, soll, ist = r["mindestbestand"] or 0, r["sollbestand"] or 0, r["bestand"]
        if ist < mind:
            stufe = "unter_mindest"
        elif ist < soll:
            stufe = "unter_soll"
        else:
            continue
        erg.append(dict(_artikel_dict(r), stufe=stufe, fehlt_bis_soll=max(soll, mind) - ist))
    return erg


class InventurEintrag(BaseModel):
    id: int
    ist: int = Field(..., ge=0, le=1000000)
    seriennummern: List[int] = []  # welche Einzelgeräte fehlen


class Inventur(BaseModel):
    eintraege: List[InventurEintrag]


@admin.post("/inventur")
def inventur(d: Inventur) -> dict:
    """Gezählte Mengen übernehmen. Abweichungen landen im Verlauf (Aktion „Inventur“)."""
    geaendert = 0
    with db.verbindung() as con:
        for e in d.eintraege:
            g = con.execute("SELECT g.*, k.name AS konzern_name FROM geraet g JOIN konzern k ON k.id=g.konzern_id "
                            "WHERE g.id=?", (e.id,)).fetchone()
            if not g or g["anzahl"] == e.ist:
                continue
            nummern = einzeln.im_fach(con, g["konzern_id"], g["name"], g["fach_id"])
            einzeln.ausbuchen(con, einzeln.auswaehlen(nummern, g["anzahl"], g["anzahl"] - e.ist, e.seriennummern, g["name"]))
            if e.ist == 0:
                con.execute("DELETE FROM geraet WHERE id=?", (e.id,))
            else:
                con.execute("UPDATE geraet SET anzahl=?, geaendert=datetime('now','localtime') WHERE id=?", (e.ist, e.id))
            protokoll(con, "Inventur", g["name"], g["konzern_name"], von=f"{g['anzahl']} Stück laut Programm",
                      nach=f"{e.ist} Stück gezählt ({fach_kurz(con, g['fach_id'])})", anzahl=e.ist - g["anzahl"])
            geaendert += 1
    return {"ok": True, "geaendert": geaendert}


# ================================================================ Abgleich mit Business Central (Chef)

BC_SPALTEN = {
    "firma": ("firma", "konzern", "kunde"),
    "bereich": ("bereich", "kategorie"),
    "name": ("produkt/bezeichnung", "produkt", "bezeichnung", "artikel"),
    "beschreibung": ("was ist das?", "was ist das", "beschreibung"),
    "bestand": ("lagerortbestand", "bestand", "menge"),
    "mindest": ("mindestbestand",),
    "soll": ("sollbestand",),
}
FIRMEN_KURZ = {"dei": "Deichmann", "dm": "DM", "ohne angabe": "Ohne Angabe"}


def bc_lesen(inhalt: bytes) -> List[dict]:
    """Liest den BC-Export (.xls oder .xlsx) in einheitliche Zeilen."""
    zeilen: List[list] = []
    if inhalt[:4] == b"\xd0\xcf\x11\xe0":
        import xlrd
        sh = xlrd.open_workbook(file_contents=inhalt).sheet_by_index(0)
        zeilen = [[sh.cell_value(r, c) for c in range(sh.ncols)] for r in range(sh.nrows)]
    else:
        from openpyxl import load_workbook
        ws = load_workbook(io.BytesIO(inhalt), read_only=True, data_only=True).worksheets[0]
        zeilen = [list(r) for r in ws.iter_rows(values_only=True)]
    if not zeilen:
        raise HTTPException(400, "Die Datei ist leer.")
    kopf = [str(k or "").strip().lower() for k in zeilen[0]]
    index = {}
    for feld, namen in BC_SPALTEN.items():
        for n in namen:
            if n in kopf:
                index[feld] = kopf.index(n); break
    if "name" not in index or "firma" not in index:
        raise HTTPException(400, "In der ersten Zeile fehlen die Spalten „Firma“ und „Produkt/Bezeichnung“.")

    def zahl(w) -> Optional[int]:
        try:
            return int(round(float(str(w).replace(",", ".")))) if str(w).strip() != "" else None
        except ValueError:
            return None

    erg = []
    for z in zeilen[1:]:
        hol = lambda f: z[index[f]] if f in index and index[f] < len(z) else None  # noqa: E731
        name = db.ohne_gruppe(" ".join(str(hol("name") or "").split()))
        if not name:
            continue
        firma = str(hol("firma") or "").strip() or "Ohne Angabe"
        erg.append({"firma": FIRMEN_KURZ.get(firma.lower(), firma), "name": name,
                    "bereich": str(hol("bereich") or "").strip(), "beschreibung": str(hol("beschreibung") or "").strip(),
                    "bestand": zahl(hol("bestand")) or 0, "mindest": zahl(hol("mindest")), "soll": zahl(hol("soll"))})
    return erg


def bc_zusammenfassen(zeilen: List[dict]) -> List[dict]:
    """Gleicher Artikel mehrfach in der Liste → Mengen addieren."""
    erg: Dict[tuple, dict] = {}
    for z in zeilen:
        k = (z["firma"].lower(), z["name"].lower())
        if k in erg:
            e = erg[k]
            e["bestand"] += z["bestand"]
            e["mindest"] = max(e["mindest"] or 0, z["mindest"] or 0) or e["mindest"]
            e["soll"] = max(e["soll"] or 0, z["soll"] or 0) or e["soll"]
        else:
            erg[k] = dict(z)
    return list(erg.values())


def _firma_ohne_angabe(con: sqlite3.Connection, zeilen: List[dict]) -> List[dict]:
    """„Ohne Angabe“ heißt im Programm „flex|pos“ – sonst würde der Abgleich die alte Firma neu anlegen."""
    namen = {r[0].lower() for r in con.execute("SELECT name FROM konzern")}
    if "ohne angabe" not in namen and "flex|pos" in namen:
        for z in zeilen:
            if z["firma"].lower() == "ohne angabe":
                z["firma"] = "flex|pos"
    return zeilen


def _bc_vergleich(con: sqlite3.Connection, zeilen: List[dict]) -> dict:
    zeilen = bc_zusammenfassen(_firma_ohne_angabe(con, zeilen))
    konzerne = {r["name"].lower(): r["id"] for r in con.execute("SELECT id, name FROM konzern")}
    bestand = {(r["konzern_id"], r["name"].lower()): r["n"] for r in con.execute(
        "SELECT konzern_id, name, SUM(anzahl) AS n FROM geraet GROUP BY konzern_id, name COLLATE NOCASE")}
    neue_konzerne = sorted({z["firma"] for z in zeilen if z["firma"].lower() not in konzerne})
    abweichungen, fehlen = [], []
    for z in zeilen:
        kid = konzerne.get(z["firma"].lower())
        app = bestand.get((kid, z["name"].lower()), 0) if kid else 0
        if app != z["bestand"]:
            eintrag = dict(z, im_programm=app)
            (fehlen if app == 0 else abweichungen).append(eintrag)
    return {"zeilen": len(zeilen), "neue_konzerne": neue_konzerne, "abweichungen": abweichungen,
            "nicht_eingelagert": fehlen}


@chef.post("/bc/pruefen")
async def bc_pruefen(request: Request) -> dict:
    inhalt = await request.body()
    zeilen = bc_lesen(inhalt)
    with db.verbindung() as con:
        return _bc_vergleich(con, zeilen)


@chef.post("/bc/stammdaten")
async def bc_stammdaten(request: Request) -> dict:
    """Beschreibung, Bereich, Mindest- und Sollbestand aus der Liste in die Artikel übernehmen
    (legt fehlende Firmen und Artikel an, ändert aber keine Mengen)."""
    zeilen = bc_lesen(await request.body())
    neu = aktualisiert = 0
    with db.verbindung() as con:
        for z in _firma_ohne_angabe(con, zeilen):
            k = con.execute("SELECT id FROM konzern WHERE name=?", (z["firma"],)).fetchone()
            kid = k[0] if k else con.execute("INSERT INTO konzern (name) VALUES (?)", (z["firma"],)).lastrowid
            vorher = con.execute("SELECT 1 FROM artikel WHERE konzern_id=? AND name=?", (kid, z["name"])).fetchone()
            aid = artikel_sichern(con, kid, z["name"])
            con.execute("UPDATE artikel SET beschreibung=CASE WHEN ?<>'' THEN ? ELSE beschreibung END, "
                        "bereich=CASE WHEN ?<>'' THEN ? ELSE bereich END, mindestbestand=?, sollbestand=? WHERE id=?",
                        (z["beschreibung"], z["beschreibung"], z["bereich"], z["bereich"], z["mindest"], z["soll"], aid))
            neu += 0 if vorher else 1
            aktualisiert += 1 if vorher else 0
        protokoll(con, "Stammdaten aus BC-Liste", nach=f"{neu} neue, {aktualisiert} aktualisierte Artikel")
    return {"ok": True, "neu": neu, "aktualisiert": aktualisiert}


def router_einbinden(app) -> None:
    app.include_router(offen)
    app.include_router(admin)
    app.include_router(chef)
