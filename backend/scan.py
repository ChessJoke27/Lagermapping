"""Einzelne Geräte per Scan raus- und zurückbuchen (Seriennummer + Teilenummer).

Ablauf im Lager:
- Raus: Seriennummer scannen → das Gerät ist raus (wohin, spielt keine Rolle). Ist die Seriennummer noch
  unbekannt, wird zusätzlich die Teilenummer gescannt; dann wird ein Stück dieses Geräts aus dem Bestand genommen.
- Rein: Teilenummer + Seriennummer scannen.
  · Dasselbe Gerät kommt zurück (Seriennummer war „raus“) → wieder in den Bestand, an den alten Platz.
  · Ein anderes Gerät (z. B. das alte aus der Filiale) → Frage: neues Gerät für den Bestand oder Versand?
    Versand = zurück an flex|pos, es kommt ins Versandregal und zählt nicht zum Bestand.
- Versandregal: dort wird mit „Versendet“ abgehakt, sobald es verschickt ist (bleibt im Verlauf).
"""
from __future__ import annotations

from typing import List, Literal, Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel, Field

from . import db, einzeln
from .artikel import code_norm, codes_liste
from .verwaltung import angemeldet, artikel_sichern, fach_kurz, konzern_name, nur_chef, protokoll, zusammenfuehren

router = APIRouter(prefix="/api/admin/scan", dependencies=[Depends(angemeldet)])
chef = APIRouter(prefix="/api/admin/scan", dependencies=[Depends(nur_chef)])


def _sn(s: str) -> str:
    return " ".join((s or "").split()).strip()


def _einzel(con, sn: str, konzern_id: Optional[int] = None, name: Optional[str] = None):
    """Das Gerät mit dieser Seriennummer. Kurze Nummern („01“) gibt es bei mehreren Geräten – dann zählt, welches gewählt ist."""
    rows = con.execute("SELECT * FROM einzelgeraet WHERE seriennummer = ?", (_sn(sn),)).fetchall()
    if konzern_id and name:
        return next((r for r in rows if r["konzern_id"] == konzern_id and r["name"].lower() == name.strip().lower()), None)
    if len(rows) > 1:
        raise HTTPException(409, "Diese Seriennummer gibt es bei mehreren Geräten – bitte die Teilenummer dazu scannen.")
    return rows[0] if rows else None


def _von_unterwegs_abziehen(con, e) -> None:
    """Das Gerät war mit „kommt evtl. zurück“ mitgenommen: dort austragen, sonst käme es zweimal zurück."""
    if not e or not e["unterwegs_id"]:
        return
    con.execute("DELETE FROM unterwegs WHERE id=? AND anzahl<=1", (e["unterwegs_id"],))
    con.execute("UPDATE unterwegs SET anzahl=anzahl-1 WHERE id=?", (e["unterwegs_id"],))


def _beschreiben(con, e) -> dict:
    return {
        "id": e["id"], "seriennummer": e["seriennummer"], "status": e["status"], "name": e["name"],
        "konzern_id": e["konzern_id"], "konzern": konzern_name(con, e["konzern_id"]),
        "fach_id": e["fach_id"], "fach": fach_kurz(con, e["fach_id"]) if e["fach_id"] else None,
        "letzter_fach_id": e["letzter_fach"], "letzter_fach": fach_kurz(con, e["letzter_fach"]) if e["letzter_fach"] else None,
        "geaendert": e["geaendert"],
    }


def _artikel_zu_code(con, code: str) -> List[dict]:
    """Welche Geräte passen zu einer gescannten Teilenummer?"""
    c = code_norm(code)
    if not c:
        return []
    erg = []
    for r in con.execute("SELECT a.konzern_id, a.name, k.name AS konzern, a.codes FROM artikel a "
                         "JOIN konzern k ON k.id=a.konzern_id WHERE a.codes <> ''"):
        if c in codes_liste(r["codes"]):
            erg.append({"konzern_id": r["konzern_id"], "name": r["name"], "konzern": r["konzern"]})
    return erg


