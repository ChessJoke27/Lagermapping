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

' Nach Programm-Updates fehlende Pakete nachinstallieren (nur wenn noetig - offline sofort fertig)
shell.Run """" & py & """ -m backend.pakete", 0, True

' Server mit Symbol im Infobereich starten (ohne Fenster)
shell.Run """" & pyw & """ -m backend.tray", 0, False
