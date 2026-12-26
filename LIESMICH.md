# Lagerverwaltung – „Wo liegt was?“  (Version 1.2)

Lokale App für das Gerätelager: zeigt für jede Firma, in welchem Regal und in welchem Fach
(Boden, von unten gezählt) ein Gerät liegt und wie viele es sind, mit einer 3D-Ansicht, in der das Fach
rot markiert ist.
Die App läuft nur auf diesem Rechner (127.0.0.1:8765). Von außen, auch aus dem Firmennetz,
ist sie nicht erreichbar, und sie baut selbst keine Verbindungen nach außen auf.

---------------------------------------------------------------------------------------------

## Einrichtung auf dem Mac (einmalig)

**Am einfachsten:** `Lagerverwaltung-Mac-1.2.0.zip` auf den Mac bringen, öffnen und im Ordner „mITs Lager“
auf `Installieren.command` doppelklicken (bei „nicht verifizierter Entwickler“: Rechtsklick → Öffnen).
Die Variante `…-mit-Lagerdaten.zip` bringt das aktuelle Lager gleich mit (nur bei Neuinstallation, überschreibt nie).
Bauen: `installer/bauen_mac.sh` bzw. `STARTDATEN=daten/lager.db sh installer/bauen_mac.sh`.

**Von Hand:**
1. Den ganzen Ordner auf den Mac kopieren (USB-Stick o. Ä.). Den Unterordner `.venv`
   und, falls vorhanden, `daten` NICHT mitkopieren, sonst kommen Testdaten mit.
2. Terminal öffnen (Programme → Dienstprogramme → Terminal).
3. `bash ` tippen (mit Leerzeichen), die Datei `mac_einrichten.command` ins Terminal-Fenster
   ziehen und Enter drücken.
4. Das Skript
   - kopiert das Programm nach `~/Lagerverwaltung` (falls es auf dem Schreibtisch o. Ä. liegt),
   - richtet Python ein (einmalig Internet nötig; fehlt Python, kommt ein Hinweis auf
     `xcode-select --install`),
   - startet den Server ab jetzt automatisch bei jeder Anmeldung,
   - fragt, ob die App bei der Anmeldung automatisch im Vollbild öffnen soll.
     Mit Google Chrome gibt es einen echten Kiosk-Modus; zum Verlassen Cmd + Q drücken.
5. Empfehlung für den Dauerbetrieb: In den Systemeinstellungen die automatische Anmeldung
   einschalten und den Ruhezustand abschalten.

Auf dem Mac ist nach der Einrichtung nie ein Terminal-Fenster offen: Der Server läuft unsichtbar im Hintergrund.
Autostart wieder entfernen: `mac_entfernen.command` (die Daten bleiben erhalten).
Ohne Autostart von Hand starten: `start_mac.command`.

## Starten unter Windows
- **Am einfachsten:** `Lagerverwaltung-Setup-1.2.0.exe` ausführen. Es installiert ohne Administratorrechte
  nach `%LOCALAPPDATA%\Lagerverwaltung`, holt bei Bedarf Python (über winget), legt Verknüpfungen auf dem
  Desktop und im Startmenü an und trägt sich unter „Apps“ zum Entfernen ein. Die Lagerdaten bleiben bei
  Updates und – wenn man es so wählt – auch beim Entfernen erhalten.
- **Ohne Setup, einmalig:** `einrichten_windows.bat` doppelklicken. Dabei wird Python eingerichtet und eine
  Verknüpfung **„mITs Lager“** auf dem Desktop angelegt. Python 3.9 oder neuer muss installiert sein.
- **Normal starten:** **`mITs Lager.exe`** im Programmordner (oder die Verknüpfung „mITs Lager“ auf dem
  Desktop) doppelklicken. Das Programm läuft komplett offline; Internet braucht nur die allererste
  Einrichtung und später die Updates. Es öffnet sich **kein schwarzes Fenster**. Unten rechts im Infobereich neben der Uhr
  erscheint ein gelbes Lager-Symbol, ggf. unter dem kleinen Pfeil ^ versteckt.
  - Doppelklick auf das Symbol: Lager im Browser öffnen
  - Rechtsklick: Lager öffnen · Programmordner öffnen · **Mit Windows starten** (an/aus) · **Beenden**
