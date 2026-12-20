from backend import db


def _vorbereiten(client, chef):
    with db.verbindung() as con:
        f1, f2 = [r[0] for r in con.execute("SELECT id FROM fach ORDER BY id LIMIT 2")]
        regal2 = con.execute("SELECT regal_id FROM fach WHERE id=?", (f2,)).fetchone()[0]
        k = con.execute("INSERT INTO konzern(name, farbe) VALUES('Scan-Test','#0050aa')").lastrowid
        con.execute("INSERT INTO geraet(konzern_id, fach_id, name, anzahl) VALUES(?,?,'Bondrucker TM-T88',3)", (k, f1))
        con.execute("INSERT OR IGNORE INTO artikel(konzern_id, name) VALUES(?,'Bondrucker TM-T88')", (k,))
        con.execute("UPDATE artikel SET codes='4012345678901' WHERE konzern_id=? AND name='Bondrucker TM-T88'", (k,))
    return k, f1, regal2


def _bestand(name="Bondrucker TM-T88"):
    with db.verbindung() as con:
        return con.execute("SELECT COALESCE(SUM(anzahl),0) FROM geraet WHERE name=?", (name,)).fetchone()[0]


def test_raus_und_zurueck(client, chef, lager):
    k, f1, _ = _vorbereiten(client, chef)
    # unbekannte Seriennummer: Teilenummer bestimmt das Gerät
    p = client.get("/api/admin/scan/pruefen", params={"sn": "SN-1", "code": "4012345678901"}, headers=chef).json()
    assert p["einzel"] is None and p["artikel"][0]["name"] == "Bondrucker TM-T88"
    r = client.post("/api/admin/scan/raus", json={"seriennummer": "SN-1", "konzern_id": k, "name": "Bondrucker TM-T88"}, headers=chef)
    assert r.status_code == 200 and _bestand() == 2
    assert client.post("/api/admin/scan/raus", json={"seriennummer": "SN-1"}, headers=chef).status_code == 409
    # dasselbe Gerät kommt zurück → alter Platz
    p = client.get("/api/admin/scan/pruefen", params={"sn": "sn-1"}, headers=chef).json()
    assert p["einzel"]["status"] == "raus" and p["einzel"]["letzter_fach_id"] == f1
    r = client.post("/api/admin/scan/rein", json={"seriennummer": "SN-1", "ziel": "zurueck"}, headers=chef).json()
    assert r["fach"] and _bestand() == 3
    # jetzt ist es bekannt: Raus ohne Teilenummer
    assert client.post("/api/admin/scan/raus", json={"seriennummer": "SN-1"}, headers=chef).status_code == 200


def test_altgeraet_in_versand(client, chef, lager):
    k, f1, regal2 = _vorbereiten(client, chef)
    r = client.post("/api/admin/scan/rein", json={"seriennummer": "ALT-9", "ziel": "versand", "konzern_id": k,
                                                   "name": "Bondrucker TM-T88"}, headers=chef)
    assert r.status_code == 409  # noch kein Versandregal
    client.post("/api/admin/scan/versandregal", json={"regal_id": regal2}, headers=chef)
    r = client.post("/api/admin/scan/rein", json={"seriennummer": "ALT-9", "ziel": "versand", "konzern_id": k,
                                                   "name": "Bondrucker TM-T88", "code": "999"}, headers=chef).json()
    assert r["versand"] and _bestand() == 3  # Versand zählt nicht zum Bestand
    v = client.get("/api/admin/scan/versand", headers=chef).json()
    assert len(v["versand"]) == 1 and v["regal_id"] == regal2
    assert any(h["art"] == "versand" for h in client.get("/api/admin/hinweise", headers=chef).json())
    client.post(f"/api/admin/scan/versand/{v['versand'][0]['id']}/versendet", headers=chef)
    assert client.get("/api/admin/scan/versand", headers=chef).json()["versand"] == []
    # Teilenummer wurde gemerkt
    assert client.get("/api/admin/scan/pruefen", params={"code": "999"}, headers=chef).json()["artikel"][0]["name"] == "Bondrucker TM-T88"


def test_scan_nur_mit_pin(client):
    assert client.post("/api/admin/scan/raus", json={"seriennummer": "X"}).status_code == 401


def test_anderer_platz_und_umlagern(client, chef, lager):
    k, f1, _ = _vorbereiten(client, chef)
    with db.verbindung() as con:
        f3 = con.execute("SELECT id FROM fach ORDER BY id DESC LIMIT 1").fetchone()[0]
    client.post("/api/admin/scan/raus", json={"seriennummer": "SN-5", "konzern_id": k, "name": "Bondrucker TM-T88"}, headers=chef)
    # zurück, aber in ein anderes Fach
    r = client.post("/api/admin/scan/rein", json={"seriennummer": "SN-5", "ziel": "zurueck", "fach_id": f3}, headers=chef).json()
    assert client.get("/api/admin/scan/pruefen", params={"sn": "SN-5"}, headers=chef).json()["einzel"]["fach_id"] == f3
    # nachträglich umlagern
    assert client.post("/api/admin/scan/umlagern", json={"seriennummer": "SN-5", "fach_id": f1}, headers=chef).status_code == 200
    with db.verbindung() as con:
        assert con.execute("SELECT anzahl FROM geraet WHERE fach_id=? AND name='Bondrucker TM-T88'", (f1,)).fetchone()[0] == 3
    assert _bestand() == 3


def test_ohne_seriennummer(client, chef, lager):
    k, f1, _ = _vorbereiten(client, chef)
    # ganz neues Gerät nur mit Teilenummer, 2 Stück
    r = client.post("/api/admin/scan/rein", json={"ziel": "neu", "konzern_id": k, "name": "Mouse USB",
                                                   "code": "1770-041287", "fach_id": f1, "anzahl": 2}, headers=chef)
    assert r.status_code == 200 and _bestand("Mouse USB") == 2
    assert client.get("/api/admin/scan/pruefen", params={"code": "1770-041287"}, headers=chef).json()["artikel"][0]["name"] == "Mouse USB"
    # raus ohne Seriennummer
    assert client.post("/api/admin/scan/raus", json={"konzern_id": k, "name": "Mouse USB"}, headers=chef).status_code == 200
    assert _bestand("Mouse USB") == 1
