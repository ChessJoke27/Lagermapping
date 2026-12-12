#!/bin/bash
# ============================================================================
#  Lagerverwaltung – Einrichtung auf dem Mac (einmalig ausführen)
#
#  Aufruf: Terminal öffnen, "bash " tippen (mit Leerzeichen), diese Datei ins
#  Terminal-Fenster ziehen und Enter drücken.
#
#  Was passiert:
#   1. Programm wird nach ~/Lagerverwaltung kopiert (falls es auf Schreibtisch,
#      in Dokumente oder Downloads liegt – dort darf macOS es nicht automatisch starten)
#   2. Python-Umgebung wird eingerichtet (einmalig Internet nötig)
#   3. Der Lager-Server startet ab jetzt automatisch bei der Anmeldung
#   4. Optional: Der Browser öffnet die App bei der Anmeldung im Vollbild (Kiosk)
# ============================================================================
set -u
QUELLE="$(cd "$(dirname "$0")" && pwd)"
ZIEL="$HOME/Lagerverwaltung"
URL="http://127.0.0.1:8765"
NAME_URL="http://mits-lager.localhost:8765"   # in Chrome statt der Zahlen-Adresse
AGENTEN="$HOME/Library/LaunchAgents"
SERVER_ID="de.lagerverwaltung.server"
BROWSER_ID="de.lagerverwaltung.browser"

echo
echo "=== Lagerverwaltung – Einrichtung ==="
echo

# --- 1. Speicherort prüfen --------------------------------------------------
case "$QUELLE" in
  "$HOME/Desktop"*|"$HOME/Documents"*|"$HOME/Downloads"*|"$HOME/Library/Mobile Documents"*)
    echo "Das Programm liegt in: $QUELLE"
    echo "Es wird nach $ZIEL kopiert (macOS erlaubt den Autostart aus diesem Ordner nicht)."
    mkdir -p "$ZIEL"
    rsync -a --exclude ".venv" --exclude "__pycache__" --exclude "node_modules" --exclude "daten" "$QUELLE/" "$ZIEL/"
    ORDNER="$ZIEL"
    ;;
  *)
    ORDNER="$QUELLE"
    ;;
esac
cd "$ORDNER" || exit 1
echo "Programmordner: $ORDNER"

# --- 2. Python ------------------------------------------------------------
if ! /usr/bin/env python3 -c 'import sys; sys.exit(0 if sys.version_info >= (3, 9) else 1)' 2>/dev/null; then
  echo
  echo "FEHLER: Python 3.9 oder neuer wurde nicht gefunden."
  echo "Lösung: Im Terminal  xcode-select --install  eingeben und die Installation bestätigen"
  echo "        (oder Python von https://www.python.org installieren). Danach dieses Skript erneut starten."
  read -r -p "Enter zum Beenden ..."
  exit 1
fi
echo "Python: $(python3 --version)"

if [ ! -x ".venv/bin/python" ]; then
  echo "Richte Python-Umgebung ein ..."
  python3 -m venv .venv || { echo "FEHLER beim Anlegen der Umgebung."; read -r; exit 1; }
fi
.venv/bin/python -m pip install --upgrade pip >/dev/null 2>&1
.venv/bin/python -m pip install -r requirements.txt || { echo "FEHLER bei der Installation (Internet?)."; read -r; exit 1; }
mkdir -p daten
chmod +x start_mac.command mac_einrichten.command mac_entfernen.command 2>/dev/null

# --- 3. Server-Autostart ------------------------------------------------------
mkdir -p "$AGENTEN"
cat > "$AGENTEN/$SERVER_ID.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$SERVER_ID</string>
  <key>ProgramArguments</key>
  <array>
    <string>$ORDNER/.venv/bin/python</string>
    <string>-m</string><string>backend.main</string>
    <string>--kein-browser</string>
  </array>
  <key>WorkingDirectory</key><string>$ORDNER</string>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><true/>
  <key>StandardOutPath</key><string>$ORDNER/daten/server.log</string>
  <key>StandardErrorPath</key><string>$ORDNER/daten/server.log</string>
</dict>
</plist>
PLIST

launchctl bootout "gui/$(id -u)/$SERVER_ID" 2>/dev/null
launchctl bootstrap "gui/$(id -u)" "$AGENTEN/$SERVER_ID.plist" 2>/dev/null || launchctl load -w "$AGENTEN/$SERVER_ID.plist"
echo "Server-Autostart eingerichtet."

# --- 4. Browser im Vollbild bei Anmeldung (optional) ---------------------------
echo
read -r -p "Soll die App bei jeder Anmeldung automatisch im Vollbild geöffnet werden? (j/n) " ANTWORT
if [ "$ANTWORT" = "j" ] || [ "$ANTWORT" = "J" ]; then
  if [ -d "/Applications/Google Chrome.app" ]; then
    BEFEHL="sleep 6; open -na 'Google Chrome' --args --kiosk --no-first-run --disable-translate --user-data-dir=\"$ORDNER/daten/chrome-profil\" $NAME_URL"
    echo "Google Chrome wird im Kiosk-Modus geöffnet (Beenden mit Cmd+Q)."
  else
    BEFEHL="sleep 6; open -a Safari $URL; sleep 3; osascript -e 'tell application \"System Events\" to keystroke \"f\" using {control down, command down}'"
    echo "Safari wird geöffnet und auf Vollbild geschaltet."
    echo "(Tipp: Mit Google Chrome gibt es einen echten Kiosk-Modus ohne Adressleiste.)"
  fi
  cat > "$AGENTEN/$BROWSER_ID.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$BROWSER_ID</string>
  <key>ProgramArguments</key>
  <array><string>/bin/bash</string><string>-c</string><string>$BEFEHL</string></array>
  <key>RunAtLoad</key><true/>
</dict>
</plist>
PLIST
  launchctl bootout "gui/$(id -u)/$BROWSER_ID" 2>/dev/null
  launchctl bootstrap "gui/$(id -u)" "$AGENTEN/$BROWSER_ID.plist" 2>/dev/null || launchctl load -w "$AGENTEN/$BROWSER_ID.plist"
else
  rm -f "$AGENTEN/$BROWSER_ID.plist"
fi

# --- Prüfen ----------------------------------------------------------------
echo
echo "Warte auf den Server ..."
for i in $(seq 1 20); do
  if curl -s "$URL/api/status" >/dev/null 2>&1; then
    echo "OK – die Lagerverwaltung läuft: $URL"
    open "$URL"
    echo
    echo "Fertig. Ab jetzt startet alles automatisch, sobald der Mac hochfährt und sich anmeldet."
    echo "Tipp: Unter Systemeinstellungen > Benutzer & Gruppen die automatische Anmeldung aktivieren"
    echo "      und unter Energie den Ruhezustand abschalten, damit der Mac immer bereit ist."
    read -r -p "Enter zum Schließen ..."
    exit 0
  fi
  sleep 1
done
echo "Der Server antwortet nicht. Details stehen in: $ORDNER/daten/server.log"
read -r -p "Enter zum Schließen ..."