- „Lager öffnen“ zeigt die App als **eigenständiges Programm „mITs Lager“** – eigenes Fenster mit eigenem Symbol
  in der Taskleiste, ohne Browser (Technik: pywebview mit dem in Windows eingebauten Edge-WebView2; auf dem Mac
  WebKit, dort liegt nach `mac_einrichten.command` das Programm „mITs Lager“ unter ~/Programme).
  Druckseiten öffnen sich zum Drucken im Browser; Excel-Dateien landen im Ordner „Downloads“.
  Klappt das Programmfenster ausnahmsweise nicht, öffnet sich ersatzweise ein App-Fenster in Chrome/Edge.
  Im normalen Browser lautet die Adresse `http://mits-lager.localhost:8765` – Adressen auf `.localhost` zeigen
  automatisch auf diesen Rechner, die App bleibt also weiterhin nur lokal erreichbar.
- Meldungen, die früher im Fenster standen, landen in `daten/server.log`.
- Zur Fehlersuche gibt es weiterhin `start_windows.bat`, das Variante mit sichtbarem Fenster.

---------------------------------------------------------------------------------------------

## Bedienung

**Kunden (ohne PIN)**
- Gerät, Firma oder Regal in die Suchzeile tippen. Es werden nur Geräte vorgeschlagen,
  die gerade im Lager liegen. Gesucht wird auch in „Was ist das?“ (z. B. „Netzwerkkabel grau“)
  und in Teilenummern und Seriennummern.
- **Barcode-Scanner** (USB oder Bluetooth, arbeitet wie eine Tastatur): einfach scannen, egal wo man
  gerade ist. Teilenummer oder Seriennummer → das Gerät öffnet sich; QR-Code vom Fachetikett → der Inhalt des Fachs.
  Ein noch unbekannter Code kann nach Anmeldung einem Gerät zugeordnet werden.
- Treffer anklicken: Die 3D-Ansicht zeigt Regal und Fach rot markiert.
- „Gerät entnehmen“: Anzahl wählen, optional eintragen, wer abholt, und bestätigen.
  **„Kommt evtl. zurück“** anhaken, wenn z. B. zwei zum Einbau mitgehen: Der Posten steht dann unter
  **„Unterwegs“** auf der Startseite. Dort „Erledigen …“: wie viele zurückkommen, der Rest gilt als verbaut.
- Versehentlich entnommen? In der Meldung unten auf **„↶ Rückgängig“** (bis 15 Minuten).

**Verwaltung (🔒 oben rechts, mit eigener PIN)**
- Beim allerersten Mal wird die PIN des Benutzers „Chef“ festgelegt. Unter **„Benutzer“** bekommt jede
  Person eine eigene PIN (4 bis 8 Ziffern) – im Verlauf steht dann, wer was gemacht hat. Angemeldet wird mit
  Name und PIN. Der Chef vergibt nur eine Start-PIN; beim ersten Anmelden legt jede Person ihre eigene fest.
  Nach fünf falschen Versuchen ist die Anmeldung für diese Person kurz gesperrt. **Chef** darf alles,
  **Mitarbeiter** alles außer Lagerplan, Firmen, Benutzer und Sicherungen.
- Angemeldet ist der Kopf dunkelrot. Nach 10 Minuten ohne Eingabe wird automatisch abgemeldet.
- **+ Gerät einlagern**: Firma, Gerät, Anzahl und Fach wählen. Firma und Fach bleiben
  danach gewählt, so lassen sich viele Geräte schnell hintereinander erfassen.
- Im Treffer: **Umlagern** (auch einen Teil), **Bearbeiten**, **Löschen**.
- **Lagerplan**: Raumgröße eintragen, Regale anlegen, im Grundriss verschieben, Maße, Fächer,
  Fächer und Vorderseite festlegen. Die 3D-Vorschau aktualisiert sich sofort.
  - **Mehrere auswählen:** Umschalt + Klick oder auf freier Fläche einen Rahmen ziehen. Die ganze Gruppe
    lässt sich verschieben, kopieren (z. B. eine ganze Regalreihe mit 1 m Gang darunter), drehen,
    ausrichten, lückenlos aneinanderreihen und löschen. Unter „Für alle Regale setzen“ lassen sich Maße,
    Fächer, Abschnitte, Zugang und Vorderseite für alle ausgewählten Regale auf einmal ändern.
  - **Zugang „von beiden Seiten“** für Durchgangsregale: Der Weg führt dann zur näheren Seite.
  - **Regale mit Inhalt:** Beim Löschen kommt eine Rückfrage, die Geräte werden mitgelöscht, vorher wird
    automatisch gesichert. Beim Verkleinern (weniger Fächer oder Abschnitte) werden die Geräte auf Nachfrage
    ins nächstgelegene Fach umgelagert.
  - **Türen:** Eine Tür lässt sich als ★ Startpunkt für die Wegbeschreibung festlegen.
  - **Rückgängig (Strg + Z)** nimmt auch Löschen zurück: Gelöschte Regale kommen samt Fächern und Geräten
    wieder, gelöschte Türen und Hindernisse ebenso.
  - **Regalnamen tauschen:** Bekommt ein Regal einen Namen, den schon ein anderes hat, fragt das Programm
    nach und tauscht die beiden Namen. Der Name wird erst mit Enter oder beim Verlassen des Feldes übernommen.
  - **🔢 Ab Eingang nummerieren:** R1 ist das Regal direkt am Eingang. Gezählt wird erst an den Wänden
    entlang im Kreis, danach die Regale in der Raummitte Reihe für Reihe. Vorher kommt eine Vorschau.
