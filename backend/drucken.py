"""Druckseiten (A4): Bestandsliste je Firma, Regalschilder, Fachetiketten.

Die Seiten öffnen sich in einem neuen Browser-Tab und werden dort mit „Drucken“
(oder Strg/Cmd + P) ausgedruckt. Nur mit Anmeldung (Token im Link).
"""
from __future__ import annotations

import datetime
import re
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
  body {{ font-family: "Inter", -apple-system, "Segoe UI", Roboto, sans-serif; color: #18181b; margin: 0; }}
  .leiste {{ position: sticky; top: 0; background: #18181b; color: #fff; padding: 10px 20px; display: flex;
            gap: 14px; align-items: center; font-size: 13.5px; z-index: 5; }}
  .leiste button {{ font-size: 14px; font-weight: 600; padding: 8px 18px; border-radius: 6px; border: 0;
                   background: #fff; color: #18181b; cursor: pointer; }}
  .leiste span {{ opacity: .8; }}
  @media print {{ .leiste {{ display: none; }} }}
  {css}
</style></head><body>
<div class="leiste"><button onclick="window.print()">Drucken</button><span>{hinweis}</span></div>
"""


def _seite(titel: str, css: str, inhalt: str, hinweis: str) -> HTMLResponse:
    return HTMLResponse(KOPF.format(titel=escape(titel), css=css, hinweis=escape(hinweis)) + inhalt + "</body></html>")


def natuerlich(text: str) -> list:
    """R2 vor R10 – Zahlen im Namen als Zahlen sortieren."""
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", str(text))]


def _qr_svg(inhalt: str) -> str:
    import qrcode
    import qrcode.image.svg
    bild = qrcode.make(inhalt, image_factory=qrcode.image.svg.SvgPathImage, box_size=10, border=0)
    svg = bild.to_string().decode("utf-8")
    return svg[svg.index("<svg"):]


def fach_qr_inhalt(fach_id: int) -> str:
    """Im WLAN-Modus ein Link (iPad-Kamera öffnet direkt das Fach), sonst ein kurzer Code für den Scanner."""
    from .netz import eigene_adressen, modus
    if modus() == "wlan":
        adressen = eigene_adressen()
        if adressen:
            from .main import PORT
            return f"http://{adressen[0]}:{PORT}/#fach={fach_id}"
    return f"LAGER-F{fach_id}"


def _ids(text: Optional[str]) -> Optional[List[int]]:
    if not text or text == "alle":
        return None
    try:
        return [int(x) for x in text.split(",") if x.strip()]
    except ValueError:
        raise HTTPException(400, "Ungültige Auswahl.")


# ---------------------------------------------------------------- Bestandsliste

@router.get("/liste", response_class=HTMLResponse)
def liste(konzerne: str = Query("alle"), nach: str = Query("konzern")) -> HTMLResponse:
    ids = _ids(konzerne)
    with db.verbindung() as con:
        sql = ("SELECT k.id AS kid, k.name AS konzern, k.farbe, g.name, g.anzahl, g.notiz, r.name AS regal,"
               " r.beschreibung, r.art, r.ebenen, f.ebene, f.spalte, r.faecher, COALESCE(a.beschreibung, '') AS was"
               " FROM geraet g JOIN konzern k ON k.id=g.konzern_id JOIN fach f ON f.id=g.fach_id"
               " JOIN regal r ON r.id=f.regal_id"
               " LEFT JOIN artikel a ON a.konzern_id=g.konzern_id AND a.name=g.name WHERE g.anzahl > 0")
        rows = con.execute(sql).fetchall()
    if ids is not None:
        rows = [r for r in rows if r["kid"] in ids]
    if nach == "regal":
        return _einraeumliste(rows)
    rows.sort(key=lambda r: (r["konzern"].lower(), natuerlich(r["regal"]), r["ebene"], r["spalte"], r["name"].lower()))
    heute = datetime.datetime.now().strftime("%d.%m.%Y %H:%M")
    gruppen: dict = {}
    for r in rows:
        gruppen.setdefault((r["konzern"], r["farbe"]), []).append(r)

    teile = []
    for (konzern, farbe), eintraege in gruppen.items():
        stueck = sum(e["anzahl"] for e in eintraege)
        zeilen = "".join(
            f"<tr><td class='ort'>{escape(e['regal'])}</td><td>{'Boden' if e['art'] == 'stellflaeche' else e['ebene']}</td>"
            f"<td>{e['spalte'] if e['faecher'] > 1 else '–'}</td><td>{escape(e['name'])}"
            f"{'<div class=notiz>' + escape(e['notiz']) + '</div>' if e['notiz'] else ''}</td>"
            f"<td class='zahl'>{e['anzahl']}</td><td class='check'></td></tr>"
            for e in eintraege)
        teile.append(f"""
        <section>
          <h1><i style="background:{escape(farbe)}"></i>{escape(konzern)}</h1>
          <p class="info">{len(eintraege)} Lagerplätze · {stueck} Geräte · Stand {heute}</p>
          <table>
            <thead><tr><th>Platz</th><th>Fach</th><th>Abschnitt</th><th>Gerät</th><th>Anzahl</th><th>geprüft</th></tr></thead>
            <tbody>{zeilen}</tbody>
          </table>
          <p class="fuss">Fach = von unten gezählt, das oberste liegt oben auf dem Regal · Abschnitt = von links · Boden = Stellfläche</p>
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
    return _seite("Bestandsliste", css, "".join(teile), "Jede Firma beginnt auf einer neuen Seite.")


def _einraeumliste(rows) -> HTMLResponse:
    """Liste Regal für Regal (zum Einräumen bzw. Kontrollieren), oberstes Fach zuerst wie am Regal."""
    rows = sorted(rows, key=lambda r: (natuerlich(r["regal"]), -r["ebene"], r["spalte"], r["konzern"].lower(), r["name"].lower()))
    heute = datetime.datetime.now().strftime("%d.%m.%Y %H:%M")
    gruppen: dict = {}
    for r in rows:
        gruppen.setdefault(r["regal"], []).append(r)
    teile = []
    for regal, eintraege in gruppen.items():
        zeilen, letztes = [], None
        boden = eintraege[0]["art"] == "stellflaeche"
        for e in eintraege:
            fach = "Boden" if boden else f"F{e['ebene']}" + (f"-A{e['spalte']}" if e["faecher"] > 1 else "")
            neu = fach != letztes
            letztes = fach
            zeilen.append(
                f"<tr class='{'neu' if neu else ''}'><td class='ort'>{fach if neu else ''}</td>"
                f"<td><i style='background:{escape(e['farbe'])}'></i>{escape(e['konzern'])}</td>"
                f"<td>{escape(e['name'])}{'<div class=notiz>' + escape(e['was']) + '</div>' if e['was'] else ''}</td>"
                f"<td class='zahl'>{e['anzahl']}</td><td class='check'></td></tr>")
        konz = sorted({e["konzern"] for e in eintraege})
        teile.append(f"""
        <section>
          <h1>{'Stellfläche' if boden else 'Regal'} {escape(regal)}</h1>
          <p class="info">{', '.join(escape(k) for k in konz)} · {len(eintraege)} Posten · {sum(e['anzahl'] for e in eintraege)} Teile · Stand {heute}</p>
          <table>
            <thead><tr><th>Fach</th><th>Firma</th><th>Gerät</th><th>Anzahl</th><th>erledigt</th></tr></thead>
            <tbody>{''.join(zeilen)}</tbody>
          </table>
          <p class="fuss">{'Steht auf dem Boden.' if boden else 'Oberstes Fach zuerst (liegt oben auf dem Regal) – so wie man davor steht. Fach 1 = unten.'}</p>
        </section>""")
    css = """
      @page { size: A4; margin: 12mm; }
      section { padding: 20px 24px; page-break-after: always; }
      section:last-child { page-break-after: auto; }
      h1 { margin: 0; font-size: 34px; }
      .info { color: #475569; margin: 4px 0 12px; }
      table { width: 100%; border-collapse: collapse; font-size: 12px; }
      th { text-align: left; border-bottom: 2px solid #0f172a; padding: 5px; font-size: 10px; text-transform: uppercase; }
      td { border-bottom: 1px solid #e2e8f0; padding: 4px 5px; vertical-align: top; }
      tr.neu td { border-top: 2px solid #0f172a; }
      tr { page-break-inside: avoid; }
      td i { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 5px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .ort { font-weight: 900; font-size: 15px; width: 54px; }
      .zahl { text-align: right; font-weight: 700; width: 50px; }
      .check { width: 54px; }
      .check::after { content: ""; display: inline-block; width: 13px; height: 13px; border: 1.5px solid #0f172a; }
      .notiz { color: #475569; font-size: 10.5px; }
      .fuss { color: #64748b; font-size: 11px; }
      @media screen { section { max-width: 900px; margin: 0 auto; border-bottom: 2px dashed #cbd5e1; } }
    """
    return _seite("Einräumliste", css, "".join(teile) or "<section><h1>Keine Geräte</h1></section>",
                  "Ein Regal pro Seite – zum Einräumen und Kontrollieren.")


# ---------------------------------------------------------------- Verlauf

@router.get("/verlauf", response_class=HTMLResponse)
def verlauf_drucken(q: str = "", von: str = "", bis: str = "") -> HTMLResponse:
    from .verwaltung import verlauf_abfrage
    with db.verbindung() as con:
        zeilen = verlauf_abfrage(con, q, von, bis, grenze=None)

    def datum(z: str) -> str:
        d, _, t = (z or "").partition(" ")
        j, m, tag = (d.split("-") + ["", "", ""])[:3]
        return f"{tag}.{m}.{j} {t[:5]}"

    def tag(t: str) -> str:
        j, m, d = t.split("-")
        return f"{d}.{m}.{j}"

    filter_ = []
    if q.strip():
        filter_.append(f"Suche „{escape(q.strip())}“")
    if von or bis:
        filter_.append("Zeitraum " + (tag(von) if von else "Anfang") + " – " + (tag(bis) if bis else "heute"))
    heute = datetime.datetime.now().strftime("%d.%m.%Y %H:%M")
    rows = "".join(
        f"<tr><td class='nw'>{datum(z['zeit'])}</td><td><b>{escape(z['aktion'])}</b></td><td>{escape(z['geraet'])}</td>"
        f"<td>{escape(z['konzern'])}</td><td class='zahl'>{'' if z['anzahl'] is None else z['anzahl']}</td>"
        f"<td>{escape(z['von'])}{' → ' if z['von'] and z['nach'] else ''}{escape(z['nach'])}</td><td>{escape(z['person'])}</td></tr>"
        for z in zeilen)
    inhalt = f"""
    <section>
      <h1>Verlauf</h1>
      <p class="info">{len(zeilen)} Einträge · {' · '.join(filter_) or 'alle Einträge'} · Stand {heute}</p>
      <table>
        <thead><tr><th>Wann</th><th>Was</th><th>Gerät</th><th>Firma</th><th>Anz.</th><th>Von → Nach</th><th>Wer</th></tr></thead>
        <tbody>{rows or '<tr><td colspan=7>Keine Einträge.</td></tr>'}</tbody>
      </table>
    </section>"""
    css = """
      @page { size: A4 landscape; margin: 10mm; }
      section { padding: 18px 22px; }
      h1 { margin: 0; font-size: 24px; }
      .info { color: #52525b; margin: 4px 0 12px; font-size: 13px; }
      table { width: 100%; border-collapse: collapse; font-size: 11px; }
      th { text-align: left; border-bottom: 1.5px solid #18181b; padding: 4px 5px; font-size: 10px; text-transform: uppercase; letter-spacing: .04em; }
      td { border-bottom: 1px solid #e4e4e7; padding: 3px 5px; vertical-align: top; }
      tr { page-break-inside: avoid; }
      thead { display: table-header-group; }
      .nw { white-space: nowrap; }
      .zahl { text-align: right; }
      @media screen { section { max-width: 1200px; margin: 0 auto; } }
    """
    return _seite("Verlauf", css, inhalt, "Als PDF speichern: „Drucken“ → als Drucker „Als PDF speichern“ bzw. „Microsoft Print to PDF“ wählen.")


# ---------------------------------------------------------------- Regalschilder

@router.get("/regalschilder", response_class=HTMLResponse)
def regalschilder(regale: str = Query("alle")) -> HTMLResponse:
    ids = _ids(regale)
    with db.verbindung() as con:
        rows = sorted([dict(r) for r in con.execute("SELECT * FROM regal")], key=lambda r: natuerlich(r["name"]))
    if ids is not None:
        rows = [r for r in rows if r["id"] in ids]
    teile = []
    for r in rows:
        raster = "".join(
            "<div class='zeile'><b>F{e}</b>{faecher}</div>".format(
                e=e, faecher="".join(f"<span>{'A' + str(s) if r['faecher'] > 1 else 'Fach ' + str(e)}</span>"
                                     for s in range(1, r["faecher"] + 1)))
            for e in range(r["ebenen"], 0, -1))
        if r["art"] == "stellflaeche":
            teile.append(f"""
        <section>
          <div class="name">{escape(r['name'])}</div>
          <div class="beschr">{escape(r['beschreibung'])}</div>
          <div class="stell">Stellfläche</div>
        </section>""")
            continue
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
      .stell { font-size: 44px; font-weight: 700; border: 5px dashed #0f172a; padding: 14px 34px; }
      .plan { display: inline-flex; flex-direction: column; gap: 4px; border-bottom: 4px solid #0f172a; padding-bottom: 6px; }
      .zeile { display: flex; gap: 4px; align-items: center; }
      .zeile b { width: 40px; font-size: 16px; }
      .zeile span { min-width: 70px; border: 2px solid #0f172a; padding: 4px 8px; font-weight: 700; font-size: 15px; }
      .boden { font-size: 12px; color: #64748b; margin-top: 4px; }
      @media screen { section { border-bottom: 2px dashed #cbd5e1; } }
    """
    return _seite("Regalschilder", css, "".join(teile) or "<section>Keine Regale</section>",
                  "Ein Schild pro Seite, A4 quer. Gut sichtbar am Regal bzw. über der Stellfläche anbringen.")


# ---------------------------------------------------------------- Fachetiketten

@router.get("/fachetiketten", response_class=HTMLResponse)
def fachetiketten(regale: str = Query("alle"), format: str = Query("3x8"), start: int = Query(1, ge=1),
                  rahmen: bool = Query(False), qr: bool = Query(True)) -> HTMLResponse:
    fmt = ETIKETTEN.get(format)
    if not fmt:
        raise HTTPException(400, "Unbekanntes Etikettenformat.")
    ids = _ids(regale)
    with db.verbindung() as con:
        rows = con.execute(
            "SELECT r.id, r.name, r.art, r.faecher, f.id AS fach_id, f.ebene, f.spalte FROM fach f JOIN regal r ON r.id=f.regal_id"
            ).fetchall()
    rows = sorted(rows, key=lambda r: (natuerlich(r["name"]), -r["ebene"], r["spalte"]))
    if ids is not None:
        rows = [r for r in rows if r["id"] in ids]

    pro_bogen = fmt["sp"] * fmt["ze"]
    etiketten = [None] * (min(start, pro_bogen) - 1)  # schon verbrauchte Etiketten überspringen
    for r in rows:
        teil = ("Stellfläche" if r["art"] == "stellflaeche" else
                f"Fach {r['ebene']}" + (f" · Abschnitt {r['spalte']}" if r["faecher"] > 1 else ""))
        text = (f"<div class='txt'><div class='r'>{escape(r['name'])}</div><div class='t'>{teil}</div>"
                f"<div class='c'>{escape(db.platz_kurz(r['art'], r['name'], r['ebene'], r['spalte'], r['faecher']))}</div></div>")
        etiketten.append((f"<div class='qr'>{_qr_svg(fach_qr_inhalt(r['fach_id']))}</div>" if qr else "") + text)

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
      .e {{ display: flex; flex-direction: row; gap: 3mm; padding: 0 3mm; align-items: center; justify-content: center; text-align: center;
           {'outline: 1px dashed #94a3b8; outline-offset: -1px;' if rahmen else ''} }}
      .qr {{ width: {h * 0.72:.1f}mm; height: {h * 0.72:.1f}mm; flex: none; }}
      .qr svg {{ width: 100%; height: 100%; display: block; }}
      .txt {{ display: flex; flex-direction: column; align-items: center; }}
      .r {{ font-size: {min(h * (0.7 if qr else 0.95), 40):.0f}pt; font-weight: 900; line-height: 1; }}
      .t {{ font-size: {min(h * 0.38, 15):.0f}pt; font-weight: 700; margin-top: 1.5mm; }}
      .c {{ font-size: 7pt; color: #475569; margin-top: 1mm; letter-spacing: .05em; }}
      @media screen {{ body {{ background: #e2e8f0; }} .bogen {{ background: #fff; margin: 16px auto; box-shadow: 0 4px 20px rgb(0 0 0 / .15); }}
                       .e {{ outline: 1px dashed #cbd5e1; outline-offset: -1px; }} }}
    """
    anzahl = len(etiketten) - (min(start, pro_bogen) - 1)
    return _seite("Fachetiketten", css, "".join(boegen),
                  f"{anzahl} Etiketten · {fmt['name']} · Beim Drucken „Tatsächliche Größe / 100 %“ wählen, Ränder: keine."
                  + (" QR-Code: mit dem Barcode-Scanner (oder im WLAN-Modus mit der iPad-Kamera) scannen → das Fach öffnet sich." if qr else ""))


@router.get("/formate")
def formate() -> dict:
    return {k: v["name"] for k, v in ETIKETTEN.items()}


@router.get("/geraet/{gid}", response_class=HTMLResponse)
def geraet_etikett(gid: int, anzahl: int = Query(1, ge=1, le=100)) -> HTMLResponse:
    """Etikett für ein einzelnes Gerät (70 × 36 mm, passt für Etikettendrucker; auf A4 oben links)."""
    from .artikel import codes_liste
    with db.verbindung() as con:
        g = con.execute(
            "SELECT g.name, g.fach_id, k.name AS konzern, COALESCE(a.codes,'') AS codes FROM geraet g "
            "JOIN konzern k ON k.id=g.konzern_id LEFT JOIN artikel a ON a.konzern_id=g.konzern_id AND a.name=g.name "
            "WHERE g.id=?", (gid,)).fetchone()
        if not g:
            raise HTTPException(404, "Gerät nicht gefunden.")
        from .verwaltung import fach_kurz
        platz = fach_kurz(con, g["fach_id"])
    codes = codes_liste(g["codes"])
    inhalt = codes[0] if codes else g["name"]  # Scanner findet das Gerät über Code oder genauen Namen
    etikett = (f"<div class='e'><div class='qr'>{_qr_svg(inhalt)}</div><div class='txt'>"
               f"<div class='n'>{escape(g['name'])}</div><div class='k'>{escape(g['konzern'])}</div>"
               f"<div class='p'>Platz {escape(platz)}</div></div></div>")
    css = """
      @page { size: 70mm 36mm; margin: 0; }
      .e { width: 70mm; height: 36mm; box-sizing: border-box; padding: 3mm; display: flex; gap: 3mm; align-items: center;
           page-break-after: always; overflow: hidden; }
      .e:last-child { page-break-after: auto; }
      .qr { width: 26mm; height: 26mm; flex: none; } .qr svg { width: 100%; height: 100%; display: block; }
      .txt { display: flex; flex-direction: column; gap: 1.2mm; min-width: 0; }
      .n { font-size: 10pt; font-weight: 800; line-height: 1.15; max-height: 3.5em; overflow: hidden; }
      .k { font-size: 8pt; color: #334155; } .p { font-size: 9pt; font-weight: 700; }
      @media screen { body { background: #e2e8f0; } .e { background: #fff; margin: 16px auto; box-shadow: 0 4px 20px rgb(0 0 0 / .15); } }
    """
    return _seite(f"Etikett {g['name']}", css, etikett * anzahl,
                  "Etikett 70 × 36 mm · Beim Drucken „Tatsächliche Größe / 100 %“ wählen. Der QR-Code enthält den Artikelcode "
                  "(oder den Gerätenamen) – mit dem Scanner gescannt öffnet sich das Gerät.")
