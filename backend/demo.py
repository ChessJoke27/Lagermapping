"""Demodaten zum Ausprobieren.

Start: python -m backend.demo
ACHTUNG: Löscht vorher alle vorhandenen Daten! Nur zum Testen gedacht.
"""
from __future__ import annotations

import random

from . import db

KONZERNE = [("Edeka", "#eab308"), ("Lidl", "#1d4ed8"), ("Deichmann", "#16a34a"), ("Rossmann", "#dc2626")]

# name, beschreibung, x, y, breite, tiefe, hoehe, drehung, ebenen, faecher
REGALE = [
    ("R1", "links neben der Tür", 20, 20, 200, 50, 200, 0, 5, 2),
    ("R2", "Rückwand links", 260, 20, 200, 50, 200, 0, 5, 2),
    ("R3", "Rückwand rechts", 500, 20, 200, 50, 200, 0, 5, 2),
    ("R4", "Mitte, zur Rückwand hin", 250, 260, 200, 60, 180, 180, 4, 2),
    ("R5", "Mitte, zur Tür hin", 250, 320, 200, 60, 180, 0, 4, 2),
    ("R6", "rechte Wand", 720, 160, 300, 60, 220, 90, 5, 3),
]

# typ, bezeichnung, wand, pos, x, y, breite, tiefe, hoehe, drehung
ELEMENTE = [
    ("tuer", "Eingang", "links", 90, 0, 0, 100, 10, 200, 0),
    ("fenster", "Fenster", "vorne", 420, 0, 0, 150, 10, 120, 0),
    ("werkbank", "Werkbank", "", 0, 20, 500, 200, 80, 90, 0),
    ("regal_eigen", "Werkzeugregal", "", 0, 520, 520, 150, 40, 200, 180),
    ("saeule", "Säule", "", 0, 560, 340, 40, 40, 300, 0),
]

GERAETE = [
    "Kassen-PC Wincor Beetle M-III", "Bondrucker Epson TM-T88VI", "Bondrucker Epson TM-T20III",
    "Kundendisplay Wincor BA63", "Barcodescanner Datalogic Magellan 9300i",
    "Handscanner Honeywell Voyager 1450g", "EC-Terminal Ingenico Lane 3000",
    "Waage Bizerba K-Class", "Monitor 22 Zoll Dell P2222H", "Touchmonitor 15 Zoll Elo",
    "Switch 24 Port HP 1820", "Switch 8 Port Netgear", "Etikettendrucker Zebra ZD421",
    "Thin Client Fujitsu Futro S740", "Access Point Ubiquiti U6 Lite", "Router LANCOM 1793VA",
    "USV APC Back-UPS 700", "Kassenschublade Wincor", "Tastatur Cherry G86 POS",
    "Netzteil 24V Epson PS-180", "Laptop Lenovo ThinkPad T14", "Mobiles Datenerfassungsgerät Zebra TC52",
]


def main() -> None:
    random.seed(7)
    db.DB_PFAD.unlink(missing_ok=True)
    db.migrieren()
    with db.verbindung() as con:
        con.execute("UPDATE einstellung SET wert='800' WHERE schluessel='raum_breite'")
        con.execute("UPDATE einstellung SET wert='600' WHERE schluessel='raum_tiefe'")
        for e in ELEMENTE:
            con.execute("INSERT INTO element (typ, bezeichnung, wand, pos, x, y, breite, tiefe, hoehe, drehung)"
                        " VALUES (?,?,?,?,?,?,?,?,?,?)", e)
        for name, farbe in KONZERNE:
            con.execute("INSERT INTO konzern (name, farbe) VALUES (?, ?)", (name, farbe))
        for r in REGALE:
            cur = con.execute(
                "INSERT INTO regal (name, beschreibung, x, y, breite, tiefe, hoehe, drehung, ebenen, faecher)"
                " VALUES (?,?,?,?,?,?,?,?,?,?)", r)
            db.faecher_anlegen(con, cur.lastrowid, r[8], r[9])

        faecher = [r[0] for r in con.execute("SELECT id FROM fach")]
        konzern_ids = [r[0] for r in con.execute("SELECT id FROM konzern")]
        for _ in range(60):
            con.execute(
                "INSERT INTO geraet (konzern_id, fach_id, name, anzahl) VALUES (?,?,?,?)",
                (random.choice(konzern_ids), random.choice(faecher), random.choice(GERAETE),
                 random.choice([1, 1, 1, 2, 2, 3, 4, 5, 8])),
            )
    db.migrieren()  # Artikel-Stammsätze zu den Demogeräten
    print("Demodaten angelegt:", db.DB_PFAD)


if __name__ == "__main__":
    main()
