from conftest import anmelden


def test_erste_pin_legt_chef_an(client):
    assert client.get("/api/admin/status").json() == {"pin_gesetzt": False}
    r = client.post("/api/admin/anmelden", json={"pin": "1234"}).json()
    assert r["name"] == "Chef" and r["rolle"] == "chef"
    assert client.get("/api/admin/status").json() == {"pin_gesetzt": True}
    assert client.post("/api/admin/anmelden", json={"pin": "9999"}).status_code == 403


def test_ohne_anmeldung_kein_zugriff(client):
    assert client.post("/api/admin/regale", json={"name": "X"}).status_code == 401
    assert client.get("/api/admin/verlauf").status_code == 401


def test_mitarbeiter_rechte(client, chef):
    assert client.post("/api/admin/benutzer", json={"name": "Max", "pin": "1234"}, headers=chef).status_code == 400  # PIN vergeben
    assert client.post("/api/admin/benutzer", json={"name": "Max", "pin": "5555"}, headers=chef).status_code == 200
    max_ = anmelden(client, "5555")
    assert client.get("/api/admin/ich", headers=max_).json()["name"] == "Max"
    # Lagerplan, Konzerne, Benutzer: nur Chef
    assert client.post("/api/admin/regale", json={"name": "R9"}, headers=max_).status_code == 403
    assert client.post("/api/admin/konzerne", json={"name": "Netto"}, headers=max_).status_code == 403
    assert client.get("/api/admin/benutzer", headers=max_).status_code == 403
    # Verlauf lesen darf er
    assert client.get("/api/admin/verlauf", headers=max_).status_code == 200


def test_letzter_chef_bleibt(client, chef):
    assert client.put("/api/admin/benutzer/1", json={"name": "Chef", "rolle": "mitarbeiter"}, headers=chef).status_code == 400
    assert client.delete("/api/admin/benutzer/1", headers=chef).status_code == 400


def test_gesperrter_benutzer(client, chef):
    bid = client.post("/api/admin/benutzer", json={"name": "Ina", "pin": "4321"}, headers=chef).json()["id"]
    ina = anmelden(client, "4321")
    client.put(f"/api/admin/benutzer/{bid}", json={"name": "Ina", "rolle": "mitarbeiter", "aktiv": False}, headers=chef)
    assert client.get("/api/admin/ich", headers=ina).status_code == 401
    assert client.post("/api/admin/anmelden", json={"pin": "4321"}).status_code == 403


def test_verlauf_zeigt_wer(client, chef, lager):
    client.post("/api/admin/benutzer", json={"name": "Max", "pin": "5555"}, headers=chef)
    max_ = anmelden(client, "5555")
    client.post("/api/admin/geraete", json={"konzern_id": lager["lidl"], "fach_id": lager["fach"][("R1", 1)],
                                            "name": "Scanner", "anzahl": 2}, headers=max_)
    eintrag = client.get("/api/admin/verlauf", headers=chef).json()[0]
    assert eintrag["aktion"] == "Eingelagert" and eintrag["person"] == "Max"
