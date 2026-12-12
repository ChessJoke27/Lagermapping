' Lagerverwaltung ohne Kommandozeilenfenster starten.
' Unten rechts im Infobereich (neben der Uhr) erscheint ein Lager-Symbol:
' Rechtsklick darauf -> Lager oeffnen / Mit Windows starten / Beenden.
' Beim allerersten Mal wird die Einrichtung (einrichten_windows.bat) sichtbar ausgefuehrt.
Option Explicit
Dim shell, fso, ordner, pyw, py
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
ordner = fso.GetParentFolderName(WScript.ScriptFullName)
shell.CurrentDirectory = ordner
pyw = ordner & "\.venv\Scripts\pythonw.exe"
py = ordner & "\.venv\Scripts\python.exe"

If Not fso.FileExists(pyw) Then
    shell.Run "cmd /c """"" & ordner & "\einrichten_windows.bat""""", 1, True
    If Not fso.FileExists(pyw) Then WScript.Quit 1
End If

' Nach Programm-Updates fehlende Pakete unsichtbar nachinstallieren (dauert nur einen Moment)
shell.Run """" & py & """ -m pip install -q -r requirements.txt", 0, True
' Eigenes Programmfenster (optional - schlaegt es fehl, oeffnet sich die App im Browser)
shell.Run """" & py & """ -m pip install -q -r requirements-fenster.txt", 0, True

' Server mit Symbol im Infobereich starten (ohne Fenster)
shell.Run """" & pyw & """ -m backend.tray", 0, False
