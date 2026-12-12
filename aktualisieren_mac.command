#!/bin/bash
# ============================================================================
#  Lagerverwaltung auf dem Mac aktualisieren (neue Version von GitHub holen)
#
#  Aufruf: Terminal öffnen, "bash " tippen, diese Datei ins Fenster ziehen, Enter.
#  Die Lagerdaten (Ordner "daten") bleiben dabei unverändert. Vorher wird gesichert.
# ============================================================================
cd "$(dirname "$0")" || exit 1
echo
echo "=== Lagerverwaltung aktualisieren ==="
echo

if [ ! -d ".git" ]; then
  echo "Dieser Ordner ist nicht mit GitHub verbunden (kein .git-Ordner)."
  echo "Bitte die neue Version von Hand kopieren (ohne die Ordner .venv und daten)"
  echo "und danach dieses Skript bzw. mac_einrichten.command erneut ausführen."
  read -r -p "Enter zum Schließen ..."
  exit 1
fi

# Sicherheitskopie der Datenbank
if [ -f "daten/lager.db" ]; then
  mkdir -p daten/backups
  cp "daten/lager.db" "daten/backups/lager_$(date +%Y-%m-%d_%H-%M-%S)_vor-update.db"
  echo "Sicherung der Daten angelegt."
fi

echo "Hole neue Version ..."
if ! git pull --ff-only; then
  echo
  echo "FEHLER beim Herunterladen. Internet da? Bei privatem Repository: Zugangsdaten nötig."
  read -r -p "Enter zum Schließen ..."
  exit 1
fi

echo "Aktualisiere Python-Pakete ..."
.venv/bin/python -m pip install -q -r requirements.txt || { echo "FEHLER bei pip."; read -r; exit 1; }
.venv/bin/python -m pip install -q -r requirements-fenster.txt 2>/dev/null
chmod +x *.command 2>/dev/null

# Server neu starten (Autostart-Dienst) – sonst beim nächsten Start
if launchctl print "gui/$(id -u)/de.lagerverwaltung.server" >/dev/null 2>&1; then
  launchctl kickstart -k "gui/$(id -u)/de.lagerverwaltung.server"
  echo "Programm neu gestartet."
fi

echo
echo "Fertig – $(git log -1 --format='Stand vom %cd' --date=format:'%d.%m.%Y %H:%M')."
read -r -p "Enter zum Schließen ..."
