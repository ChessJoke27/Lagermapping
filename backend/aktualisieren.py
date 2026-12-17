"""Updates aus GitHub – wie ein Launcher: „Update verfügbar → Aktualisieren“.

Quelle: das öffentliche Repo (nur Programmcode). Eine neue Version ist ein Git-Tag wie „v1.3.0“.
Ablauf beim Aktualisieren:
  1. Programmstand als ZIP von GitHub laden und prüfen,
  2. Datenbank sichern und die bisherigen Programmdateien in daten/update/ aufheben,
  3. Programmdateien ersetzen – der Ordner daten/ (Lager, Fotos, Logos, Sicherungen) wird NIE angefasst,
  4. Python-Bausteine aktualisieren, Programm neu starten.
Verbindungen gehen nur nach außen zu GitHub; nach innen bleibt alles wie gehabt gesperrt.
"""
from __future__ import annotations

import datetime
import io
import json
import os
import re
import shutil
import subprocess
import sys
import threading
import time
import urllib.request
import zipfile
from pathlib import Path
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException

from . import db
from .verwaltung import nur_chef, protokoll

REPO = "ChessJoke27/Lagermapping"
API = f"https://api.github.com/repos/{REPO}"
ROH = f"https://raw.githubusercontent.com/{REPO}"
PRUEF_ABSTAND = 24 * 3600
UPDATE_ORDNER = db.DATEN_ORDNER / "update"

# Was zum Programm gehört (wird ersetzt). Alles andere – vor allem daten/ – bleibt unberührt.
GANZ_ERSETZEN = ["backend", "frontend/dist"]   # vorher leeren, damit entfernte Dateien verschwinden
PROGRAMM_ORDNER = GANZ_ERSETZEN + ["frontend/src", "frontend/public", "tests", "installer"]  # nur überschreiben
PROGRAMM_DATEIEN = re.compile(r"^[^/]+\.(command|bat|vbs|txt|md|ico|exe)$|^frontend/[^/]+\.(json|js|html)$|^\.gitignore$")

router = APIRouter(prefix="/api/admin/update", dependencies=[Depends(nur_chef)])

_zustand = {"laeuft": False, "schritt": "", "fehler": "", "fertig": False}
_sperre = threading.Lock()


def version_tupel(v: str) -> tuple:
    zahlen = re.findall(r"\d+", v or "")
    return tuple(int(z) for z in zahlen[:3]) + (0,) * (3 - len(zahlen[:3]))


def ssl_kontext():
    """Zertifikate für HTTPS. Python von python.org auf dem Mac bringt keine mit („Install Certificates“
    wurde meist nie ausgeführt) – darum die Zertifikate aus dem Paket certifi verwenden, falls vorhanden."""
    import ssl
    try:
        import certifi
        return ssl.create_default_context(cafile=certifi.where())
    except Exception:
        return ssl.create_default_context()


def _holen(url: str, zeit: float = 10) -> bytes:
    anfrage = urllib.request.Request(url, headers={"User-Agent": "mITs-Lager-Updater", "Accept": "application/vnd.github+json"})
    with urllib.request.urlopen(anfrage, timeout=zeit, context=ssl_kontext()) as r:
        return r.read()


def _einstellung(schluessel: str) -> Optional[str]:
    with db.verbindung() as con:
        r = con.execute("SELECT wert FROM einstellung WHERE schluessel=?", (schluessel,)).fetchone()
    return r[0] if r else None


def _setzen(schluessel: str, wert: str) -> None:
    with db.verbindung() as con:
        con.execute("INSERT OR REPLACE INTO einstellung VALUES (?, ?)", (schluessel, wert))


def neueste_version() -> dict:
    """Höchsten Versions-Tag auf GitHub suchen und die Änderungsnotizen dazu holen."""
    tags = json.loads(_holen(f"{API}/tags?per_page=100"))
    versionen = [t["name"] for t in tags if re.fullmatch(r"v?\d+\.\d+(\.\d+)?", t["name"])]
    if not versionen:
        return {"version": "", "tag": "", "notizen": ""}
    tag = max(versionen, key=version_tupel)
    notizen = ""
    try:
        text = _holen(f"{ROH}/{tag}/AENDERUNGEN.md").decode("utf-8")
        # nur der Abschnitt der neuen Version(en)
        abschnitte = re.split(r"(?m)^## ", text)
        notizen = "\n".join("## " + a.strip() for a in abschnitte[1:]
                            if version_tupel(a.split("\n", 1)[0]) > version_tupel(_aktuell()))
    except Exception:
        pass
    return {"version": tag.lstrip("v"), "tag": tag, "notizen": notizen}


