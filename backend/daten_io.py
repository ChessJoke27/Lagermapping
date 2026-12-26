"""Excel-Import/-Export und Datensicherung.

Backups: Beim Start und danach alle 24 Stunden wird automatisch eine Kopie der
Datenbank in daten/backups/ abgelegt (die letzten 30 bleiben erhalten). Optional
zusätzlich in einen frei wählbaren Ordner (z. B. USB-Stick oder Netzlaufwerk).
"""
from __future__ import annotations

import datetime
import io
import re
import shutil
import sqlite3
import threading
import time
from pathlib import Path
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Request
from fastapi.responses import FileResponse, Response
from pydantic import BaseModel

from . import db
from .verwaltung import nur_chef, angemeldet, protokoll, zusammenfuehren

router = APIRouter(prefix="/api/admin", dependencies=[Depends(angemeldet)])

BACKUP_ORDNER = db.DATEN_ORDNER / "backups"
BEHALTEN = 30
SPALTEN = ["Firma", "Gerät", "Anzahl", "Regal", "Fach", "Abschnitt", "Notiz"]  # Fach = von unten, Abschnitt = von links
XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"


# ================================================================ Backup

def _einstellung(schluessel: str) -> str:
    with db.verbindung() as con:
        r = con.execute("SELECT wert FROM einstellung WHERE schluessel=?", (schluessel,)).fetchone()
    return r[0] if r else ""


def backup_erstellen(grund: str = "auto") -> Path:
    BACKUP_ORDNER.mkdir(parents=True, exist_ok=True)
    stempel = datetime.datetime.now().strftime("%Y-%m-%d_%H-%M-%S")
    ziel = BACKUP_ORDNER / f"lager_{stempel}_{grund}.db"
    nr = 2
    while ziel.exists():  # zwei Sicherungen in derselben Sekunde
        ziel = BACKUP_ORDNER / f"lager_{stempel}-{nr}_{grund}.db"
        nr += 1
    quelle = db.verbinden()
    try:
        kopie = sqlite3.connect(ziel)
        with kopie:
            quelle.backup(kopie)
        kopie.close()
    finally:
        quelle.close()
    # Alte automatische Backups aufräumen
    # (der Stand vor dem Neu-Einräumen bleibt, bis ihn jemand selbst löscht)
    def zu_alt(ordner: Path) -> list:
        return sorted(p for p in ordner.glob("lager_*.db") if not p.stem.endswith("_vor-einraeumen"))[:-BEHALTEN]
    for alt in zu_alt(BACKUP_ORDNER):
        alt.unlink(missing_ok=True)
    # Zusätzliche Kopie in den eingestellten Ordner (falls vorhanden und erreichbar)
    extra = _einstellung("backup_ordner").strip()
    if extra:
        try:
            ordner = Path(extra)
            if ordner.is_dir():
                shutil.copy2(ziel, ordner / ziel.name)
                for alt in zu_alt(ordner):
                    alt.unlink(missing_ok=True)
        except OSError as e:
            print("Backup in Zusatzordner fehlgeschlagen:", e)
    return ziel


def _heute_gesichert() -> bool:
    heute = datetime.date.today().isoformat()
    return any(p.name.startswith(f"lager_{heute}") for p in BACKUP_ORDNER.glob("lager_*.db"))


_backup_laeuft = False


def auto_backup_starten() -> None:
    """Hintergrund-Thread: einmal täglich sichern (geprüft jede Stunde). Nur einmal pro Programmstart."""
    global _backup_laeuft
    if _backup_laeuft:
        return
    _backup_laeuft = True
    def schleife() -> None:
        while True:
            try:
                if db.DB_PFAD.exists() and not _heute_gesichert():
                    backup_erstellen("auto")
            except Exception as e:  # Backup darf das Programm nie stoppen
                print("Automatisches Backup fehlgeschlagen:", e)
            time.sleep(3600)

    threading.Thread(target=schleife, daemon=True, name="auto-backup").start()