def _code_merken(con, konzern_id: int, name: str, code: str) -> None:
    """Unbekannte Teilenummer beim ausgewählten Gerät hinterlegen – beim nächsten Mal wird es erkannt."""
    c = code_norm(code)
    if not c:
        return
    artikel_sichern(con, konzern_id, name)  # neues Gerät: Stammdaten anlegen, damit die Teilenummer einen Platz hat
    r = con.execute("SELECT id, codes FROM artikel WHERE konzern_id=? AND name=? COLLATE NOCASE", (konzern_id, name)).fetchone()
    if r and c not in codes_liste(r["codes"]):
        neu = (r["codes"] + "\n" + c).strip()
        con.execute("UPDATE artikel SET codes=? WHERE id=?", (neu, r["id"]))


def versand_fach(con) -> Optional[int]:
    r = con.execute("SELECT wert FROM einstellung WHERE schluessel='versand_regal'").fetchone()
    if not r or not r[0]:
        return None
    f = con.execute("SELECT id FROM fach WHERE regal_id=? ORDER BY ebene, spalte LIMIT 1", (int(r[0]),)).fetchone()
    return f[0] if f else None


# ---------------------------------------------------------------- Nachsehen

@router.get("/pruefen")
def pruefen(sn: str = Query("", max_length=200), code: str = Query("", max_length=300)) -> dict:
    """Was ist über Seriennummer/Teilenummer bekannt? Grundlage für die Fragen im Scan-Fenster."""
    with db.verbindung() as con:
        artikel = _artikel_zu_code(con, code) if code.strip() else []
        rows = con.execute("SELECT * FROM einzelgeraet WHERE seriennummer=? ORDER BY name", (_sn(sn),)).fetchall() if _sn(sn) else []
        if artikel:  # Teilenummer bekannt: nur Geräte, zu denen sie passt
            passt = {(a["konzern_id"], a["name"].lower()) for a in artikel}
            rows = [r for r in rows if (r["konzern_id"], r["name"].lower()) in passt]
        e = rows[0] if len(rows) == 1 else None
        erg = {"einzel": _beschreiben(con, e) if e else None,
               "mehrere": [_beschreiben(con, r) for r in rows] if len(rows) > 1 else [],
               "artikel": artikel, "versand_fach": None}
        vf = versand_fach(con)
        if vf:
            erg["versand_fach"] = fach_kurz(con, vf)
        # Wo liegt dieses Gerät schon? (für „Raus“ ohne bekannte Seriennummer und „neues Gerät“)
        geraet = (e["konzern_id"], e["name"]) if e else ((erg["artikel"][0]["konzern_id"], erg["artikel"][0]["name"])
                                                          if len(erg["artikel"]) == 1 else None)
        if geraet:
            erg["plaetze"] = [{"fach_id": r["fach_id"], "fach": fach_kurz(con, r["fach_id"]), "anzahl": r["anzahl"]}
                              for r in con.execute("SELECT fach_id, anzahl FROM geraet WHERE konzern_id=? AND name=? "
                                                   "COLLATE NOCASE AND anzahl>0 ORDER BY anzahl DESC", geraet)]
    return erg


# ---------------------------------------------------------------- Raus

class Raus(BaseModel):
    seriennummer: str = Field("", max_length=200)   # leer: Gerät ohne Seriennummer (nur Teilenummer)
    konzern_id: Optional[int] = None   # nur nötig, wenn die Seriennummer unbekannt ist
    name: Optional[str] = None
    code: str = ""                     # gescannte Teilenummer (wird beim Gerät gemerkt)
    fach_id: Optional[int] = None      # aus welchem Fach (sonst das mit dem meisten Bestand)


