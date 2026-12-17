"""Mac: Programm „mITs Lager.app“ mit Symbol anlegen und einmalig ins Dock legen.

Wird bei jedem Start des Servers geprüft (und von mac_einrichten.command aufgerufen). So gibt es auf dem
Mac – wie die .exe unter Windows – ein Programm mit Bild, das man im Dock, im Launchpad, über Spotlight
oder im Ordner „Programme“ anklickt. Schließt man das Fenster, startet ein Klick aufs Dock-Symbol es neu.
"""
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from . import db

NAME = "mITs Lager"
KENNUNG = "de.lagerverwaltung.app"


def _ziel() -> Path:
    if os.access("/Applications", os.W_OK):  # Administratoren dürfen in „Programme“ schreiben
        return Path("/Applications") / f"{NAME}.app"
    return Path.home() / "Applications" / f"{NAME}.app"


def _skript() -> str:
    ordner = str(db.BASIS)
    return f'#!/bin/bash\ncd "{ordner}" && exec "{ordner}/.venv/bin/python" -m backend.fenster "$@"\n'


def _info() -> str:
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>CFBundleName</key><string>{NAME}</string>
  <key>CFBundleDisplayName</key><string>{NAME}</string>
  <key>CFBundleIdentifier</key><string>{KENNUNG}</string>
  <key>CFBundleExecutable</key><string>{NAME}</string>
  <key>CFBundleIconFile</key><string>lager</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>NSHighResolutionCapable</key><true/>
</dict></plist>
"""


def _symbol(app: Path) -> None:
    png = db.BASIS / "frontend" / "dist" / "icon-512.png"
    if not png.exists():
        return
    satz = Path(tempfile.mkdtemp()) / "lager.iconset"
    satz.mkdir()
    for g in (16, 32, 128, 256, 512):
        for faktor, zusatz in ((1, ""), (2, "@2x")):
            subprocess.run(["sips", "-z", str(g * faktor), str(g * faktor), str(png), "--out",
                            str(satz / f"icon_{g}x{g}{zusatz}.png")], capture_output=True)
    subprocess.run(["iconutil", "-c", "icns", str(satz), "-o", str(app / "Contents/Resources/lager.icns")],
                   capture_output=True)
    shutil.rmtree(satz.parent, ignore_errors=True)


def app_anlegen() -> Path:
    app = _ziel()
    programm = app / "Contents/MacOS" / NAME
    if not (programm.exists() and programm.read_text() == _skript()
            and (app / "Contents/Resources/lager.icns").exists()):
        (app / "Contents/MacOS").mkdir(parents=True, exist_ok=True)
        (app / "Contents/Resources").mkdir(parents=True, exist_ok=True)
        programm.write_text(_skript())
        programm.chmod(0o755)
        (app / "Contents/Info.plist").write_text(_info())
        _symbol(app)
        subprocess.run(["touch", str(app)], capture_output=True)  # Finder zeigt das neue Symbol
    alt = Path.home() / "Applications" / f"{NAME}.app"
    if alt != app and alt.exists():  # ältere Kopie im Benutzerordner entfernen (doppelt verwirrt nur)
        shutil.rmtree(alt, ignore_errors=True)
    return app


def ins_dock(app: Path) -> None:
    """Einmalig ins Dock legen. Nimmt er es wieder heraus, wird es nicht erneut hinzugefügt."""
    merker = db.DATEN_ORDNER / "fenster" / "im-dock"
    if merker.exists():
        return
    vorhanden = subprocess.run(["defaults", "read", "com.apple.dock", "persistent-apps"],
                               capture_output=True, text=True).stdout
    if f"{NAME}.app" not in vorhanden.replace("%20", " "):
        url = "file://" + str(app).replace(" ", "%20") + "/"
        eintrag = ("<dict><key>tile-data</key><dict><key>file-data</key><dict>"
                   f"<key>_CFURLString</key><string>{url}</string>"
                   "<key>_CFURLStringType</key><integer>15</integer></dict></dict></dict>")
        subprocess.run(["defaults", "write", "com.apple.dock", "persistent-apps", "-array-add", eintrag],
                       capture_output=True)
        subprocess.run(["killall", "Dock"], capture_output=True)  # Dock lädt sich in einer Sekunde neu
    merker.parent.mkdir(parents=True, exist_ok=True)
    merker.write_text("mITs Lager wurde einmal ins Dock gelegt.\n")


def einrichten() -> None:
    if sys.platform != "darwin":
        return
    try:
        ins_dock(app_anlegen())
    except Exception as e:  # darf den Start nie verhindern
        print("Mac-Programm konnte nicht angelegt werden:", e)


if __name__ == "__main__":
    einrichten()
    print(f"Programm „{NAME}“ liegt in {_ziel().parent} und im Dock.")
