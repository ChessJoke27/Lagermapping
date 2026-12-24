"""Datenbank (SQLite) – Schema, Migrationen und Verbindungshilfen.

Die Datenbank ist eine einzige Datei: daten/lager.db
Das Schema wird über PRAGMA user_version versioniert. Neue Versionen
des Programms hängen einfach eine weitere Migration an MIGRATIONEN an,
dadurch bleiben vorhandene Daten bei Updates erhalten.
"""
from __future__ import annotations

import os
import re
import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Iterator

BASIS = Path(__file__).resolve().parent.parent
# LAGER_DATEN: anderer Datenordner (z. B. für die automatischen Tests)
DATEN_ORDNER = Path(os.environ["LAGER_DATEN"]) if os.environ.get("LAGER_DATEN") else BASIS / "daten"
DB_PFAD = DATEN_ORDNER / "lager.db"

MIGRATIONEN = [
    # Version 1: Grundschema
    """
    CREATE TABLE konzern (
        id      INTEGER PRIMARY KEY,
        name    TEXT NOT NULL UNIQUE COLLATE NOCASE,
        farbe   TEXT NOT NULL DEFAULT '#64748b'
    );

    -- Ein Regal steht im Raum. x/y = linke obere Ecke im Grundriss (cm),
    -- breite/tiefe/hoehe in cm, drehung in Grad (0, 90, 180, 270).
    CREATE TABLE regal (
        id           INTEGER PRIMARY KEY,
        name         TEXT NOT NULL UNIQUE COLLATE NOCASE,
        beschreibung TEXT NOT NULL DEFAULT '',
        x            REAL NOT NULL DEFAULT 0,
        y            REAL NOT NULL DEFAULT 0,
        breite       REAL NOT NULL DEFAULT 100,
        tiefe        REAL NOT NULL DEFAULT 50,
        hoehe        REAL NOT NULL DEFAULT 200,
        drehung      INTEGER NOT NULL DEFAULT 0,
        ebenen       INTEGER NOT NULL DEFAULT 4,
        faecher      INTEGER NOT NULL DEFAULT 1
    );

    -- Ein Fach = Ebene (1 = unten) x Spalte (1 = links) eines Regals.
    CREATE TABLE fach (
        id       INTEGER PRIMARY KEY,
        regal_id INTEGER NOT NULL REFERENCES regal(id) ON DELETE CASCADE,
        ebene    INTEGER NOT NULL,
        spalte   INTEGER NOT NULL,
        UNIQUE (regal_id, ebene, spalte)
    );

    -- Ein Bestandseintrag: Gerät X von Firma Y liegt n-mal in Fach Z.
    CREATE TABLE geraet (
        id         INTEGER PRIMARY KEY,
        konzern_id INTEGER NOT NULL REFERENCES konzern(id),
        fach_id    INTEGER NOT NULL REFERENCES fach(id),
        name       TEXT NOT NULL,
        anzahl     INTEGER NOT NULL DEFAULT 1 CHECK (anzahl >= 0),
        notiz      TEXT NOT NULL DEFAULT '',
        geaendert  TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );
    CREATE INDEX idx_geraet_name ON geraet(name COLLATE NOCASE);

    -- Verlauf: wer hat wann was gemacht. Speichert Klartext statt IDs,
    -- damit Einträge auch nach dem Löschen eines Geräts lesbar bleiben.
    CREATE TABLE verlauf (
        id       INTEGER PRIMARY KEY,
        zeit     TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
        aktion   TEXT NOT NULL,
        geraet   TEXT NOT NULL DEFAULT '',
        konzern  TEXT NOT NULL DEFAULT '',
        von      TEXT NOT NULL DEFAULT '',
        nach     TEXT NOT NULL DEFAULT '',
        anzahl   INTEGER,
        person   TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE einstellung (
        schluessel TEXT PRIMARY KEY,
        wert       TEXT NOT NULL
    );
    INSERT INTO einstellung VALUES ('raum_breite', '800'), ('raum_tiefe', '600');
    """,
    # Version 2: Raumelemente (Türen, Fenster, Hindernisse) zur Orientierung
    """
    -- Wandelemente (tuer, fenster): wand + pos (Abstand vom linken bzw. hinteren Wandende) + breite.
    -- Freie Elemente (werkbank, schrank, ...): x/y wie bei Regalen, dazu breite/tiefe/hoehe/drehung.
    CREATE TABLE element (
        id           INTEGER PRIMARY KEY,
        typ          TEXT NOT NULL,
        bezeichnung  TEXT NOT NULL DEFAULT '',
        wand         TEXT NOT NULL DEFAULT '',
        pos          REAL NOT NULL DEFAULT 0,
        x            REAL NOT NULL DEFAULT 0,
        y            REAL NOT NULL DEFAULT 0,
        breite       REAL NOT NULL DEFAULT 100,
        tiefe        REAL NOT NULL DEFAULT 50,
        hoehe        REAL NOT NULL DEFAULT 100,
        drehung      INTEGER NOT NULL DEFAULT 0
    );
    -- Bisher gab es genau eine Tür in den Einstellungen – die wird übernommen.
    INSERT INTO element (typ, bezeichnung, wand, pos, breite, tiefe, hoehe)
    SELECT 'tuer', 'Tür',
           (SELECT wert FROM einstellung WHERE schluessel = 'tuer_wand'),
           CAST(COALESCE((SELECT wert FROM einstellung WHERE schluessel = 'tuer_pos'), '0') AS REAL),
           CAST(COALESCE((SELECT wert FROM einstellung WHERE schluessel = 'tuer_breite'), '90') AS REAL),
           10, 200
    WHERE (SELECT wert FROM einstellung WHERE schluessel = 'tuer_wand') IN ('vorne', 'hinten', 'links', 'rechts');
    DELETE FROM einstellung WHERE schluessel IN ('tuer_wand', 'tuer_pos', 'tuer_breite');
    """,
    # Version 3: Regale von beiden Seiten zugänglich (Durchgangsregale)
    """
    ALTER TABLE regal ADD COLUMN zugang TEXT NOT NULL DEFAULT 'vorne';
    """,
    # Version 4: Türen – Anschlag (Scharnier links/rechts, vom Raum aus gesehen) und Öffnungsrichtung
    """
    ALTER TABLE element ADD COLUMN anschlag TEXT NOT NULL DEFAULT 'links';
    ALTER TABLE element ADD COLUMN oeffnet TEXT NOT NULL DEFAULT 'innen';
    -- Bisher saß das Scharnier immer am Wandanfang; vom Raum aus ist das bei den Wänden
    -- vorne und links die rechte Seite. So bleiben vorhandene Türen unverändert.
    UPDATE element SET anschlag = 'rechts' WHERE wand IN ('vorne', 'links');
    """,
    # Version 5: Artikel-Stammdaten, Geräte unterwegs (Rückgabe), Benutzer mit eigener PIN
    """
    -- Stammdaten je Gerät und Firma – unabhängig davon, in wie vielen Fächern es liegt.
    -- Verknüpft mit geraet über (konzern_id, name). Bleibt auch bei Bestand 0 erhalten
    -- (für Nachbestellen und die Autovervollständigung).
    CREATE TABLE artikel (
        id             INTEGER PRIMARY KEY,
        konzern_id     INTEGER NOT NULL REFERENCES konzern(id) ON DELETE CASCADE,
        name           TEXT NOT NULL COLLATE NOCASE,
        beschreibung   TEXT NOT NULL DEFAULT '',   -- „Was ist das?“ in Alltagssprache
        bereich        TEXT NOT NULL DEFAULT '',   -- z. B. Scanner, Bondrucker
        codes          TEXT NOT NULL DEFAULT '',   -- Barcodes, Artikel- oder Seriennummern (eine je Zeile)
        mindestbestand INTEGER,
        sollbestand    INTEGER,
        piktogramm     TEXT NOT NULL DEFAULT '',
        bild           TEXT NOT NULL DEFAULT '',   -- Dateiname in daten/bilder
        UNIQUE (konzern_id, name)
    );
    INSERT OR IGNORE INTO artikel (konzern_id, name) SELECT konzern_id, name FROM geraet;

    -- Mitgenommen mit möglicher Rückgabe (z. B. zwei zum Einbau, eins kommt zurück)
    CREATE TABLE unterwegs (
        id         INTEGER PRIMARY KEY,
        konzern_id INTEGER NOT NULL REFERENCES konzern(id) ON DELETE CASCADE,
        name       TEXT NOT NULL,
        notiz      TEXT NOT NULL DEFAULT '',
        fach_id    INTEGER REFERENCES fach(id) ON DELETE SET NULL,
        fach_text  TEXT NOT NULL DEFAULT '',
        anzahl     INTEGER NOT NULL CHECK (anzahl > 0),
        person     TEXT NOT NULL DEFAULT '',
        zeit       TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );

    -- Jede Person hat eine eigene PIN. Rolle 'chef' darf alles, 'mitarbeiter' alles außer
    -- Lagerplan, Firmen, Benutzer und Sicherungen/Zurücksetzen.
    CREATE TABLE benutzer (
        id       INTEGER PRIMARY KEY,
        name     TEXT NOT NULL UNIQUE COLLATE NOCASE,
        rolle    TEXT NOT NULL DEFAULT 'mitarbeiter',
        pin_hash TEXT NOT NULL,
        pin_salz TEXT NOT NULL,
        aktiv    INTEGER NOT NULL DEFAULT 1,
        angelegt TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );
    -- Die bisherige gemeinsame PIN wird zum Benutzer „Chef“.
    INSERT INTO benutzer (name, rolle, pin_hash, pin_salz)
    SELECT 'Chef', 'chef', h.wert, s.wert FROM einstellung h, einstellung s
    WHERE h.schluessel = 'pin_hash' AND s.schluessel = 'pin_salz';
    DELETE FROM einstellung WHERE schluessel IN ('pin_hash', 'pin_salz');
    """,
    # v6: Einzelne Geräte mit Seriennummer (raus aus dem Lager / zurück / Versand an flex|pos)
    """
    CREATE TABLE einzelgeraet (
        id            INTEGER PRIMARY KEY,
        seriennummer  TEXT NOT NULL UNIQUE COLLATE NOCASE,
        konzern_id    INTEGER NOT NULL REFERENCES konzern(id),
        name          TEXT NOT NULL,
        status        TEXT NOT NULL CHECK (status IN ('lager', 'raus', 'versand', 'versendet')),
        fach_id       INTEGER REFERENCES fach(id) ON DELETE SET NULL,   -- wo es jetzt liegt (Lager/Versandregal)
        letzter_fach  INTEGER REFERENCES fach(id) ON DELETE SET NULL,   -- wo es vor dem Rausgeben lag
        geaendert     TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );
    CREATE INDEX einzelgeraet_status ON einzelgeraet(status);
    """,
    # v7: Seriennummer nur noch je Gerät eindeutig (kurze Nummern wie „01“ gibt es bei mehreren Geräten),
    #     dazu die Verbindung zu „Unterwegs“, damit eine Rückgabe nicht doppelt zählt
    """
    DROP TABLE IF EXISTS einzelgeraet_neu;
    CREATE TABLE einzelgeraet_neu (
        id            INTEGER PRIMARY KEY,
        seriennummer  TEXT NOT NULL COLLATE NOCASE,
        konzern_id    INTEGER NOT NULL REFERENCES konzern(id),
        name          TEXT NOT NULL COLLATE NOCASE,
        status        TEXT NOT NULL CHECK (status IN ('lager', 'raus', 'versand', 'versendet')),
        fach_id       INTEGER REFERENCES fach(id) ON DELETE SET NULL,
        letzter_fach  INTEGER REFERENCES fach(id) ON DELETE SET NULL,
        unterwegs_id  INTEGER REFERENCES unterwegs(id) ON DELETE SET NULL,
        geaendert     TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
        UNIQUE (konzern_id, name, seriennummer)
    );
    INSERT INTO einzelgeraet_neu (id, seriennummer, konzern_id, name, status, fach_id, letzter_fach, geaendert)
    SELECT id, seriennummer, konzern_id, name, status, fach_id, letzter_fach, geaendert FROM einzelgeraet;
    DROP TABLE einzelgeraet;
    ALTER TABLE einzelgeraet_neu RENAME TO einzelgeraet;
    CREATE INDEX einzelgeraet_status ON einzelgeraet(status);
    CREATE INDEX einzelgeraet_sn ON einzelgeraet(seriennummer);
    """,
    # v8: Stellflächen – fester Platz auf dem Boden für Pakete, die in kein Regal passen.
    #     Sie sind ein „Regal“ mit genau einem Fach; dadurch gilt für sie alles, was für Fächer gilt.
    """
    ALTER TABLE regal ADD COLUMN art TEXT NOT NULL DEFAULT 'regal';
    """,
    # v9: nur in 2.6.2 – der Computer hieß dort „Startpunkt“
    """
    UPDATE element SET bezeichnung = 'Startpunkt' WHERE typ = 'computer' AND bezeichnung = 'Computer';
    """,
    # v10: … und heißt wieder „Computer“
    """
    UPDATE element SET bezeichnung = 'Computer' WHERE typ = 'computer' AND bezeichnung = 'Startpunkt';
    """,
    # v11: Vom Chef vergebene PINs gelten nur für die erste Anmeldung. Tablet-Zugang über WLAN gibt es nicht mehr.
    """
    ALTER TABLE benutzer ADD COLUMN pin_wechsel INTEGER NOT NULL DEFAULT 0;
    DELETE FROM einstellung WHERE schluessel = 'netz';
    """,
]

