import io
import json
import shutil
import zipfile
from pathlib import Path

from backend import aktualisieren, db

PROJEKT = Path(__file__).resolve().parent.parent


def github_zip(version: str) -> bytes:
    """So sieht ein GitHub-ZIP aus: alles in einem Ordner „Besitzer-Repo-abc123/“."""
    puffer = io.BytesIO()
    with zipfile.ZipFile(puffer, "w") as z:
        w = "ChessJoke27-Lagermapping-abc123/"
        for p in (PROJEKT / "backend").glob("*.py"):
            text = p.read_text(encoding="utf-8")
            if p.name == "main.py":
                text = text.replace('VERSION = "', f'VERSION = "{version}"  # alt: "', 1)
            z.writestr(w + "backend/" + p.name, text)
        z.writestr(w + "frontend/dist/index.html", "<html>neu</html>")
        z.writestr(w + "requirements.txt", "")
        z.writestr(w + "daten/lager.db", "DARF NIE ANKOMMEN")
        z.writestr(w + "Neu.command", "#!/bin/sh\n")
    return puffer.getvalue()


def test_update_ablauf(client, chef, tmp_path, monkeypatch):
    # Programm-Kopie, damit der Test nicht das echte Projekt ersetzt
    basis = tmp_path / "programm"
    shutil.copytree(PROJEKT / "backend", basis / "backend")
    (basis / "frontend/dist").mkdir(parents=True)
    (basis / "frontend/dist/index.html").write_text("<html>alt</html>")
    (basis / "frontend/dist/alt.js").write_text("weg damit")
    (basis / "requirements.txt").write_text("")
    monkeypatch.setattr(db, "BASIS", basis)
    monkeypatch.setattr(aktualisieren, "UPDATE_ORDNER", tmp_path / "update")
    monkeypatch.setattr(aktualisieren, "neu_starten_nach_update", lambda: None)
    monkeypatch.setattr(aktualisieren.subprocess, "run", lambda *a, **k: None)

    antworten = {
        "/tags": json.dumps([{"name": "v9.9.0"}, {"name": "v10.0.0"}, {"name": "test"}]).encode(),
        "AENDERUNGEN.md": "# Änderungen\n\n## 10.0.0\n- Logos für Konzerne\n\n## 1.0.0\n- uralt\n".encode(),
        "/zipball/v10.0.0": github_zip("10.0.0"),
    }
    monkeypatch.setattr(aktualisieren, "_holen", lambda url, zeit=20: next(v for k, v in antworten.items() if k in url))

    info = client.post("/api/admin/update/pruefen", headers=chef).json()
    assert info["verfuegbar"] and info["neu"] == "10.0.0"
    assert "Logos" in info["notizen"] and "uralt" not in info["notizen"]

    aktualisieren.installieren("v10.0.0")
    assert aktualisieren._zustand["fertig"], aktualisieren._zustand
    assert (basis / "frontend/dist/index.html").read_text() == "<html>neu</html>"
    assert not (basis / "frontend/dist/alt.js").exists()          # alte Dateien entfernt
    assert not (basis / "daten").exists()                          # Daten aus dem ZIP nie übernommen
    assert (basis / "Neu.command").exists()
    assert list((tmp_path / "update").glob("programm_*.zip"))      # vorherige Version aufgehoben
    assert any(b.name.endswith("vor-update.db") for b in (db.DATEN_ORDNER / "backups").glob("*.db"))


def test_update_nur_chef(client, chef):
    client.post("/api/admin/benutzer", json={"name": "Max", "pin": "5555"}, headers=chef)
    t = client.post("/api/admin/anmelden", json={"pin": "5555"}).json()["token"]
    assert client.get("/api/admin/update", headers={"X-Token": t}).status_code == 403


def test_versionen_vergleichen():
    v = aktualisieren.version_tupel
    assert v("1.10.0") > v("1.9.3") > v("1.9") and v("v2.0") == (2, 0, 0)
