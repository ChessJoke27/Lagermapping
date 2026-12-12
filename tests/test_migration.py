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
