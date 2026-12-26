"""Aufräumen und Hinweise für den Chef.

- Hinweise auf der Startseite: Artikel unter Mindestbestand, lange unterwegs, Sicherung auf externem Speicher
- Geräte vielen auf einmal einer anderen Firma zuordnen (z. B. aus „flex|pos“)
- Dasselbe Gerät liegt verstreut in mehreren Fächern → in einem Fach zusammenlegen
"""
from __future__ import annotations

import datetime
from pathlib import Path
from typing import List

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field

from . import db, einzeln
from .verwaltung import fach_kurz, konzern_name, nur_chef, protokoll, zusammenfuehren

router = APIRouter(prefix="/api/admin", dependencies=[Depends(nur_chef)])

UNTERWEGS_TAGE = 14
SICHERUNG_TAGE = 30


@router.get("/hinweise")
def hinweise() -> list:
    from .artikel import nachbestellen
    erg = []
    with db.verbindung() as con:
        if con.execute("SELECT 1 FROM einstellung WHERE schluessel='einraeumen'").fetchone():
            n = con.execute("SELECT COUNT(DISTINCT fach_id) FROM geraet WHERE anzahl>0").fetchone()[0]
            # Solange eingeräumt wird, fehlt fast alles: Hinweise auf den Mindestbestand wären nur Lärm
            erg.append({"art": "einraeumen", "text": f"Neu einräumen läuft: {n} {'Fach' if n == 1 else 'Fächer'} gefüllt", "ziel": "einraeumen"})
    mind = [] if erg else [a for a in nachbestellen() if a["stufe"] == "unter_mindest"]
    if mind:
        erg.append({"art": "nachbestellen", "text": f"{len(mind)} Artikel unter Mindestbestand", "ziel": "nachbestellen"})
    with db.verbindung() as con:
        grenze = (datetime.datetime.now() - datetime.timedelta(days=UNTERWEGS_TAGE)).strftime("%Y-%m-%d %H:%M:%S")
        alt = con.execute("SELECT COUNT(*) FROM unterwegs WHERE zeit < ?", (grenze,)).fetchone()[0]
        r = con.execute("SELECT wert FROM einstellung WHERE schluessel='backup_ordner'").fetchone()
        versand = con.execute("SELECT COUNT(*) FROM einzelgeraet WHERE status='versand'").fetchone()[0]
    if versand:
        erg.append({"art": "versand", "text": f"{versand} Gerät{'e' if versand > 1 else ''} im Versandregal (an flex|pos schicken)",
                    "ziel": "versand"})
    if alt:
        erg.append({"art": "unterwegs", "text": f"{alt} Gerät{'e' if alt > 1 else ''} seit über {UNTERWEGS_TAGE} Tagen unterwegs",
                    "ziel": "unterwegs"})
    ordner = Path(r[0]) if r and r[0] else None
    if not ordner:
        erg.append({"art": "sicherung", "text": "Noch keine Sicherung auf USB-Stick oder externer Festplatte eingerichtet",
                    "ziel": "daten"})
    else:
        dateien = list(ordner.glob("*.db")) if ordner.is_dir() else []
        tage = (datetime.datetime.now().timestamp() - max(f.stat().st_mtime for f in dateien)) / 86400 if dateien else None
        if tage is None or tage > SICHERUNG_TAGE:
            text = (f"Letzte Sicherung auf dem externen Speicher ist {int(tage)} Tage alt" if tage is not None
                    else "Externer Sicherungsordner nicht erreichbar – Festplatte/USB-Stick anschließen")
            erg.append({"art": "sicherung", "text": text, "ziel": "daten"})
    return erg


# ---------------------------------------------------------------- Firma zuordnen

@router.get("/aufraeumen/konzern/{kid}")
def geraete_eines_konzerns(kid: int) -> list:
    with db.verbindung() as con:
        konzern_name(con, kid)
        rows = con.execute(
            "SELECT name, SUM(anzahl) AS stueck, COUNT(*) AS plaetze FROM geraet WHERE konzern_id=? "
            "GROUP BY name COLLATE NOCASE ORDER BY name COLLATE NOCASE", (kid,)).fetchall()
    return [dict(r) for r in rows]


class Umzug(BaseModel):
    von: int
    nach: int
    namen: List[str] = Field(..., min_length=1, max_length=2000)