BILDER_ORDNER = DATEN_ORDNER / "bilder"
LOGO_ORDNER = DATEN_ORDNER / "logos"


def verbinden() -> sqlite3.Connection:
    DATEN_ORDNER.mkdir(parents=True, exist_ok=True)
    con = sqlite3.connect(DB_PFAD)
    con.row_factory = sqlite3.Row
    con.execute("PRAGMA foreign_keys = ON")
    return con


@contextmanager
def verbindung() -> Iterator[sqlite3.Connection]:
    con = verbinden()
    try:
        yield con
        con.commit()
    except Exception:
        con.rollback()
        raise
    finally:
        con.close()


def platz_kurz(art: str, name: str, ebene: int, spalte: int, faecher: int) -> str:
    """Kurzname eines Lagerplatzes: „R3-F2“, bei unterteilten Fächern „R3-F2-A1“, bei Stellflächen nur „S1“."""
    if art == "stellflaeche":
        return name
    return f"{name}-F{ebene}" + (f"-A{spalte}" if faecher > 1 else "")


def migrieren() -> int:
    """Bringt die Datenbank auf den neuesten Stand. Gibt die Version zurück."""
    with verbindung() as con:
        version = vorher = con.execute("PRAGMA user_version").fetchone()[0]
        for nummer, sql in enumerate(MIGRATIONEN[version:], start=version + 1):
            con.executescript(sql)
            con.execute(f"PRAGMA user_version = {nummer}")
            version = nummer
        gruppe_entfernen(con)
        ohne_angabe_umbenennen(con)
        artikel_abgleichen(con)
        if vorher < 7 <= version:
            from .einzeln import reparieren
            reparieren(con)
        return version


