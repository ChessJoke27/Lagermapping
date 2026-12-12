@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Lagerverwaltung (mit Fenster - zur Fehlersuche)
rem Normaler Start ohne Fenster: "Lager starten.vbs" bzw. Verknuepfung "Lagerverwaltung" auf dem Desktop.

if not exist ".venv\Scripts\python.exe" (
    echo Erster Start: richte Python-Umgebung ein ...
    py -3 -m venv .venv 2>nul || python -m venv .venv
    if not exist ".venv\Scripts\python.exe" (
        echo.
        echo FEHLER: Python wurde nicht gefunden. Bitte Python 3.9 oder neuer installieren
        echo ^(https://www.python.org, Haken bei "Add python.exe to PATH" setzen^).
        pause
        exit /b 1
    )
    ".venv\Scripts\python.exe" -m pip install --upgrade pip >nul
    ".venv\Scripts\python.exe" -m pip install -r requirements.txt || (pause & exit /b 1)
)

rem Nach Updates fehlende Pakete nachinstallieren (geht schnell, wenn alles da ist)
".venv\Scripts\python.exe" -m pip install -q -r requirements.txt >nul 2>&1

".venv\Scripts\python.exe" -m backend.main
rem Fenster nur offen lassen, wenn etwas schiefging
if errorlevel 1 pause
