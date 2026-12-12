@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ACHTUNG: Alle vorhandenen Lagerdaten werden geloescht und durch Demodaten ersetzt!
choice /M "Fortfahren"
if errorlevel 2 exit /b 0
if not exist ".venv\Scripts\python.exe" (
    echo Bitte zuerst einmal start_windows.bat ausfuehren.
    pause
    exit /b 1
)
".venv\Scripts\python.exe" -m backend.demo
pause
