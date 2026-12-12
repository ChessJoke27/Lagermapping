def test_codes_und_fachetikett(client, lager):
    gid = client.post("/api/admin/geraete", json={"konzern_id": lager["lidl"], "fach_id": lager["fach"][("R1", 2)],
                                                  "name": "Handscanner Gryphon", "anzahl": 1}, headers=lager["chef"]).json()["id"]
    aid = client.get(f"/api/geraete/{gid}").json()["artikel"]["id"]
    assert client.get("/api/code?c=ABC 123").json()["typ"] == "unbekannt"
    client.post(f"/api/admin/artikel/{aid}/code", json={"code": "abc 123"}, headers=lager["chef"])
    r = client.get("/api/code?c=ABC123").json()
    assert r["typ"] == "artikel" and r["artikel"][0]["name"] == "Handscanner Gryphon"
    # Fachetikett: kurzer Code und Link aus dem WLAN-Modus
    f = lager["fach"][("R1", 2)]
    assert client.get(f"/api/code?c=LAGER-F{f}").json()["fach"] == "R1-F2"
    assert client.get("/api/code", params={"c": f"http://192.168.1.20:8765/#fach={f}"}).json()["typ"] == "fach"


def test_doppelter_code_abgelehnt(client, lager):
    ids = []
    for name in ("A", "B"):
        gid = client.post("/api/admin/geraete", json={"konzern_id": lager["lidl"], "fach_id": lager["fach"][("R1", 1)],
                                                      "name": name}, headers=lager["chef"]).json()["id"]
        ids.append(client.get(f"/api/geraete/{gid}").json()["artikel"]["id"])
    client.put(f"/api/admin/artikel/{ids[0]}", json={"codes": "111"}, headers=lager["chef"])
    assert client.put(f"/api/admin/artikel/{ids[1]}", json={"codes": "111"}, headers=lager["chef"]).status_code == 400


def test_foto(client, lager):
    import base64
    import io

    from PIL import Image
    gid = client.post("/api/admin/geraete", json={"konzern_id": lager["lidl"], "fach_id": lager["fach"][("R1", 1)],
                                                  "name": "Karton"}, headers=lager["chef"]).json()["id"]
    aid = client.get(f"/api/geraete/{gid}").json()["artikel"]["id"]
    puffer = io.BytesIO()
    Image.new("RGB", (40, 30), "orange").save(puffer, "JPEG")
    daten = "data:image/jpeg;base64," + base64.b64encode(puffer.getvalue()).decode()
    bild = client.post(f"/api/admin/artikel/{aid}/bild", json={"daten": daten}, headers=lager["chef"]).json()["bild"]
    assert client.get(f"/api/bilder/{bild}").status_code == 200
    assert not client.get("/api/bilder/..%2Flager.db").content.startswith(b"SQLite")  # nie die Datenbank ausliefern
    assert client.get("/api/bilder/lager.db").status_code == 404
    assert client.post(f"/api/admin/artikel/{aid}/bild", json={"daten": "data:image/png;base64,AAAA"},
                       headers=lager["chef"]).status_code == 400
