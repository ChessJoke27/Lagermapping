#!/bin/sh
# Baut das Windows-Installationsprogramm (braucht NSIS: apt install nsis / choco install nsis).
set -e
cd "$(dirname "$0")"
VERSION=$(sed -n 's/^VERSION = "\(.*\)"/\1/p' ../backend/main.py)
rm -rf staging && mkdir -p staging/frontend
cp -r ../backend staging/ && rm -rf staging/backend/__pycache__
cp -r ../frontend/dist staging/frontend/ && cp -r ../vorlagen staging/
(makensis -V2 starter.nsi) && cp "../mITs Lager.exe" staging/ && cp ../requirements.txt ../requirements-fenster.txt ../lager.ico "../Lager starten.vbs" ../start_windows.bat ../einrichten_windows.bat ../LIESMICH.md ../AENDERUNGEN.md staging/
# Optional: STARTDATEN=/pfad/zu/lager.db sh bauen.sh → Setup bringt diese Lagerdaten mit
# (nur für die Weitergabe von Hand – diese .exe enthält Lagerdaten und gehört NICHT auf GitHub).
if [ -n "${STARTDATEN:-}" ]; then
  mkdir -p startdaten && cp "$STARTDATEN" startdaten/lager.db
  STAND=$(date +%d.%m.%Y)
  makensis -V2 -DVERSION="$VERSION" -DSTARTDATEN=1 -DSTARTDATEN_STAND="$STAND" lagerverwaltung.nsi
  rm -rf startdaten
  echo "Fertig: installer/Lagerverwaltung-Setup-$VERSION-mit-Lagerdaten.exe"
else
  makensis -V2 -DVERSION="$VERSION" lagerverwaltung.nsi
  echo "Fertig: installer/Lagerverwaltung-Setup-$VERSION.exe"
fi
rm -rf staging
