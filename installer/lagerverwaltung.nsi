; Installationsprogramm für Windows (NSIS). Bauen: installer/bauen.sh  (oder makensis lagerverwaltung.nsi)
; Installiert ohne Administratorrechte nach %LOCALAPPDATA%\Lagerverwaltung,
; richtet Python-Umgebung ein, legt Verknüpfungen an und trägt sich unter „Apps“ zur Deinstallation ein.
; Die Lagerdaten (Ordner daten) bleiben bei Updates und – auf Wunsch – auch bei der Deinstallation erhalten.

Unicode true
!include "MUI2.nsh"
!include "LogicLib.nsh"
!include "FileFunc.nsh"

!ifndef VERSION
  !define VERSION "1.2.0"
!endif
!define NAME "Lagerverwaltung"
!define UNINST_KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\${NAME}"

Name "${NAME}"
!ifdef STARTDATEN
  OutFile "Lagerverwaltung-Setup-${VERSION}-mit-Lagerdaten.exe"
!else
  OutFile "Lagerverwaltung-Setup-${VERSION}.exe"
!endif
InstallDir "$LOCALAPPDATA\${NAME}"
InstallDirRegKey HKCU "Software\${NAME}" "Ordner"
RequestExecutionLevel user
SetCompressor /SOLID lzma
BrandingText "${NAME} ${VERSION}"

!define MUI_ICON "staging\lager.ico"
!define MUI_UNICON "staging\lager.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Lagerverwaltung einrichten"
!define MUI_WELCOMEPAGE_TEXT "Dieses Programm richtet die Lagerverwaltung auf diesem Rechner ein.$\r$\n$\r$\nDafür wird einmalig eine Internetverbindung gebraucht (Python und die nötigen Bausteine werden geladen). Danach läuft alles nur noch lokal auf diesem Rechner.$\r$\n$\r$\nVorhandene Lagerdaten bleiben bei einem Update erhalten."
!define MUI_FINISHPAGE_RUN
!define MUI_FINISHPAGE_RUN_TEXT "Lagerverwaltung jetzt starten"
!define MUI_FINISHPAGE_RUN_FUNCTION Starten

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_COMPONENTS
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "German"

Var PYTHON

; ------------------------------------------------------------------ Python suchen
Function PythonSuchen
  StrCpy $PYTHON ""
  ; 1. Python-Launcher „py“
  nsExec::ExecToStack 'py -3 -c "import sys; print(sys.executable) if sys.version_info >= (3, 9) else exit(1)"'
  Pop $0
  Pop $1
  ${If} $0 == 0
    StrCpy $PYTHON "py -3"
    Return
  ${EndIf}
  ; 2. python im PATH
  nsExec::ExecToStack 'python -c "import sys; exit(0 if sys.version_info >= (3, 9) else 1)"'
  Pop $0
  Pop $1
  ${If} $0 == 0
    StrCpy $PYTHON "python"
    Return
  ${EndIf}
  ; 3. übliche Installationsorte (z. B. direkt nach winget, wenn PATH noch nicht neu geladen ist)
  ${ForEach} $2 13 9 - 1
    ${If} ${FileExists} "$LOCALAPPDATA\Programs\Python\Python3$2\python.exe"
      StrCpy $PYTHON '"$LOCALAPPDATA\Programs\Python\Python3$2\python.exe"'
      Return
    ${EndIf}
  ${Next}
FunctionEnd

Function Starten
  Exec 'wscript.exe "$INSTDIR\Lager starten.vbs"'
FunctionEnd

