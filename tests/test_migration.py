import sqlite3

from backend import db


def test_alte_datenbank_wird_umgestellt(tmp_path, monkeypatch):
    """Eine Datenbank der Version 4 (gemeinsame PIN, keine Artikel) wird beim Start sauber übernommen."""
    pfad = tmp_path / "alt.db"
    con = sqlite3.connect(pfad)
    for sql in db.MIGRATIONEN[:4]:
        con.executescript(sql)
    con.execute("PRAGMA user_version = 4")
    con.execute("INSERT INTO konzern (name) VALUES ('Lidl')")
    con.execute("INSERT INTO regal (name) VALUES ('R1')")
    con.execute("INSERT INTO fach (regal_id, ebene, spalte) VALUES (1, 1, 1)")
    con.execute("INSERT INTO geraet (konzern_id, fach_id, name, anzahl) VALUES (1, 1, 'Scanner', 2)")
    con.execute("INSERT INTO einstellung VALUES ('pin_hash', 'abc'), ('pin_salz', 'xyz')")
    con.commit()
    con.close()

    monkeypatch.setattr(db, "DB_PFAD", pfad)
    assert db.migrieren() == len(db.MIGRATIONEN)
    con = sqlite3.connect(pfad)
    assert con.execute("SELECT name, rolle, pin_hash FROM benutzer").fetchall() == [("Chef", "chef", "abc")]
    assert con.execute("SELECT name FROM artikel").fetchall() == [("Scanner",)]
    assert con.execute("SELECT COUNT(*) FROM einstellung WHERE schluessel LIKE 'pin_%'").fetchone()[0] == 0


def test_gruppe_wird_entfernt(client, chef, lager):
    from backend import db
    with db.verbindung() as con:
        f = con.execute("SELECT id FROM fach LIMIT 1").fetchone()[0]
        k = con.execute("INSERT INTO konzern(name, farbe) VALUES('Testkette','#123456')").lastrowid
        con.execute("INSERT INTO geraet(konzern_id, fach_id, name, anzahl) VALUES(?,?,'[Gruppe] Epson Bondrucker, dm',2)", (k, f))
        con.execute("INSERT INTO geraet(konzern_id, fach_id, name, anzahl) VALUES(?,?,'Waage',1)", (k, f))
        con.execute("INSERT INTO geraet(konzern_id, fach_id, name, anzahl) VALUES(?,?,'[Gruppe] Waage',3)", (k, f))
    db.migrieren()
    with db.verbindung() as con:
        namen = {r["name"]: r["anzahl"] for r in con.execute("SELECT name, anzahl FROM geraet WHERE konzern_id=?", (k,))}
        assert namen == {"Epson Bondrucker, dm": 2, "Waage": 4}
        assert not con.execute("SELECT 1 FROM artikel WHERE name LIKE '%[Gruppe]%'").fetchone()


def test_computer_behaelt_seinen_namen(tmp_path, monkeypatch):
    pfad = tmp_path / "v8.db"
    con = sqlite3.connect(pfad)
    for sql in db.MIGRATIONEN[:8]:
        con.executescript(sql)
    con.executescript("PRAGMA user_version = 8; INSERT INTO element (typ, bezeichnung) VALUES ('computer','Computer'),('computer','Mein Platz'),('computer','Startpunkt');")
    con.close()
    monkeypatch.setattr(db, "DB_PFAD", pfad)
    db.migrieren()
    assert [r[0] for r in sqlite3.connect(pfad).execute("SELECT bezeichnung FROM element WHERE typ='computer' ORDER BY id")] == ["Computer", "Mein Platz", "Computer"]
