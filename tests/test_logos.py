import base64
import io
import zipfile

from backend import db

PNG = base64.b64encode(bytes.fromhex(
    "89504e470d0a1a0a0000000d4948445200000001000000010806000000"
    "1f15c4890000000d49444154789c63f8ffff3f0005fe02fea7d6a4a70000000049454e44ae426082")).decode()


def test_logo_setzen_zeigen_paket_loeschen(client, chef):
    kid = client.post("/api/admin/konzerne", json={"name": "Lidl", "farbe": "#0050aa"}, headers=chef).json()["id"]
    assert client.post(f"/api/admin/konzerne/{kid}/logo", json={"daten": "data:image/png;base64,QUJD"}, headers=chef).status_code == 400
    r = client.post(f"/api/admin/konzerne/{kid}/logo", json={"daten": f"data:image/png;base64,{PNG}"}, headers=chef)
    assert r.status_code == 200
    logo = next(k for k in client.get("/api/konzerne").json() if k["id"] == kid)["logo"]
    assert logo.startswith(f"/api/logos/k{kid}.png")
    assert client.get(logo).content.startswith(b"\x89PNG")
    assert b"SQLite" not in client.get("/api/logos/..%2Flager.db").content
    assert client.get("/api/logos/k999.png").status_code == 404

    # Logo wandert im Lagerpaket mit
    paket = client.get("/api/admin/paket", headers=chef).content
    assert f"logos/k{kid}.png" in zipfile.ZipFile(io.BytesIO(paket)).namelist()

    # Adressen im eigenen Netz werden nicht geholt
    assert client.get("/api/admin/logo-holen", params={"url": "http://127.0.0.1:8765/"}, headers=chef).status_code == 400
    assert client.get("/api/admin/logo-holen", params={"url": "file:///etc/passwd"}, headers=chef).status_code == 400

    client.delete(f"/api/admin/konzerne/{kid}/logo", headers=chef)
    assert not (db.LOGO_ORDNER / f"k{kid}.png").exists()


def test_logo_vorlagen(client, chef):
    from backend import artikel
    kid = client.post("/api/admin/konzerne", json={"name": "Lidl", "farbe": "#0050aa"}, headers=chef).json()["id"]
    artikel.logos_zuschneiden()
    assert (db.LOGO_ORDNER / f"k{kid}.png").exists()
    # entfernt der Chef das Logo, kommt es beim nächsten Start nicht wieder
    client.delete(f"/api/admin/konzerne/{kid}/logo", headers=chef)
    artikel.logos_zuschneiden()
    assert not (db.LOGO_ORDNER / f"k{kid}.png").exists()
