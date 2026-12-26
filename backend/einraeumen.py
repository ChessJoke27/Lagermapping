"""Lager neu einräumen: Alle Regale werden leer, danach trägt man Fach für Fach ein, was wirklich wo liegt.

Lagerplan, Firmen und Benutzer bleiben. Vorher wird gesichert; diese Sicherung räumt das Programm nicht automatisch weg.
Der alte Bestand wird als Merkliste aufgehoben, damit man sieht, was noch nicht wieder eingetragen ist.
"""
from __future__ import annotations

import json
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from . import db
from .verwaltung import _einstellung, _setzen, aktueller_benutzer, angemeldet, nur_chef, protokoll

router = APIRouter(prefix="/api/admin/einraeumen", dependencies=[Depends(angemeldet)])
GRUND = "vor-einraeumen"


@router.get("")
def stand() -> dict:
    with db.verbindung() as con:
        roh = _einstellung(con, "einraeumen")
        z = con.execute("SELECT COUNT(*), COALESCE(SUM(anzahl),0), COUNT(DISTINCT fach_id) FROM geraet WHERE anzahl>0").fetchone()
        erg = {"laeuft": bool(roh), "eintraege": z[0], "stueck": z[1], "faecher": z[2],
               "faecher_gesamt": con.execute("SELECT COUNT(*) FROM fach").fetchone()[0]}
        if not roh:
            return erg
        d = json.loads(roh)
        jetzt = {(r[0], r[1].lower()): r[2] for r in con.execute("SELECT konzern_id, name, SUM(anzahl) FROM geraet GROUP BY konzern_id, name COLLATE NOCASE")}
        firmen = {r["id"]: r["name"] for r in con.execute("SELECT id, name FROM konzern")}
        offen = [{"konzern_id": k, "konzern": firmen[k], "name": n, "anzahl": a}
                 for k, n, a in d["alt"] if k in firmen and (k, n.lower()) not in jetzt]
    offen.sort(key=lambda o: (o["konzern"].lower(), o["name"].lower()))
    return dict(erg, beginn=d["beginn"], sicherung=d["sicherung"], person=d["person"], alt=len(d["alt"]), offen=offen)


class Beginn(BaseModel):
    vorschlaege: Literal["behalten", "leer"]


@router.post("/beginnen", dependencies=[Depends(nur_chef)])
def beginnen(d: Beginn) -> dict:
    from .daten_io import backup_erstellen
    with db.verbindung() as con:
        if _einstellung(con, "einraeumen"):
            raise HTTPException(409, "Das Einräumen läuft schon.")
        if not con.execute("SELECT 1 FROM fach LIMIT 1").fetchone():
            raise HTTPException(400, "Es gibt noch keine Regale. Bitte zuerst den Lagerplan anlegen.")
    sicherung = backup_erstellen(GRUND)
    with db.verbindung() as con:
        alt = [list(r) for r in con.execute("SELECT konzern_id, name, SUM(anzahl) FROM geraet WHERE anzahl>0 GROUP BY konzern_id, name COLLATE NOCASE")]
        b = aktueller_benutzer.get()
        beginn = con.execute("SELECT datetime('now','localtime')").fetchone()[0]
        con.execute("DELETE FROM geraet")
        if d.vorschlaege == "leer":
            alt = []
            con.execute("DELETE FROM einzelgeraet")
            con.execute("DELETE FROM unterwegs")
            con.execute("DELETE FROM artikel")
            _setzen(con, "namen_ab", beginn)  # alte Namen aus dem Verlauf nicht mehr vorschlagen
        else:  # was gerade mitgenommen oder verschickt ist, bleibt vermerkt
            con.execute("DELETE FROM einzelgeraet WHERE status IN ('lager','versand')")
        _setzen(con, "einraeumen", json.dumps({"beginn": beginn, "sicherung": sicherung.name, "person": b["name"] if b else "", "alt": alt},
                                              ensure_ascii=False))
        protokoll(con, "Neu einräumen begonnen", nach="alle Regale geleert", von=f"Sicherung: {sicherung.name}")
    return {"ok": True, "sicherung": sicherung.name}


@router.post("/fertig", dependencies=[Depends(nur_chef)])
def fertig() -> dict:
    with db.verbindung() as con:
        if not _einstellung(con, "einraeumen"):
            raise HTTPException(409, "Das Einräumen ist schon abgeschlossen.")
        con.execute("DELETE FROM einstellung WHERE schluessel='einraeumen'")
        protokoll(con, "Neu einräumen abgeschlossen")
    return {"ok": True}