def _backup_datei(name: str) -> Path:
    if not re.fullmatch(r"lager_[\w\-]+\.db", name):
        raise HTTPException(400, "Ungültiger Dateiname.")
    p = BACKUP_ORDNER / name
    if not p.is_file():
        raise HTTPException(404, "Backup nicht gefunden.")
    return p


@router.get("/backups")
def backups() -> dict:
    BACKUP_ORDNER.mkdir(parents=True, exist_ok=True)
    liste = []
    for p in sorted(BACKUP_ORDNER.glob("lager_*.db"), reverse=True):
        st = p.stat()
        liste.append({"name": p.name, "groesse": st.st_size,
                      "zeit": datetime.datetime.fromtimestamp(st.st_mtime).strftime("%d.%m.%Y %H:%M"),
                      "grund": p.stem.split("_")[-1]})
    return {"ordner": str(BACKUP_ORDNER), "zusatzordner": _einstellung("backup_ordner"), "backups": liste}


@router.post("/backups")
def backup_jetzt() -> dict:
    p = backup_erstellen("manuell")
    return {"name": p.name}


@router.get("/backups/{name}")
def backup_laden(name: str) -> FileResponse:
    return FileResponse(_backup_datei(name), filename=name, media_type="application/octet-stream")


@router.post("/backups/{name}/wiederherstellen", dependencies=[Depends(nur_chef)])
def wiederherstellen(name: str) -> dict:
    quelle_pfad = _backup_datei(name)
    sicherung = backup_erstellen("vor-wiederherstellung")
    quelle = sqlite3.connect(quelle_pfad)
    ziel = db.verbinden()
    try:
        quelle.backup(ziel)
    finally:
        quelle.close()
        ziel.close()
    db.migrieren()  # falls das Backup von einer älteren Programmversion stammt
    with db.verbindung() as con:
        protokoll(con, "Backup wiederhergestellt", von=name, nach=f"vorheriger Stand: {sicherung.name}")
    return {"ok": True, "sicherung": sicherung.name}


# ================================================================ Lagerpaket (Umzug auf einen anderen Rechner)

PAKET_ENDUNG = ".lagerpaket"


@router.get("/paket", dependencies=[Depends(nur_chef)])
def paket_exportieren() -> Response:
    """Komplettes Lager (Lagerplan, Bestand, Artikel, Benutzer, Verlauf, Fotos) als eine Datei."""
    import tempfile
    import zipfile

    with tempfile.TemporaryDirectory() as tmp:
        kopie_pfad = Path(tmp) / "lager.db"
        quelle = db.verbinden()
        try:
            kopie = sqlite3.connect(kopie_pfad)
            with kopie:
                quelle.backup(kopie)
            kopie.close()
        finally:
            quelle.close()
        puffer = io.BytesIO()
        with zipfile.ZipFile(puffer, "w", zipfile.ZIP_DEFLATED) as z:
            z.write(kopie_pfad, "lager.db")
            if db.BILDER_ORDNER.is_dir():
                for bild in db.BILDER_ORDNER.glob("*.jpg"):
                    z.write(bild, f"bilder/{bild.name}")
            if db.LOGO_ORDNER.is_dir():
                for logo in db.LOGO_ORDNER.glob("k*.png"):
                    z.write(logo, f"logos/{logo.name}")
            z.writestr("info.txt", f"Lagerverwaltung – Lagerpaket vom {datetime.datetime.now():%d.%m.%Y %H:%M}\n"
                                   "Einspielen: Verwaltung → Excel & Backup → Lagerpaket einspielen.\n")
    name = f"Lager_{datetime.date.today():%Y-%m-%d}{PAKET_ENDUNG}"
    return Response(puffer.getvalue(), media_type="application/zip",
                    headers={"Content-Disposition": f'attachment; filename="{name}"'})


