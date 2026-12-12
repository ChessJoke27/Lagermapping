#!/bin/bash
# Lagerverwaltung von Hand starten (macOS). Wenn der Autostart eingerichtet ist,
# läuft der Server schon – dann wird nur der Browser geöffnet.
cd "$(dirname "$0")"
URL="http://127.0.0.1:8765"

if curl -s "$URL/api/status" >/dev/null 2>&1; then
    # als eigenes Fenster ohne Adresszeile („mITs Lager“), sonst normal im Browser
    .venv/bin/python -c "from backend.oeffnen import lager_oeffnen; lager_oeffnen()" 2>/dev/null || open "$URL"
    exit 0
fi

if [ ! -x ".venv/bin/python" ]; then
    echo "Erster Start: richte Python-Umgebung ein ..."
    python3 -m venv .venv || { echo "FEHLER: python3 nicht gefunden (xcode-select --install)."; read -r; exit 1; }
    .venv/bin/python -m pip install --upgrade pip >/dev/null
    .venv/bin/python -m pip install -r requirements.txt || { read -r; exit 1; }
fi
.venv/bin/python -m pip install -q -r requirements.txt >/dev/null 2>&1

.venv/bin/python -m pip install -q -r requirements-fenster.txt >/dev/null 2>&1
if .venv/bin/python -c "import webview" 2>/dev/null; then
    exec .venv/bin/python -m backend.fenster   # eigenes Fenster, startet den Server mit
fi
.venv/bin/python -m backend.main
