#!/bin/bash
# Lagerverwaltung: Autostart wieder entfernen (die Daten bleiben erhalten).
for ID in de.lagerverwaltung.server de.lagerverwaltung.browser; do
  launchctl bootout "gui/$(id -u)/$ID" 2>/dev/null || launchctl unload "$HOME/Library/LaunchAgents/$ID.plist" 2>/dev/null
  rm -f "$HOME/Library/LaunchAgents/$ID.plist"
done
rm -rf "$HOME/Applications/mITs Lager.app"
echo "Autostart und Programm-Verknüpfung entfernt. Programmordner und Daten sind unverändert."
read -r -p "Enter zum Schließen ..."