def paket_einspielen_aus(inhalt: bytes) -> dict:
    """Lagerpaket prüfen und das aktuelle Lager damit ersetzen (vorher wird gesichert)."""
    import tempfile
    import zipfile

    try:
        z = zipfile.ZipFile(io.BytesIO(inhalt))
        roh = z.read("lager.db")
    except (zipfile.BadZipFile, KeyError):
        raise HTTPException(400, "Das ist kein gültiges Lagerpaket.")
    if not roh.startswith(b"SQLite format 3\x00"):
        raise HTTPException(400, "Im Lagerpaket fehlt die Lagerdatenbank.")
    with tempfile.TemporaryDirectory() as tmp:
        neu_pfad = Path(tmp) / "lager.db"
        neu_pfad.write_bytes(roh)
        neu = sqlite3.connect(neu_pfad)
        try:
            tabellen = {r[0] for r in neu.execute("SELECT name FROM sqlite_master WHERE type='table'")}
            if not {"regal", "fach", "geraet", "konzern"} <= tabellen:
                raise HTTPException(400, "Das Lagerpaket ist unvollständig.")
            regale = neu.execute("SELECT COUNT(*) FROM regal").fetchone()[0]
            geraete = neu.execute("SELECT COALESCE(SUM(anzahl),0) FROM geraet").fetchone()[0]
            sicherung = backup_erstellen("vor-lagerpaket")
            ziel = db.verbinden()
            try:
                neu.backup(ziel)
            finally:
                ziel.close()
        finally:
            neu.close()
    # Fotos: bisherige zur Sicherheit aufheben, dann die aus dem Paket übernehmen
    bilder = [n for n in z.namelist() if re.fullmatch(r"bilder/[a-z0-9_\-]+\.jpg", n)]
    if db.BILDER_ORDNER.is_dir() and any(db.BILDER_ORDNER.iterdir()):
        alt = BACKUP_ORDNER / f"bilder_{datetime.datetime.now():%Y-%m-%d_%H-%M-%S}"
        shutil.copytree(db.BILDER_ORDNER, alt)
        shutil.rmtree(db.BILDER_ORDNER)
    if bilder:
        db.BILDER_ORDNER.mkdir(parents=True, exist_ok=True)
        for n in bilder:
            (db.BILDER_ORDNER / Path(n).name).write_bytes(z.read(n))
    logos = [n for n in z.namelist() if re.fullmatch(r"logos/k\d+\.png", n)]
    if logos:
        if db.LOGO_ORDNER.is_dir():
            shutil.rmtree(db.LOGO_ORDNER)
        db.LOGO_ORDNER.mkdir(parents=True, exist_ok=True)
        for n in logos:
            (db.LOGO_ORDNER / Path(n).name).write_bytes(z.read(n))
    db.migrieren()
    from . import verwaltung
    verwaltung._sitzungen.clear()  # Benutzer kommen aus dem Paket → alle neu anmelden
    with db.verbindung() as con:
        protokoll(con, "Lagerpaket eingespielt", nach=f"{regale} Regale, {geraete} Teile, {len(bilder)} Fotos",
                  von=f"vorheriger Stand: {sicherung.name}", person="Einrichtung")
    return {"ok": True, "regale": regale, "teile": geraete, "fotos": len(bilder), "sicherung": sicherung.name}


@router.post("/paket", dependencies=[Depends(nur_chef)])
async def paket_einspielen(request: Request) -> dict:
    return paket_einspielen_aus(await request.body())


einrichtung = APIRouter()


@einrichtung.post("/api/einrichtung/paket")
async def erstes_paket(request: Request) -> dict:
    """Frisch installiertes, leeres Lager: Lagerpaket ohne PIN einspielen (danach gelten die PINs aus dem Paket)."""
    with db.verbindung() as con:
        leer = (con.execute("SELECT COUNT(*) FROM benutzer").fetchone()[0] == 0
                and con.execute("SELECT COUNT(*) FROM regal").fetchone()[0] == 0)
    if not leer:
        raise HTTPException(403, "Das geht nur bei einem frisch eingerichteten, leeren Lager. Sonst bitte unter Verwaltung einspielen.")
    return paket_einspielen_aus(await request.body())


