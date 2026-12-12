import io

from openpyxl import load_workbook

from conftest import anmelden


def test_verlauf_excel_druck_und_loeschen(client, lager):
    chef = lager["chef"]
    for name in ("Scanner", "Waage"):
        client.post("/api/admin/geraete", json={"konzern_id": lager["lidl"], "fach_id": lager["fach"][("R1", 1)],
                                                "name": name}, headers=chef)
    # Excel mit Filter
    r = client.get(f"/api/admin/verlauf/excel?q=Waage&token={chef['X-Token']}")
    assert r.status_code == 200 and r.headers["content-disposition"].startswith("attachment")
    ws = load_workbook(io.BytesIO(r.content)).active
    assert ws["A1"].value == "Datum" and ws["D2"].value == "Waage" and ws.max_row == 2
    # Druckansicht (für PDF)
    seite = client.get(f"/druck/verlauf?token={chef['X-Token']}").text
    assert "Scanner" in seite and "Als PDF speichern" in seite
    # Zeitraum-Filter
    assert client.get("/api/admin/verlauf?von=2000-01-01&bis=2000-12-31", headers=chef).json() == []
    # Löschen: nur Chef
    client.post("/api/admin/benutzer", json={"name": "Max", "pin": "5555"}, headers=chef)
    assert client.post("/api/admin/verlauf/loeschen", json={}, headers=anmelden(client, "5555")).status_code == 403
    assert client.post("/api/admin/verlauf/loeschen", json={"bis": "1999-01-01"}, headers=chef).json()["geloescht"] == 0
    r = client.post("/api/admin/verlauf/loeschen", json={}, headers=chef).json()
    assert r["geloescht"] >= 2 and r["sicherung"].endswith("vor-verlauf-loeschen.db")
    rest = client.get("/api/admin/verlauf", headers=chef).json()
    assert len(rest) == 1 and rest[0]["aktion"] == "Verlauf gelöscht"
