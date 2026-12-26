"""Geräte mit Seriennummer – die eine Stelle, die sie mit dem Bestand im Gleichschritt hält.

Der Bestand steht in „geraet“ (Stückzahl je Firma, Name und Fach). „einzelgeraet“ weiß zusätzlich, welche
Seriennummer dazugehört. Es gilt immer: In einem Fach sind höchstens so viele Seriennummern „im Lager“,
wie dort Stück liegen. Wer den Bestand ändert (Entnahme, Umlagern, Inventur, Aufräumen …), nutzt diese Hilfen.

Bleibt offen, welches von mehreren Geräten gemeint ist, wird nie geraten: Es kommt eine Rückfrage
(409, code=seriennummern) mit den Nummern, die zur Wahl stehen.
"""
from __future__ import annotations

import re
import sqlite3
from typing import Iterable, List, Optional

from fastapi import HTTPException

JETZT = "geaendert=datetime('now','localtime')"
_RANG = {"lager": 0, "versand": 1, "raus": 2, "versendet": 3}


# ---------------------------------------------------------------- Schreibweise der Nummern

def sn_norm(s: str) -> str:
    return " ".join((s or "").split())


def code_norm(code: str) -> str:
    return re.sub(r"\s+", "", str(code)).upper()


def codes_liste(codes: str) -> List[str]:
    return [c for c in (code_norm(x) for x in re.split(r"[\n,;]+", codes or "")) if c]


def codes_pruefen(con: sqlite3.Connection, codes: str, aid: int) -> str:
    """Teilenummern eines Artikels. Dasselbe Gerät darf es bei mehreren Firmen geben, in einer Firma nur einmal."""
    liste = codes_liste(codes)
    for r in con.execute("SELECT name, codes FROM artikel WHERE codes <> '' AND id <> ? "
                         "AND konzern_id = (SELECT konzern_id FROM artikel WHERE id = ?)", (aid, aid)):
        doppelt = sorted(set(liste) & set(codes_liste(r["codes"])))
        if doppelt:
            raise HTTPException(400, {"code": "nummer", "nummer": doppelt[0],
                                      "fehler": f"Die Teilenummer {', '.join(doppelt)} gehört schon zu „{r['name']}“."})
    return "\n".join(dict.fromkeys(liste))


def im_fach(con: sqlite3.Connection, konzern_id: int, name: str, fach_id: int) -> List[sqlite3.Row]:
    return con.execute("SELECT * FROM einzelgeraet WHERE status='lager' AND konzern_id=? AND name=? COLLATE NOCASE "
                       "AND fach_id=? ORDER BY seriennummer", (konzern_id, name, fach_id)).fetchall()


def kurz(zeilen: Iterable[sqlite3.Row]) -> List[dict]:
    return [{"id": z["id"], "seriennummer": z["seriennummer"]} for z in zeilen]


def auswaehlen(zeilen: List[sqlite3.Row], gesamt: int, menge: int, gewaehlt: Iterable[int], was: str) -> List[int]:
    """Welche Seriennummern gehören zu den `menge` Stück, um die es geht (von `gesamt`)?"""
    if menge <= 0:
        return []
    alle = [z["id"] for z in zeilen]
    if menge >= gesamt:
        return alle
    ids = [i for i in dict.fromkeys(gewaehlt) if i in alle]
    if len(ids) > menge:
        raise HTTPException(400, f"Es sind mehr Seriennummern gewählt als Stück ({menge}).")
    if menge - len(ids) > max(0, gesamt - len(alle)):  # reicht nicht mit Geräten ohne Seriennummer
        raise HTTPException(409, {"code": "seriennummern", "liste": kurz(zeilen),
                                  "fehler": f"{was}: Bitte auswählen, welche Seriennummern gemeint sind."})
    return ids


def _fuer(ids: List[int]) -> str:
    return f"id IN ({','.join('?' * len(ids))})"


def ausbuchen(con: sqlite3.Connection, ids: List[int], unterwegs_id: Optional[int] = None) -> None:
    con.execute(f"UPDATE einzelgeraet SET status='raus', letzter_fach=COALESCE(fach_id, letzter_fach), fach_id=NULL, "
                f"unterwegs_id=?, {JETZT} WHERE {_fuer(ids)}", (unterwegs_id, *ids))