class Zusatzordner(BaseModel):
    ordner: str = ""


@router.put("/backups/zusatzordner", dependencies=[Depends(nur_chef)])
def zusatzordner(d: Zusatzordner) -> dict:
    pfad = d.ordner.strip()
    if pfad and not Path(pfad).is_dir():
        raise HTTPException(400, f"Den Ordner „{pfad}“ gibt es nicht (oder er ist gerade nicht erreichbar).")
    with db.verbindung() as con:
        con.execute("INSERT OR REPLACE INTO einstellung VALUES ('backup_ordner', ?)", (pfad,))
    return {"ok": True}


# ================================================================ Excel

def _mappe_bestand():
    from openpyxl import Workbook
    from openpyxl.styles import Font, PatternFill
    from openpyxl.utils import get_column_letter

    wb = Workbook()
    ws = wb.active
    ws.title = "Bestand"
    ws.append(SPALTEN)
    with db.verbindung() as con:
        rows = con.execute(
            "SELECT k.name AS konzern, g.name, g.anzahl, r.name AS regal, r.art, f.ebene, f.spalte, g.notiz"
            " FROM geraet g JOIN konzern k ON k.id=g.konzern_id JOIN fach f ON f.id=g.fach_id"
            " JOIN regal r ON r.id=f.regal_id WHERE g.anzahl > 0"
            " ORDER BY k.name COLLATE NOCASE, r.name COLLATE NOCASE, f.ebene, f.spalte, g.name").fetchall()
        for r in rows:
            ws.append([r["konzern"], r["name"], r["anzahl"], r["regal"], "Boden" if r["art"] == "stellflaeche" else r["ebene"],
                       "" if r["art"] == "stellflaeche" else r["spalte"], r["notiz"]])

        ws2 = wb.create_sheet("Regale")
        ws2.append(["Regal", "Beschreibung", "Fächer (übereinander)", "Abschnitte je Fach", "Breite (cm)", "Tiefe (cm)",
                    "Höhe (cm)", "x (cm)", "y (cm)", "Drehung", "Art"])
        for r in con.execute("SELECT * FROM regal ORDER BY name COLLATE NOCASE"):
            ws2.append([r["name"], r["beschreibung"], r["ebenen"], r["faecher"], r["breite"], r["tiefe"],
                        r["hoehe"], r["x"], r["y"], r["drehung"], "Stellfläche" if r["art"] == "stellflaeche" else "Regal"])

        ws3 = wb.create_sheet("Verlauf")
        ws3.append(["Zeit", "Aktion", "Gerät", "Firma", "Von", "Nach", "Anzahl", "Wer"])
        for v in con.execute("SELECT * FROM verlauf ORDER BY id DESC"):
            ws3.append([v["zeit"], v["aktion"], v["geraet"], v["konzern"], v["von"], v["nach"], v["anzahl"], v["person"]])

    kopf = PatternFill("solid", fgColor="1E293B")
    for blatt in wb.worksheets:
        for zelle in blatt[1]:
            zelle.font = Font(bold=True, color="FFFFFF")
            zelle.fill = kopf
        blatt.freeze_panes = "A2"
        blatt.auto_filter.ref = blatt.dimensions
        for i, spalte in enumerate(blatt.columns, start=1):
            breite = max((len(str(z.value)) for z in spalte if z.value is not None), default=8)
            blatt.column_dimensions[get_column_letter(i)].width = min(max(10, breite + 2), 60)
    return wb


@router.get("/excel/export")
def excel_export() -> Response:
    puffer = io.BytesIO()
    _mappe_bestand().save(puffer)
    name = f"Lagerbestand_{datetime.date.today():%Y-%m-%d}.xlsx"
    return Response(puffer.getvalue(), media_type=XLSX,
                    headers={"Content-Disposition": f'attachment; filename="{name}"'})


