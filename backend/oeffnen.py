"""Lager im Browser öffnen – als eigenes App-Fenster ohne Adresszeile.

Statt „http://127.0.0.1:8765“ steht dann nur der Name „mITs Lager“ in der Titelleiste.
Wo das nicht geht (kein Chrome/Edge), öffnet sich der normale Browser mit der Adresse
http://mits-lager.localhost:8765 – Adressen auf „.localhost“ zeigen in jedem modernen Browser
automatisch auf diesen Rechner, dafür muss nichts eingerichtet werden.
"""
from __future__ import annotations

import os
import shutil
import subprocess
import sys
import webbrowser
from pathlib import Path
from typing import Optional

NAME = "mits-lager"


def adresse(port: int = 8765) -> str:
    return f"http://{NAME}.localhost:{port}"


def _app_browser() -> Optional[str]:
    """Chrome oder Edge finden (beide können Seiten als App-Fenster ohne Adresszeile zeigen)."""
    if sys.platform == "win32":
        kandidaten = []
        for basis in (os.environ.get("PROGRAMFILES"), os.environ.get("PROGRAMFILES(X86)"), os.environ.get("LOCALAPPDATA")):
            if basis:
                kandidaten += [Path(basis) / "Google/Chrome/Application/chrome.exe",
                               Path(basis) / "Microsoft/Edge/Application/msedge.exe"]
        for k in kandidaten:
            if k.is_file():
                return str(k)
        return None
    if sys.platform == "darwin":
        for app in ("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
                    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"):
            if Path(app).is_file():
                return app
        return None
    return shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("microsoft-edge")


def fenster_verfuegbar() -> bool:
    import importlib.util
    return importlib.util.find_spec("webview") is not None


def programm_fenster(vollbild: bool = False) -> bool:
    """Eigenes Programmfenster „mITs Lager“ in einem eigenen Prozess starten (siehe fenster.py)."""
    if not fenster_verfuegbar():
        return False
    python = Path(sys.executable)
    if sys.platform == "win32" and python.name.lower() == "python.exe":
        ohne_konsole = python.with_name("pythonw.exe")  # kein schwarzes Fenster
        if ohne_konsole.exists():
            python = ohne_konsole
    befehl = [str(python), "-m", "backend.fenster"] + (["--vollbild"] if vollbild else [])
    try:
        flags = 0x00000008 if sys.platform == "win32" else 0  # DETACHED_PROCESS
        subprocess.Popen(befehl, cwd=str(Path(__file__).resolve().parent.parent), creationflags=flags,
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, close_fds=True)
        return True
    except OSError:
        return False


def lager_oeffnen(port: int = 8765, app_fenster: bool = True, app_browser: Optional[bool] = None) -> None:
    """Bevorzugt das eigene Programmfenster, sonst ein App-Fenster im Browser, sonst den Browser."""
    if app_fenster and programm_fenster():
        return
    url = adresse(port)
    browser = _app_browser() if (app_fenster if app_browser is None else app_browser) else None
    if browser:
        try:
            subprocess.Popen([browser, f"--app={url}", "--window-size=1440,920", "--no-first-run"],
                             stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, close_fds=True)
            return
        except OSError:
            pass
    webbrowser.open(url)
