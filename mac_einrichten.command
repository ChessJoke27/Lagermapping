#!/bin/bash
# ============================================================================
#  Lagerverwaltung – Einrichtung auf dem Mac (einmalig ausführen)
#
#  Aufruf: Doppelklick. Meldet macOS „nicht verifizierter Entwickler“: Rechtsklick → Öffnen
#  (oder Systemeinstellungen → Datenschutz & Sicherheit → „Trotzdem öffnen“).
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
echo "=== mITs Lager – Einrichtung ==="
echo
# Aus dem Internet geladene Dateien sind von macOS gesperrt („Quarantäne“) – für dieses Programm aufheben
xattr -dr com.apple.quarantine "$QUELLE" 2>/dev/null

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
PYTHON_PKG="https://www.python.org/ftp/python/3.13.1/python-3.13.1-macos11.pkg"
if ! /usr/bin/env python3 -c 'import sys; sys.exit(0 if sys.version_info >= (3, 9) else 1)' 2>/dev/null; then
  echo
  echo "Python 3.9 oder neuer ist noch nicht installiert."
  read -r -p "Soll Python jetzt von python.org geladen und installiert werden? (j/n) " PY
  if [ "$PY" = "j" ] || [ "$PY" = "J" ]; then
    echo "Lade Python (ca. 70 MB) ..."
    if curl -fL --progress-bar -o /tmp/python-installer.pkg "$PYTHON_PKG"; then
      echo "Das Python-Installationsprogramm öffnet sich jetzt – bitte durchklicken."
      echo "Danach DIESES Skript noch einmal starten (Doppelklick auf „Installieren.command“)."
      open /tmp/python-installer.pkg
    else
      echo "Download fehlgeschlagen. Bitte Python von https://www.python.org/downloads/ installieren."
    fi
  else
    echo "Bitte Python installieren (https://www.python.org/downloads/ oder im Terminal: xcode-select --install)"
    echo "und dieses Skript danach erneut starten."
  fi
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
.venv/bin/python -m pip install -q -r requirements-fenster.txt || echo "Hinweis: Programmfenster nicht installiert – die App öffnet sich dann im Browser."
mkdir -p daten
chmod +x *.command 2>/dev/null
# Mitgelieferte Lagerdaten übernehmen – nur wenn es hier noch keine gibt (nie überschreiben)
if [ -f "$QUELLE/startdaten/lager.db" ]; then
  if [ ! -f "daten/lager.db" ]; then
    cp "$QUELLE/startdaten/lager.db" daten/lager.db && echo "Lagerdaten übernommen (Lagerplan, Bestand, Benutzer mit ihren PINs)."
  else
    echo "Es gibt hier schon Lagerdaten – die mitgelieferten werden NICHT übernommen."
  fi
fi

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

# --- 3b. Programm „mITs Lager“ im Ordner Programme (eigenes Fenster, Symbol im Dock) ----
APP="$HOME/Applications/mITs Lager.app"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
cat > "$APP/Contents/MacOS/mITs Lager" <<SKRIPT
#!/bin/bash
cd "$ORDNER" && exec "$ORDNER/.venv/bin/python" -m backend.fenster "\$@"
SKRIPT
chmod +x "$APP/Contents/MacOS/mITs Lager"
cat > "$APP/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>CFBundleName</key><string>mITs Lager</string>
  <key>CFBundleDisplayName</key><string>mITs Lager</string>
  <key>CFBundleIdentifier</key><string>de.lagerverwaltung.app</string>
  <key>CFBundleExecutable</key><string>mITs Lager</string>
  <key>CFBundleIconFile</key><string>lager</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>NSHighResolutionCapable</key><true/>
</dict></plist>
PLIST
# Symbol (.icns) aus dem PNG erzeugen
SET="$(mktemp -d)/lager.iconset"; mkdir -p "$SET"
for g in 16 32 128 256 512; do
  sips -z $g $g frontend/dist/icon-512.png --out "$SET/icon_${g}x${g}.png" >/dev/null 2>&1
  sips -z $((g*2)) $((g*2)) frontend/dist/icon-512.png --out "$SET/icon_${g}x${g}@2x.png" >/dev/null 2>&1
done
iconutil -c icns "$SET" -o "$APP/Contents/Resources/lager.icns" 2>/dev/null
echo "Programm „mITs Lager“ liegt jetzt in ~/Programme (zum Anheften ins Dock ziehen)."

# --- 4. Browser im Vollbild bei Anmeldung (optional) ---------------------------
echo
read -r -p "Soll die App bei jeder Anmeldung automatisch im Vollbild geöffnet werden? (j/n) " ANTWORT
if [ "$ANTWORT" = "j" ] || [ "$ANTWORT" = "J" ]; then
  if .venv/bin/python -c "import webview" 2>/dev/null; then
    BEFEHL="sleep 6; cd \"$ORDNER\" && .venv/bin/python -m backend.fenster --vollbild"
    echo "Das Programm „mITs Lager“ öffnet sich im Vollbild (Beenden mit Cmd+Q)."
  elif [ -d "/Applications/Google Chrome.app" ]; then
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
    echo "OK – die Lagerverwaltung läuft."
    if [ -d "$HOME/Applications/mITs Lager.app" ] && .venv/bin/python -c "import webview" 2>/dev/null; then
      open "$HOME/Applications/mITs Lager.app"
    else
      open "$URL"
    fi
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
