#!/bin/sh
# Baut das Mac-Paket: Lagerverwaltung-Mac-<Version>.zip
#   STARTDATEN=/pfad/zu/lager.db sh bauen_mac.sh   → …-mit-Lagerdaten.zip (nur von Hand weitergeben!)
# Auf dem Mac: ZIP öffnen, im Ordner „mITs Lager“ auf „Installieren.command“ doppelklicken.
set -e
cd "$(dirname "$0")"
VERSION=$(sed -n 's/^VERSION = "\(.*\)"/\1/p' ../backend/main.py)
TMP=$(mktemp -d)
Z="$TMP/mITs Lager"
mkdir -p "$Z/frontend"
cp -r ../backend "$Z/" && rm -rf "$Z/backend/__pycache__"
cp -r ../frontend/dist "$Z/frontend/" && cp -r ../vorlagen "$Z/"
cp ../requirements.txt ../requirements-fenster.txt ../LIESMICH.md ../AENDERUNGEN.md ../lager.ico "$Z/"
cp ../mac_einrichten.command "$Z/Installieren.command"
cp ../mac_entfernen.command "$Z/Entfernen.command"
cp ../start_mac.command "$Z/start_mac.command"
cat > "$Z/ANLEITUNG.txt" <<TXT
mITs Lager – Installation auf dem Mac
=====================================

1. Doppelklick auf „Installieren.command“.
   Meldet macOS „kann nicht geöffnet werden / nicht verifizierter Entwickler“:
   Rechtsklick (oder Ctrl+Klick) auf die Datei → „Öffnen“ → „Öffnen“.
   (Neuere macOS-Versionen: Systemeinstellungen → Datenschutz & Sicherheit → ganz unten „Trotzdem öffnen“.)
2. Das Fenster stellt ein paar Fragen und richtet alles ein (einmal Internet nötig).
   Fehlt Python, bietet es an, Python von python.org zu laden.
3. Danach liegt das Programm „mITs Lager“ unter ~/Programme und startet bei der Anmeldung von selbst.

Daten: ~/Lagerverwaltung/daten  ·  Entfernen: „Entfernen.command“ (Daten bleiben erhalten)
TXT
NAME="Lagerverwaltung-Mac-$VERSION"
if [ -n "${STARTDATEN:-}" ]; then
  mkdir -p "$Z/startdaten" && cp "$STARTDATEN" "$Z/startdaten/lager.db"
  NAME="$NAME-mit-Lagerdaten"
fi
chmod +x "$Z"/*.command
rm -f "$NAME.zip"
(cd "$TMP" && zip -qr -X "$OLDPWD/$NAME.zip" "mITs Lager")
rm -rf "$TMP"
echo "Fertig: installer/$NAME.zip"
