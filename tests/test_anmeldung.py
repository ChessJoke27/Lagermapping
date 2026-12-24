from conftest import anmelden, person


def test_erste_pin_legt_chef_an(client):
    assert client.get("/api/admin/status").json() == {"pin_gesetzt": False, "personen": []}
    r = client.post("/api/admin/anmelden", json={"pin": "1234"}).json()
    assert r["name"] == "Chef" and r["rolle"] == "chef"
    assert client.get("/api/admin/status").json() == {"pin_gesetzt": True, "personen": [{"id": 1, "name": "Chef"}]}
    assert client.post("/api/admin/anmelden", json={"pin": "9999"}).status_code == 403


def test_ohne_anmeldung_kein_zugriff(client):
    assert client.post("/api/admin/regale", json={"name": "X"}).status_code == 401
    assert client.get("/api/admin/verlauf").status_code == 401


def test_mitarbeiter_rechte(client, chef):
    max_ = person(client, chef, "Max", "87654321")
    assert client.get("/api/admin/ich", headers=max_).json()["name"] == "Max"
    # Lagerplan, Firmen, Benutzer: nur Chef
    assert client.post("/api/admin/regale", json={"name": "R9"}, headers=max_).status_code == 403
    assert client.post("/api/admin/konzerne", json={"name": "Netto"}, headers=max_).status_code == 403
    assert client.get("/api/admin/benutzer", headers=max_).status_code == 403
    # Verlauf lesen darf er
    assert client.get("/api/admin/verlauf", headers=max_).status_code == 200


def test_letzter_chef_bleibt(client, chef):
    assert client.put("/api/admin/benutzer/1", json={"name": "Chef", "rolle": "mitarbeiter"}, headers=chef).status_code == 400
    assert client.delete("/api/admin/benutzer/1", headers=chef).status_code == 400


def test_gesperrter_benutzer(client, chef):
    ina = person(client, chef, "Ina", "4321")
    bid = client.get("/api/admin/ich", headers=ina).json()["id"]
    client.put(f"/api/admin/benutzer/{bid}", json={"name": "Ina", "rolle": "mitarbeiter", "aktiv": False}, headers=chef)
    assert client.get("/api/admin/ich", headers=ina).status_code == 401
    assert client.post("/api/admin/anmelden", json={"pin": "4321", "benutzer_id": bid}).status_code == 403
    assert "Ina" not in str(client.get("/api/admin/status").json())


def test_verlauf_zeigt_wer(client, chef, lager):
    max_ = person(client, chef, "Max", "5555")
    client.post("/api/admin/geraete", json={"konzern_id": lager["lidl"], "fach_id": lager["fach"][("R1", 1)],
                                            "name": "Scanner", "anzahl": 2}, headers=max_)
    eintrag = client.get("/api/admin/verlauf", headers=chef).json()[0]
    assert eintrag["aktion"] == "Eingelagert" and eintrag["person"] == "Max"


def test_vergebene_pin_wird_nicht_verraten(client, chef):
    """Früher stand dort „schon vergeben“ – damit konnte man sich als jemand anderes anmelden."""
    r = client.post("/api/admin/benutzer", json={"name": "Max", "pin": "1234"}, headers=chef)  # gleiche PIN wie der Chef
    assert r.status_code == 200
    bid = r.json()["id"]
    a = client.post("/api/admin/anmelden", json={"pin": "1234", "benutzer_id": bid}).json()
    assert a["name"] == "Max" and a["rolle"] == "mitarbeiter"
    h = {"X-Token": a["token"]}
    assert client.post("/api/admin/pin", json={"alt": "1234", "neu": "5000"}, headers=h).status_code == 200
    ina = person(client, chef, "Ina", "7777")
    assert client.post("/api/admin/pin", json={"alt": "7777", "neu": "5000"}, headers=ina).json() == {"ok": True}
    # ohne Namen geht es nicht, sobald es mehrere Personen gibt
    r = client.post("/api/admin/anmelden", json={"pin": "5000"})
    assert r.status_code == 400 and r.json()["code"] == "name_fehlt"


def test_start_pin_muss_geaendert_werden(client, chef):
    bid = client.post("/api/admin/benutzer", json={"name": "Max", "pin": "1111"}, headers=chef).json()["id"]
    assert client.get("/api/admin/benutzer", headers=chef).json()[-1]["start_pin"] is True
    a = client.post("/api/admin/anmelden", json={"pin": "1111", "benutzer_id": bid}).json()
    h = {"X-Token": a["token"]}
    assert a["wechsel"] is True
    r = client.get("/api/admin/verlauf", headers=h)
    assert r.status_code == 403 and r.json()["code"] == "pin_wechsel"
    assert client.post("/api/admin/pin", json={"alt": "1111", "neu": "1111"}, headers=h).status_code == 400
    assert client.post("/api/admin/pin", json={"alt": "1111", "neu": "12345678"}, headers=h).status_code == 200
    assert client.get("/api/admin/verlauf", headers=h).status_code == 200
    assert client.post("/api/admin/anmelden", json={"pin": "1111", "benutzer_id": bid}).status_code == 403
    assert client.post("/api/admin/anmelden", json={"pin": "12345678", "benutzer_id": bid}).json()["wechsel"] is False


def test_pin_laenge(client, chef):
    for falsch in ("123", "123456789", "12a4", "١٢٣٤"):
        assert client.post("/api/admin/pin", json={"alt": "1234", "neu": falsch}, headers=chef).status_code == 400
    assert client.post("/api/admin/pin", json={"alt": "1234", "neu": "12345678"}, headers=chef).status_code == 200


def test_sperre_nach_fehlversuchen(client, chef):
    max_ = person(client, chef, "Max", "5555")
    bid = client.get("/api/admin/ich", headers=max_).json()["id"]
    for _ in range(5):
        assert client.post("/api/admin/anmelden", json={"pin": "0000", "benutzer_id": 1}).status_code == 403
    r = client.post("/api/admin/anmelden", json={"pin": "1234", "benutzer_id": 1})  # auch die richtige PIN muss warten
    assert r.status_code == 429 and "1 Minute " in r.json()["fehler"]
    assert client.post("/api/admin/anmelden", json={"pin": "5555", "benutzer_id": bid}).status_code == 200  # andere nicht betroffen


def test_eigene_pin_beim_chef_ohne_start_pin(client, chef):
    assert client.put("/api/admin/benutzer/1", json={"name": "Chef", "rolle": "chef", "pin": "9999"}, headers=chef).status_code == 200
    assert client.get("/api/admin/verlauf", headers=chef).status_code == 200
    assert client.post("/api/admin/anmelden", json={"pin": "9999"}).json()["wechsel"] is False