@router.post("/raus")
def raus(d: Raus) -> dict:
    sn = _sn(d.seriennummer)
    with db.verbindung() as con:
        e = _einzel(con, sn, d.konzern_id, d.name) if sn else None
        if e and e["status"] == "raus":
            raise HTTPException(409, f"Dieses Gerät ist schon raus (seit {e['geaendert'][:16]}).")
        if e and e["status"] in ("versand", "versendet"):
            raise HTTPException(409, "Dieses Gerät ist für den Versand an flex|pos vorgesehen und kann nicht rausgegeben werden.")
        konzern_id, name = (e["konzern_id"], e["name"]) if e else (d.konzern_id, (d.name or "").strip())
        if not konzern_id or not name:
            raise HTTPException(400, "Seriennummer unbekannt – bitte die Teilenummer scannen oder das Gerät auswählen.")
        if not e and d.code:
            _code_merken(con, konzern_id, name, d.code)
        rows = con.execute("SELECT id, konzern_id, name, fach_id, anzahl FROM geraet WHERE konzern_id=? AND name=? COLLATE NOCASE "
                           "AND anzahl>0 ORDER BY fach_id IS ? DESC, anzahl DESC", (konzern_id, name, d.fach_id)).fetchall()
        hinweis = ""
        if e and e["fach_id"]:  # bekanntes Gerät: aus seinem Fach
            zeile = next((r for r in rows if r["fach_id"] == e["fach_id"]), None)
            platz_id = e["fach_id"]
        else:  # sonst aus einem Fach, in dem noch Stück ohne erfasste Seriennummer liegen
            if not rows:
                raise HTTPException(409, f"„{name}“ ist laut Bestand nicht im Lager.")
            nummern = {r["id"]: einzeln.im_fach(con, konzern_id, name, r["fach_id"]) for r in rows}
            zeile = next((r for r in rows if r["anzahl"] > len(nummern[r["id"]])), None)
            platz_id = (zeile or rows[0])["fach_id"]
            if not zeile and not sn:
                if len(rows) > 1 or rows[0]["anzahl"] > 1:
                    raise HTTPException(409, f"Bei „{name}“ sind alle Seriennummern erfasst – bitte die Seriennummer scannen.")
                zeile = rows[0]
                einzeln.ausbuchen(con, [z["id"] for z in nummern[zeile["id"]]])
            elif not zeile:  # dieses Stück war nie gezählt: die erfassten Geräte liegen ja noch da
                hinweis = "Der Bestand bleibt gleich: Dieses Gerät war bisher nicht mitgezählt."
        if zeile and zeile["anzahl"] <= 1:
            con.execute("DELETE FROM geraet WHERE id=?", (zeile["id"],))
        elif zeile:
            con.execute("UPDATE geraet SET anzahl=anzahl-1, geaendert=datetime('now','localtime') WHERE id=?", (zeile["id"],))
        if e:
            einzeln.ausbuchen(con, [e["id"]])
        elif not sn:
            platz = fach_kurz(con, platz_id)
            protokoll(con, "Entnommen", geraet=name, konzern=konzern_name(con, konzern_id), von=platz, anzahl=1)
            return {"ok": True, "name": name, "fach": platz}
        else:
            con.execute("INSERT INTO einzelgeraet (seriennummer, konzern_id, name, status, letzter_fach) VALUES (?,?,?,?,?)",
                        (sn, konzern_id, name, "raus", platz_id))
        platz = fach_kurz(con, platz_id)
        protokoll(con, "Rausgegeben", geraet=f"{name} (SN {sn})", konzern=konzern_name(con, konzern_id), von=platz, anzahl=1)
    return {"ok": True, "name": name, "fach": platz, "hinweis": hinweis}


# ---------------------------------------------------------------- Rein

class Rein(BaseModel):
    seriennummer: str = Field("", max_length=200)   # leer: Gerät ohne Seriennummer (z. B. Maus) – zählt nur die Stückzahl
    ziel: Literal["zurueck", "neu", "versand"]
    anzahl: int = Field(1, ge=1, le=999)
    konzern_id: Optional[int] = None
    name: Optional[str] = None
    code: str = ""
    fach_id: Optional[int] = None      # bei „neu“ bzw. wenn ein anderer Platz gewünscht ist