def _aktuell() -> str:
    from .main import VERSION
    return VERSION


def pruefen(erzwingen: bool = False) -> dict:
    """Ohne erzwingen nur den zuletzt gemerkten Stand liefern (blockiert nie, auch ohne Internet)."""
    info = json.loads(_einstellung("update_info") or "{}")
    if erzwingen:
        try:
            info = dict(neueste_version(), geprueft=time.time(), fehler="")
        except Exception as e:
            if getattr(e, "code", None) == 404:
                grund = "Update-Quelle auf GitHub nicht gefunden (ist das Repository öffentlich?)."
            elif getattr(e, "code", None) == 403:
                grund = "GitHub lässt gerade keine Abfrage zu – später erneut versuchen."
            elif "CERTIFICATE" in str(e).upper():
                grund = "Sichere Verbindung zu GitHub nicht möglich (Zertifikate fehlen). Bitte einmal das Programm neu installieren."
            else:
                ursache = str(getattr(e, "reason", "") or e)[:160]
                grund = f"GitHub nicht erreichbar – keine Internetverbindung? ({e.__class__.__name__}: {ursache})"
            info = dict(info, geprueft=time.time(), fehler=grund)
        _setzen("update_info", json.dumps(info))
    aktuell = _aktuell()
    neu = info.get("version", "")
    return {
        "aktuell": aktuell, "neu": neu, "notizen": info.get("notizen", ""), "fehler": info.get("fehler", ""),
        "verfuegbar": bool(neu) and version_tupel(neu) > version_tupel(aktuell),
        "geprueft": datetime.datetime.fromtimestamp(info["geprueft"]).strftime("%d.%m.%Y %H:%M") if info.get("geprueft") else "",
        "installation": dict(_zustand),
    }


def taeglich_pruefen_starten() -> None:
    """Hintergrund: einmal am Tag nachsehen (nur lesen – installiert wird nie ohne Klick)."""
    def schleife() -> None:
        time.sleep(60)
        while True:
            try:
                info = json.loads(_einstellung("update_info") or "{}")
                abstand = 600 if info.get("fehler") else PRUEF_ABSTAND  # nach Fehler (z. B. Netz beim Start noch nicht da) bald erneut
                if time.time() - info.get("geprueft", 0) > abstand:
                    pruefen(erzwingen=True)
            except Exception as e:
                print("Update-Prüfung fehlgeschlagen:", e)
            time.sleep(300)
    threading.Thread(target=schleife, daemon=True, name="update-pruefung").start()


# ---------------------------------------------------------------- Installieren

def _programm_sichern(ziel: Path) -> None:
    with zipfile.ZipFile(ziel, "w", zipfile.ZIP_DEFLATED) as z:
        for ordner in GANZ_ERSETZEN:
            for p in (db.BASIS / ordner).rglob("*"):
                if p.is_file() and "__pycache__" not in p.parts:
                    z.write(p, p.relative_to(db.BASIS).as_posix())
        for p in db.BASIS.iterdir():
            if p.is_file() and PROGRAMM_DATEIEN.match(p.name):
                z.write(p, p.name)


def _entpacken_und_pruefen(inhalt: bytes) -> tuple:
    z = zipfile.ZipFile(io.BytesIO(inhalt))
    namen = z.namelist()
    wurzel = namen[0].split("/")[0] + "/"  # GitHub packt alles in „Besitzer-Repo-abc123/“
    noetig = ["backend/main.py", "backend/db.py", "frontend/dist/index.html", "requirements.txt"]
    for n in noetig:
        if wurzel + n not in namen:
            raise ValueError(f"Das Update ist unvollständig ({n} fehlt).")
    return z, wurzel