@router.post("/aufraeumen/konzern")
def konzern_zuordnen(d: Umzug) -> dict:
    if d.von == d.nach:
        raise HTTPException(400, "Bitte eine andere Firma wählen.")
    with db.verbindung() as con:
        von, nach = konzern_name(con, d.von), konzern_name(con, d.nach)
        bewegt = 0
        for name in d.namen:
            rows = con.execute("SELECT * FROM geraet WHERE konzern_id=? AND name=? COLLATE NOCASE",
                               (d.von, name)).fetchall()
            einzeln.umhaengen(con, (d.von, name), (d.nach, name))  # Seriennummern wechseln die Firma mit
            for g in rows:
                zusammenfuehren(con, d.nach, g["fach_id"], g["name"], g["anzahl"], g["notiz"] or "")
                con.execute("DELETE FROM geraet WHERE id=?", (g["id"],))
                bewegt += 1
            # Stammdaten (Beschreibung, Codes, Bild …) mitnehmen, sofern es sie beim Ziel noch nicht gibt
            alt = con.execute("SELECT * FROM artikel WHERE konzern_id=? AND name=? COLLATE NOCASE", (d.von, name)).fetchone()
            if alt:
                ziel = con.execute("SELECT id, codes FROM artikel WHERE konzern_id=? AND name=? COLLATE NOCASE", (d.nach, name)).fetchone()
                if ziel:
                    # Teilenummern beider Artikel behalten
                    codes = "\n".join(dict.fromkeys(c for c in (ziel["codes"] + "\n" + alt["codes"]).splitlines() if c.strip()))
                    con.execute("""UPDATE artikel SET beschreibung=COALESCE(NULLIF(beschreibung,''),?),
                                   bereich=COALESCE(NULLIF(bereich,''),?), codes=?,
                                   piktogramm=COALESCE(NULLIF(piktogramm,''),?), bild=COALESCE(NULLIF(bild,''),?),
                                   mindestbestand=COALESCE(mindestbestand,?), sollbestand=COALESCE(sollbestand,?)
                                   WHERE id=?""", (alt["beschreibung"], alt["bereich"], codes, alt["piktogramm"],
                                                   alt["bild"], alt["mindestbestand"], alt["sollbestand"], ziel[0]))
                    con.execute("DELETE FROM artikel WHERE id=?", (alt["id"],))
                else:
                    con.execute("UPDATE artikel SET konzern_id=? WHERE id=?", (d.nach, alt["id"]))
            con.execute("UPDATE unterwegs SET konzern_id=? WHERE konzern_id=? AND name=? COLLATE NOCASE",
                        (d.nach, d.von, name))
        protokoll(con, "Firma geändert", geraet=f"{len(d.namen)} Geräte", konzern=nach, von=von, nach=nach)
    return {"ok": True, "plaetze": bewegt}


# ---------------------------------------------------------------- Verstreute Geräte

@router.get("/aufraeumen/verstreut")
def verstreut() -> list:
    with db.verbindung() as con:
        gruppen = con.execute(
            "SELECT g.konzern_id, k.name AS konzern, g.name FROM geraet g JOIN konzern k ON k.id=g.konzern_id "
            "WHERE g.anzahl > 0 GROUP BY g.konzern_id, g.name COLLATE NOCASE HAVING COUNT(*) > 1 "
            "ORDER BY k.name, g.name COLLATE NOCASE").fetchall()
        erg = []
        for gr in gruppen:
            plaetze = con.execute(
                "SELECT id, fach_id, anzahl FROM geraet WHERE konzern_id=? AND name=? COLLATE NOCASE AND anzahl>0 "
                "ORDER BY anzahl DESC", (gr["konzern_id"], gr["name"])).fetchall()
            erg.append({"konzern": gr["konzern"], "name": gr["name"],
                        "plaetze": [{"id": p["id"], "fach": fach_kurz(con, p["fach_id"]), "anzahl": p["anzahl"]}
                                    for p in plaetze]})
    return erg


class Zusammenlegen(BaseModel):
    ziel: int  # Geräte-Eintrag (Fach), in dem am Ende alles liegt


@router.post("/aufraeumen/zusammenlegen")
def zusammenlegen(d: Zusammenlegen) -> dict:
    with db.verbindung() as con:
        z = con.execute("SELECT * FROM geraet WHERE id=?", (d.ziel,)).fetchone()
        if not z:
            raise HTTPException(404, "Lagerplatz nicht gefunden.")
        andere = con.execute("SELECT * FROM geraet WHERE konzern_id=? AND name=? COLLATE NOCASE AND id<>?",
                             (z["konzern_id"], z["name"], z["id"])).fetchall()
        summe = sum(g["anzahl"] for g in andere)
        con.execute("UPDATE geraet SET anzahl=anzahl+?, geaendert=datetime('now','localtime') WHERE id=?", (summe, z["id"]))
        for g in andere:
            einzeln.einbuchen(con, [e["id"] for e in einzeln.im_fach(con, g["konzern_id"], g["name"], g["fach_id"])], z["fach_id"])
            con.execute("DELETE FROM geraet WHERE id=?", (g["id"],))
            protokoll(con, "Umgelagert", geraet=z["name"], konzern=konzern_name(con, z["konzern_id"]),
                      von=fach_kurz(con, g["fach_id"]), nach=fach_kurz(con, z["fach_id"]), anzahl=g["anzahl"])
    return {"ok": True, "anzahl": summe}