@router.post("/rein")
def rein(d: Rein) -> dict:
    sn = _sn(d.seriennummer)
    if not sn:
        return _rein_ohne_sn(d)
    with db.verbindung() as con:
        e = _einzel(con, sn, d.konzern_id, d.name)
        if e and e["status"] == "lager":
            raise HTTPException(409, f"Dieses Gerät ist laut Programm schon im Lager ({fach_kurz(con, e['fach_id']) if e['fach_id'] else '?'}).")
        if e and e["status"] == "versand":
            raise HTTPException(409, "Dieses Gerät liegt bereits im Versandregal.")
        if e:
            konzern_id, name = e["konzern_id"], e["name"]
        else:
            konzern_id, name = d.konzern_id, (d.name or "").strip()
            if not konzern_id or not name:
                raise HTTPException(400, "Bitte die Teilenummer scannen oder das Gerät auswählen.")
            if d.code:
                _code_merken(con, konzern_id, name, d.code)
        knz = konzern_name(con, konzern_id)

        if d.ziel == "versand":
            vf = versand_fach(con)
            if not vf:
                raise HTTPException(409, "Es ist noch kein Versandregal festgelegt (Verwaltung → Versand).")
            werte = (konzern_id, name, vf)
            _von_unterwegs_abziehen(con, e)
            if e:
                con.execute("UPDATE einzelgeraet SET status='versand', fach_id=?, unterwegs_id=NULL, geaendert=datetime('now','localtime') "
                            "WHERE id=?", (vf, e["id"]))
            else:
                con.execute("INSERT INTO einzelgeraet (seriennummer, konzern_id, name, status, fach_id) VALUES (?,?,?,?,?)",
                            (sn, *werte[:2], "versand", vf))
            platz = fach_kurz(con, vf)
            protokoll(con, "In Versand (an flex|pos)", geraet=f"{name} (SN {sn})", konzern=knz, nach=platz, anzahl=1)
            return {"ok": True, "name": name, "fach": platz, "versand": True}

        # zurück in den Bestand: alter Platz (gleiches Gerät) oder gewählter Platz (neues Gerät)
        fach = d.fach_id or (e["letzter_fach"] if e else None)
        if not fach:
            r = con.execute("SELECT fach_id FROM geraet WHERE konzern_id=? AND name=? COLLATE NOCASE AND anzahl>0 "
                            "ORDER BY anzahl DESC LIMIT 1", (konzern_id, name)).fetchone()
            fach = r[0] if r else None
        if not fach:
            raise HTTPException(400, "Bitte ein Fach wählen, in das das Gerät kommt.")
        platz = fach_kurz(con, fach)  # meldet sich, falls es das Fach nicht (mehr) gibt
        _von_unterwegs_abziehen(con, e)
        zusammenfuehren(con, konzern_id, fach, name, 1)
        if e:
            einzeln.einbuchen(con, [e["id"]], fach)
        else:
            con.execute("INSERT INTO einzelgeraet (seriennummer, konzern_id, name, status, fach_id) VALUES (?,?,?,?,?)",
                        (sn, konzern_id, name, "lager", fach))
        protokoll(con, "Zurückgebracht" if d.ziel == "zurueck" else "Eingelagert", geraet=f"{name} (SN {sn})",
                  konzern=knz, nach=platz, anzahl=1)
    return {"ok": True, "name": name, "fach": platz, "versand": False}


def _rein_ohne_sn(d: Rein) -> dict:
    name = (d.name or "").strip()
    if d.ziel != "neu":
        raise HTTPException(400, "Ohne Seriennummer kann ein Gerät nur als neues Gerät eingelagert werden.")
    if not d.konzern_id or not name:
        raise HTTPException(400, "Bitte das Gerät auswählen.")
    if not d.fach_id:
        raise HTTPException(400, "Bitte ein Fach wählen, in das das Gerät kommt.")
    with db.verbindung() as con:
        knz = konzern_name(con, d.konzern_id)
        platz = fach_kurz(con, d.fach_id)
        zusammenfuehren(con, d.konzern_id, d.fach_id, name, d.anzahl)
        if d.code:
            _code_merken(con, d.konzern_id, name, d.code)
        protokoll(con, "Eingelagert", geraet=name, konzern=knz, nach=platz, anzahl=d.anzahl)
    return {"ok": True, "name": name, "fach": platz, "versand": False, "anzahl": d.anzahl}


