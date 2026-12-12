# Lagermapping – Lagerverwaltung „Wo liegt was?“

Lokale App für ein Gerätelager: zeigt je Konzern (Edeka, Lidl, Deichmann …), in welchem Regal,
auf welcher Ebene und in welchem Fach ein Gerät liegt – mit 3D-Ansicht und Wegbeschreibung
vom Eingang bis zum Fach.

- Läuft lokal auf einem Mac (Dauerbetrieb) oder Windows-PC, optional auch für Tablets im eigenen WLAN
- Python (FastAPI) + SQLite, Oberfläche mit Svelte und Three.js (fertig gebaut in `frontend/dist`)
- Die Lagerdaten (`daten/`) werden **nicht** ins Repository übertragen

**Ausführliche Anleitung (Einrichtung, Bedienung, Updates): [LIESMICH.md](LIESMICH.md)**

Kurz:
- Mac: `git clone https://github.com/ChessJoke27/Lagermapping.git ~/Lagerverwaltung`, dann
  `bash ~/Lagerverwaltung/mac_einrichten.command` – Updates mit `bash ~/Lagerverwaltung/aktualisieren_mac.command`
- Windows: `einrichten_windows.bat`, danach Verknüpfung „Lagerverwaltung“ auf dem Desktop