def einbuchen(con: sqlite3.Connection, ids: List[int], fach_id: int) -> None:
    con.execute(f"UPDATE einzelgeraet SET status='lager', fach_id=?, unterwegs_id=NULL, {JETZT} WHERE {_fuer(ids)}",
                (fach_id, *ids))


def umhaengen(con: sqlite3.Connection, von: tuple, nach: tuple, fach_id: Optional[int] = None) -> None:
    """Andere Firma oder anderer Name: von/nach = (konzern_id, name). Mit fach_id nur, was dort liegt."""
    sql, args = "SELECT * FROM einzelgeraet WHERE konzern_id=? AND name=? COLLATE NOCASE", list(von)
    if fach_id is not None:
        sql += " AND status='lager' AND fach_id=?"
        args.append(fach_id)
    for e in con.execute(sql, args).fetchall():
        doppelt = con.execute("SELECT * FROM einzelgeraet WHERE konzern_id=? AND name=? COLLATE NOCASE AND seriennummer=? "
                              "AND id<>?", (*nach, e["seriennummer"], e["id"])).fetchone()
        if doppelt:  # gleiche Nummer gibt es dort schon: der Eintrag, der näher am Lager ist, bleibt
            weg = max((doppelt, e), key=lambda z: _RANG[z["status"]])
            con.execute("DELETE FROM einzelgeraet WHERE id=?", (weg["id"],))
            if weg["id"] == e["id"]:
                continue
        con.execute("UPDATE einzelgeraet SET konzern_id=?, name=? WHERE id=?", (*nach, e["id"]))


def loeschen(con: sqlite3.Connection, konzern_id: int, name: str, fach_id: int) -> None:
    con.execute("DELETE FROM einzelgeraet WHERE status='lager' AND konzern_id=? AND name=? COLLATE NOCASE AND fach_id=?",
                (konzern_id, name, fach_id))


def von_unterwegs_abziehen(con: sqlite3.Connection, e) -> None:
    """Das Gerät war mit „kommt evtl. zurück“ mitgenommen: dort austragen, sonst käme es zweimal zurück."""
    if not e or not e["unterwegs_id"]:
        return
    con.execute("DELETE FROM unterwegs WHERE id=? AND anzahl<=1", (e["unterwegs_id"],))
    con.execute("UPDATE unterwegs SET anzahl=anzahl-1 WHERE id=?", (e["unterwegs_id"],))


def liste_pruefen(nummern: Iterable[str], anzahl: int, codes: str = "") -> List[str]:
    """Eingetippte oder gescannte Seriennummern: aufräumen, doppelte weglassen, höchstens so viele wie Stück."""
    erg = {}
    for n in (sn_norm(x) for x in nummern):
        if len(n) > 200:
            raise HTTPException(400, "Eine Seriennummer ist zu lang (höchstens 200 Zeichen).")
        if n and code_norm(n) in codes_liste(codes):
            raise HTTPException(400, {"code": "nummer", "nummer": n, "fehler": f"{n} ist die Teilenummer dieses Geräts, keine Seriennummer."})
        if n:
            erg.setdefault(n.lower(), n)
    if len(erg) > anzahl:
        raise HTTPException(400, f"Es sind mehr Seriennummern eingetragen ({len(erg)}) als Stück ({anzahl}).")
    return list(erg.values())


def aufnehmen(con: sqlite3.Connection, konzern_id: int, name: str, fach_id: int, nummern: Iterable[str], platz) -> None:
    """Seriennummern zu Geräten eintragen, die in diesem Fach liegen. Die Stückzahl ändert sich dadurch nicht."""
    for sn in nummern:
        e = con.execute("SELECT * FROM einzelgeraet WHERE konzern_id=? AND name=? COLLATE NOCASE AND seriennummer=?",
                        (konzern_id, name, sn)).fetchone()
        if e and e["status"] in ("lager", "versand"):
            wo = platz(con, e["fach_id"]) if e["fach_id"] else "?"
            raise HTTPException(409, {"code": "nummer", "nummer": sn, "fehler":
                                      f"Seriennummer {sn} ist schon eingetragen und liegt laut Programm in {wo}. Bitte dort umlagern oder entfernen."})
        if e:  # war raus und liegt jetzt wieder hier
            von_unterwegs_abziehen(con, e)
            einbuchen(con, [e["id"]], fach_id)
        else:
            con.execute("INSERT INTO einzelgeraet (seriennummer, konzern_id, name, status, fach_id) VALUES (?,?,?,'lager',?)",
                        (sn, konzern_id, name, fach_id))


