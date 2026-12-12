import io

from openpyxl import Workbook


def bc_datei(zeilen):
    wb = Workbook()
    ws = wb.active
    ws.append(["Lagerort/Lagerort Bezeichnung", "Firma", "Bereich", "Produkt/Bezeichnung", "Was ist das?",
               "Lagerortbestand", "Mindestbestand", "Sollbestand"])
    for z in zeilen:
        ws.append(z)
    puffer = io.BytesIO()
    wb.save(puffer)
    return puffer.getvalue()


def test_bc_abgleich(client, lager):
    client.post("/api/admin/geraete", json={"konzern_id": lager["lidl"], "fach_id": lager["fach"][("R1", 1)],
                                            "name": "Scanner 9900i, Lidl", "anzahl": 3}, headers=lager["chef"])
    datei = bc_datei([
        ["mITs", "Lidl", "Scanner", "Scanner 9900i, Lidl", "Kassenscanner", 2, 1, 2],
        ["mITs", "Lidl", "Scanner", "Scanner 9900i, Lidl", "Kassenscanner", 2, 1, 2],   # doppelt → 4
        ["mITs", "Dei", "Bondrucker", "POS-Printer, Dei", "Bondrucker", 1, 0, 1],
    ])
    v = client.post("/api/admin/bc/pruefen", content=datei, headers=lager["chef"]).json()
    assert v["neue_konzerne"] == ["Deichmann"]
    assert v["abweichungen"][0]["bestand"] == 4 and v["abweichungen"][0]["im_programm"] == 3
    assert len(v["nicht_eingelagert"]) == 1
    client.post("/api/admin/bc/stammdaten", content=datei, headers=lager["chef"])
    a = client.get("/api/admin/artikel?q=9900i", headers=lager["chef"]).json()[0]
    assert a["beschreibung"] == "Kassenscanner" and a["bereich"] == "Scanner" and a["mindestbestand"] == 1


def test_druckseiten(client, lager):
    t = lager["chef"]["X-Token"]
    etiketten = client.get(f"/druck/fachetiketten?token={t}").text
    assert etiketten.count("<svg") == 5  # 3 + 2 Fächer, je ein QR-Code
    assert client.get(f"/druck/fachetiketten?token={t}&qr=false").text.count("<svg") == 0
    assert client.get(f"/druck/liste?token={t}&nach=regal").status_code == 200
    assert client.get("/druck/liste").status_code == 401


def test_nur_eigenes_netz():
    from backend.netz import erlaubt
    assert erlaubt("127.0.0.1") and erlaubt("192.168.178.20") and erlaubt("10.0.0.5") and erlaubt("::1")
    assert not erlaubt("8.8.8.8") and not erlaubt("2001:4860:4860::8888") and not erlaubt("unsinn")