- **3D-Ansicht:** Bei den Wänden gibt es drei Modi. „Automatisch“ blendet die Wand aus, durch die man
  schaut. Dazu kommen „Durchsichtig“ und „Niedrig“.
  Kartons zeigen ungefähr, wie voll ein Fach ist (Etikett in Firmenfarbe, keine genaue Stückzahl).
  **Regal anklicken** zeigt, was in welchem Fach liegt.
  Auf langsamen Geräten wird die Darstellung von selbst einfacher (ohne Schatten und Spiegelungen).
- **Computer als Startpunkt:** Unter Verwaltung → Lagerplan „＋ Tür, PC, Hindernis“ → „Computer“ einzeichnen und
  einstellen, auf welcher Seite man davor steht. Alle Wege beginnen dann dort statt an der Tür. In der Geräteansicht
  zeigt **Blick → Vom Computer** das Lager auf Augenhöhe; Ziehen = umsehen. **Blick → Bildschirm** geht nah an den
  Computer heran, auf dem die Startseite zu sehen ist.
- **Stellflächen:** Für große Pakete, die in kein Regal passen. Unter Verwaltung → Lagerplan „＋ Stellfläche“
  anlegen, an die richtige Stelle ziehen, rechts Name und Größe eintragen. Danach ist sie überall wie ein Regalfach
  wählbar (Einlagern, Scannen, Umlagern, Inventur). Belegte Stellflächen umgeht der Weg, leere darf er kreuzen.
- **Geräteansicht:** Ein Gerät öffnet sich als eigene Ansicht über das ganze Fenster. Zurück geht es mit
  **Esc** oder „Zurück“ oben links.
- **Weg zum Fach:** Beim Anklicken eines Treffers berechnet das Programm den Weg vom Eingang zum Fach
  um Regale und Hindernisse herum. Er wird als Person, die das Paket holt, als laufende Pfeile oder als
  Fußspuren gezeigt. Die gewählten Ansichten merkt sich der Browser.
- **Artikel**: alle Artikel, auch ohne Bestand. Je Artikel freiwillig: „Was ist das?“, Bereich,
  Teilenummern (auch Barcode), Mindest- und Sollbestand, ein **Piktogramm** (über 60 zur Auswahl)
  oder ein **Foto**. Ohne Bild erscheint nirgends ein Platzhalter.
- **Nachbestellen**: Artikel unter Mindestbestand (rot) bzw. unter Sollbestand (gelb).
- **Inventur**: Regal für Regal zählen, Abweichungen übernehmen (steht im Verlauf). Mit „Zählen und Nummern erfassen“
  dabei Teilenummern und Seriennummern scannen; jede Nummer wird sofort gespeichert.
- **Neu einräumen**: leert alle Regale (Lagerplan, Firmen und Benutzer bleiben) und führt Fach für Fach durch das
  Eintragen. Vorher wird gesichert (Excel & Backup → Datensicherung, „vor dem Neu-Einräumen“). Eine Merkliste zeigt,
  was vom alten Bestand noch nicht wieder eingetragen ist.
- **Teilenummer und Seriennummer**: Die Teilenummer ist bei jedem Gerät einer Sorte gleich, die Seriennummer bei jedem
  Stück anders. Beides lässt sich beim Einlagern, unter „Bearbeiten“ und in der Inventur eintragen.
- Beim Einlagern schlägt das Programm passende Fächer vor („liegt hier schon“, „hier liegt Scanner
  von derselben Firma“, „leeres Fach“).