def vergessen(con: sqlite3.Connection, ids: List[int]) -> None:
    """Falsch eingetragene Seriennummern entfernen."""
    con.execute(f"DELETE FROM einzelgeraet WHERE {_fuer(ids)}", ids)


def reparieren(con: sqlite3.Connection) -> int:
    """Einmal beim Umstieg auf Version 7: Seriennummern geradeziehen, die bis dahin nicht mitgeführt wurden.
    Ist nicht eindeutig, welches Gerät noch da ist, wird die Nummer vergessen – der nächste Scan legt sie neu an."""
    n = 0
    # Firma wurde gewechselt (Gerät ist raus oder im Versand): Stammdaten gibt es nur noch bei einer anderen Firma
    for e in con.execute("SELECT * FROM einzelgeraet WHERE status<>'lager'").fetchall():
        if con.execute("SELECT 1 FROM artikel WHERE konzern_id=? AND name=? COLLATE NOCASE", (e["konzern_id"], e["name"])).fetchone():
            continue
        neu = con.execute("SELECT konzern_id FROM artikel WHERE name=? COLLATE NOCASE", (e["name"],)).fetchall()
        if len(neu) == 1:
            con.execute("UPDATE OR IGNORE einzelgeraet SET konzern_id=? WHERE id=?", (neu[0][0], e["id"])); n += 1
    gruppen = con.execute("SELECT DISTINCT konzern_id, name, fach_id FROM einzelgeraet WHERE status='lager'").fetchall()
    for g in gruppen:
        k, name, fach = g
        if con.execute("SELECT 1 FROM geraet WHERE konzern_id=? AND name=? COLLATE NOCASE AND fach_id IS ? AND anzahl>0", (k, name, fach)).fetchone():
            continue
        firma = con.execute("SELECT konzern_id FROM geraet WHERE name=? COLLATE NOCASE AND fach_id IS ? AND anzahl>0", (name, fach)).fetchall()
        platz = con.execute("SELECT fach_id FROM geraet WHERE konzern_id=? AND name=? COLLATE NOCASE AND anzahl>0", (k, name)).fetchall()
        ids = [r[0] for r in con.execute("SELECT id FROM einzelgeraet WHERE status='lager' AND konzern_id=? AND name=? COLLATE NOCASE "
                                         "AND fach_id IS ?", (k, name, fach))]
        if not ids:
            continue
        n += len(ids)
        if len(firma) == 1:
            umhaengen(con, (k, name), (firma[0][0], name), fach)
        elif len(platz) == 1:
            con.execute(f"UPDATE einzelgeraet SET fach_id=? WHERE {_fuer(ids)}", (platz[0][0], *ids))
        elif not platz and not firma:
            ausbuchen(con, ids)
        else:
            con.execute(f"DELETE FROM einzelgeraet WHERE {_fuer(ids)}", ids)
    for g in con.execute("""SELECT e.konzern_id, e.name, e.fach_id, COUNT(*) AS nummern,
            (SELECT COALESCE(SUM(anzahl),0) FROM geraet g WHERE g.konzern_id=e.konzern_id AND g.name=e.name COLLATE NOCASE
             AND g.fach_id=e.fach_id) AS stueck
            FROM einzelgeraet e WHERE e.status='lager' GROUP BY e.konzern_id, e.name, e.fach_id HAVING nummern > stueck""").fetchall():
        loeschen(con, g["konzern_id"], g["name"], g["fach_id"])
        n += g["nummern"]
    if n:
        con.execute("INSERT INTO verlauf (aktion, nach) VALUES ('Seriennummern abgeglichen', ?)",
                    (f"{n} Einträge nach dem Update an den Bestand angepasst",))
    return n