@router.get("/excel/vorlage")
def excel_vorlage() -> Response:
    from openpyxl import Workbook
    from openpyxl.styles import Font

    wb = Workbook()
    ws = wb.active
    ws.title = "Bestand"
    ws.append(SPALTEN)
    for z in ws[1]:
        z.font = Font(bold=True)
    for spalte, breite in zip("ABCDEFG", (16, 40, 9, 9, 8, 8, 34)):
        ws.column_dimensions[spalte].width = breite
    hilfe = wb.create_sheet("Hilfe")
    for zeile in [
        ["So füllen Sie die Tabelle aus:"],
        ["Firma", "Name der Firma. Neue Firmen werden automatisch angelegt."],
        ["Gerät", "Gerätebezeichnung, z. B. Bondrucker Epson TM-T88VI"],
        ["Anzahl", "Ganze Zahl ab 1"],
        ["Regal", "Name genau wie im Lagerplan, z. B. R1 – oder eine Stellfläche, z. B. S1 (muss schon angelegt sein)"],
        ["Fach", "Fach von unten gezählt (1 = unterster Boden). Bei Stellflächen leer lassen oder „Boden“."],
        ["Abschnitt", "nur bei unterteilten Fächern: von links gezählt (leer lassen = 1)"],
        ["Notiz", "optional"],
        [],
        ["Beispiel:", "Edeka | Bondrucker Epson TM-T88VI | 2 | R1 | 3 | 1 | Filiale Rostock"],
    ]:
        hilfe.append(zeile)
    hilfe.column_dimensions["A"].width = 14
    hilfe.column_dimensions["B"].width = 80
    puffer = io.BytesIO()
    wb.save(puffer)
    return Response(puffer.getvalue(), media_type=XLSX,
                    headers={"Content-Disposition": 'attachment; filename="Lager_Importvorlage.xlsx"'})


def _zahl(wert) -> Optional[int]:
    if wert is None or str(wert).strip() == "":
        return None
    try:
        f = float(str(wert).replace(",", "."))
    except ValueError:
        return -1
    return int(f) if f == int(f) else -1


