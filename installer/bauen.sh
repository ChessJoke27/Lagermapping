#!/bin/sh
# Baut das Windows-Installationsprogramm (braucht NSIS: apt install nsis / choco install nsis).
set -e
cd "$(dirname "$0")"
VERSION=$(sed -n 's/^VERSION = "\(.*\)"/\1/p' ../backend/main.py)
rm -rf staging && mkdir -p staging/frontend
cp -r ../backend staging/ && rm -rf staging/backend/__pycache__
cp -r ../frontend/dist staging/frontend/
cp ../requirements.txt ../requirements-fenster.txt ../lager.ico "../Lager starten.vbs" ../start_windows.bat ../einrichten_windows.bat ../LIESMICH.md staging/
makensis -V2 -DVERSION="$VERSION" lagerverwaltung.nsi
rm -rf staging
echo "Fertig: installer/Lagerverwaltung-Setup-$VERSION.exe"
