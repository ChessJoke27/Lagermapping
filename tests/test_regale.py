def regal_body(r, **aenderung):
    d = {k: r[k] for k in ("name", "beschreibung", "x", "y", "breite", "tiefe", "hoehe", "drehung", "ebenen", "faecher", "zugang")}
    d.update(aenderung)
    return d


def test_namen_tauschen(client, lager):
    regale = {r["name"]: r for r in client.get("/api/regale").json()["regale"]}
    r1 = regale["R1"]
    r = client.put(f"/api/admin/regale/{r1['id']}", json=regal_body(r1, name="R2"), headers=lager["chef"])
    assert r.status_code == 409 and r.json()["code"] == "name_vergeben"
    r = client.put(f"/api/admin/regale/{r1['id']}?tauschen=true", json=regal_body(r1, name="R2"), headers=lager["chef"])
    assert r.status_code == 200
    namen = {x["id"]: x["name"] for x in client.get("/api/regale").json()["regale"]}
    assert namen[lager["r1"]] == "R2" and namen[lager["r2"]] == "R1"


def test_mehrere_umbenennen(client, lager):
    r = client.post("/api/admin/regale/namen", json={"namen": {lager["r1"]: "R2", lager["r2"]: "R1"}}, headers=lager["chef"])
    assert r.status_code == 200 and r.json()["alt"][str(lager["r1"])] == "R1"


def test_loeschen_und_wiederherstellen(client, lager):
    client.post("/api/admin/geraete", json={"konzern_id": lager["dm"], "fach_id": lager["fach"][("R2", 1)],
                                            "name": "Kassen-PC", "anzahl": 2}, headers=lager["chef"])
    r = client.delete(f"/api/admin/regale/{lager['r2']}?mit_inhalt=true", headers=lager["chef"]).json()
    assert client.get("/api/suche?q=kassen").json()["anzahl"] == 0
    assert client.post("/api/admin/wiederherstellen", json={"regale": [r["papierkorb"]]}, headers=lager["chef"]).status_code == 200
    treffer = client.get("/api/suche?q=kassen").json()["gruppen"][0]["treffer"][0]
    assert treffer["anzahl"] == 2 and treffer["fach"]["kurz"] == "R2-F1"


def test_regal_mit_inhalt_verkleinern_fragt_nach(client, lager):
    client.post("/api/admin/geraete", json={"konzern_id": lager["lidl"], "fach_id": lager["fach"][("R1", 3)],
                                            "name": "Router", "anzahl": 1}, headers=lager["chef"])
    r1 = next(r for r in client.get("/api/regale").json()["regale"] if r["name"] == "R1")
    r = client.put(f"/api/admin/regale/{r1['id']}", json=regal_body(r1, ebenen=2), headers=lager["chef"])
    assert r.status_code == 409 and r.json()["code"] == "belegt"
    r = client.put(f"/api/admin/regale/{r1['id']}?umlagern=true", json=regal_body(r1, ebenen=2), headers=lager["chef"])
    assert r.status_code == 200
    assert client.get("/api/suche?q=router").json()["gruppen"][0]["treffer"][0]["fach"]["kurz"] == "R1-F2"


def test_natuerliche_reihenfolge(client, chef):
    for n in ("R10", "R2", "R1"):
        client.post("/api/admin/regale", json={"name": n, "x": 0, "y": 0}, headers=chef)
    assert [r["name"] for r in client.get("/api/regale").json()["regale"]] == ["R1", "R2", "R10"]


def test_faecher_nennen_firmen_fuer_3d(client, lager):
    for firma, n in ((lager["lidl"], 1), (lager["dm"], 5)):
        client.post("/api/admin/geraete", headers=lager["chef"], json={"konzern_id": firma, "fach_id": lager["fach"]["R1", 1], "name": "X", "anzahl": n})
    f = next(f for r in client.get("/api/regale").json()["regale"] for f in r["faecherliste"] if f["id"] == lager["fach"]["R1", 1])
    assert f["stueck"] == 6 and [n for _, n in f["firmen"]] == [5, 1]


def test_computer_als_startpunkt(client, lager):
    r = client.post("/api/admin/elemente", headers=lager["chef"], json={
        "typ": "computer", "bezeichnung": "Computer", "x": 100, "y": 200, "breite": 70, "tiefe": 50, "hoehe": 75, "drehung": 90})
    assert r.status_code == 200, r.text
    e = next(e for e in client.get("/api/regale").json()["elemente"] if e["typ"] == "computer")
    assert e["drehung"] == 90 and e["wand"] == ""