GRUPPE = re.compile(r"\s*\[gruppe\]\s*", re.IGNORECASE)


def ohne_gruppe(name: str) -> str:
    """„[Gruppe] Epson Bondrucker, dm“ → „Epson Bondrucker, dm“ (Kennzeichen für Sammelartikel aus Business Central)."""
    return GRUPPE.sub(" ", name or "").strip()


def ohne_angabe_umbenennen(con: sqlite3.Connection) -> None:
    """Einmalig: Firma „Ohne Angabe“ heißt jetzt „flex|pos“ (wird nur einmal gemacht, danach frei änderbar)."""
    if con.execute("SELECT 1 FROM einstellung WHERE schluessel='umbenannt_flexpos'").fetchone():
        return
    if not con.execute("SELECT 1 FROM konzern WHERE name='flex|pos' COLLATE NOCASE").fetchone():
        con.execute("UPDATE konzern SET name='flex|pos' WHERE name='Ohne Angabe' COLLATE NOCASE")
    con.execute("INSERT OR REPLACE INTO einstellung(schluessel, wert) VALUES('umbenannt_flexpos', '1')")


def gruppe_entfernen(con: sqlite3.Connection) -> None:
    """Entfernt „[Gruppe]“ aus allen Gerätenamen. Gibt es den Namen ohne „[Gruppe]“ schon, wird zusammengeführt."""
    for r in con.execute("SELECT * FROM geraet WHERE name LIKE '%[Gruppe]%'").fetchall():
        neu = ohne_gruppe(r["name"])
        da = con.execute("SELECT id FROM geraet WHERE konzern_id IS ? AND fach_id IS ? AND name=? COLLATE NOCASE AND id<>?",
                         (r["konzern_id"], r["fach_id"], neu, r["id"])).fetchone()
        if da:
            con.execute("UPDATE geraet SET anzahl=anzahl+? WHERE id=?", (r["anzahl"], da["id"]))
            con.execute("DELETE FROM geraet WHERE id=?", (r["id"],))
        else:
            con.execute("UPDATE geraet SET name=? WHERE id=?", (neu, r["id"]))
    for r in con.execute("SELECT * FROM artikel WHERE name LIKE '%[Gruppe]%'").fetchall():
        neu = ohne_gruppe(r["name"])
        da = con.execute("SELECT * FROM artikel WHERE konzern_id IS ? AND name=? COLLATE NOCASE AND id<>?",
                         (r["konzern_id"], neu, r["id"])).fetchone()
        if da:  # leere Felder des vorhandenen Artikels ergänzen, Codes zusammenführen
            codes = "\n".join(dict.fromkeys(c for c in (da["codes"] + "\n" + r["codes"]).splitlines() if c.strip()))
            con.execute("""UPDATE artikel SET codes=?, beschreibung=COALESCE(NULLIF(beschreibung,''),?),
                           bereich=COALESCE(NULLIF(bereich,''),?), piktogramm=COALESCE(NULLIF(piktogramm,''),?),
                           bild=COALESCE(NULLIF(bild,''),?) WHERE id=?""",
                        (codes, r["beschreibung"], r["bereich"], r["piktogramm"], r["bild"], da["id"]))
            con.execute("DELETE FROM artikel WHERE id=?", (r["id"],))
        else:
            con.execute("UPDATE artikel SET name=? WHERE id=?", (neu, r["id"]))
    for r in con.execute("SELECT id, name FROM unterwegs WHERE name LIKE '%[Gruppe]%'").fetchall():
        con.execute("UPDATE unterwegs SET name=? WHERE id=?", (ohne_gruppe(r["name"]), r["id"]))


def artikel_abgleichen(con: sqlite3.Connection) -> None:
    """Zu jedem Gerät gehört ein Artikel-Stammsatz (falls Geräte direkt in die Datenbank kamen)."""
    if con.execute("SELECT 1 FROM sqlite_master WHERE name='artikel'").fetchone():
        con.execute("INSERT OR IGNORE INTO artikel (konzern_id, name) SELECT konzern_id, name FROM geraet")


def faecher_anlegen(con: sqlite3.Connection, regal_id: int, ebenen: int, faecher: int) -> None:
    """Legt fehlende Fächer eines Regals an (Ebene 1..n x Spalte 1..m)."""
    for e in range(1, ebenen + 1):
        for s in range(1, faecher + 1):
            con.execute(
                "INSERT OR IGNORE INTO fach (regal_id, ebene, spalte) VALUES (?, ?, ?)",
                (regal_id, e, s),
            )
