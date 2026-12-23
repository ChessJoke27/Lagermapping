"""Stellflächen: fester Platz auf dem Boden für Pakete, die in kein Regal passen."""
import io

import openpyxl
import pytest


@pytest.fixture()
def s1(client, lager):
    r = client.post("/api/admin/regale", headers=lager["chef"], json={
        "name": "S1", "beschreibung": "neben der Tür", "x": 300, "y": 300, "breite": 120, "tiefe": 80, "hoehe": 120,
        "art": "stellflaeche", "ebenen": 7, "faecher": 3})
    assert r.status_code == 200, r.text
    d = next(r_ for r_ in client.get("/api/regale").json()["regale"] if r_["name"] == "S1")
    assert (d["art"], d["ebenen"], d["faecher"], len(d["faecherliste"])) == ("stellflaeche", 1, 1, 1)
    return {"id": d["id"], "fach": d["faecherliste"][0]["id"], "daten": d}


def einlagern(client, lager, fach, name="Kassentisch", anzahl=2):
    r = client.post("/api/admin/geraete", headers=lager["chef"],
                    json={"konzern_id": lager["lidl"], "fach_id": fach, "name": name, "anzahl": anzahl})
    assert r.status_code == 200, r.text


def test_einlagern_suchen_umlagern(client, lager, s1):
    einlagern(client, lager, s1["fach"])
    for q in ("Kassentisch", "Stellfläche", "S1"):
        t = client.get("/api/suche", params={"q": q}).json()["gruppen"][0]["treffer"][0]
        assert t["fach"]["kurz"] == "S1" and "Stellfläche S1" in t["fach"]["lang"] and t["regal"]["art"] == "stellflaeche"
    r = client.post(f"/api/admin/geraete/{t['id']}/umlagern", headers=lager["chef"], json={"fach_id": lager["fach"]["R1", 1], "anzahl": 1})
    assert r.status_code == 200
    v = client.get("/api/admin/verlauf", headers=lager["chef"]).json()
    v = v if isinstance(v, list) else v["eintraege"]
    assert v[0]["von"] == "S1" and v[0]["nach"].startswith("R1-F1")


def test_scannen_auf_stellflaeche(client, lager, s1):
    r = client.post("/api/admin/scan/rein", headers=lager["chef"], json={
        "seriennummer": "GR-1", "ziel": "neu", "konzern_id": lager["lidl"], "name": "Förderband", "fach_id": s1["fach"]})
    assert r.json()["fach"] == "S1"
    assert client.post("/api/admin/scan/raus", headers=lager["chef"], json={"seriennummer": "GR-1"}).json()["fach"] == "S1"


def test_aendern_behaelt_art(client, lager, s1):
    d = {**s1["daten"], "name": "S2", "breite": 200, "ebenen": 4, "art": "regal"}
    assert client.put(f"/api/admin/regale/{s1['id']}", headers=lager["chef"], json=d).status_code == 200
    n = next(r for r in client.get("/api/regale").json()["regale"] if r["id"] == s1["id"])
    assert (n["name"], n["art"], n["breite"], len(n["faecherliste"])) == ("S2", "stellflaeche", 200, 1)


def test_loeschen_und_rueckgaengig(client, lager, s1):
    einlagern(client, lager, s1["fach"])
    r = client.delete(f"/api/admin/regale/{s1['id']}", headers=lager["chef"])
    assert r.status_code == 409 and "Auf Stellfläche S1" in r.json()["fehler"]
    p = client.delete(f"/api/admin/regale/{s1['id']}?mit_inhalt=true", headers=lager["chef"]).json()["papierkorb"]
    assert client.post("/api/admin/wiederherstellen", headers=lager["chef"], json={"regale": [p]}).status_code == 200
    n = next(r for r in client.get("/api/regale").json()["regale"] if r["name"] == "S1")
    assert n["art"] == "stellflaeche" and n["faecherliste"][0]["stueck"] == 2


def test_wird_nicht_als_leeres_fach_vorgeschlagen(client, lager, s1):
    v = client.get("/api/platz", params={"konzern_id": lager["lidl"], "name": "Kleinteil"}).json()
    assert v and all(e["fach_id"] != s1["fach"] for e in v)


def test_drucken_und_excel(client, lager, s1):
    einlagern(client, lager, s1["fach"])
    k = {"token": lager["chef"]["X-Token"]}
    assert "Boden" in client.get("/druck/liste", params=k).text
    assert "Stellfläche S1" in client.get("/druck/liste", params={**k, "nach": "regal"}).text
    assert ">Stellfläche<" in client.get("/druck/regalschilder", params={**k, "regale": s1["id"]}).text
    et = client.get("/druck/fachetiketten", params={**k, "regale": s1["id"]}).text
    assert ">Stellfläche<" in et and "S1-F1" not in et
    wb = openpyxl.Workbook(); ws = wb.active
    ws.append(["Firma", "Gerät", "Anzahl", "Regal", "Fach"]); ws.append(["Lidl", "Regalwand", 1, "s1", "Boden"]); ws.append(["Lidl", "Theke", 1, "S1", None])
    puffer = io.BytesIO(); wb.save(puffer)
    from backend import daten_io
    zeilen = daten_io._import_pruefen(puffer.getvalue())
    assert len(zeilen) == 2 and all(not z["fehler"] and z["ebene"] == 1 for z in zeilen)