# ---------------------------------------------------------------- Umlagern (Gerät liegt schon im Lager)

class Umlagern(BaseModel):
    seriennummer: str = Field(..., min_length=1, max_length=200)
    fach_id: int
    konzern_id: Optional[int] = None   # nur nötig, wenn es die Seriennummer bei mehreren Geräten gibt
    name: Optional[str] = None


@router.post("/umlagern")
def umlagern(d: Umlagern) -> dict:
    with db.verbindung() as con:
        e = _einzel(con, d.seriennummer, d.konzern_id, d.name)
        if not e or e["status"] != "lager":
            raise HTTPException(409, "Dieses Gerät ist laut Programm nicht im Lager.")
        if e["fach_id"] == d.fach_id:
            raise HTTPException(400, "Das Gerät liegt bereits in diesem Fach.")
        von = fach_kurz(con, e["fach_id"]) if e["fach_id"] else "?"
        nach = fach_kurz(con, d.fach_id)
        if e["fach_id"]:
            z = con.execute("SELECT id, anzahl FROM geraet WHERE konzern_id=? AND name=? COLLATE NOCASE AND fach_id=?",
                            (e["konzern_id"], e["name"], e["fach_id"])).fetchone()
            if z and z["anzahl"] <= 1:
                con.execute("DELETE FROM geraet WHERE id=?", (z["id"],))
            elif z:
                con.execute("UPDATE geraet SET anzahl=anzahl-1 WHERE id=?", (z["id"],))
        zusammenfuehren(con, e["konzern_id"], d.fach_id, e["name"], 1)
        einzeln.einbuchen(con, [e["id"]], d.fach_id)
        protokoll(con, "Umgelagert", geraet=f"{e['name']} (SN {e['seriennummer']})",
                  konzern=konzern_name(con, e["konzern_id"]), von=von, nach=nach, anzahl=1)
    return {"ok": True, "name": e["name"], "fach": nach}


# ---------------------------------------------------------------- Versand

@router.get("/versand")
def versand_liste() -> dict:
    with db.verbindung() as con:
        r = con.execute("SELECT wert FROM einstellung WHERE schluessel='versand_regal'").fetchone()
        liste = [_beschreiben(con, e) for e in con.execute(
            "SELECT * FROM einzelgeraet WHERE status='versand' ORDER BY geaendert")]
        raus = [_beschreiben(con, e) for e in con.execute(
            "SELECT * FROM einzelgeraet WHERE status='raus' ORDER BY geaendert DESC")]
        regale = [dict(x) for x in con.execute("SELECT id, name FROM regal ORDER BY name")]
    return {"regal_id": int(r[0]) if r and r[0] else None, "regale": regale, "versand": liste, "raus": raus}


@router.post("/versand/{eid}/versendet")
def versendet(eid: int) -> dict:
    with db.verbindung() as con:
        e = con.execute("SELECT * FROM einzelgeraet WHERE id=? AND status='versand'", (eid,)).fetchone()
        if not e:
            raise HTTPException(404, "Nicht im Versandregal.")
        con.execute("UPDATE einzelgeraet SET status='versendet', fach_id=NULL, geaendert=datetime('now','localtime') "
                    "WHERE id=?", (eid,))
        protokoll(con, "Versendet an flex|pos", geraet=f"{e['name']} (SN {e['seriennummer']})",
                  konzern=konzern_name(con, e["konzern_id"]), anzahl=1)
    return {"ok": True}


class VersandRegal(BaseModel):
    regal_id: Optional[int] = None


@chef.post("/versandregal")
def versandregal_setzen(d: VersandRegal) -> dict:
    with db.verbindung() as con:
        if d.regal_id and not con.execute("SELECT 1 FROM regal WHERE id=?", (d.regal_id,)).fetchone():
            raise HTTPException(404, "Diesen Platz gibt es nicht mehr.")
        con.execute("INSERT OR REPLACE INTO einstellung(schluessel, wert) VALUES('versand_regal', ?)",
                    (str(d.regal_id or ""),))
    return {"ok": True}
