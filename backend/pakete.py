"""Python-Pakete nur dann nachinstallieren, wenn sich die requirements-Dateien geändert haben.

So startet das Programm offline sofort: pip wird nur nach einem Update aufgerufen,
nicht bei jedem Start. Schlägt die Installation fehl (kein Internet), wird es beim
nächsten Start erneut versucht – das Programm startet trotzdem mit den vorhandenen Paketen.
"""
import hashlib
import os
import subprocess
import sys
from pathlib import Path

BASIS = Path(__file__).resolve().parent.parent
DATEIEN = [BASIS / "requirements.txt", BASIS / "requirements-fenster.txt"]


def main() -> None:
    stand = hashlib.sha256(b"".join(p.read_bytes() for p in DATEIEN if p.exists())).hexdigest()
    marke = Path(sys.prefix) / "lager-pakete.txt"
    if marke.exists() and marke.read_text().strip() == stand:
        return
    python = Path(sys.executable).with_name("python.exe") if os.name == "nt" else Path(sys.executable)
    ok = True
    for datei in DATEIEN:
        if datei.exists():
            r = subprocess.run([str(python), "-m", "pip", "install", "-q", "--disable-pip-version-check",
                                "--timeout", "8", "-r", str(datei)],
                               creationflags=0x08000000 if os.name == "nt" else 0)  # ohne Konsolenfenster
            ok = ok and (r.returncode == 0 or datei.name != "requirements.txt")
    if ok:
        marke.write_text(stand)


if __name__ == "__main__":
    main()
