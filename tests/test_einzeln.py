"""Seriennummern bleiben bei jeder Bestandsänderung im Gleichschritt mit der Stückzahl."""
import sqlite3

import pytest

from backend import db


@pytest.fixture()
def h(client, lager):
    class H:
        chef, fach, lidl, dm = lager["chef"], lager["fach"], lager["lidl"], lager["dm"]
        c = client

        def rein(self, sn, name="Drucker", fach=("R1", 1), k=None, ok=True):
            r = client.post("/api/admin/scan/rein", headers=self.chef, json={
                "seriennummer": sn, "ziel": "neu", "konzern_id": k or self.lidl, "name": name, "fach_id": self.fach[fach]})
            assert not ok or r.status_code == 200, r.text
            return r

        def raus(self, sn, **mehr):
            return client.post("/api/admin/scan/raus", json={"seriennummer": sn, **mehr}, headers=self.chef)

        def gid(self, name="Drucker", fach=("R1", 1)):
            return next(g for g in client.get(f"/api/faecher/{self.fach[fach]}").json() if g["name"] == name)["id"]

        def sn(self, nummer):
            with db.verbindung() as con:
                return dict(con.execute("SELECT * FROM einzelgeraet WHERE seriennummer=?", (nummer,)).fetchone())

        def stueck(self, name="Drucker"):
            with db.verbindung() as con:
                return con.execute("SELECT COALESCE(SUM(anzahl),0) FROM geraet WHERE name=?", (name,)).fetchone()[0]

        def post(self, url, **body):
            return client.post(url, json=body, headers=self.chef)
    yield H()
    with db.verbindung() as con:  # nach jedem Test: nirgends mehr Seriennummern als Stück
        assert con.execute("""SELECT COUNT(*) FROM (SELECT 1 FROM einzelgeraet e WHERE status='lager'
            GROUP BY konzern_id, name, fach_id HAVING COUNT(*) > (SELECT COALESCE(SUM(anzahl),0) FROM geraet g
            WHERE g.konzern_id=e.konzern_id AND g.name=e.name AND g.fach_id=e.fach_id))""").fetchone()[0] == 0
        assert con.execute("PRAGMA foreign_key_check").fetchall() == []


def test_entnahme_bucht_seriennummer_aus_und_zurueck(h):
    h.rein("A1")
    r = h.post(f"/api/geraete/{h.gid()}/entnahme", anzahl=1).json()
    assert h.sn("A1")["status"] == "raus" and h.stueck() == 0
    assert h.post("/api/entnahme/rueckgaengig", token=r["rueckgaengig"]).status_code == 200
    assert h.sn("A1")["status"] == "lager" and h.stueck() == 1


def test_entnahme_raet_nicht(h):
    h.rein("A1"); h.rein("A2")
    r = h.post(f"/api/geraete/{h.gid()}/entnahme", anzahl=1)
    assert r.status_code == 409 and r.json()["code"] == "seriennummern" and h.stueck() == 2
    r = h.post(f"/api/geraete/{h.gid()}/entnahme", anzahl=1, seriennummern=[h.sn("A2")["id"]])
    assert r.status_code == 200 and h.sn("A1")["status"] == "lager" and h.sn("A2")["status"] == "raus"


def test_rueckgaengig_nach_scan_zaehlt_nicht_doppelt(h):
    h.rein("A1")
    r = h.post(f"/api/geraete/{h.gid()}/entnahme", anzahl=1).json()
    h.post("/api/admin/scan/rein", seriennummer="A1", ziel="zurueck")
    assert h.post("/api/entnahme/rueckgaengig", token=r["rueckgaengig"]).status_code == 400 and h.stueck() == 1


def test_unterwegs_und_scan_zaehlen_nicht_doppelt(h):
    h.rein("A1"); h.rein("A2")
    h.post(f"/api/geraete/{h.gid()}/entnahme", anzahl=2, rueckgabe=True)
    h.post("/api/admin/scan/rein", seriennummer="A1", ziel="zurueck")
    u = h.c.get("/api/unterwegs").json()
    assert u[0]["anzahl"] == 1 and [n["seriennummer"] for n in u[0]["seriennummern"]] == ["A2"]
    h.post(f"/api/unterwegs/{u[0]['id']}/zurueck", zurueck=1)
    assert h.stueck() == 2 and h.sn("A2")["status"] == "lager" and h.c.get("/api/unterwegs").json() == []


