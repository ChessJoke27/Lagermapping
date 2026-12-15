"""Lagerverwaltung ohne Kommandozeilenfenster starten.

Der Server läuft unsichtbar im Hintergrund. Unten rechts im Infobereich (neben der Uhr)
erscheint ein Lager-Symbol mit dem Menü: Lager öffnen · Mit Windows starten · Beenden.
Meldungen, die früher im schwarzen Fenster standen, landen in daten/server.log.

Start: über „Lager starten.vbs“ (bzw. die Verknüpfung auf dem Desktop).
"""
from __future__ import annotations

import datetime
import os
import sys
import threading
import time
from pathlib import Path

from . import db

LOG = db.DATEN_ORDNER / "server.log"
STARTER = db.BASIS / "mITs Lager.exe"
if not STARTER.exists():
    STARTER = db.BASIS / "Lager starten.vbs"
SYMBOL = db.BASIS / "lager.ico"
STARTORDNER = Path(os.environ.get("APPDATA", "")) / "Microsoft" / "Windows" / "Start Menu" / "Programs" / "Startup"
AUTOSTART = STARTORDNER / "Lagerverwaltung.vbs"


def _ausgabe_in_datei() -> None:
    """Ohne Konsolenfenster gibt es kein stdout – alles in daten/server.log schreiben."""
    db.DATEN_ORDNER.mkdir(exist_ok=True)
    # Log klein halten: über 2 MB wird neu begonnen
    if LOG.exists() and LOG.stat().st_size > 2 * 1024 * 1024:
        LOG.replace(LOG.with_suffix(".alt.log"))
    datei = open(LOG, "a", encoding="utf-8", buffering=1)
    sys.stdout = sys.stderr = datei
    print(f"\n=== Start {datetime.datetime.now():%d.%m.%Y %H:%M:%S} ===")


def meldung(text: str, fehler: bool = False) -> None:
    print(text)
    if sys.platform == "win32":
        import ctypes
        ctypes.windll.user32.MessageBoxW(None, text, "Lagerverwaltung", 0x10 if fehler else 0x40)


# ---------------------------------------------------------------- Autostart (Windows)

def autostart_aktiv() -> bool:
    return AUTOSTART.exists()


def autostart_umschalten() -> None:
    if AUTOSTART.exists():
        AUTOSTART.unlink()
        return
    STARTORDNER.mkdir(parents=True, exist_ok=True)
    # UTF-16 mit BOM, damit auch Pfade mit Umlauten funktionieren
    AUTOSTART.write_text(f'CreateObject("WScript.Shell").Run """{STARTER}""", 0, False\r\n', encoding="utf-16")


# ---------------------------------------------------------------- Selbst-Update

def update_waechter(faden, hauptprogramm) -> None:
    """Werden die Programmdateien ersetzt (Update), startet sich die Lagerverwaltung von selbst neu.
    Der neue Prozess löst den alten über /api/intern/beenden ab (siehe main.vorbereiten)."""
    import subprocess

    kandidat, seit, gestartet = None, 0.0, set()
    while faden.is_alive():
        time.sleep(10)
        try:
            neu = hauptprogramm._programmstand()
        except Exception:
            continue
        if neu == hauptprogramm.STAND or neu in gestartet:
            kandidat = None
            continue
        if neu != kandidat:  # erst warten, bis alle Dateien fertig kopiert sind
            kandidat, seit = neu, time.time()
            continue
        if time.time() - seit < 15:
            continue
        print(f"Neuer Programmstand {neu} gefunden – starte neu …")
        gestartet.add(neu)
        flags = 0x00000008 if sys.platform == "win32" else 0  # DETACHED_PROCESS
        try:
            subprocess.Popen([sys.executable, "-m", "backend.tray", "--kein-browser"], cwd=str(db.BASIS),
                             creationflags=flags, close_fds=True)
        except OSError as e:
            print(f"Neustart fehlgeschlagen: {e}")


