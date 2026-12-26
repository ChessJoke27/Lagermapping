"""Teilenummern und Seriennummern von Hand eintragen (Einlagern, Bearbeiten, Inventur)."""
from conftest import person  # noqa: F401
from test_einzeln import h  # noqa: F401  (prüft nach jedem Test: nie mehr Seriennummern als Stück)


def neu(h, ok=True, **mehr):
    r = h.post("/api/admin/geraete", **{"konzern_id": h.lidl, "fach_id": h.fach[("R1", 1)], "name": "Drucker", "anzahl": 3, **mehr})
    assert not ok or r.status_code == 200, r.text
    return r


def put(h, url, **body):
    return h.c.put(url, json=body, headers=h.chef)


def zeige(h, gid):
    g = h.c.get(f"/api/geraete/{gid}").json()
    return g["anzahl"], [n["seriennummer"] for n in g["seriennummern"]], g["artikel"]["codes"].split("\n") if g["artikel"]["codes"] else []


def test_einlagern_mit_nummern(h):
    gid = neu(h, nummern=["A1", " A2 ", "a1"], teilenummern=["pn-77"]).json()["id"]
    assert zeige(h, gid) == (3, ["A1", "A2"], ["PN-77"])
    neu(h, anzahl=1, nummern=["A3"], teilenummern=["EAN5"])          # zweites Mal: kommt dazu
    assert zeige(h, gid) == (4, ["A1", "A2", "A3"], ["PN-77", "EAN5"])
    assert neu(h, ok=False, anzahl=1, nummern=["A3"]).status_code == 409   # liegt schon hier
    assert neu(h, ok=False, anzahl=1, nummern=["B1", "B2"]).status_code == 400
    r = neu(h, ok=False, anzahl=1, nummern=["PN-77"])
    assert r.status_code == 400 and r.json()["nummer"] == "PN-77"
    assert h.stueck() == 4                                             # Fehler ändern nichts


def test_bearbeiten(h):
    gid = neu(h, nummern=["A1", "FALSCH"]).json()["id"]
    b = {"konzern_id": h.lidl, "name": "Drucker", "anzahl": 3}
    assert put(h, f"/api/admin/geraete/{gid}", **b, nummern=["A1", "A2"], teilenummern=["T1"]).status_code == 200
    assert zeige(h, gid) == (3, ["A1", "A2"], ["T1"])
    assert h.c.get("/api/code?c=FALSCH").json()["typ"] == "unbekannt"      # Tippfehler ist ganz weg
    b["anzahl"] = 1                                                    # zwei Geräte sind nicht mehr da
    assert put(h, f"/api/admin/geraete/{gid}", **b, nummern=["A1", "A2"]).status_code == 400
    assert put(h, f"/api/admin/geraete/{gid}", **b, nummern=["A2"]).status_code == 200
    assert zeige(h, gid) == (1, ["A2"], ["T1"]) and h.sn("A1")["status"] == "raus"
    assert put(h, f"/api/admin/geraete/{gid}", **b, notiz="x").status_code == 200   # ohne Angabe bleibt alles
    assert zeige(h, gid) == (1, ["A2"], ["T1"])


def test_umbenennen_auf_vorhandenes_geraet(h):
    a = neu(h, name="Alt", anzahl=2, nummern=["X1"], teilenummern=["TA"]).json()["id"]
    neu(h, name="Neu", anzahl=2, nummern=["Y1"], teilenummern=["TN"])
    r = put(h, f"/api/admin/geraete/{a}", konzern_id=h.lidl, name="Neu", anzahl=2, nummern=["X1", "X2"], teilenummern=["TB"])
    assert r.status_code == 200, r.text
    assert zeige(h, a) == (4, ["X1", "X2", "Y1"], ["TN", "TB"])


def test_inventur_speichert_jeden_scan(h):
    gid = neu(h, anzahl=1).json()["id"]
    url = f"/api/admin/geraete/{gid}/nummern"
    assert put(h, url, nummern=["S1"], teilenummern=["T9"]).json()["teilenummern"] == ["T9"]
    assert put(h, url, nummern=["S1", "S2"]).status_code == 400          # mehr als Stück …
    r = put(h, url, nummern=["S1", "S2"], anzahl=2).json()               # … nur, wenn wirklich so viele da sind
    assert r["anzahl"] == 2 and [n["seriennummer"] for n in r["seriennummern"]] == ["S1", "S2"]
    assert put(h, url, nummern=["S2"], anzahl=1).json()["anzahl"] == 2   # Anzahl geht hier nie runter
    v = h.c.get("/api/admin/verlauf", headers=h.chef).json()
    v = v["eintraege"] if isinstance(v, dict) else v
    assert sum(z["aktion"] == "Seriennummern erfasst" for z in v) == 1   # hintereinander gescannt = eine Zeile
    assert h.c.put(url, json={"nummern": []}).status_code == 401


