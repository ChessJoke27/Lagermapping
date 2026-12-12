"""Druckseiten (A4): Bestandsliste je Konzern, Regalschilder, Fachetiketten.

Die Seiten öffnen sich in einem neuen Browser-Tab und werden dort mit „Drucken“
(oder Strg/Cmd + P) ausgedruckt. Nur mit Anmeldung (Token im Link).
"""
from __future__ import annotations

import datetime
from html import escape
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from fastapi.responses import HTMLResponse

from . import db
from .verwaltung import angemeldet

router = APIRouter(prefix="/druck", dependencies=[Depends(angemeldet)])

# Etikettenbögen (A4): Spalten, Zeilen, Breite, Höhe, Rand oben, Rand links (mm)
ETIKETTEN = {
    "3x8": {"name": "70 × 37 mm, 24 Stück (z. B. Avery Zweckform 3474)", "sp": 3, "ze": 8, "b": 70, "h": 37, "o": 0, "l": 0},
    "3x8r": {"name": "70 × 36 mm, 24 Stück mit Rand (z. B. Avery Zweckform 3475)", "sp": 3, "ze": 8, "b": 70, "h": 36, "o": 4.5, "l": 0},
    "2x7": {"name": "105 × 42,3 mm, 14 Stück (z. B. Avery Zweckform 3653)", "sp": 2, "ze": 7, "b": 105, "h": 42.3, "o": 0, "l": 0},
}

KOPF = """<!doctype html><html lang="de"><head><meta charset="utf-8"><title>{titel}</title>
<style>
  * {{ box-sizing: border-box; }}
  body {{ font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #0f172a; margin: 0; }}
  .leiste {{ position: sticky; top: 0; background: #1e293b; color: #fff; padding: 12px 20px; display: flex;
            gap: 14px; align-items: center; font-size: 15px; z-index: 5; }}
  .leiste button {{ font-size: 16px; font-weight: 700; padding: 10px 20px; border-radius: 8px; border: 0;
                   background: #facc15; cursor: pointer; }}
  .leiste span {{ opacity: .8; }}
  @media print {{ .leiste {{ display: none; }} }}
  {css}
</style></head><body>
<div class="leiste"><button onclick="window.print()">Drucken</button><span>{hinweis}</span></div>
"""


def _seite(titel: str, css: str, inhalt: str, hinweis: str) -> HTMLResponse:
    return HTMLResponse(KOPF.format(titel=escape(titel), css=css, hinweis=escape(hinweis)) + inhalt + "</body></html>")


def _ids(text: Optional[str]) -> Optional[List[int]]:
    if not text or text == "alle":
        return None
    try:
        return [int(x) for x in text.split(",") if x.strip()]
    except ValueError:
        raise HTTPException(400, "Ungültige Auswahl.")


# ---------------------------------------------------------------- Bestandsliste

