"""Eigenständiges Programmfenster „mITs Lager“ (statt Browser).

Zeigt die Oberfläche in einem eigenen Fenster mit eigenem Symbol in der Taskleiste bzw. im Dock –
ohne Adresszeile, ohne Tabs. Technik: pywebview (Windows: Edge-WebView2, Mac: WebKit).

    python -m backend.fenster              # Fenster öffnen (startet den Server, falls er nicht läuft)
    python -m backend.fenster --vollbild   # z. B. für den Kunden-Mac (Kiosk)

Ist pywebview nicht installiert, öffnet sich ersatzweise ein App-Fenster im Browser.
"""
from __future__ import annotations

import json
import sys
import threading
import time
import urllib.request

from . import db
from .oeffnen import lager_oeffnen

TITEL = "mITs Lager"
PORT = 8765
URL = f"http://127.0.0.1:{PORT}/"


def _server_laeuft() -> bool:
    try:
        with urllib.request.urlopen(URL + "api/status", timeout=1.5) as r:
            return bool(json.loads(r.read().decode("utf-8")).get("version"))
    except Exception:
        return False


def _server_im_hintergrund() -> bool:
    """Läuft noch kein Server (z. B. Mac ohne Autostart), ihn in diesem Prozess mitstarten."""
    from . import main as hauptprogramm
    try:
        if hauptprogramm.vorbereiten() == "laeuft":
            return True
    except ValueError:
        return False
    threading.Thread(target=hauptprogramm.dauerbetrieb, daemon=True, name="server").start()
    for _ in range(150):
        if hauptprogramm.SERVER is not None and hauptprogramm.SERVER.started:
            return True
        time.sleep(0.1)
    return False


def _vorhandenes_fenster_zeigen() -> bool:
    """Windows: Ist das Fenster schon offen, nur nach vorne holen statt ein zweites zu öffnen."""
    if sys.platform != "win32":
        return False
    try:
        import ctypes
        user32 = ctypes.windll.user32
        hwnd = user32.FindWindowW(None, TITEL)
        if not hwnd:
            return False
        user32.ShowWindow(hwnd, 9)          # SW_RESTORE (falls minimiert)
        user32.SetForegroundWindow(hwnd)
        return True
    except Exception:
        return False


def main() -> None:
    vollbild = "--vollbild" in sys.argv
    if _vorhandenes_fenster_zeigen():
        return
    if not _server_laeuft() and not _server_im_hintergrund():
        print("Die Lagerverwaltung konnte nicht gestartet werden.")
        sys.exit(1)
    # Kann das eingebaute Fenster kein WebGL 2 (ältere macOS-Versionen), stattdessen ein App-Fenster
    # in Chrome/Edge öffnen (ohne diese den Standardbrowser) – dort läuft die 3D-Ansicht. Wird beim ersten Mal erkannt und gemerkt.
    (db.DATEN_ORDNER / "fenster" / "ohne-webgl2").unlink(missing_ok=True)  # alter Merker (1.5.0): 3D läuft jetzt auch mit WebGL 1
    merker = db.DATEN_ORDNER / "fenster" / "ohne-webgl"
    if merker.exists():
        lager_oeffnen(PORT, app_fenster=False, app_browser=True)
        return
    try:
        import webview
    except ImportError:
        lager_oeffnen(PORT)  # Ersatz: App-Fenster im Browser
        return

    if sys.platform == "win32":
        try:  # eigenes Symbol in der Taskleiste statt des Python-Symbols
            import ctypes
            ctypes.windll.shell32.SetCurrentProcessExplicitAppUserModelID("mITs.Lager")
        except Exception:
            pass
    if sys.platform == "darwin":
        try:  # Name und Symbol im Dock/Menü statt „Python“
            from AppKit import NSApplication, NSImage
            from Foundation import NSBundle
            info = NSBundle.mainBundle().localizedInfoDictionary() or NSBundle.mainBundle().infoDictionary()
            if info is not None:
                info["CFBundleName"] = TITEL
            bild = NSImage.alloc().initByReferencingFile_(str(db.BASIS / "frontend/dist/icon-512.png"))
            NSApplication.sharedApplication().setApplicationIconImage_(bild)
        except Exception:
            pass
    webview.settings["ALLOW_DOWNLOADS"] = True                 # Excel-Export, Sicherungen
    webview.settings["OPEN_EXTERNAL_LINKS_IN_BROWSER"] = True  # Druckseiten öffnen im Browser (dort drucken / PDF)
    fenster = webview.create_window(
        TITEL, URL, width=1440, height=920, min_size=(900, 620), fullscreen=vollbild,
        text_select=True, zoomable=True, background_color="#f6f6f7",
    )

    def webgl_pruefen() -> None:
        try:
            ok = fenster.evaluate_js("document.createElement('canvas').getContext('webgl') ? 'ja' : 'nein'")
            if ok == "nein":  # (Mac liefert true/false teils als 1/0 – darum Text)
                merker.parent.mkdir(parents=True, exist_ok=True)
                merker.write_text("Dieses Programmfenster kann keine 3D-Ansicht (kein WebGL) – es wird Chrome/Edge bzw. der Standardbrowser benutzt.\n")
                lager_oeffnen(PORT, app_fenster=False, app_browser=True)
                fenster.destroy()
        except Exception:
            pass
    fenster.events.loaded += webgl_pruefen

    speicher = db.DATEN_ORDNER / "fenster"  # merkt sich z. B. Hell/Dunkel
    speicher.mkdir(parents=True, exist_ok=True)
    symbol = db.BASIS / ("lager.ico" if sys.platform == "win32" else "frontend/dist/icon-512.png")
    webview.start(private_mode=False, storage_path=str(speicher), icon=str(symbol) if symbol.exists() else None)


if __name__ == "__main__":
    main()
