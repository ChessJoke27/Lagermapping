import io
import zipfile

from backend import db, verwaltung


def test_lagerpaket_umzug(client, lager):
    chef = lager["chef"]
    client.post("/api/admin/geraete", json={"konzern_id": lager["lidl"], "fach_id": lager["fach"][("R2", 1)],
                                            "name": "Kassen-PC", "anzahl": 3}, headers=chef)
    paket = client.get(f"/api/admin/paket?token={chef['X-Token']}")
    assert paket.status_code == 200 and paket.headers["content-disposition"].endswith('.lagerpaket"')
    assert "lager.db" in zipfile.ZipFile(io.BytesIO(paket.content)).namelist()

    # „Neuer Rechner“: leere Datenbank
    db.DB_PFAD.unlink()
    verwaltung._sitzungen.clear()
    db.migrieren()
    assert client.get("/api/status").json()["neu"] is True
    r = client.post("/api/einrichtung/paket", content=paket.content).json()
    assert r["regale"] == 2 and r["teile"] == 3
    assert client.get("/api/status").json()["neu"] is False
    # gleiche PIN wie vorher
    assert client.post("/api/admin/anmelden", json={"pin": "1234"}).status_code == 200
    # ohne PIN nur bei leerem Lager
    assert client.post("/api/einrichtung/paket", content=paket.content).status_code == 403


def test_ungueltiges_paket(client, chef):
    assert client.post("/api/admin/paket", content=b"kein zip", headers=chef).status_code == 400
    puffer = io.BytesIO()
    with zipfile.ZipFile(puffer, "w") as z:
        z.writestr("lager.db", "unsinn")
    assert client.post("/api/admin/paket", content=puffer.getvalue(), headers=chef).status_code == 400