- **Firmen**: Namen, Farben und Logos verwalten. Fürs Logo auf das Logo-Feld klicken: Bild-Datei wählen,
  Bild hineinziehen oder im Internet beim Logo Rechtsklick → „Bildadresse kopieren“ und einfügen.
  Logos gehören zu den Lagerdaten (Ordner `daten/logos`) und wandern im Lagerpaket mit.
- **Verlauf**: wer wann was entnommen, eingelagert, umgelagert oder gelöscht hat.
- **Drucken & Etiketten**: Bestandsliste je Firma (mit Kästchen zum Abhaken), **Einräumliste je Regal**,
  große Regalschilder (A4 quer) und Fachetiketten für gängige A4-Etikettenbögen – auf Wunsch mit QR-Code für den Barcode-Scanner.
- **Abgleich mit Business Central** (unter „Excel & Backup“): die BC-Bestandsliste hochladen → das Programm
  zeigt abweichende Mengen und übernimmt auf Wunsch Beschreibung, Bereich, Mindest- und Sollbestand.
- **Neu beginnen** (unter „Excel & Backup“): nur alle Geräte oder alles löschen, z. B. um die Demodaten loszuwerden.
- **Excel & Backup**: Bestand als Excel herunterladen, viele Geräte per Excel-Vorlage
  einlagern (mit Vorschau und Prüfung), Sicherungen ansehen, herunterladen und wiederherstellen.

## Geräte mit Seriennummer: Raus / Rein / Versand
Oben „Scannen: Raus / Rein“ (nur angemeldet).
- **Raus:** Seriennummer scannen → „Gerät ist raus“. Ist die Seriennummer neu, zusätzlich die Teilenummer
  scannen (oder das Gerät auswählen); ein Stück wird aus dem Bestand genommen.
- **Rein:** Teilenummer und Seriennummer scannen.
  Dasselbe Gerät wie rausgegeben → zurück an den alten Platz (das Programm sagt, in welches Fach).
  Anderes Gerät → „Neues Gerät → Bestand“ oder „Altgerät → Versand“ (kommt ins Versandregal, zählt nicht zum Bestand).
- **Versand:** Unter Verwaltung → Versand legt der Chef das Versandregal fest. Verschickte Geräte dort mit
  „Versendet“ abhaken – sie bleiben im Verlauf.

## Updates
Das Programm schaut einmal am Tag auf GitHub nach, ob es eine neue Version gibt. Ist eine da, sieht der
**Chef** oben einen Hinweis; unter **Verwaltung → Updates** stehen die Neuerungen und der Knopf
**„Aktualisieren“**. Installiert wird nie ohne diesen Klick.
Beim Aktualisieren wird zuerst eine Sicherung der Lagerdaten angelegt (`vor-update`) und die bisherige
Programmversion in `daten/update/` aufgehoben. Ersetzt werden nur Programmdateien – Lager, Fotos, Logos,
Benutzer und Einstellungen bleiben unverändert. Danach startet das Programm neu und lädt die Seite.
Verbindungen gehen dabei nur **vom** Programm **zu** GitHub (api.github.com, codeload.github.com,
raw.githubusercontent.com); von außen ist weiterhin kein Zugriff möglich. Ohne Internet läuft alles normal weiter.

### Neue Version veröffentlichen (Entwickler)
1. In `backend/main.py` die `VERSION` erhöhen, z. B. auf `1.4.0`.
2. Oben in `AENDERUNGEN.md` einen Abschnitt `## 1.4.0` mit den Neuerungen ergänzen (in einfachen Worten –
   das liest der Nutzer vor dem Aktualisieren).
3. Bei Änderungen an der Oberfläche `npm run build` im Ordner `frontend`.
4. Committen und hochladen. GitHub legt das Release `vX.Y.Z` dann **automatisch** an
   (`.github/workflows/release.yml`), sobald sich die `VERSION` in `backend/main.py` ändert.
Das Programm sucht nach Tags der Form `vX.Y.Z` und bietet die höchste an. Das Repository muss dafür
**öffentlich** sein (es enthält keine Lagerdaten).
In einer Entwickler-Kopie mit `.git`-Ordner wird nicht automatisch installiert – dort `git pull` benutzen.

## Begriffe
- **Fach** = ein Boden des Regals, von unten gezählt (Fach 1 = unten).
- **Abschnitt** = Unterteilung eines Fachs nebeneinander, von links gezählt (von vorne gesehen).
  Nur nötig, wenn ein Boden in mehrere Bereiche geteilt ist.