; ------------------------------------------------------------------ Installation
Section "Lagerverwaltung (Programm)" SecProgramm
  SectionIn RO
  SetOutPath "$INSTDIR"

  ; Läuft schon eine ältere Version? Dann sauber beenden, damit Dateien ersetzt werden können.
  ${If} ${FileExists} "$INSTDIR\.venv\Scripts\python.exe"
    DetailPrint "Laufende Lagerverwaltung wird beendet …"
    nsExec::ExecToLog '"$INSTDIR\.venv\Scripts\python.exe" -c "from backend.main import alten_stand_beenden; alten_stand_beenden()"'
  ${EndIf}

  ; Programmdateien (alte Programmteile vorher entfernen, Daten bleiben)
  RMDir /r "$INSTDIR\backend"
  RMDir /r "$INSTDIR\frontend"
  File /r "staging\*.*"
  CreateDirectory "$INSTDIR\daten"

  ; Python
  Call PythonSuchen
  ${If} $PYTHON == ""
    MessageBox MB_YESNO|MB_ICONQUESTION "Python ist auf diesem Rechner noch nicht installiert.$\r$\n$\r$\nSoll Python jetzt automatisch installiert werden (über winget, ca. 30 MB)?" IDYES pyInstallieren
    MessageBox MB_ICONSTOP "Ohne Python kann die Lagerverwaltung nicht laufen.$\r$\nBitte Python von python.org installieren (Haken bei „Add python.exe to PATH“) und dieses Setup erneut starten."
    Abort
    pyInstallieren:
      DetailPrint "Python wird installiert (das kann ein paar Minuten dauern) …"
      nsExec::ExecToLog 'winget install -e --id Python.Python.3.12 --scope user --accept-package-agreements --accept-source-agreements --silent'
      Call PythonSuchen
      ${If} $PYTHON == ""
        MessageBox MB_ICONSTOP "Python konnte nicht automatisch installiert werden.$\r$\nBitte Python von python.org installieren und dieses Setup erneut starten."
        Abort
      ${EndIf}
  ${EndIf}
  DetailPrint "Python gefunden: $PYTHON"

  ${IfNot} ${FileExists} "$INSTDIR\.venv\Scripts\python.exe"
    DetailPrint "Python-Umgebung wird angelegt …"
    nsExec::ExecToLog '$PYTHON -m venv "$INSTDIR\.venv"'
  ${EndIf}
  DetailPrint "Bausteine werden geladen und installiert …"
  nsExec::ExecToLog '"$INSTDIR\.venv\Scripts\python.exe" -m pip install --disable-pip-version-check -q -r "$INSTDIR\requirements.txt"'
  Pop $0
  ${If} $0 != 0
    MessageBox MB_ICONSTOP "Die Bausteine konnten nicht installiert werden (keine Internetverbindung?).$\r$\nBitte Internet prüfen und das Setup erneut starten."
    Abort
  ${EndIf}

  DetailPrint "Programmfenster wird eingerichtet …"
  nsExec::ExecToLog '"$INSTDIR\.venv\Scripts\python.exe" -m pip install --disable-pip-version-check -q -r "$INSTDIR\requirements-fenster.txt"'
  Pop $0  ; Fehler hier sind nicht schlimm – dann öffnet sich die App im Browser

  ; Verknüpfungen
  CreateShortCut "$DESKTOP\Lagerverwaltung.lnk" "wscript.exe" '"$INSTDIR\Lager starten.vbs"' "$INSTDIR\lager.ico" 0 SW_SHOWNORMAL "" "Lagerverwaltung starten"
  CreateDirectory "$SMPROGRAMS\Lagerverwaltung"
  CreateShortCut "$SMPROGRAMS\Lagerverwaltung\Lagerverwaltung.lnk" "wscript.exe" '"$INSTDIR\Lager starten.vbs"' "$INSTDIR\lager.ico"
  CreateShortCut "$SMPROGRAMS\Lagerverwaltung\Programmordner.lnk" "$INSTDIR"
  CreateShortCut "$SMPROGRAMS\Lagerverwaltung\Lagerverwaltung entfernen.lnk" "$INSTDIR\Deinstallieren.exe"

  ; Deinstallation unter „Apps & Features“
  WriteUninstaller "$INSTDIR\Deinstallieren.exe"
  WriteRegStr HKCU "Software\${NAME}" "Ordner" "$INSTDIR"
  WriteRegStr HKCU "${UNINST_KEY}" "DisplayName" "${NAME}"
  WriteRegStr HKCU "${UNINST_KEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNINST_KEY}" "Publisher" "Lagerverwaltung"
  WriteRegStr HKCU "${UNINST_KEY}" "DisplayIcon" "$INSTDIR\lager.ico"
  WriteRegStr HKCU "${UNINST_KEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINST_KEY}" "UninstallString" '"$INSTDIR\Deinstallieren.exe"'
  WriteRegDWORD HKCU "${UNINST_KEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINST_KEY}" "NoRepair" 1
  ${GetSize} "$INSTDIR" "/S=0K" $0 $1 $2
  WriteRegDWORD HKCU "${UNINST_KEY}" "EstimatedSize" "$0"