def test_aufraeumen_nimmt_seriennummern_mit(h):
    h.rein("A1"); h.rein("A2", fach=("R2", 1))
    assert h.post("/api/admin/aufraeumen/konzern", von=h.lidl, nach=h.dm, namen=["Drucker"]).status_code == 200
    assert h.sn("A1")["konzern_id"] == h.dm
    h.post("/api/admin/aufraeumen/zusammenlegen", ziel=h.gid())
    assert h.sn("A2")["fach_id"] == h.fach["R1", 1]
    assert h.raus("A2").status_code == 200 and h.stueck() == 1


def test_gleiche_nummer_bei_verschiedenen_geraeten(h):
    h.rein("01", "Maus"); h.rein("01", "Tastatur", k=h.dm)
    assert h.rein("01", "Maus", ok=False).status_code == 409
    p = h.c.get("/api/admin/scan/pruefen", params={"sn": "01"}, headers=h.chef).json()
    assert p["einzel"] is None and len(p["mehrere"]) == 2
    assert h.raus("01").status_code == 409
    assert h.raus("01", konzern_id=h.dm, name="Tastatur").status_code == 200
    assert h.stueck("Maus") == 1 and h.stueck("Tastatur") == 0
    # Teilenummer entscheidet, welches gemeint ist
    aid = next(a["id"] for a in h.c.get("/api/admin/artikel", headers=h.chef).json() if a["name"] == "Maus")
    h.post(f"/api/admin/artikel/{aid}/code", code="M-1")
    p = h.c.get("/api/admin/scan/pruefen", params={"sn": "01", "code": "M-1"}, headers=h.chef).json()
    assert p["einzel"]["name"] == "Maus"


def test_firma_loeschen(h):
    h.rein("A1"); h.raus("A1")
    r = h.c.delete(f"/api/admin/konzerne/{h.lidl}", headers=h.chef)
    assert r.status_code == 409 and r.json()["code"] == "ausser_haus"
    assert h.c.delete(f"/api/admin/konzerne/{h.lidl}?trotzdem=true", headers=h.chef).status_code == 200


def test_inventur_bearbeiten_umlagern(h):
    for n in ("A1", "A2", "A3"):
        h.rein(n)
    g = h.gid()
    assert h.post("/api/admin/inventur", eintraege=[{"id": g, "ist": 2}]).status_code == 409
    h.post("/api/admin/inventur", eintraege=[{"id": g, "ist": 2, "seriennummern": [h.sn("A1")["id"]]}])
    assert h.sn("A1")["status"] == "raus"
    h.post(f"/api/admin/geraete/{g}/umlagern", fach_id=h.fach["R2", 1], anzahl=1, seriennummern=[h.sn("A3")["id"]])
    assert h.sn("A3")["fach_id"] == h.fach["R2", 1] and h.sn("A2")["fach_id"] == h.fach["R1", 1]
    # umbenennen: in diesem Fach sofort, das ausgegebene Gerät erst mit dem letzten Eintrag
    for f in (("R1", 1), ("R2", 1)):
        r = h.c.put(f"/api/admin/geraete/{h.gid(fach=f)}", headers=h.chef, json={"konzern_id": h.dm, "name": "Bondrucker", "anzahl": 1})
        assert r.status_code == 200
    assert {h.sn(n)["name"] for n in ("A1", "A2", "A3")} == {"Bondrucker"} and h.sn("A1")["konzern_id"] == h.dm


def test_umbenennen_auf_vorhandenes_geraet_zaehlt_zusammen(h):
    h.rein("A1"); h.rein("B1", "Printer")
    h.c.put(f"/api/admin/geraete/{h.gid('Printer')}", headers=h.chef, json={"konzern_id": h.lidl, "name": "Drucker", "anzahl": 1})
    inhalt = h.c.get(f"/api/faecher/{h.fach['R1', 1]}").json()
    assert len(inhalt) == 1 and inhalt[0]["anzahl"] == 2 and len(inhalt[0]["seriennummern"]) == 2


