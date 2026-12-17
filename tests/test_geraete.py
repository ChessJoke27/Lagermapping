def einlagern(client, lager, name, anzahl=1, fach=("R1", 1), konzern="lidl"):
    r = client.post("/api/admin/geraete", json={"konzern_id": lager[konzern], "fach_id": lager["fach"][fach],
                                                "name": name, "anzahl": anzahl}, headers=lager["chef"])
    assert r.status_code == 200, r.text
    return r.json()["id"]


def test_einlagern_und_zusammenfuehren(client, lager):
    a = einlagern(client, lager, "Bondrucker TM-T88VII", 2)
    b = einlagern(client, lager, "bondrucker tm-t88vii", 3)  # gleiche Sache, andere Schreibweise
    assert a == b
    assert client.get(f"/api/geraete/{a}").json()["anzahl"] == 5


def test_suche_findet_ueber_beschreibung_und_code(client, lager):
    gid = einlagern(client, lager, "Patchkabel, Cat.6a, grau, 3,0m")
    aid = client.get(f"/api/geraete/{gid}").json()["artikel"]["id"]
    client.put(f"/api/admin/artikel/{aid}", json={"beschreibung": "Netzwerkkabel 3 m grau", "codes": "4006381333931"},
               headers=lager["chef"])
    assert client.get("/api/suche?q=netzwerkkabel").json()["anzahl"] == 1
    assert client.get("/api/suche?q=4006381333931").json()["anzahl"] == 1
    assert client.get("/api/vorschlaege?q=netzwerk").json()[0]["text"] == "Patchkabel, Cat.6a, grau, 3,0m"


def test_umlagern_teilmenge(client, lager):
    gid = einlagern(client, lager, "Scanner", 5)
    neu = client.post(f"/api/admin/geraete/{gid}/umlagern", json={"fach_id": lager["fach"][("R2", 1)], "anzahl": 2},
                      headers=lager["chef"]).json()["id"]
    assert client.get(f"/api/geraete/{gid}").json()["anzahl"] == 3
    assert client.get(f"/api/geraete/{neu}").json()["fach"]["kurz"] == "R2-F1"


def test_entnahme_und_rueckgaengig(client, lager):
    gid = einlagern(client, lager, "Waage", 2)
    r = client.post(f"/api/geraete/{gid}/entnahme", json={"anzahl": 2}).json()  # ohne PIN
    assert r["rest"] == 0
    assert client.get(f"/api/geraete/{gid}").status_code == 404
    assert client.post("/api/entnahme/rueckgaengig", json={"token": r["rueckgaengig"]}).status_code == 200
    assert client.get("/api/suche?q=waage").json()["anzahl"] == 1
    # zweimal zurücknehmen geht nicht
    assert client.post("/api/entnahme/rueckgaengig", json={"token": r["rueckgaengig"]}).status_code == 400


def test_entnahme_zu_viel(client, lager):
    gid = einlagern(client, lager, "Maus", 1)
    assert client.post(f"/api/geraete/{gid}/entnahme", json={"anzahl": 2}).status_code == 400


def test_unterwegs_eins_zurueck_eins_verbaut(client, lager):
    gid = einlagern(client, lager, "Kartenterminal", 3)
    client.post(f"/api/geraete/{gid}/entnahme", json={"anzahl": 2, "rueckgabe": True, "person": "Papa"})
    u = client.get("/api/unterwegs").json()
    assert len(u) == 1 and u[0]["anzahl"] == 2 and u[0]["fach"] == "R1-F1"
    r = client.post(f"/api/unterwegs/{u[0]['id']}/zurueck", json={"zurueck": 1}).json()
    assert r["verbaut"] == 1
    assert client.get("/api/unterwegs").json() == []
    assert client.get(f"/api/geraete/{gid}").json()["anzahl"] == 2
    aktionen = [v["aktion"] for v in client.get("/api/admin/verlauf", headers=lager["chef"]).json()[:2]]
    assert aktionen == ["Verbaut", "Zurückgebracht"]


def test_inventur(client, lager):
    gid = einlagern(client, lager, "Toner", 4)
    gid2 = einlagern(client, lager, "Kabel", 2, fach=("R1", 2))
    r = client.post("/api/admin/inventur", json={"eintraege": [{"id": gid, "ist": 3}, {"id": gid2, "ist": 0}]},
                    headers=lager["chef"]).json()
    assert r["geaendert"] == 2
    assert client.get(f"/api/geraete/{gid}").json()["anzahl"] == 3
    assert client.get(f"/api/geraete/{gid2}").status_code == 404


def test_nachbestellen(client, lager):
    gid = einlagern(client, lager, "Plombe", 2)
    aid = client.get(f"/api/geraete/{gid}").json()["artikel"]["id"]
    client.put(f"/api/admin/artikel/{aid}", json={"mindestbestand": 5, "sollbestand": 9}, headers=lager["chef"])
    liste = client.get("/api/admin/nachbestellen", headers=lager["chef"]).json()
    assert liste[0]["stufe"] == "unter_mindest" and liste[0]["fehlt_bis_soll"] == 7