SectionEnd

!ifdef STARTDATEN
Section "Lagerdaten übernehmen (Stand ${STARTDATEN_STAND})" SecDaten
  ; Nur bei einer Neuinstallation – vorhandene Lagerdaten werden NIE überschrieben.
  ${IfNot} ${FileExists} "$INSTDIR\daten\lager.db"
    SetOutPath "$INSTDIR\daten"
    File "startdaten\lager.db"
    SetOutPath "$INSTDIR"
    DetailPrint "Lagerdaten übernommen."
  ${Else}
    DetailPrint "Es gibt schon Lagerdaten – sie bleiben unverändert."
  ${EndIf}
SectionEnd
!endif

Section "Beim Anmelden an Windows automatisch starten" SecAutostart
  CreateShortCut "$SMSTARTUP\Lagerverwaltung.lnk" "wscript.exe" '"$INSTDIR\Lager starten.vbs"' "$INSTDIR\lager.ico"
SectionEnd

Section /o "Beispieldaten (zum Ausprobieren)" SecDemo
  ${IfNot} ${FileExists} "$INSTDIR\daten\lager.db"
    nsExec::ExecToLog '"$INSTDIR\.venv\Scripts\python.exe" -m backend.demo'
  ${EndIf}
SectionEnd

!insertmacro MUI_FUNCTION_DESCRIPTION_BEGIN
  !insertmacro MUI_DESCRIPTION_TEXT ${SecProgramm} "Das Programm selbst (nötig)."
  !insertmacro MUI_DESCRIPTION_TEXT ${SecAutostart} "Startet die Lagerverwaltung unsichtbar im Hintergrund, sobald man sich an Windows anmeldet."
!ifdef STARTDATEN
  !insertmacro MUI_DESCRIPTION_TEXT ${SecDaten} "Lagerplan, Bestand, Artikel, Benutzer (mit ihren PINs) und Verlauf vom Stand ${STARTDATEN_STAND}. Nur bei Neuinstallation – vorhandene Daten bleiben unangetastet."
!endif
  !insertmacro MUI_DESCRIPTION_TEXT ${SecDemo} "Legt ein Beispiellager an – nur wenn noch keine Daten vorhanden sind."
!insertmacro MUI_FUNCTION_DESCRIPTION_END

; ------------------------------------------------------------------ Deinstallation
Section "Uninstall"
  ${If} ${FileExists} "$INSTDIR\.venv\Scripts\python.exe"
    nsExec::ExecToLog '"$INSTDIR\.venv\Scripts\python.exe" -c "from backend.main import alten_stand_beenden; alten_stand_beenden()"'
  ${EndIf}
  Delete "$DESKTOP\Lagerverwaltung.lnk"
  Delete "$SMSTARTUP\Lagerverwaltung.lnk"
  RMDir /r "$SMPROGRAMS\Lagerverwaltung"
  RMDir /r "$INSTDIR\backend"
  RMDir /r "$INSTDIR\frontend"
  RMDir /r "$INSTDIR\.venv"
  Delete "$INSTDIR\*.*"
  MessageBox MB_YESNO|MB_ICONQUESTION|MB_DEFBUTTON2 "Sollen auch alle Lagerdaten (Geräte, Lagerplan, Sicherungen, Fotos) gelöscht werden?$\r$\n$\r$\nBei „Nein“ bleibt der Ordner $INSTDIR\daten erhalten." IDNO behalten
    RMDir /r "$INSTDIR\daten"
  behalten:
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${UNINST_KEY}"
  DeleteRegKey HKCU "Software\${NAME}"
SectionEnd