def installieren(tag: str) -> None:
    from .daten_io import backup_erstellen
    try:
        _zustand.update(laeuft=True, schritt="Lade Update von GitHub …", fehler="", fertig=False)
        inhalt = _holen(f"{API}/zipball/{tag}", zeit=120)
        z, wurzel = _entpacken_und_pruefen(inhalt)

        _zustand["schritt"] = "Sichere Lager und bisherige Programmversion …"
        UPDATE_ORDNER.mkdir(parents=True, exist_ok=True)
        backup_erstellen("vor-update")
        _programm_sichern(UPDATE_ORDNER / f"programm_{_aktuell()}_{datetime.datetime.now():%Y-%m-%d_%H-%M}.zip")

        _zustand["schritt"] = "Ersetze Programmdateien …"
        for ordner in GANZ_ERSETZEN:  # alte Programmordner leeren (gelöschte Dateien sollen weg sein)
            pfad = db.BASIS / ordner
            if pfad.is_dir() and any(n.startswith(wurzel + ordner + "/") for n in z.namelist()):
                shutil.rmtree(pfad)
        for name in z.namelist():
            rel = name[len(wurzel):]
            if not rel or name.endswith("/"):
                continue
            teile = rel.split("/")
            if teile[0] in ("daten", ".venv", "node_modules") or ".." in teile:
                continue  # Daten und Umgebung niemals überschreiben
            if not (any(rel.startswith(o + "/") for o in PROGRAMM_ORDNER) or PROGRAMM_DATEIEN.match(rel)):
                continue
            ziel = db.BASIS / rel
            ziel.parent.mkdir(parents=True, exist_ok=True)
            ziel.write_bytes(z.read(name))
            if ziel.suffix == ".command":
                ziel.chmod(0o755)

        _zustand["schritt"] = "Aktualisiere Python-Bausteine …"
        subprocess.run([sys.executable, "-m", "pip", "install", "-q", "--disable-pip-version-check", "-r",
                        str(db.BASIS / "requirements.txt")], check=False, timeout=600)
        if (db.BASIS / "requirements-fenster.txt").exists():
            subprocess.run([sys.executable, "-m", "pip", "install", "-q", "--disable-pip-version-check", "-r",
                            str(db.BASIS / "requirements-fenster.txt")], check=False, timeout=600)

        with db.verbindung() as con:
            protokoll(con, "Programm aktualisiert", von=_aktuell(), nach=tag.lstrip("v"))
        _setzen("update_info", "{}")
        _zustand.update(schritt="Fertig – das Programm startet neu …", fertig=True)
        neu_starten_nach_update()
    except Exception as e:
        _zustand.update(fehler=f"Update fehlgeschlagen: {e}. Das Lager ist unverändert.", schritt="")
        print("Update fehlgeschlagen:", e)
    finally:
        _zustand["laeuft"] = False


def neu_starten_nach_update() -> None:
    """Mit dem neuen Programmcode neu starten – je nachdem, wie das Programm gestartet wurde."""
    from . import main as hauptprogramm
    art = hauptprogramm.STARTART
    if art == "tray":
        return  # Windows: der Update-Wächter im Infobereich startet von selbst neu
    if art == "launchd" or os.environ.get("XPC_SERVICE_NAME", "").startswith("de.lagerverwaltung"):
        threading.Timer(2, lambda: os._exit(0)).start()  # Mac: der Autostart (launchd) startet sofort neu
        return
    # sonst: neuen Prozess starten – er löst diesen hier ab
    def neu() -> None:
        flags = 0x00000008 if sys.platform == "win32" else 0
        subprocess.Popen([sys.executable, "-m", "backend.main", "--kein-browser"], cwd=str(db.BASIS),
                         creationflags=flags, close_fds=True)
    threading.Timer(2, neu).start()


@router.get("")
def update_status() -> dict:
    return pruefen()


@router.post("/pruefen")
def update_pruefen() -> dict:
    return pruefen(erzwingen=True)


@router.post("/installieren")
def update_installieren() -> dict:
    info = pruefen()
    if not info["verfuegbar"]:
        info = pruefen(erzwingen=True)
    if not info["verfuegbar"]:
        raise HTTPException(400, "Es gibt kein neueres Update.")
    if (db.BASIS / ".git").exists():
        raise HTTPException(400, "Dieser Ordner ist eine Entwickler-Kopie (Git). Bitte dort mit „git pull“ aktualisieren.")
    with _sperre:
        if _zustand["laeuft"]:
            raise HTTPException(409, "Das Update läuft bereits.")
        _zustand["laeuft"] = True
    threading.Thread(target=installieren, args=("v" + info["neu"],), daemon=True, name="update").start()
    return {"ok": True}
