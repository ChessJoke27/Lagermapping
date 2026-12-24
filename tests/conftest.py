"""Gemeinsame Hilfen für die automatischen Tests.

Jeder Test bekommt eine frische, leere Datenbank in einem eigenen Ordner (LAGER_DATEN),
die echten Lagerdaten im Ordner daten/ werden nie angefasst.
"""
import os
import sys
import tempfile
from pathlib import Path

import pytest

TESTORDNER = Path(tempfile.mkdtemp(prefix="lagertest-"))
os.environ["LAGER_DATEN"] = str(TESTORDNER)
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from fastapi.testclient import TestClient  # noqa: E402

from backend import db, verwaltung  # noqa: E402
from backend.main import app  # noqa: E402

assert db.DATEN_ORDNER == TESTORDNER, "Tests dürfen nie mit den echten Lagerdaten laufen"


@pytest.fixture()
def client():
    db.DB_PFAD.unlink(missing_ok=True)
    verwaltung._sitzungen.clear()
    verwaltung._fehlversuche.clear()
    with TestClient(app) as c:
        yield c


def anmelden(client, pin="1234", bid=None) -> dict:
    r = client.post("/api/admin/anmelden", json={"pin": pin, "benutzer_id": bid})
    assert r.status_code == 200, r.text
    return {"X-Token": r.json()["token"]}


def person(client, chef, name, pin, rolle="mitarbeiter") -> dict:
    """Person anlegen, mit der Start-PIN anmelden und die eigene PIN festlegen."""
    bid = client.post("/api/admin/benutzer", json={"name": name, "rolle": rolle, "pin": "0099"}, headers=chef).json()["id"]
    kopf = anmelden(client, "0099", bid)
    assert client.post("/api/admin/pin", json={"alt": "0099", "neu": pin}, headers=kopf).status_code == 200
    return kopf


@pytest.fixture()
def chef(client):
    return anmelden(client)


@pytest.fixture()
def lager(client, chef):
    """Kleines Lager: 2 Regale (R1 mit 3 Fächern, R2 mit 2), Firmen Lidl und DM."""
    r1 = client.post("/api/admin/regale", json={"name": "R1", "x": 10, "y": 10, "ebenen": 3}, headers=chef).json()["id"]
    r2 = client.post("/api/admin/regale", json={"name": "R2", "x": 300, "y": 10, "ebenen": 2}, headers=chef).json()["id"]
    lidl = client.post("/api/admin/konzerne", json={"name": "Lidl", "farbe": "#1d4ed8"}, headers=chef).json()["id"]
    dm = client.post("/api/admin/konzerne", json={"name": "DM", "farbe": "#9333ea"}, headers=chef).json()["id"]
    regale = {r["name"]: r for r in client.get("/api/regale").json()["regale"]}
    fach = {(r["name"], f["ebene"]): f["id"] for r in regale.values() for f in r["faecherliste"]}
    return {"r1": r1, "r2": r2, "lidl": lidl, "dm": dm, "fach": fach, "chef": chef}