def test_nummer_liegt_woanders_oder_war_raus(h):
    a = neu(h, nummern=["S1"]).json()["id"]
    b = neu(h, fach_id=h.fach[("R2", 1)]).json()["id"]
    r = put(h, f"/api/admin/geraete/{b}/nummern", nummern=["S1"])
    assert r.status_code == 409 and r.json()["nummer"] == "S1" and "R1" in r.json()["fehler"]
    h.post(f"/api/geraete/{a}/entnahme", anzahl=1, rueckgabe=True, person="Max", seriennummern=[h.sn("S1")["id"]])
    assert len(h.c.get("/api/unterwegs").json()) == 1
    assert put(h, f"/api/admin/geraete/{b}/nummern", nummern=["S1"]).status_code == 200  # liegt jetzt wirklich hier
    assert h.sn("S1")["fach_id"] == h.fach[("R2", 1)] and h.c.get("/api/unterwegs").json() == []


def test_gleiche_teilenummer_bei_mehreren_firmen(h):
    neu(h, teilenummern=["T1"])
    neu(h, konzern_id=h.dm, teilenummern=["T1"])
    assert len(h.c.get("/api/code?c=t1").json()["artikel"]) == 2
    r = neu(h, ok=False, name="Anderer", teilenummern=["T1"])            # innerhalb einer Firma eindeutig
    assert r.status_code == 400 and "Drucker" in r.json()["fehler"]


def test_seriennummer_scannen_und_suchen(h):
    gid = neu(h, nummern=["SN-4711"]).json()["id"]
    r = h.c.get("/api/code?c=sn-4711").json()
    assert r["typ"] == "seriennummer" and r["geraete"][0]["geraet_id"] == gid
    assert h.c.get("/api/suche?q=SN-4711").json()["anzahl"] == 1
    h.raus("SN-4711")
    assert h.c.get("/api/code?c=SN-4711").json()["geraete"][0]["geraet_id"] is None
    assert h.c.get("/api/suche?q=SN-4711").json()["anzahl"] == 0


def test_neu_einraeumen(h):
    neu(h, nummern=["A1"], teilenummern=["T1"], artikel={"beschreibung": "Bondrucker", "mindestbestand": 2})
    neu(h, name="Kabel", anzahl=5, artikel={"bereich": "Kabel"})
    h.raus("A1")
    u = "/api/admin/einraeumen"
    ma = person(h.c, h.chef, "Max", "5555")
    assert h.c.post(u + "/beginnen", json={"vorschlaege": "behalten"}, headers=ma).status_code == 403
    r = h.post(u + "/beginnen", vorschlaege="behalten")
    assert r.status_code == 200 and h.stueck("Kabel") == 0
    s = h.c.get(u, headers=ma).json()
    assert s["laeuft"] and s["stueck"] == 0 and [o["name"] for o in s["offen"]] == ["Drucker", "Kabel"]
    assert h.post(u + "/beginnen", vorschlaege="leer").status_code == 409       # läuft schon
    assert any(x["ziel"] == "einraeumen" for x in h.c.get("/api/admin/hinweise", headers=h.chef).json())
    gid = neu(h, name="drucker", anzahl=1, nummern=["A1"], artikel={"beschreibung": "", "sollbestand": 9}).json()["id"]
    g = h.c.get(f"/api/geraete/{gid}").json()
    assert g["artikel"]["beschreibung"] == "Bondrucker" and g["artikel"]["codes"] == "T1"   # Bekanntes bleibt
    assert [o["name"] for o in h.c.get(u, headers=h.chef).json()["offen"]] == ["Kabel"]
    assert h.post(u + "/fertig").status_code == 200 and not h.c.get(u, headers=h.chef).json()["laeuft"]
    # zurückholen
    assert h.post(f"/api/admin/backups/{r.json()['sicherung']}/wiederherstellen").status_code == 200
    assert h.stueck("Kabel") == 5


def test_neu_einraeumen_ganz_leer(h):
    import time
    neu(h, nummern=["A1"], teilenummern=["T1"])
    time.sleep(1.1)
    assert h.post("/api/admin/einraeumen/beginnen", vorschlaege="leer").status_code == 200
    s = h.c.get("/api/admin/einraeumen", headers=h.chef).json()
    assert s["alt"] == 0 and h.c.get("/api/admin/artikel", headers=h.chef).json() == []
    assert h.c.get("/api/geraetenamen").json() == [] and len(h.c.get("/api/konzerne").json()) == 2
    from backend import daten_io
    for _ in range(daten_io.BEHALTEN + 2):
        daten_io.backup_erstellen("auto")
    assert (daten_io.BACKUP_ORDNER / s["sicherung"]).is_file()                  # wird nicht automatisch weggeräumt
