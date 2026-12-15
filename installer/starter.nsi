; „mITs Lager.exe“ – startet die Lagerverwaltung ohne Konsolenfenster (ersetzt das VB-Skript).
; Läuft komplett offline; nur beim allerersten Start wird die Einrichtung (Python-Pakete) ausgeführt.
Unicode true
Name "mITs Lager"
!include "LogicLib.nsh"
OutFile "..\mITs Lager.exe"
Icon "..\lager.ico"
SilentInstall silent
RequestExecutionLevel user
VIProductVersion "1.4.0.0"
VIAddVersionKey "ProductName" "mITs Lager"
VIAddVersionKey "FileDescription" "mITs Lager – Lagerverwaltung"
VIAddVersionKey "FileVersion" "1.4.0"
VIAddVersionKey "LegalCopyright" "Jesse"

Section
  SetOutPath "$EXEDIR"
  ${If} ${FileExists} "$EXEDIR\.venv\Scripts\pythonw.exe"
  ${Else}
    ExecWait 'cmd /c ""$EXEDIR\einrichten_windows.bat""'
    ${IfNot} ${FileExists} "$EXEDIR\.venv\Scripts\pythonw.exe"
      MessageBox MB_ICONSTOP "Die Einrichtung ist nicht abgeschlossen.$\r$\nBitte einmal mit Internet starten (oder einrichten_windows.bat ausführen)."
      Quit
    ${EndIf}
  ${EndIf}
  ; nach Programm-Updates fehlende Pakete nachinstallieren (sonst sofort fertig)
  nsExec::Exec '"$EXEDIR\.venv\Scripts\python.exe" -m backend.pakete'
  Pop $0
  Exec '"$EXEDIR\.venv\Scripts\pythonw.exe" -m backend.tray'
SectionEnd