def _import_pruefen(inhalt: bytes) -> List[dict]:
    from openpyxl import load_workbook

    try:
        wb = load_workbook(io.BytesIO(inhalt), read_only=True, data_only=True)
    except Exception:
        raise HTTPException(400, "Die Datei ließ sich nicht als Excel-Datei (.xlsx) öffnen.")
    ws = wb["Bestand"] if "Bestand" in wb.sheetnames else wb.worksheets[0]
    zeilen = list(ws.iter_rows(values_only=True))
    if not zeilen:
        raise HTTPException(400, "Die Tabelle ist leer.")
    kopf = [str(z or "").strip().lower().replace("ä", "ae") for z in zeilen[0]]
    # Ältere Tabellen hatten „Ebene“ (von unten) und „Fach“ (von links) – die werden weiter verstanden.
    alt = "ebene" in kopf
    zuordnung = {"Firma": "konzern", "Gerät": "geraet", "Anzahl": "anzahl", "Regal": "regal", "Notiz": "notiz",
                 "Fach": "ebene" if alt else "fach", "Abschnitt": "fach" if alt else "abschnitt"}
    index = {}
    for name, schluessel in zuordnung.items():
        if schluessel in kopf:
            index[name] = kopf.index(schluessel)
    if "Firma" not in index and "firma" in kopf:  # neue Vorlagen heißen „Firma“, ältere „Konzern“
        index["Firma"] = kopf.index("firma")
    fehlend = [n for n in ("Firma", "Gerät", "Anzahl", "Regal", "Fach") if n not in index]
    if fehlend:
        raise HTTPException(400, "In der ersten Zeile fehlen die Spalten: " + ", ".join(fehlend)
                            + ". Am besten die Vorlage verwenden.")

    with db.verbindung() as con:
        regale = {r["name"].lower(): dict(r) for r in con.execute("SELECT id, name, ebenen, faecher, art FROM regal")}

    ergebnis = []
    for nr, zeile in enumerate(zeilen[1:], start=2):
        def feld(n):
            i = index.get(n)
            return zeile[i] if i is not None and i < len(zeile) else None

        werte = {n: feld(n) for n in SPALTEN}
        if all(v is None or str(v).strip() == "" for v in werte.values()):
            continue
        fehler = []
        konzern = str(werte["Firma"] or "").strip()
        geraet = " ".join(str(werte["Gerät"] or "").split())
        anzahl = _zahl(werte["Anzahl"])
        regal_name = str(werte["Regal"] or "").strip()
        ebene = _zahl(werte["Fach"])
        fach = _zahl(werte["Abschnitt"]) or 1
        if not konzern:
            fehler.append("Firma fehlt")
        if not geraet:
            fehler.append("Gerät fehlt")
        if anzahl is None or anzahl < 1:
            fehler.append("Anzahl muss eine ganze Zahl ab 1 sein")
        regal = regale.get(regal_name.lower())
        if not regal:
            fehler.append(f"„{regal_name}“ gibt es im Lagerplan nicht" if regal_name else "Regal fehlt")
        elif regal["art"] == "stellflaeche":
            ebene = fach = 1  # nur ein Platz: auf dem Boden
        else:
            if ebene is None or not (1 <= ebene <= regal["ebenen"]):
                fehler.append(f"Fach muss 1–{regal['ebenen']} sein")
            if fach < 1 or fach > regal["faecher"]:
                fehler.append(f"Abschnitt muss 1–{regal['faecher']} sein")
        ergebnis.append({
            "zeile": nr, "konzern": konzern, "geraet": geraet, "anzahl": anzahl,
            "regal": regal["name"] if regal else regal_name, "regal_id": regal["id"] if regal else None,
            "ebene": ebene, "fach": fach, "art": regal["art"] if regal else "regal", "notiz": str(werte["Notiz"] or "").strip()[:300],
            "fehler": "; ".join(fehler),
        })
    return ergebnis


@router.post("/excel/import", dependencies=[Depends(nur_chef)])
async def excel_import(request: Request, uebernehmen: bool = False) -> dict:
    """Ohne ?uebernehmen=true nur prüfen (Vorschau). Mit: gültige Zeilen einlagern."""
    inhalt = await request.body()
    if len(inhalt) > 20 * 1024 * 1024:
        raise HTTPException(400, "Die Datei ist zu groß (max. 20 MB).")
    zeilen = _import_pruefen(inhalt)
    gueltig = [z for z in zeilen if not z["fehler"]]
    if uebernehmen and gueltig:
        backup_erstellen("vor-import")
        with db.verbindung() as con:
            konzerne = {r["name"].lower(): r["id"] for r in con.execute("SELECT id, name FROM konzern")}
            farben = ["#eab308", "#1d4ed8", "#16a34a", "#dc2626", "#9333ea", "#ea580c", "#0891b2", "#db2777"]
            for z in gueltig:
                kid = konzerne.get(z["konzern"].lower())
                if kid is None:
                    kid = con.execute("INSERT INTO konzern (name, farbe) VALUES (?, ?)",
                                      (z["konzern"], farben[len(konzerne) % len(farben)])).lastrowid
                    konzerne[z["konzern"].lower()] = kid
                fid = con.execute("SELECT id FROM fach WHERE regal_id=? AND ebene=? AND spalte=?",
                                  (z["regal_id"], z["ebene"], z["fach"])).fetchone()[0]
                zusammenfuehren(con, kid, fid, z["geraet"], z["anzahl"], z["notiz"])
            protokoll(con, "Excel-Import", anzahl=sum(z["anzahl"] for z in gueltig),
                      nach=f"{len(gueltig)} Zeilen übernommen")
    return {
        "zeilen": zeilen, "gueltig": len(gueltig), "fehlerhaft": len(zeilen) - len(gueltig),
        "uebernommen": bool(uebernehmen and gueltig),
    }