def test_platzvorschlag(client, lager):
    einlagern(client, lager, "Switch", 1, fach=("R2", 2))
    v = client.get(f"/api/platz?konzern_id={lager['lidl']}&name=Switch").json()
    assert v[0]["fach"] == "R2-F2" and v[0]["grund"] == "liegt hier schon"


def test_umbenennen_nimmt_stammdaten_mit(client, lager):
    gid = einlagern(client, lager, "Scanner alt", 1)
    aid = client.get(f"/api/geraete/{gid}").json()["artikel"]["id"]
    client.put(f"/api/admin/artikel/{aid}", json={"beschreibung": "Handscanner"}, headers=lager["chef"])
    client.put(f"/api/admin/geraete/{gid}", json={"konzern_id": lager["lidl"], "name": "Scanner neu", "anzahl": 1},
               headers=lager["chef"])
    assert client.get(f"/api/geraete/{gid}").json()["artikel"]["beschreibung"] == "Handscanner"


def test_suche_genauer_treffer_zuerst(client, chef, lager):
    from backend import db
    with db.verbindung() as con:
        f = con.execute("SELECT id FROM fach LIMIT 1").fetchone()[0]
        k = con.execute("INSERT INTO konzern(name, farbe) VALUES('Lidl2','#123456')").lastrowid
        for n in ["ADF-Schale f. MX622adhe, Lidl", "Belichtung f. Lexmark MX622adhe, Lidl",
                  "Laser Drucker MX622adhe, Lidl", "Zubehör Laser Drucker MX622adhe"]:
            con.execute("INSERT INTO geraet(konzern_id, fach_id, name, anzahl) VALUES(?,?,?,1)", (k, f, n))
    g = client.get("/api/suche", params={"q": "Laser Drucker MX622adhe, Lidl"}).json()["gruppen"]
    namen = [t["name"] for t in g[0]["treffer"]]
    assert namen[0] == "Laser Drucker MX622adhe, Lidl"
    g = client.get("/api/suche", params={"q": "mx622"}).json()["gruppen"]
    assert len(g[0]["treffer"]) == 4


def test_suche_mit_tippfehler(client, chef, lager):
    from backend import db
    with db.verbindung() as con:
        f = con.execute("SELECT id FROM fach LIMIT 1").fetchone()[0]
        k = con.execute("INSERT INTO konzern(name, farbe) VALUES('Testa','#123456')").lastrowid
        con.execute("INSERT INTO geraet(konzern_id, fach_id, name, anzahl) VALUES(?,?,'Lexmark Bondrucker',1)", (k, f))
    r = client.get("/api/suche", params={"q": "Lexmrk bondruker"}).json()
    assert r["unscharf"] and r["anzahl"] == 1
    assert client.get("/api/suche", params={"q": "Lexmark"}).json()["unscharf"] is False
    assert any(v["text"] == "Lexmark Bondrucker" for v in client.get("/api/vorschlaege", params={"q": "lexmrk"}).json())


def test_aufraeumen(client, chef, lager):
    from backend import db
    with db.verbindung() as con:
        f1, f2 = [r[0] for r in con.execute("SELECT id FROM fach LIMIT 2")]
        a = con.execute("INSERT INTO konzern(name, farbe) VALUES('Ohne Angabe','#999999')").lastrowid
        b = con.execute("INSERT INTO konzern(name, farbe) VALUES('Kette','#123456')").lastrowid
        con.execute("INSERT INTO geraet(konzern_id, fach_id, name, anzahl) VALUES(?,?,'Waage',2)", (a, f1))
        con.execute("INSERT INTO geraet(konzern_id, fach_id, name, anzahl) VALUES(?,?,'Waage',3)", (b, f2))
    assert client.get(f"/api/admin/aufraeumen/konzern/{a}", headers=chef).json()[0]["name"] == "Waage"
    assert client.post("/api/admin/aufraeumen/konzern", json={"von": a, "nach": b, "namen": ["Waage"]}, headers=chef).status_code == 200
    v = [x for x in client.get("/api/admin/aufraeumen/verstreut", headers=chef).json() if x["name"] == "Waage"][0]
    assert len(v["plaetze"]) == 2
    client.post("/api/admin/aufraeumen/zusammenlegen", json={"ziel": v["plaetze"][0]["id"]}, headers=chef)
    with db.verbindung() as con:
        assert con.execute("SELECT SUM(anzahl), COUNT(*) FROM geraet WHERE name='Waage'").fetchone()[:] == (5, 1)
    assert isinstance(client.get("/api/admin/hinweise", headers=chef).json(), list)
    gid = con_id = None
    with db.verbindung() as con:
        gid = con.execute("SELECT id FROM geraet WHERE name='Waage'").fetchone()[0]
    tok = chef["X-Token"] if "X-Token" in chef else list(chef.values())[0]
    assert "Waage" in client.get(f"/druck/geraet/{gid}", params={"token": tok}).text