@router.get("/liste", response_class=HTMLResponse)
def liste(konzerne: str = Query("alle")) -> HTMLResponse:
    ids = _ids(konzerne)
    with db.verbindung() as con:
        sql = ("SELECT k.id AS kid, k.name AS konzern, k.farbe, g.name, g.anzahl, g.notiz, r.name AS regal,"
               " r.beschreibung, f.ebene, f.spalte, r.faecher"
               " FROM geraet g JOIN konzern k ON k.id=g.konzern_id JOIN fach f ON f.id=g.fach_id"
               " JOIN regal r ON r.id=f.regal_id WHERE g.anzahl > 0")
        rows = con.execute(sql + " ORDER BY k.name COLLATE NOCASE, r.name COLLATE NOCASE, f.ebene, f.spalte,"
                                 " g.name COLLATE NOCASE").fetchall()
    if ids is not None:
        rows = [r for r in rows if r["kid"] in ids]
    heute = datetime.datetime.now().strftime("%d.%m.%Y %H:%M")
    gruppen: dict = {}
    for r in rows:
        gruppen.setdefault((r["konzern"], r["farbe"]), []).append(r)

    teile = []
    for (konzern, farbe), eintraege in gruppen.items():
        stueck = sum(e["anzahl"] for e in eintraege)
        zeilen = "".join(
            f"<tr><td class='ort'>{escape(e['regal'])}</td><td>{e['ebene']}</td>"
            f"<td>{e['spalte'] if e['faecher'] > 1 else '–'}</td><td>{escape(e['name'])}"
            f"{'<div class=notiz>' + escape(e['notiz']) + '</div>' if e['notiz'] else ''}</td>"
            f"<td class='zahl'>{e['anzahl']}</td><td class='check'></td></tr>"
            for e in eintraege)
        teile.append(f"""
        <section>
          <h1><i style="background:{escape(farbe)}"></i>{escape(konzern)}</h1>
          <p class="info">{len(eintraege)} Lagerplätze · {stueck} Geräte · Stand {heute}</p>
          <table>
            <thead><tr><th>Regal</th><th>Fach</th><th>Abschnitt</th><th>Gerät</th><th>Anzahl</th><th>geprüft</th></tr></thead>
            <tbody>{zeilen}</tbody>
          </table>
          <p class="fuss">Fach = von unten gezählt · Abschnitt = von links, von vorne gesehen</p>
        </section>""")
    if not teile:
        teile.append("<section><h1>Keine Geräte gefunden</h1></section>")

    css = """
      @page { size: A4; margin: 14mm 12mm; }
      section { padding: 24px 28px; page-break-after: always; }
      section:last-child { page-break-after: auto; }
      h1 { display: flex; align-items: center; gap: 12px; margin: 0; font-size: 26px; }
      h1 i { width: 18px; height: 18px; border-radius: 50%; display: inline-block; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .info { color: #475569; margin: 6px 0 14px; }
      table { width: 100%; border-collapse: collapse; font-size: 13px; }
      th { text-align: left; border-bottom: 2px solid #0f172a; padding: 6px; font-size: 11px; text-transform: uppercase; }
      td { border-bottom: 1px solid #cbd5e1; padding: 6px; vertical-align: top; }
      tr { page-break-inside: avoid; }
      .ort { font-weight: 800; }
      .zahl { text-align: right; font-weight: 700; }
      .check { width: 60px; }
      .check::after { content: ""; display: inline-block; width: 14px; height: 14px; border: 1.5px solid #0f172a; }
      .notiz { color: #475569; font-size: 11px; }
      .fuss { color: #64748b; font-size: 11px; }
      @media screen { section { max-width: 900px; margin: 0 auto; border-bottom: 2px dashed #cbd5e1; } }
    """
    return _seite("Bestandsliste", css, "".join(teile), "Jeder Konzern beginnt auf einer neuen Seite.")


# ---------------------------------------------------------------- Regalschilder

@router.get("/regalschilder", response_class=HTMLResponse)
def regalschilder(regale: str = Query("alle")) -> HTMLResponse:
    ids = _ids(regale)
    with db.verbindung() as con:
        rows = [dict(r) for r in con.execute("SELECT * FROM regal ORDER BY name COLLATE NOCASE")]
    if ids is not None:
        rows = [r for r in rows if r["id"] in ids]
    teile = []
    for r in rows:
        raster = "".join(
            "<div class='zeile'><b>F{e}</b>{faecher}</div>".format(
                e=e, faecher="".join(f"<span>{'A' + str(s) if r['faecher'] > 1 else 'Fach ' + str(e)}</span>"
                                     for s in range(1, r["faecher"] + 1)))
            for e in range(r["ebenen"], 0, -1))
        teile.append(f"""
        <section>
          <div class="name">{escape(r['name'])}</div>
          <div class="beschr">{escape(r['beschreibung'])}</div>
          <div class="plan">{raster}<div class="boden">Fach = von unten · Abschnitt = von links</div></div>
        </section>""")
    css = """
      @page { size: A4 landscape; margin: 10mm; }
      section { height: 186mm; display: flex; flex-direction: column; align-items: center; justify-content: center;
                page-break-after: always; text-align: center; }
      section:last-child { page-break-after: auto; }
      .name { font-size: 230px; font-weight: 900; line-height: 1; letter-spacing: -.02em; }
      .beschr { font-size: 28px; color: #334155; margin: 6px 0 22px; }
      .plan { display: inline-flex; flex-direction: column; gap: 4px; border-bottom: 4px solid #0f172a; padding-bottom: 6px; }
      .zeile { display: flex; gap: 4px; align-items: center; }
      .zeile b { width: 40px; font-size: 16px; }
      .zeile span { min-width: 70px; border: 2px solid #0f172a; padding: 4px 8px; font-weight: 700; font-size: 15px; }
      .boden { font-size: 12px; color: #64748b; margin-top: 4px; }
      @media screen { section { border-bottom: 2px dashed #cbd5e1; } }
    """
    return _seite("Regalschilder", css, "".join(teile) or "<section>Keine Regale</section>",
                  "Ein Schild pro Seite, A4 quer. Gut sichtbar oben am Regal anbringen.")