def test_regal_loeschen_und_rueckgaengig(h, lager):
    h.rein("A1", fach=("R2", 2))
    p = h.c.delete(f"/api/admin/regale/{lager['r2']}?mit_inhalt=true", headers=h.chef).json()["papierkorb"]
    with db.verbindung() as con:
        assert not con.execute("SELECT 1 FROM einzelgeraet").fetchone()
    assert h.post("/api/admin/wiederherstellen", regale=[p]).status_code == 200
    assert h.raus("A1").status_code == 200


def test_regal_verkleinern(h, lager):
    h.rein("A1", fach=("R1", 3))
    r = h.c.put(f"/api/admin/regale/{lager['r1']}?umlagern=true", headers=h.chef, json={"name": "R1", "x": 10, "y": 10, "ebenen": 2})
    assert r.status_code == 200 and h.sn("A1")["fach_id"] == h.fach["R1", 2]


def test_versandregal_mit_inhalt_bleibt(h, lager):
    h.post("/api/admin/scan/versandregal", regal_id=lager["r2"])
    h.post("/api/admin/scan/rein", seriennummer="ALT", ziel="versand", konzern_id=h.lidl, name="Drucker")
    assert h.c.delete(f"/api/admin/regale/{lager['r2']}?mit_inhalt=true", headers=h.chef).status_code == 409


def test_nicht_gezaehltes_geraet_geht_raus(h):
    h.rein("A1")
    r = h.raus("NEU", konzern_id=h.lidl, name="Drucker").json()
    assert r["hinweis"] and h.stueck() == 1 and h.sn("A1")["status"] == "lager"


def test_raus_nur_mit_teilenummer(h):
    h.rein("A1"); h.rein("A2")
    assert h.raus("", konzern_id=h.lidl, name="Drucker").status_code == 409
    h.raus("A2")
    assert h.raus("", konzern_id=h.lidl, name="Drucker").status_code == 200 and h.sn("A1")["status"] == "raus"


def test_unbekanntes_fach_und_neuanfang(h):
    r = h.post("/api/admin/scan/rein", seriennummer="A1", ziel="neu", konzern_id=h.lidl, name="Drucker", fach_id=99999)
    assert r.status_code == 404
    h.rein("A1"); h.raus("A1")
    assert h.post("/api/admin/zuruecksetzen", was="alles").status_code == 200


def test_reparatur_beim_umstieg(tmp_path, monkeypatch):
    pfad = tmp_path / "v6.db"
    con = sqlite3.connect(pfad)
    for sql in db.MIGRATIONEN[:6]:
        con.executescript(sql)
    con.executescript("""PRAGMA user_version = 6;
        INSERT INTO konzern (id, name) VALUES (1,'Lidl'),(2,'DM');
        INSERT INTO regal (id, name) VALUES (1,'R1');
        INSERT INTO fach (id, regal_id, ebene, spalte) VALUES (1,1,1,1),(2,1,2,1);
        INSERT INTO geraet (konzern_id, fach_id, name, anzahl) VALUES (2,1,'Drucker',1),(1,2,'Waage',2),(1,1,'Maus',1);
        INSERT INTO einzelgeraet (seriennummer, konzern_id, name, status, fach_id) VALUES
          ('firma',1,'Drucker','lager',1), ('fach',1,'Waage','lager',1), ('weg',1,'Kasse','lager',1),
          ('u1',1,'Maus','lager',1), ('u2',1,'Maus','lager',1);""")
    con.close()
    monkeypatch.setattr(db, "DB_PFAD", pfad)
    db.migrieren()
    con = sqlite3.connect(pfad)
    alle = {r[0]: r[1:] for r in con.execute("SELECT seriennummer, konzern_id, status, fach_id FROM einzelgeraet")}
    assert alle == {"firma": (2, "lager", 1), "fach": (1, "lager", 2), "weg": (1, "raus", None)}


def test_piktogramm():
    from backend.artikel import pikto_vorschlag
    assert pikto_vorschlag("Bondrucker Epson POS-Drucker TM-T88VI-115, PUSB, schwarz", "") == "bondrucker"
    assert pikto_vorschlag("Mouse USB", "") == "maus"
    assert pikto_vorschlag("Tastatur kabellos mit Maus, USB", "") == "maus"
    assert pikto_vorschlag("USB-Kabel 2 m", "") == "usbkabel"