# ---------------------------------------------------------------- Hauptprogramm

def _bild():
    from PIL import Image, ImageDraw

    if SYMBOL.exists():
        return Image.open(SYMBOL)
    bild = Image.new("RGBA", (64, 64), (250, 204, 21, 255))
    ImageDraw.Draw(bild).rectangle([16, 14, 48, 50], outline=(30, 41, 59, 255), width=4)
    return bild


def main() -> None:
    if sys.stdout is None or "--log" in sys.argv:
        _ausgabe_in_datei()

    from . import main as hauptprogramm
    from .main import HOST, PORT, STAND, VERSION, app
    hauptprogramm.STARTART = "tray"

    from .oeffnen import adresse, lager_oeffnen
    url = adresse(PORT)
    try:
        lage = hauptprogramm.vorbereiten()  # löst einen älteren laufenden Stand automatisch ab
    except ValueError as e:
        meldung(str(e), fehler=True)
        return
    if lage == "laeuft":
        lager_oeffnen(PORT)  # derselbe Stand läuft schon – nur das Fenster öffnen
        return

    faden = threading.Thread(target=hauptprogramm.dauerbetrieb, daemon=True, name="server")
    faden.start()
    for _ in range(150):  # bis zu 15 Sekunden auf den Start warten
        server = hauptprogramm.SERVER
        if (server is not None and server.started) or not faden.is_alive():
            break
        time.sleep(0.1)
    if hauptprogramm.SERVER is None or not hauptprogramm.SERVER.started:
        meldung(f"Die Lagerverwaltung konnte nicht starten.\n\nDetails stehen in:\n{LOG}", fehler=True)
        return

    print(f"Lagerverwaltung {VERSION} ({STAND}) läuft auf {url}")
    if "--kein-browser" not in sys.argv:
        lager_oeffnen(PORT)

    try:
        import pystray
    except ImportError:
        faden.join()  # ohne Symbol einfach weiterlaufen
        return

    def oeffnen(icon, item):
        lager_oeffnen(PORT)

    def im_browser(icon, item):
        lager_oeffnen(PORT, app_fenster=False)

    def ordner(icon, item):
        if sys.platform == "win32":
            os.startfile(db.BASIS)

    def autostart(icon, item):
        try:
            autostart_umschalten()
        except OSError as e:
            meldung(f"Autostart konnte nicht geändert werden:\n{e}", fehler=True)

    def beenden(icon, item):
        hauptprogramm.NEUSTART = False
        if hauptprogramm.SERVER is not None:
            hauptprogramm.SERVER.should_exit = True
        icon.stop()

    menue = pystray.Menu(
        pystray.MenuItem("Lager öffnen", oeffnen, default=True),
        pystray.MenuItem("Im normalen Browser öffnen", im_browser),
        pystray.MenuItem("Programmordner öffnen", ordner, visible=sys.platform == "win32"),
        pystray.MenuItem("Mit Windows starten", autostart, checked=lambda item: autostart_aktiv(),
                         visible=sys.platform == "win32"),
        pystray.Menu.SEPARATOR,
        pystray.MenuItem("Beenden", beenden),
    )
    symbol = pystray.Icon("lagerverwaltung", _bild(), f"Lagerverwaltung {VERSION} – läuft", menue)

    def waechter():
        # Wird der Server von einem Update beendet, verschwindet auch das Symbol
        faden.join()
        symbol.stop()

    threading.Thread(target=waechter, daemon=True).start()
    threading.Thread(target=update_waechter, args=(faden, hauptprogramm), daemon=True).start()
    symbol.run()  # blockiert, bis „Beenden“ gewählt wird

    hauptprogramm.NEUSTART = False
    if hauptprogramm.SERVER is not None:
        hauptprogramm.SERVER.should_exit = True
    faden.join(timeout=5)
    print("Beendet.")


if __name__ == "__main__":
    main()
