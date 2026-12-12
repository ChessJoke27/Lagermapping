"""Schreibende Funktionen: PIN-Anmeldung, Geräte, Umlagern, Entnahme, Regale, Konzerne, Verlauf.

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
from typing import Dict, List, Optional

from fastapi import APIRouter, Depends, Header, HTTPException, Query
from pydantic import BaseModel, Field

from . import db

router = APIRouter()

SITZUNG_DAUER = 30 * 60  # Sekunden ohne Aktivität bis zur automatischen Abmeldung
_sitzungen: Dict[str, float] = {}
_fehlversuche: List[float] = []


# ================================================================ Hilfen

def fach_kurz(con: sqlite3.Connection, fach_id: int) -> str:
    r = con.execute(
        "SELECT r.name, f.ebene, f.spalte, r.faecher FROM fach f JOIN regal r ON r.id = f.regal_id WHERE f.id = ?",
        (fach_id,),
    ).fetchone()
    if not r:
        raise HTTPException(404, "Fach nicht gefunden.")
    return f"{r[0]}-F{r[1]}" + (f"-A{r[2]}" if r[3] > 1 else "")


def protokoll(con: sqlite3.Connection, aktion: str, geraet: str = "", konzern: str = "",
              von: str = "", nach: str = "", anzahl: Optional[int] = None, person: str = "") -> None:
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
        raise HTTPException(404, "Konzern nicht gefunden.")
    return r[0]


def zusammenfuehren(con: sqlite3.Connection, konzern_id: int, fach_id: int, name: str,
                    anzahl: int, notiz: str = "", ausser: Optional[int] = None) -> int:
    """Gleiches Gerät vom gleichen Konzern im gleichen Fach wird zusammengezählt statt doppelt geführt."""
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


# ================================================================ PIN

def _hash(pin: str, salz: str) -> str:
    return hashlib.pbkdf2_hmac("sha256", pin.encode(), salz.encode(), 120_000).hex()


def _einstellung(con: sqlite3.Connection, schluessel: str) -> Optional[str]:
    r = con.execute("SELECT wert FROM einstellung WHERE schluessel = ?", (schluessel,)).fetchone()
    return r[0] if r else None


def _setzen(con: sqlite3.Connection, schluessel: str, wert: str) -> None:
    con.execute("INSERT OR REPLACE INTO einstellung VALUES (?, ?)", (schluessel, wert))


def angemeldet(x_token: Optional[str] = Header(None), token: Optional[str] = Query(None)) -> None:
    """Prüft die Anmeldung. Das Token kommt per Header oder – für Downloads/Druckseiten – per ?token=."""
    x_token = x_token or token
    jetzt = time.time()
    if not x_token or _sitzungen.get(x_token, 0) < jetzt:
        _sitzungen.pop(x_token or "", None)
        raise HTTPException(401, "Bitte mit PIN anmelden.")
    _sitzungen[x_token] = jetzt + SITZUNG_DAUER


class PinEingabe(BaseModel):
    pin: str = Field(..., min_length=1, max_length=20)


class PinAenderung(BaseModel):
    alt: str
    neu: str


def _pin_pruefen(pin: str) -> None:
    if not re.fullmatch(r"\d{4,8}", pin):
        raise HTTPException(400, "Die PIN muss aus 4 bis 8 Ziffern bestehen.")


@router.get("/api/admin/status")
def admin_status() -> dict:
    with db.verbindung() as con:
        return {"pin_gesetzt": _einstellung(con, "pin_hash") is not None}


@router.post("/api/admin/anmelden")
def anmelden(daten: PinEingabe) -> dict:
    jetzt = time.time()
    _fehlversuche[:] = [t for t in _fehlversuche if t > jetzt - 60]
    if len(_fehlversuche) >= 5:
        raise HTTPException(429, "Zu viele falsche Versuche. Bitte eine Minute warten.")
    with db.verbindung() as con:
        gespeichert = _einstellung(con, "pin_hash")
        if gespeichert is None:
            # Erste Anmeldung: die eingegebene PIN wird zur neuen PIN.
            _pin_pruefen(daten.pin)
            salz = secrets.token_hex(8)
            _setzen(con, "pin_salz", salz)
            _setzen(con, "pin_hash", _hash(daten.pin, salz))
            protokoll(con, "PIN festgelegt")
        elif not hmac.compare_digest(gespeichert, _hash(daten.pin, _einstellung(con, "pin_salz") or "")):
            _fehlversuche.append(jetzt)
            raise HTTPException(403, "Falsche PIN.")
    token = secrets.token_urlsafe(24)
    _sitzungen[token] = jetzt + SITZUNG_DAUER
    return {"token": token}


@router.post("/api/admin/abmelden")
def abmelden(x_token: Optional[str] = Header(None)) -> dict:
    _sitzungen.pop(x_token or "", None)
    return {"ok": True}


@router.post("/api/admin/pin", dependencies=[Depends(angemeldet)])
def pin_aendern(daten: PinAenderung) -> dict:
    _pin_pruefen(daten.neu)
    with db.verbindung() as con:
        if not hmac.compare_digest(_einstellung(con, "pin_hash") or "",
                                   _hash(daten.alt, _einstellung(con, "pin_salz") or "")):
            raise HTTPException(403, "Die bisherige PIN stimmt nicht.")
        salz = secrets.token_hex(8)
        _setzen(con, "pin_salz", salz)
        _setzen(con, "pin_hash", _hash(daten.neu, salz))
        protokoll(con, "PIN geändert")
    return {"ok": True}


# ================================================================ Entnahme (ohne PIN)

class Entnahme(BaseModel):
    anzahl: int = Field(..., ge=1, le=10000)
    person: str = Field("", max_length=80)


@router.post("/api/geraete/{gid}/entnahme")
def entnehmen(gid: int, daten: Entnahme) -> dict:
    with db.verbindung() as con:
        g = geraet_laden(con, gid)
        if daten.anzahl > g["anzahl"]:
            raise HTTPException(400, f"Im Fach liegen nur {g['anzahl']} Stück.")
        rest = g["anzahl"] - daten.anzahl
        if rest == 0:
            con.execute("DELETE FROM geraet WHERE id = ?", (gid,))
        else:
            con.execute("UPDATE geraet SET anzahl = ?, geaendert = datetime('now','localtime') WHERE id = ?",
                        (rest, gid))
        protokoll(con, "Entnahme", g["name"], g["konzern_name"], von=fach_kurz(con, g["fach_id"]),
                  anzahl=daten.anzahl, person=daten.person)
    return {"rest": rest}


# ================================================================ Geräte (PIN)

class GeraetNeu(BaseModel):
    konzern_id: int
    fach_id: int
    name: str = Field(..., min_length=1, max_length=150)
    anzahl: int = Field(1, ge=1, le=100000)
    notiz: str = Field("", max_length=300)


class GeraetAendern(BaseModel):
    konzern_id: int
    name: str = Field(..., min_length=1, max_length=150)
    anzahl: int = Field(..., ge=1, le=100000)
    notiz: str = Field("", max_length=300)


class Umlagern(BaseModel):
    fach_id: int
    anzahl: Optional[int] = Field(None, ge=1)  # None = alle


admin = APIRouter(prefix="/api/admin", dependencies=[Depends(angemeldet)])


@admin.post("/geraete")
def geraet_neu(d: GeraetNeu) -> dict:
    name = " ".join(d.name.split())
    with db.verbindung() as con:
        kname = konzern_name(con, d.konzern_id)
        ziel = fach_kurz(con, d.fach_id)
        gid = zusammenfuehren(con, d.konzern_id, d.fach_id, name, d.anzahl, d.notiz.strip())
        protokoll(con, "Eingelagert", name, kname, nach=ziel, anzahl=d.anzahl)
    return {"id": gid}


@admin.put("/geraete/{gid}")
def geraet_aendern(gid: int, d: GeraetAendern) -> dict:
    name = " ".join(d.name.split())
    with db.verbindung() as con:
        alt = geraet_laden(con, gid)
        kname = konzern_name(con, d.konzern_id)
        con.execute(
            "UPDATE geraet SET konzern_id=?, name=?, anzahl=?, notiz=?, geaendert=datetime('now','localtime')"
            " WHERE id=?", (d.konzern_id, name, d.anzahl, d.notiz.strip(), gid))
        aenderungen = []
        if alt["name"] != name:
            aenderungen.append(f"Name: {alt['name']} → {name}")
        if alt["konzern_id"] != d.konzern_id:
            aenderungen.append(f"Konzern: {alt['konzern_name']} → {kname}")
        if alt["anzahl"] != d.anzahl:
            aenderungen.append(f"Anzahl: {alt['anzahl']} → {d.anzahl}")
        if aenderungen:
            protokoll(con, "Geändert", name, kname, von="; ".join(aenderungen),
                      nach=fach_kurz(con, alt["fach_id"]))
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
        protokoll(con, "Umgelagert", g["name"], g["konzern_name"], von=von, nach=nach, anzahl=menge)
    return {"id": neue_id}


@admin.delete("/geraete/{gid}")
def geraet_loeschen(gid: int) -> dict:
    with db.verbindung() as con:
        g = geraet_laden(con, gid)
        con.execute("DELETE FROM geraet WHERE id = ?", (gid,))
        protokoll(con, "Gelöscht", g["name"], g["konzern_name"], von=fach_kurz(con, g["fach_id"]),
                  anzahl=g["anzahl"])
    return {"ok": True}


# ================================================================ Konzerne (PIN)

class KonzernDaten(BaseModel):
    name: str = Field(..., min_length=1, max_length=60)
    farbe: str = Field("#64748b", pattern=r"^#[0-9a-fA-F]{6}$")


@admin.post("/konzerne")
def konzern_neu(d: KonzernDaten) -> dict:
    with db.verbindung() as con:
        try:
            cur = con.execute("INSERT INTO konzern (name, farbe) VALUES (?, ?)", (d.name.strip(), d.farbe))
        except sqlite3.IntegrityError:
            raise HTTPException(409, f"Den Konzern „{d.name}“ gibt es schon.")
        protokoll(con, "Konzern angelegt", konzern=d.name.strip())
    return {"id": cur.lastrowid}


@admin.put("/konzerne/{kid}")
def konzern_aendern(kid: int, d: KonzernDaten) -> dict:
    with db.verbindung() as con:
        alt = konzern_name(con, kid)
        try:
            con.execute("UPDATE konzern SET name=?, farbe=? WHERE id=?", (d.name.strip(), d.farbe, kid))
        except sqlite3.IntegrityError:
            raise HTTPException(409, f"Den Konzern „{d.name}“ gibt es schon.")
        if alt != d.name.strip():
            protokoll(con, "Konzern umbenannt", konzern=d.name.strip(), von=alt, nach=d.name.strip())
    return {"ok": True}


@admin.delete("/konzerne/{kid}")
def konzern_loeschen(kid: int) -> dict:
    with db.verbindung() as con:
        name = konzern_name(con, kid)
        n = con.execute("SELECT COUNT(*) FROM geraet WHERE konzern_id=?", (kid,)).fetchone()[0]
        if n:
            raise HTTPException(409, f"{name} hat noch {n} Lagerplätze mit Geräten. Erst diese löschen oder umbuchen.")
        con.execute("DELETE FROM konzern WHERE id=?", (kid,))
        protokoll(con, "Konzern gelöscht", konzern=name)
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


class RaumDaten(BaseModel):
    breite: float = Field(..., ge=100, le=10000)
    tiefe: float = Field(..., ge=100, le=10000)


def _drehung(d: int) -> int:
    d = d % 360
    if d not in (0, 90, 180, 270):
        raise HTTPException(400, "Drehung muss 0, 90, 180 oder 270 Grad sein.")
    return d


@admin.post("/regale")
def regal_neu(d: RegalDaten) -> dict:
    with db.verbindung() as con:
        try:
            cur = con.execute(
                "INSERT INTO regal (name, beschreibung, x, y, breite, tiefe, hoehe, drehung, ebenen, faecher, zugang)"
                " VALUES (?,?,?,?,?,?,?,?,?,?,?)",
                (d.name.strip(), d.beschreibung.strip(), d.x, d.y, d.breite, d.tiefe, d.hoehe,
                 _drehung(d.drehung), d.ebenen, d.faecher, _zugang(d.zugang)))
        except sqlite3.IntegrityError:
            raise HTTPException(409, f"Ein Regal „{d.name}“ gibt es schon.")
        db.faecher_anlegen(con, cur.lastrowid, d.ebenen, d.faecher)
        protokoll(con, "Regal angelegt", nach=d.name.strip())
    return {"id": cur.lastrowid}


def _zugang(z: str) -> str:
    if z not in ("vorne", "beidseitig"):
        raise HTTPException(400, "Zugang muss „vorne“ oder „beidseitig“ sein.")
    return z


@admin.put("/regale/{rid}")
def regal_aendern(rid: int, d: RegalDaten, umlagern: bool = False, tauschen: bool = False) -> dict:
    """Regal ändern. Fallen belegte Fächer weg, wird erst nachgefragt (409, code=belegt);
    mit ?umlagern=true wandern die Geräte ins nächstgelegene verbleibende Fach.
    Ist der neue Name schon vergeben, kommt 409 (code=name_vergeben); mit ?tauschen=true
    bekommt das andere Regal den bisherigen Namen dieses Regals."""
    with db.verbindung() as con:
        alt = con.execute("SELECT * FROM regal WHERE id=?", (rid,)).fetchone()
        if not alt:
            raise HTTPException(404, "Regal nicht gefunden.")
        neuer_name = d.name.strip()
        anderes = con.execute("SELECT id, name FROM regal WHERE name=? COLLATE NOCASE AND id<>?",
                              (neuer_name, rid)).fetchone()
        getauscht = None
        if anderes:
            if not tauschen:
                raise HTTPException(409, {
                    "code": "name_vergeben", "anderes_id": anderes["id"], "anderes_name": anderes["name"],
                    "alter_name": alt["name"],
                    "fehler": f"Den Namen „{anderes['name']}“ hat schon ein anderes Regal."})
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
            raise HTTPException(409, f"Ein Regal „{d.name}“ gibt es schon.")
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
        con.execute("DELETE FROM fach WHERE regal_id=? AND (ebene > ? OR spalte > ?)", (rid, d.ebenen, d.faecher))
        if getauscht:
            con.execute("UPDATE regal SET name=? WHERE id=?", (getauscht["name"], getauscht["id"]))
            protokoll(con, "Regalnamen getauscht", von=f"{alt['name']} ↔ {getauscht['vorher']}",
                      nach=f"{neuer_name} / {getauscht['name']}")
        if (alt["ebenen"], alt["faecher"], alt["name"]) != (d.ebenen, d.faecher, d.name.strip()) and not getauscht:
            protokoll(con, "Regal geändert", von=f"{alt['name']}: {alt['ebenen']} Fächer × {alt['faecher']} Abschnitte",
                      nach=f"{d.name.strip()}: {d.ebenen} Fächer × {d.faecher} Abschnitte")
    return {"ok": True, "umgelagert": len(belegt), "getauscht": getauscht}


class RegalNamen(BaseModel):
    namen: Dict[int, str]  # Regal-ID -> neuer Name


@admin.post("/regale/namen")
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


@admin.delete("/regale/{rid}")
def regal_loeschen(rid: int, mit_inhalt: bool = False) -> dict:
    """Regal löschen. Liegen Geräte darin, wird erst nachgefragt (409, code=belegt);
    mit ?mit_inhalt=true werden die Geräte mitgelöscht (vorher automatisches Backup)."""
    with db.verbindung() as con:
        r = con.execute("SELECT name FROM regal WHERE id=?", (rid,)).fetchone()
        if not r:
            raise HTTPException(404, "Regal nicht gefunden.")
        inhalt = con.execute(
            "SELECT g.id, g.name, g.anzahl, k.name AS konzern, f.ebene, f.spalte FROM geraet g"
            " JOIN fach f ON f.id=g.fach_id JOIN konzern k ON k.id=g.konzern_id WHERE f.regal_id=?", (rid,)).fetchall()
        if inhalt and not mit_inhalt:
            raise HTTPException(409, {
                "code": "belegt", "stueck": sum(g["anzahl"] for g in inhalt), "plaetze": len(inhalt),
                "fehler": f"In Regal {r[0]} liegen noch {sum(g['anzahl'] for g in inhalt)} Geräte."})
    if inhalt:
        from .daten_io import backup_erstellen
        backup_erstellen("vor-loeschen")
    with db.verbindung() as con:
        for g in inhalt:
            protokoll(con, "Gelöscht", g["name"], g["konzern"], von=f"{r[0]}-F{g['ebene']}-A{g['spalte']}",
                      anzahl=g["anzahl"], person="mit Regal gelöscht")
        papierkorb = _regal_sichern(con, rid)
        con.execute("DELETE FROM geraet WHERE fach_id IN (SELECT id FROM fach WHERE regal_id=?)", (rid,))
        con.execute("DELETE FROM regal WHERE id=?", (rid,))
        protokoll(con, "Regal gelöscht", von=r[0])
    return {"ok": True, "papierkorb": papierkorb}


def _regal_sichern(con: sqlite3.Connection, rid: int) -> dict:
    """Alles, was zum Wiederherstellen eines Regals nötig ist (für „Rückgängig“)."""
    return {
        "regal": dict(con.execute("SELECT * FROM regal WHERE id=?", (rid,)).fetchone()),
        "faecher": [dict(f) for f in con.execute("SELECT * FROM fach WHERE regal_id=?", (rid,))],
        "geraete": [dict(g) for g in con.execute(
            "SELECT g.*, k.name AS konzern, k.farbe AS konzern_farbe FROM geraet g JOIN fach f ON f.id=g.fach_id"
            " JOIN konzern k ON k.id=g.konzern_id WHERE f.regal_id=?", (rid,))],
    }


class Wiederherstellen(BaseModel):
    regale: List[dict] = []
    elemente: List[dict] = []


REGAL_SPALTEN = ("name", "beschreibung", "x", "y", "breite", "tiefe", "hoehe", "drehung", "ebenen", "faecher", "zugang")
ELEMENT_SPALTEN = ("typ", "bezeichnung", "wand", "pos", "x", "y", "breite", "tiefe", "hoehe", "drehung", "anschlag", "oeffnet")


def _frei(con: sqlite3.Connection, tabelle: str, id_) -> bool:
    return isinstance(id_, int) and con.execute(f"SELECT 1 FROM {tabelle} WHERE id=?", (id_,)).fetchone() is None


@admin.post("/wiederherstellen")
def wiederherstellen(d: Wiederherstellen) -> dict:
    """Gelöschte Regale (mit Fächern und Geräten) und Raumelemente zurückholen – möglichst mit
    den alten IDs, damit Etiketten und Rückgängig-Schritte weiter passen."""
    ids = {"regale": [], "elemente": []}
    with db.verbindung() as con:
        for p in d.regale:
            r = p.get("regal") or {}
            if con.execute("SELECT 1 FROM regal WHERE name=? COLLATE NOCASE", (r.get("name"),)).fetchone():
                raise HTTPException(409, f"Es gibt inzwischen wieder ein Regal „{r.get('name')}“. "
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
            protokoll(con, "Regal wiederhergestellt", nach=r["name"])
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


@admin.post("/zuruecksetzen")
def zuruecksetzen(d: Zuruecksetzen) -> dict:
    """Neu beginnen (z. B. Demodaten entfernen). Vorher wird immer ein Backup angelegt."""
    if d.was not in ("geraete", "alles"):
        raise HTTPException(400, "Unbekannte Auswahl.")
    from .daten_io import backup_erstellen
    sicherung = backup_erstellen("vor-neuanfang")
    with db.verbindung() as con:
        con.execute("DELETE FROM geraet")
        if d.was == "alles":
            con.execute("DELETE FROM fach")
            con.execute("DELETE FROM regal")
            con.execute("DELETE FROM element")
            con.execute("DELETE FROM konzern")
            con.execute("DELETE FROM verlauf")
            con.execute("DELETE FROM einstellung WHERE schluessel = 'start_tuer'")
        protokoll(con, "Neu begonnen", nach="alle Geräte gelöscht" if d.was == "geraete" else "komplettes Lager gelöscht",
                  von=f"Sicherung: {sicherung.name}")
    return {"ok": True, "sicherung": sicherung.name}


class StartTuer(BaseModel):
    id: Optional[int] = None


@admin.put("/start-tuer")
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


@admin.put("/raum")
def raum_aendern(d: RaumDaten) -> dict:
    with db.verbindung() as con:
        for r in con.execute("SELECT * FROM regal"):
            w, h = _grundriss(r)
            if r["x"] + w > d.breite + 0.5 or r["y"] + h > d.tiefe + 0.5:
                raise HTTPException(409, f"Regal {r['name']} stünde dann außerhalb des Raums. Bitte erst verschieben.")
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
    "tuer": "Tür", "fenster": "Fenster", "werkbank": "Werkbank", "regal_eigen": "Regal (Eigenbedarf)",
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


@admin.post("/elemente")
def element_neu(d: ElementDaten) -> dict:
    with db.verbindung() as con:
        w = _element_pruefen(con, d)
        cur = con.execute(
            "INSERT INTO element (typ, bezeichnung, wand, pos, x, y, breite, tiefe, hoehe, drehung, anschlag, oeffnet)"
            " VALUES (:typ, :bezeichnung, :wand, :pos, :x, :y, :breite, :tiefe, :hoehe, :drehung, :anschlag, :oeffnet)", w)
        protokoll(con, "Element angelegt", nach=w["bezeichnung"] or ELEMENT_TYPEN[d.typ])
    return {"id": cur.lastrowid}


@admin.put("/elemente/{eid}")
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


@admin.delete("/elemente/{eid}")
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

@admin.get("/verlauf")
def verlauf(grenze: int = 300, q: str = "") -> list:
    with db.verbindung() as con:
        if q.strip():
            muster = f"%{q.strip()}%"
            rows = con.execute(
                "SELECT * FROM verlauf WHERE geraet LIKE ? OR konzern LIKE ? OR person LIKE ? OR aktion LIKE ?"
                " OR von LIKE ? OR nach LIKE ? ORDER BY id DESC LIMIT ?",
                (muster,) * 6 + (min(grenze, 2000),)).fetchall()
        else:
            rows = con.execute("SELECT * FROM verlauf ORDER BY id DESC LIMIT ?", (min(grenze, 2000),)).fetchall()
    return [dict(r) for r in rows]


router.include_router(admin)