# ---------------------------------------------------------------- Fachetiketten

@router.get("/fachetiketten", response_class=HTMLResponse)
def fachetiketten(regale: str = Query("alle"), format: str = Query("3x8"), start: int = Query(1, ge=1),
                  rahmen: bool = Query(False)) -> HTMLResponse:
    fmt = ETIKETTEN.get(format)
    if not fmt:
        raise HTTPException(400, "Unbekanntes Etikettenformat.")
    ids = _ids(regale)
    with db.verbindung() as con:
        rows = con.execute(
            "SELECT r.id, r.name, r.faecher, f.ebene, f.spalte FROM fach f JOIN regal r ON r.id=f.regal_id"
            " ORDER BY r.name COLLATE NOCASE, f.ebene DESC, f.spalte").fetchall()
    if ids is not None:
        rows = [r for r in rows if r["id"] in ids]

    pro_bogen = fmt["sp"] * fmt["ze"]
    etiketten = [None] * (min(start, pro_bogen) - 1)  # schon verbrauchte Etiketten überspringen
    for r in rows:
        teil = f"Fach {r['ebene']}" + (f" · Abschnitt {r['spalte']}" if r["faecher"] > 1 else "")
        etiketten.append(
            f"<div class='r'>{escape(r['name'])}</div><div class='t'>{teil}</div>"
            f"<div class='c'>{escape(r['name'])}-F{r['ebene']}" + (f"-A{r['spalte']}" if r["faecher"] > 1 else "") + "</div>")

    boegen = []
    for i in range(0, max(len(etiketten), 1), pro_bogen):
        zellen = "".join(f"<div class='e'>{e or ''}</div>" for e in etiketten[i:i + pro_bogen])
        boegen.append(f"<div class='bogen'>{zellen}</div>")

    b, h = fmt["b"], fmt["h"]
    css = f"""
      @page {{ size: A4; margin: 0; }}
      .bogen {{ width: 210mm; height: 297mm; padding: {fmt['o']}mm 0 0 {fmt['l']}mm; display: grid;
               grid-template-columns: repeat({fmt['sp']}, {b}mm); grid-auto-rows: {h}mm;
               page-break-after: always; overflow: hidden; }}
      .bogen:last-child {{ page-break-after: auto; }}
      .e {{ display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
           {'outline: 1px dashed #94a3b8; outline-offset: -1px;' if rahmen else ''} }}
      .r {{ font-size: {min(h * 0.95, 40):.0f}pt; font-weight: 900; line-height: 1; }}
      .t {{ font-size: {min(h * 0.38, 15):.0f}pt; font-weight: 700; margin-top: 1.5mm; }}
      .c {{ font-size: 7pt; color: #475569; margin-top: 1mm; letter-spacing: .05em; }}
      @media screen {{ body {{ background: #e2e8f0; }} .bogen {{ background: #fff; margin: 16px auto; box-shadow: 0 4px 20px rgb(0 0 0 / .15); }}
                       .e {{ outline: 1px dashed #cbd5e1; outline-offset: -1px; }} }}
    """
    anzahl = len(etiketten) - (min(start, pro_bogen) - 1)
    return _seite("Fachetiketten", css, "".join(boegen),
                  f"{anzahl} Etiketten · {fmt['name']} · Beim Drucken „Tatsächliche Größe / 100 %“ wählen, Ränder: keine.")


@router.get("/formate")
def formate() -> dict:
    return {k: v["name"] for k, v in ETIKETTEN.items()}
