@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Lagerverwaltung - Einrichtung
echo.
echo  Lagerverwaltung wird eingerichtet (einmalig, dafuer ist Internet noetig) ...
echo.

if not exist ".venv\Scripts\python.exe" (
    py -3 -m venv .venv 2>nul || python -m venv .venv
)
if not exist ".venv\Scripts\python.exe" (
    echo.
    echo  FEHLER: Python wurde nicht gefunden. Bitte Python 3.9 oder neuer installieren
    echo  ^(https://www.python.org, Haken bei "Add python.exe to PATH" setzen^).
    pause
    exit /b 1
)
".venv\Scripts\python.exe" -m pip install --upgrade pip >nul
".venv\Scripts\python.exe" -m pip install -r requirements.txt || (pause & exit /b 1)
".venv\Scripts\python.exe" -m pip install -r requirements-fenster.txt || echo  Hinweis: Programmfenster nicht installiert - die App oeffnet sich dann im Browser.

rem Verknuepfung "Lagerverwaltung" auf dem Desktop anlegen
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=(New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Desktop')+'\Lagerverwaltung.lnk'); $s.TargetPath='wscript.exe'; $s.Arguments='\"%~dp0Lager starten.vbs\"'; $s.WorkingDirectory='%~dp0'; $s.IconLocation='%~dp0lager.ico'; $s.Description='Lagerverwaltung starten'; $s.Save()"

echo.
echo  Fertig! Auf dem Desktop liegt jetzt die Verknuepfung "Lagerverwaltung".
echo  Damit startet das Programm ohne dieses schwarze Fenster.
echo.
timeout /t 5 >nul