## Empfohlener Ablauf beim ersten Einrichten
1. PIN festlegen.
2. Lagerplan: Raum ausmessen und eintragen, dann alle Regale anlegen und platzieren.
3. Regalschilder und Fachetiketten drucken und anbringen.
4. Geräte erfassen: entweder Fach für Fach über „+ Gerät einlagern“ oder per Excel-Vorlage.

## Weitergabe und Updates über GitHub
1. **Einmalig (Entwickler-PC):** Ein Repository auf GitHub anlegen (privat oder öffentlich) und diesen
   Ordner hochladen. Die `.gitignore` sorgt dafür, dass die Lagerdaten (`daten/`), Backups und die
   Python-Umgebung **nicht** hochgeladen werden. Die fertig gebaute Oberfläche (`frontend/dist`) wird
   mit hochgeladen, damit der Mac kein Node.js braucht.
2. **Einmalig (Mac):** Im Terminal
   `git clone https://github.com/BENUTZER/REPOSITORY.git ~/Lagerverwaltung`
   (bei einem privaten Repository wird nach Benutzername und Zugangstoken gefragt),
   danach `bash ~/Lagerverwaltung/mac_einrichten.command`.
3. **Updates:** Neue Version auf GitHub hochladen, dann auf dem Mac
   `bash ~/Lagerverwaltung/aktualisieren_mac.command` ausführen. Das Skript sichert vorher die Daten,
   holt die neue Version und startet das Programm neu. Die Lagerdaten bleiben erhalten, die Datenbank
   wird bei Bedarf automatisch angepasst.

Ohne GitHub geht es auch per USB-Stick: den Ordner ohne `.venv` und `daten` kopieren und
`mac_einrichten.command` erneut ausführen. Die Daten in `~/Lagerverwaltung/daten` bleiben dabei erhalten.

## Lager auf einen anderen Rechner bringen
- **Lagerpaket:** Verwaltung → Excel & Backup → „Lagerpaket herunterladen“ erzeugt eine Datei `Lager_….lagerpaket`
  mit allem (Lagerplan, Bestand, Artikel mit Teilenummern und Fotos, Benutzer mit PINs, Verlauf). Auf dem neuen Rechner nach
  der Installation auf der Startseite „Lagerpaket einspielen …“ wählen (geht ohne PIN, solange das Lager noch leer ist)
  oder später unter Excel & Backup.
- **Setup mit Lagerdaten:** `STARTDATEN=daten/lager.db sh installer/bauen.sh` baut
  `Lagerverwaltung-Setup-…-mit-Lagerdaten.exe`. Das Setup übernimmt die Daten nur bei einer Neuinstallation und
  überschreibt nie vorhandene Daten. Diese Datei enthält Lagerdaten – nur von Hand weitergeben, nicht auf GitHub.
- Die PINs kommen jeweils mit: Auf dem neuen Rechner meldet man sich mit denselben PINs an.

## Datensicherung
- Automatisch einmal täglich nach `daten/backups/`. Die letzten 30 Sicherungen bleiben erhalten.
- Optional zusätzlich auf einen USB-Stick oder ein Netzlaufwerk (Einstellung unter „Excel & Backup“).
- Alle Daten stecken in der einen Datei `daten/lager.db`.
- Fehlerprotokoll: `daten/fehler.log`

## Demodaten (nur zum Testen unter Windows)
`demo_daten_windows.bat` löscht ALLE Daten und legt Beispieldaten an.

## Automatische Tests
`pip install -r requirements-dev.txt` und dann `python -m pytest tests` – die Tests laufen mit einer eigenen,
leeren Datenbank und fassen die echten Daten nie an. Auf GitHub laufen sie bei jedem Hochladen automatisch.
Windows-Setup neu bauen: `installer/bauen.sh` (braucht NSIS).

## Aufbau (für Entwickler)
- `backend/`: Python (FastAPI) mit SQLite.
  - `main.py`: Suche
  - `verwaltung.py`: Benutzer/PIN, Geräte, Regale
  - `einraeumen.py`: Lager neu einräumen
  - `artikel.py`: Artikel-Stammdaten, Teilenummern, Fotos, Unterwegs, Inventur, Nachbestellen, BC-Abgleich
  - `drucken.py`: Druckseiten
  - `daten_io.py`: Excel und Backup
- `frontend/`: Svelte 5 und Three.js. Gebaut liegt die Oberfläche in `frontend/dist`.
  Neu bauen mit: `cd frontend && npm install && npm run build`
- Datenbank-Updates laufen automatisch über Migrationen in `backend/db.py`.
