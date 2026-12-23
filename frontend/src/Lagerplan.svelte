<script>
  // Lagerplan-Editor: Raum, Regale und Raumelemente (Türen, Fenster, Hindernisse) im Grundriss anordnen.
  // - Mehrfachauswahl: Umschalt/Strg + Klick oder einen Rahmen auf freier Fläche ziehen
  // - Gruppen verschieben, kopieren, drehen, ausrichten, löschen und gemeinsam bearbeiten
  // - Änderungen werden automatisch gespeichert, Strg+Z macht sie rückgängig
  import { onMount } from 'svelte';
  import Lager3D from './Lager3D.svelte';
  import { istStell } from './fachlage.js';
  import { api, aktion, melden, bestaetigen, geaendert, ui } from './zustand.svelte.js';
  import { reihenfolgeAbEingang } from './nummerierung.js';
  import { TYPEN, WAND_TYPEN, FREI_TYPEN, computerVon, istWand, elementName, wandPunkt, wandLaenge, scharnierAmAnfang, schwenkRichtung } from './elementtypen.js';

  const RASTER = 10;   // cm – Raster beim Verschieben
  const MAGNET = 15;   // cm – so nah rastet etwas an Wand oder Nachbarkante ein
  const RAND = 70;     // Platz um den Raum für Lineal und Beschriftung
  const WAENDE = ['hinten', 'links', 'rechts', 'vorne'];

  let raum = $state({ breite: 800, tiefe: 600, start_tuer: null });
  let regale = $state([]);
  let elemente = $state([]);
  let auswahlListe = $state([]);        // [{ art: 'regal' | 'element', id }] – zuletzt gewählt steht hinten
  let status = $state('');              // '', 'speichert', 'ok', 'fehler'
  // Rückgängig-Schritte: { schritte: [{ art, id, daten }] } · { namen: { id: alterName } } · { papierkorb: { regale, elemente } }
  let rueckgaengigListe = $state([]);
  let fuehrung = $state(null);          // Hilfslinien beim Einrasten { x, y }
  let rahmen = $state(null);            // Auswahlrahmen { x0, y0, x1, y1, dazu }
  let zeige3d = $state(true);
  let geladen = $state(false);
  let menueOffen = $state(false);
  let mehrfach = $state(false);         // Mehrfachauswahl per Antippen (Tablet, ohne Umschalttaste)
  let zieh = null;                      // laufender Ziehvorgang (bewusst ohne $state)
  let ziehtGerade = $state(false);
  let svg;
  const gespeichert = {};               // 'regal:3' -> zuletzt gespeicherter Stand (JSON)
  const timer = {};
  let raumGespeichert = '';

  const schluessel = (art, id) => `${art}:${id}`;

  // ------------------------------------------------------------ Auswahl

  let auswahl = $derived(auswahlListe.at(-1) ?? null);
  let gewaehlt = $derived(objekt(auswahl));
  let gewaehltArt = $derived(auswahl?.art ?? null);
  let gruppe = $derived(auswahlListe.map((a) => ({ ...a, o: objekt(a) })).filter((a) => a.o));
  let gruppenModus = $derived(gruppe.length > 1);
  let auswahlSchluessel = $derived(new Set(auswahlListe.map((a) => schluessel(a.art, a.id))));

  function waehlen(art, id) { auswahlListe = [{ art, id }]; }
  function keineAuswahl() { auswahlListe = []; }
  function umschalten(art, id) {
    const k = schluessel(art, id);
    auswahlListe = auswahlSchluessel.has(k)
      ? auswahlListe.filter((a) => schluessel(a.art, a.id) !== k)
      : [...auswahlListe, { art, id }];
  }
  const istGewaehlt = (art, o) => auswahlSchluessel.has(schluessel(art, o.id));

  // ------------------------------------------------------------ Laden & Speichern

  async function laden() {
    const d = await api('/api/regale');
    raum = d.raum;
    regale = d.regale;
    elemente = d.elemente ?? [];
    for (const r of regale) gespeichert[schluessel('regal', r.id)] = JSON.stringify(daten('regal', r));
    for (const e of elemente) gespeichert[schluessel('element', e.id)] = JSON.stringify(daten('element', e));
    raumGespeichert = JSON.stringify(raumDaten());
    auswahlListe = auswahlListe.filter((a) => objekt(a));
    geladen = true;
  }
  onMount(laden);

  function objekt(a) {
    if (!a) return null;
    return (a.art === 'regal' ? regale : elemente).find((o) => o.id === a.id) ?? null;
  }

  function daten(art, o) {
    const gemeinsam = {
      x: Number(o.x), y: Number(o.y), breite: Number(o.breite), tiefe: Number(o.tiefe),
      hoehe: Number(o.hoehe), drehung: Number(o.drehung),
    };
    if (art === 'regal') {
      return { name: String(o.name ?? '').trim(), beschreibung: o.beschreibung ?? '', ...gemeinsam,
        ebenen: Number(o.ebenen), faecher: Number(o.faecher), zugang: o.zugang ?? 'vorne', art: o.art ?? 'regal' };
    }
    return { typ: o.typ, bezeichnung: String(o.bezeichnung ?? '').trim(), wand: o.wand ?? '', pos: Number(o.pos), ...gemeinsam,
      anschlag: o.anschlag ?? 'links', oeffnet: o.oeffnet ?? 'innen' };
  }

  function anzeigeName(art, o) {
    return art === 'regal' ? `${istStell(o) ? 'Stellfläche' : 'Regal'} ${o.name}` : elementName(o);
  }

  function gueltig(art, d) {
    if (art === 'regal') {
      if (!d.name) return 'Bitte einen Namen eingeben.';
      if (!(d.breite >= 20 && d.tiefe >= 10 && d.hoehe >= 20)) return 'Breite mind. 20 cm, Tiefe mind. 10 cm, Höhe mind. 20 cm.';
      if (!(d.ebenen >= 1 && d.ebenen <= 20 && d.faecher >= 1 && d.faecher <= 20)) return 'Fächer und Abschnitte: 1 bis 20.';
    } else if (!(d.breite >= 10 && d.tiefe >= 5 && d.hoehe >= 5)) {
      return 'Bitte sinnvolle Maße eingeben.';
    }
    return '';
  }

  const url = (art, id) => (art === 'regal' ? `/api/admin/regale/${id}` : `/api/admin/elemente/${id}`);

  function spaeterSpeichern(art, o, verzoegerung = 600) {
    const k = schluessel(art, o.id);
    clearTimeout(timer[k]);
    status = 'speichert';
    timer[k] = setTimeout(() => speichern(art, o), verzoegerung);
  }

  /** Speichert ein Objekt. Gibt den vorherigen Stand zurück (für Rückgängig) oder null. */
  async function speichern(art, o, mitRueckgaengig = true, text = 'Änderung') {
    const k = schluessel(art, o.id);
    clearTimeout(timer[k]);
    if (!(art === 'element' && istWand(o))) { // nichts darf außerhalb des Raums landen (wäre dort unsichtbar)
      const m = masse(o);
      o.x = begrenzen(Number(o.x) || 0, raum.breite - m.w);
      o.y = begrenzen(Number(o.y) || 0, raum.tiefe - m.h);
    }
    const d = daten(art, o);
    const jetzt = JSON.stringify(d);
    const vorher = gespeichert[k];
    if (jetzt === vorher) { status = 'ok'; return null; }
    const fehler = gueltig(art, d);
    if (fehler) { status = 'fehler'; melden(fehler, 'fehler'); return null; }
    status = 'speichert';
    try {
      try {
        await api(url(art, o.id), { method: 'PUT', body: d });
      } catch (e) {
        if (e.code === 'name_vergeben' && art === 'regal') return await namenTauschen(o, d, e.daten, vorher);
        // Fallen beim Verkleinern belegte Fächer weg? Dann nachfragen.
        if (e.code !== 'belegt' || art !== 'regal') throw e;
        const ok = await bestaetigen(`${e.message}\n\nSollen diese Geräte ins nächstgelegene verbleibende Fach von ${d.name} umgelagert werden?`,
          'Ja, umlagern', false);
        if (!ok) throw new Error('Nicht geändert.');
        const r = await api(`${url(art, o.id)}?umlagern=true`, { method: 'PUT', body: d });
        melden(`${r.umgelagert} Lagerplätze umgelagert.`);
      }
      gespeichert[k] = jetzt;
      if (mitRueckgaengig && vorher) {
        rueckgaengigListe = [...rueckgaengigListe.slice(-49), { schritte: [{ art, id: o.id, daten: JSON.parse(vorher) }], text: `${text}: ${anzeigeName(art, o)}` }];
      }
      status = 'ok';
      const alt = JSON.parse(vorher || '{}');
      if (art === 'regal' && (alt.ebenen !== d.ebenen || alt.faecher !== d.faecher)) await laden(); // Fächer neu einlesen
      geaendert();
      return vorher ? { art, id: o.id, daten: JSON.parse(vorher) } : null;
    } catch (e) {
      if (e.message !== 'Nicht geändert.') melden(e.message, 'fehler');
      if (vorher) Object.assign(o, JSON.parse(vorher));
      status = 'fehler';
      return null;
    }
  }

  /** Neuer Name gehört schon einem anderen Regal: nachfragen und die beiden Namen tauschen. */
  async function namenTauschen(o, d, info, vorher) {
    const k = schluessel('regal', o.id);
    const alt = info?.alter_name ?? JSON.parse(vorher || '{}').name;
    const anderer = info?.anderes_name ?? d.name;
    const ok = await bestaetigen(
      `Den Namen „${anderer}“ hat schon ein anderes Regal.\n\nSollen die beiden Regale ihre Namen tauschen?\n` +
      `• dieses Regal heißt dann „${anderer}“\n• das bisherige Regal „${anderer}“ heißt dann „${alt}“\n\n` +
      'Die Geräte bleiben, wo sie sind. Gedruckte Regalschilder und Etiketten sollten danach neu gedruckt werden.',
      'Ja, Namen tauschen', false);
    if (!ok) {
      if (vorher) Object.assign(o, JSON.parse(vorher));
      status = 'ok';
      return null;
    }
    try {
      const r = await api(`${url('regal', o.id)}?tauschen=true`, { method: 'PUT', body: { ...d, name: anderer } });
      o.name = anderer;
      gespeichert[k] = JSON.stringify(daten('regal', o));
      const anders = regale.find((x) => x.id === r.getauscht?.id);
      if (anders) {
        anders.name = r.getauscht.name;
        gespeichert[schluessel('regal', anders.id)] = JSON.stringify(daten('regal', anders));
      }
      if (r.getauscht) {
        rueckgaengigListe = [...rueckgaengigListe.slice(-49),
          { namen: { [o.id]: alt, [r.getauscht.id]: anderer }, text: `Namen getauscht: ${alt} ↔ ${anderer}` }];
      }
      status = 'ok';
      geaendert();
      melden(`Namen getauscht: Dieses Regal heißt jetzt ${anderer}, das andere ${alt}.`);
      return null;
    } catch (e) {
      melden(e.message, 'fehler');
      if (vorher) Object.assign(o, JSON.parse(vorher));
      status = 'fehler';
      return null;
    }
  }

  /** Mehrere Regale auf einmal umbenennen (Nummerieren, Rückgängig von Tausch/Nummerieren). */
  async function namenSetzen(namen) {
    const r = await api('/api/admin/regale/namen', { method: 'POST', body: { namen } });
    for (const [id, name] of Object.entries(namen)) {
      const o = regale.find((x) => x.id === Number(id));
      if (o) { o.name = name; gespeichert[schluessel('regal', o.id)] = JSON.stringify(daten('regal', o)); }
    }
    geaendert();
    return r.alt;
  }

  /** Mehrere Objekte speichern, ein gemeinsamer Rückgängig-Schritt. */
  async function gruppeSpeichern(eintraege, text) {
    const schritte = [];
    for (const { art, o } of eintraege) {
      const s = await speichern(art, o, false);
      if (s) schritte.push(s);
    }
    if (schritte.length) rueckgaengigListe = [...rueckgaengigListe.slice(-49), { schritte, text }];
  }

  async function rueckgaengig() {
    const schritt = rueckgaengigListe.at(-1);
    if (!schritt) return;
    rueckgaengigListe = rueckgaengigListe.slice(0, -1);
    if (schritt.namen) {
      try {
        await namenSetzen(schritt.namen);
        auswahlListe = Object.keys(schritt.namen).map((id) => ({ art: 'regal', id: Number(id) }));
        melden(`Rückgängig – ${schritt.text}`);
      } catch (e) { melden(e.message, 'fehler'); rueckgaengigListe = [...rueckgaengigListe, schritt]; }
      return;
    }
    if (schritt.papierkorb) {
      try {
        const r = await api('/api/admin/wiederherstellen', { method: 'POST', body: schritt.papierkorb });
        geaendert();
        await laden();
        auswahlListe = [...r.regale.map((id) => ({ art: 'regal', id })), ...r.elemente.map((id) => ({ art: 'element', id }))];
        melden(`Rückgängig – ${schritt.text} (wieder da)`);
      } catch (e) { melden(e.message, 'fehler'); rueckgaengigListe = [...rueckgaengigListe, schritt]; }
      return;
    }
    const eintraege = [];
    for (const s of schritt.schritte ?? []) {
      const o = objekt(s);
      if (!o) continue;
      Object.assign(o, s.daten);
      eintraege.push({ art: s.art, o });
    }
    auswahlListe = schritt.schritte.map((s) => ({ art: s.art, id: s.id }));
    for (const { art, o } of eintraege) await speichern(art, o, false);
    melden(`Rückgängig – ${schritt.text}`);
  }

  // ------------------------------------------------------------ Geometrie

  function masse(o) {
    const quer = Number(o.drehung) === 90 || Number(o.drehung) === 270;
    return { w: Number(quer ? o.tiefe : o.breite) || 0, h: Number(quer ? o.breite : o.tiefe) || 0 };
  }
  const runden = (v) => Math.round(v / RASTER) * RASTER;
  const begrenzen = (v, max) => Math.min(Math.max(0, v), Math.max(0, max));

  // Alles, was frei im Raum steht (Regale + Hindernisse), als Rechtecke
  let bloecke = $derived([
    ...regale.map((r) => ({ art: 'regal', o: r })),
    ...elemente.filter((e) => !istWand(e)).map((e) => ({ art: 'element', o: e })),
  ]);

  function rechteck(o) {
    const m = masse(o);
    return { x: Number(o.x), y: Number(o.y), w: m.w, h: m.h };
  }
  function schneiden(a, b) {
    return a.x < b.x + b.w - 0.5 && b.x < a.x + a.w - 0.5 && a.y < b.y + b.h - 0.5 && b.y < a.y + a.h - 0.5;
  }
  function huelle(liste) {
    const r = liste.map((o) => rechteck(o));
    const x = Math.min(...r.map((q) => q.x)), y = Math.min(...r.map((q) => q.y));
    return { x, y, w: Math.max(...r.map((q) => q.x + q.w)) - x, h: Math.max(...r.map((q) => q.y + q.h)) - y };
  }

  function tuerBereich(e) {
    const b = Number(e.breite), tiefe = schwenkRichtung(e) > 0 ? Math.min(b, 100) : 60;
    const [x1, y1] = wandPunkt(e.wand, Number(e.pos), 0, raum.breite, raum.tiefe);
    const [x2, y2] = wandPunkt(e.wand, Number(e.pos) + b, tiefe, raum.breite, raum.tiefe);
    return { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) };
  }

  // Unter Werkbänken und Tischen darf ein Regal stehen (kein Hinweis „Überschneidet sich“).
  const UNTERFAHRBAR = new Set(['werkbank', 'tisch']);
  function darunterErlaubt(a, b) {
    const unten = (x, y) => x.art === 'regal' && y.art === 'element' && UNTERFAHRBAR.has(y.o.typ);
    // Der Computer steht oft auf einem Tisch, einer Werkbank oder in einem Regal
    if ([a, b].some((x) => x.art === 'element' && x.o.typ === 'computer')) return [a, b].some((x) => x.art === 'regal' || UNTERFAHRBAR.has(x.o.typ) || x.o.typ === 'regal_eigen');
    return unten(a, b) || unten(b, a);
  }

  let probleme = $derived.by(() => {
    const p = new Map();
    const add = (k, t) => p.set(k, [...(p.get(k) ?? []), t]);
    for (let i = 0; i < bloecke.length; i++) {
      for (let j = i + 1; j < bloecke.length; j++) {
        const a = bloecke[i], b = bloecke[j];
        if (schneiden(rechteck(a.o), rechteck(b.o)) && !darunterErlaubt(a, b)) {
          add(schluessel(a.art, a.o.id), `Überschneidet sich mit ${anzeigeName(b.art, b.o)}.`);
          add(schluessel(b.art, b.o.id), `Überschneidet sich mit ${anzeigeName(a.art, a.o)}.`);
        }
      }
    }
    for (const t of elemente.filter((e) => e.typ === 'tuer')) {
      const bereich = tuerBereich(t);
      for (const b of bloecke) {
        if (schneiden(bereich, rechteck(b.o))) {
          add(schluessel('element', t.id), `Wird von ${anzeigeName(b.art, b.o)} zugestellt.`);
          add(schluessel(b.art, b.o.id), `Steht vor der Tür „${elementName(t)}“.`);
        }
      }
    }
    return p;
  });

  /** Position einrasten: an Wände und Kanten anderer Blöcke (Magnet), sonst ans 10-cm-Raster. */
  function einrasten(o, x, y, ignorieren) {
    const { w, h } = masse(o);
    const kx = [[0, null], [raum.breite - w, null]];
    const ky = [[0, null], [raum.tiefe - h, null]];
    for (const b of bloecke) {
      if (ignorieren.has(schluessel(b.art, b.o.id))) continue;
      const r = rechteck(b.o);
      kx.push([r.x, r.x], [r.x + r.w, r.x + r.w], [r.x - w, r.x], [r.x + r.w - w, r.x + r.w]);
      ky.push([r.y, r.y], [r.y + r.h, r.y + r.h], [r.y - h, r.y], [r.y + r.h - h, r.y + r.h]);
    }
    const naechster = (wert, kandidaten) => {
      let best = null;
      for (const [ziel, linie] of kandidaten) {
        const abstand = Math.abs(wert - ziel);
        if (abstand <= MAGNET && (!best || abstand < best.abstand)) best = { ziel, linie, abstand };
      }
      return best;
    };
    const bx = naechster(x, kx), by = naechster(y, ky);
    return { x: bx ? bx.ziel : runden(x), y: by ? by.ziel : runden(y), fx: bx?.linie ?? null, fy: by?.linie ?? null };
  }

  function anWand(e, x, y) {
    const abstaende = { hinten: y, vorne: raum.tiefe - y, links: x, rechts: raum.breite - x };
    const wand = Object.entries(abstaende).sort((a, b) => a[1] - b[1])[0][0];
    const u = wand === 'vorne' || wand === 'hinten' ? x : y;
    const pos = begrenzen(runden(u - Number(e.breite) / 2), wandLaenge(wand, raum) - Number(e.breite));
    return { wand, pos };
  }

  function punkt(ev) {
    const p = svg.createSVGPoint();
    p.x = ev.clientX; p.y = ev.clientY;
    return p.matrixTransform(svg.getScreenCTM().inverse());
  }

  // Bewegliche Teile der Auswahl (Türen/Fenster bewegen sich in Gruppen nicht mit)
  let beweglich = $derived(gruppe.filter((g) => !(g.art === 'element' && istWand(g.o))));

  // ------------------------------------------------------------ Maus

  function ziehStart(ev, art, o) {
    if (ev.button !== 0) return;
    ev.preventDefault();
    ev.stopPropagation();
    menueOffen = false;
    if (ev.shiftKey || ev.ctrlKey || ev.metaKey || mehrfach) { umschalten(art, o.id); return; }
    const inGruppe = gruppenModus && istGewaehlt(art, o);
    if (!inGruppe) waehlen(art, o.id);
    const p = punkt(ev);
    const mit = inGruppe && !(art === 'element' && istWand(o))
      ? beweglich.map((g) => ({ art: g.art, o: g.o, x: Number(g.o.x), y: Number(g.o.y) }))
      : [{ art, o, x: Number(o.x), y: Number(o.y) }];
    zieh = { art, o, dx: p.x - o.x, dy: p.y - o.y, mit, start: JSON.stringify(mit.map((m) => daten(m.art, m.o))), wandStart: JSON.stringify(daten(art, o)) };
    ziehtGerade = true;
    svg.setPointerCapture(ev.pointerId);
  }

  function ziehen(ev) {
    if (rahmen) {
      const p = punkt(ev);
      rahmen.x1 = p.x; rahmen.y1 = p.y;
      return;
    }
    if (!zieh) return;
    const p = punkt(ev);
    const { art, o } = zieh;
    if (art === 'element' && istWand(o)) {
      const z = anWand(o, p.x, p.y);
      o.wand = z.wand;
      o.pos = z.pos;
      return;
    }
    const ignorieren = new Set(zieh.mit.map((m) => schluessel(m.art, m.o.id)));
    const z = einrasten(o, p.x - zieh.dx, p.y - zieh.dy, ignorieren);
    const start = zieh.mit.find((m) => m.o === o);
    let dx = z.x - start.x, dy = z.y - start.y;
    // Die ganze Gruppe muss im Raum bleiben
    const h = huelle(zieh.mit.map((m) => ({ ...m.o, x: m.x, y: m.y })));
    dx = Math.min(Math.max(dx, -h.x), raum.breite - (h.x + h.w));
    dy = Math.min(Math.max(dy, -h.y), raum.tiefe - (h.y + h.h));
    for (const m of zieh.mit) { m.o.x = m.x + dx; m.o.y = m.y + dy; }
    fuehrung = { x: z.fx, y: z.fy };
  }

  function ziehEnde() {
    if (rahmen) { rahmenEnde(); return; }
    if (!zieh) return;
    const { art, o, mit, start, wandStart } = zieh;
    zieh = null;
    ziehtGerade = false;
    fuehrung = null;
    if (art === 'element' && istWand(o)) {
      if (JSON.stringify(daten(art, o)) !== wandStart) speichern(art, o, true, 'Verschieben');
      return;
    }
    if (JSON.stringify(mit.map((m) => daten(m.art, m.o))) === start) return;
    if (mit.length === 1) speichern(art, o, true, 'Verschieben');
    else gruppeSpeichern(mit, `Gruppe verschoben (${mit.length})`);
  }

  function bodenDruck(ev) {
    if (ev.button !== 0) return;
    menueOffen = false;
    const p = punkt(ev);
    rahmen = { x0: p.x, y0: p.y, x1: p.x, y1: p.y, dazu: ev.shiftKey || ev.ctrlKey || ev.metaKey || mehrfach };
    svg.setPointerCapture(ev.pointerId);
  }

  function rahmenEnde() {
    const r = rahmen;
    rahmen = null;
    const x = Math.min(r.x0, r.x1), y = Math.min(r.y0, r.y1), w = Math.abs(r.x1 - r.x0), h = Math.abs(r.y1 - r.y0);
    if (w < 8 && h < 8) { if (!r.dazu) keineAuswahl(); return; } // einfacher Klick ins Leere
    const treffer = bloecke.filter((b) => schneiden({ x, y, w, h }, rechteck(b.o))).map((b) => ({ art: b.art, id: b.o.id }));
    const neu = r.dazu ? [...auswahlListe] : [];
    for (const t of treffer) if (!neu.some((a) => a.art === t.art && a.id === t.id)) neu.push(t);
    auswahlListe = neu;
  }

  let rahmenRechteck = $derived(rahmen ? {
    x: Math.min(rahmen.x0, rahmen.x1), y: Math.min(rahmen.y0, rahmen.y1),
    w: Math.abs(rahmen.x1 - rahmen.x0), h: Math.abs(rahmen.y1 - rahmen.y0),
  } : null);

  // ------------------------------------------------------------ Einzel-Aktionen

  function drehungSetzen(art, o, grad) {
    const alt = masse(o);
    const cx = o.x + alt.w / 2, cy = o.y + alt.h / 2;
    o.drehung = ((grad % 360) + 360) % 360;
    const neu = masse(o);
    o.x = begrenzen(runden(cx - neu.w / 2), raum.breite - neu.w);
    o.y = begrenzen(runden(cy - neu.h / 2), raum.tiefe - neu.h);
    speichern(art, o, true, 'Drehen');
  }

  function naechsterName(name, vergeben) {
    const m = String(name).match(/^(.*?)(\d+)$/);
    const belegt = (n) => vergeben.has(n.toLowerCase());
    let neu;
    if (m) {
      let n = Number(m[2]) + 1;
      while (belegt(`${m[1]}${n}`)) n++;
      neu = `${m[1]}${n}`;
    } else {
      let n = 2;
      while (belegt(`${name}-${n}`)) n++;
      neu = `${name}-${n}`.slice(0, 20);
    }
    vergeben.add(neu.toLowerCase());
    return neu;
  }
  const regalNamen = () => new Set(regale.map((r) => r.name.toLowerCase()));

  function freierPlatz(w, h, bevorzugt = []) {
    const frei = (x, y) => x >= 0 && y >= 0 && x + w <= raum.breite && y + h <= raum.tiefe &&
      bloecke.every((b) => !schneiden({ x, y, w, h }, rechteck(b.o)));
    for (const [x, y] of bevorzugt) if (frei(x, y)) return { x, y };
    for (let y = 0; y + h <= raum.tiefe; y += 10)
      for (let x = 0; x + w <= raum.breite; x += 10)
        if (frei(x, y)) return { x, y };
    return { x: 0, y: 0 };
  }

  function freieWandstelle(breite, bevorzugt = null) {
    const wandFrei = (wand, pos) => pos >= 0 && pos + breite <= wandLaenge(wand, raum) &&
      elemente.filter((e) => istWand(e) && e.wand === wand)
        .every((e) => pos + breite <= Number(e.pos) || pos >= Number(e.pos) + Number(e.breite));
    if (bevorzugt && wandFrei(bevorzugt.wand, bevorzugt.pos)) return bevorzugt;
    for (const wand of ['vorne', 'hinten', 'links', 'rechts'])
      for (let pos = 20; pos + breite <= wandLaenge(wand, raum); pos += 10)
        if (wandFrei(wand, pos)) return { wand, pos };
    return { wand: 'vorne', pos: 0 };
  }

  async function regalAnlegen(vorlage) {
    const r = await aktion('/api/admin/regale', { method: 'POST', body: vorlage });
    if (!r) return;
    geaendert();
    await laden();
    waehlen('regal', r.id);
    melden(istStell(vorlage) ? `Stellfläche ${vorlage.name} angelegt – jetzt an die richtige Stelle ziehen und rechts die Größe eintragen.` : `Regal ${vorlage.name} angelegt.`);
  }

  async function elementAnlegen(vorlage) {
    const r = await aktion('/api/admin/elemente', { method: 'POST', body: vorlage });
    if (!r) return;
    geaendert();
    await laden();
    waehlen('element', r.id);
    melden(`${elementName(vorlage)} angelegt – jetzt an die richtige Stelle ziehen.`);
  }

  function neuesRegal() {
    let n = 1;
    while (regale.some((r) => r.name.toLowerCase() === `r${n}`)) n++;
    regalAnlegen({ name: `R${n}`, beschreibung: '', breite: 100, tiefe: 50, hoehe: 200, drehung: 0, ebenen: 4, faecher: 1, zugang: 'vorne', ...freierPlatz(100, 50) });
  }

  function neueStellflaeche() {
    let n = 1;
    while (regale.some((r) => r.name.toLowerCase() === `s${n}`)) n++;
    regalAnlegen({ name: `S${n}`, beschreibung: '', breite: 120, tiefe: 80, hoehe: 120, drehung: 0, ebenen: 1, faecher: 1, zugang: 'beidseitig', art: 'stellflaeche', ...freierPlatz(120, 80) });
  }

  let computer = $derived(computerVon(elemente));
  const HINDERNISSE = FREI_TYPEN.filter((t) => t !== 'computer');

  function neuesElement(typ) {
    menueOffen = false;
    if (typ === 'computer' && computer) { // es gibt nur einen Startpunkt
      waehlen('element', computer.id);
      return melden('Der Startpunkt ist schon eingezeichnet – er ist jetzt ausgewählt.');
    }
    const t = TYPEN[typ];
    const basis = { typ, bezeichnung: t.name, breite: t.breite, tiefe: t.tiefe, hoehe: t.hoehe, drehung: 0, x: 0, y: 0, wand: '', pos: 0, anschlag: 'links', oeffnet: 'innen' };
    if (t.wand) elementAnlegen({ ...basis, ...freieWandstelle(t.breite) });
    else elementAnlegen({ ...basis, ...freierPlatz(t.breite, t.tiefe) });
  }

  // ------------------------------------------------------------ Kopieren (einzeln und Gruppe)

  /** Freien Versatz für eine ganze Gruppe finden: zuerst darunter (mit Gang), dann daneben. */
  function gruppenVersatz(liste) {
    const h = huelle(liste);
    const passt = (dx, dy) => liste.every((o) => {
      const r = rechteck(o);
      const q = { x: r.x + dx, y: r.y + dy, w: r.w, h: r.h };
      return q.x >= 0 && q.y >= 0 && q.x + q.w <= raum.breite && q.y + q.h <= raum.tiefe &&
        bloecke.every((b) => !schneiden(q, rechteck(b.o)));
    });
    const versuche = [[0, h.h + 100], [h.w + 20, 0], [0, -(h.h + 100)], [-(h.w + 20), 0], [0, h.h], [h.w, 0], [0, -h.h], [-h.w, 0]];
    for (const [dx, dy] of versuche) if (passt(dx, dy)) return { dx, dy };
    for (let dy = -h.y; dy <= raum.tiefe - h.y - h.h; dy += 10)
      for (let dx = -h.x; dx <= raum.breite - h.x - h.w; dx += 10)
        if (passt(dx, dy)) return { dx, dy };
    return null;
  }

  async function kopieren() {
    if (!gruppe.length) return;
    const wandTeile = gruppe.filter((g) => g.art === 'element' && istWand(g.o));
    const frei = gruppe.filter((g) => !(g.art === 'element' && istWand(g.o)));
    const neu = [];
    const namen = regalNamen();
    if (frei.length) {
      const v = gruppenVersatz(frei.map((g) => g.o));
      if (!v) return melden('Im Raum ist kein Platz für die Kopie. Bitte erst Platz schaffen oder den Raum vergrößern.', 'fehler');
      for (const g of frei) {
        const d = daten(g.art, g.o);
        const vorlage = { ...d, x: d.x + v.dx, y: d.y + v.dy };
        if (g.art === 'regal') vorlage.name = naechsterName(d.name, namen);
        const r = await aktion(g.art === 'regal' ? '/api/admin/regale' : '/api/admin/elemente', { method: 'POST', body: vorlage });
        if (r) neu.push({ art: g.art, id: r.id });
      }
    }
    for (const g of wandTeile) {
      const d = daten('element', g.o);
      const stelle = freieWandstelle(d.breite, { wand: d.wand, pos: d.pos + d.breite + 30 });
      const r = await aktion('/api/admin/elemente', { method: 'POST', body: { ...d, ...stelle } });
      if (r) neu.push({ art: 'element', id: r.id });
    }
    if (!neu.length) return;
    geaendert();
    await laden();
    auswahlListe = neu;
    melden(neu.length === 1 ? 'Kopie angelegt.' : `${neu.length} Teile kopiert – die Kopie ist ausgewählt und kann direkt verschoben werden.`);
  }

  // ------------------------------------------------------------ Löschen (einzeln und Gruppe)

  async function loeschen() {
    if (!gruppe.length) return;
    const regaleDrin = gruppe.filter((g) => g.art === 'regal');
    const stueck = regaleDrin.reduce((s, g) => s + belegung(g.o), 0);
    const namen = gruppe.length === 1 ? anzeigeName(gruppe[0].art, gruppe[0].o) : `${gruppe.length} ausgewählte Teile`;
    const text = stueck
      ? `${namen} löschen?\n\nDarin liegen noch ${stueck} Geräte – sie werden mitgelöscht. Vorher wird automatisch eine Sicherung angelegt (unter „Excel & Backup“ wiederherstellbar).`
      : `${namen} wirklich löschen?`;
    if (!(await bestaetigen(text + '\n\nFalls es ein Versehen war: „↶ Rückgängig“ (Strg + Z) holt alles wieder zurück.',
      stueck ? `Mit ${stueck} Geräten löschen` : 'Löschen'))) return;
    let ok = 0;
    const korb = { regale: [], elemente: [] };
    for (const g of gruppe) {
      const u = g.art === 'regal' ? `${url('regal', g.o.id)}?mit_inhalt=true` : url('element', g.o.id);
      const r = await aktion(u, { method: 'DELETE' });
      if (!r) continue;
      ok++;
      if (r.papierkorb) (g.art === 'regal' ? korb.regale : korb.elemente).push(r.papierkorb);
    }
    if (korb.regale.length || korb.elemente.length) {
      rueckgaengigListe = [...rueckgaengigListe.slice(-49), { papierkorb: korb, text: `${namen} gelöscht` }];
    }
    keineAuswahl();
    geaendert();
    await laden();
    melden(`${ok === 1 ? namen : ok + ' Teile'} gelöscht.`);
  }

  // ------------------------------------------------------------ Nummerieren ab Eingang

  let nurRegale = $derived(regale.filter((r) => !istStell(r))); // Stellflächen behalten beim Nummerieren ihren Namen

  function vorsilbe() {
    const zaehler = {};
    for (const r of nurRegale) {
      const m = /^(.*?)(\d+)$/.exec(String(r.name).trim());
      if (m) zaehler[m[1]] = (zaehler[m[1]] ?? 0) + 1;
    }
    const beste = Object.entries(zaehler).sort((a, b) => b[1] - a[1])[0];
    return beste ? beste[0] : 'R';
  }

  async function nummerieren() {
    if (!nurRegale.length) return;
    const tuer = elemente.find((e) => e.id === raum.start_tuer) ?? elemente.find((e) => e.typ === 'tuer');
    const reihe = reihenfolgeAbEingang(raum, nurRegale, elemente);
    const v = vorsilbe();
    const namen = {};
    reihe.forEach((r, i) => { namen[r.id] = `${v}${i + 1}`; });
    const aenderungen = reihe.filter((r) => r.name !== namen[r.id]);
    if (!aenderungen.length) return melden('Die Regale sind schon ab dem Eingang durchnummeriert.');
    const vorschau = reihe.slice(0, 12).map((r) => `${namen[r.id]}  ←  bisher ${r.name}`).join('\n');
    const ok = await bestaetigen(
      `Regale ab ${tuer ? `„${elementName(tuer)}“` : 'dem Eingang'} neu nummerieren?\n\n` +
      `${v}1 ist das Regal direkt am Eingang. Gezählt wird zuerst an den Wänden entlang im Kreis, ` +
      'danach die Regale in der Raummitte Reihe für Reihe. ' +
      `(${aenderungen.length} von ${reihe.length} Regalen bekommen einen neuen Namen).\n\n${vorschau}${reihe.length > 12 ? '\n…' : ''}\n\n` +
      'Die Geräte bleiben, wo sie sind. Gedruckte Regalschilder und Etiketten bitte danach neu drucken. ' +
      'Mit „↶ Rückgängig“ lässt sich das zurücknehmen.',
      'Ja, neu nummerieren', false);
    if (!ok) return;
    try {
      const alt = await namenSetzen(namen);
      rueckgaengigListe = [...rueckgaengigListe.slice(-49), { namen: alt, text: 'Regale neu nummeriert' }];
      melden(`${aenderungen.length} Regale neu nummeriert – ${v}1 steht jetzt am Eingang.`);
    } catch (e) { melden(e.message, 'fehler'); }
  }

  // ------------------------------------------------------------ Gruppen-Werkzeuge

  function drehen() {
    if (gruppenModus) return gruppeDrehen();
    const o = gewaehlt;
    if (!o || (gewaehltArt === 'element' && istWand(o))) return;
    drehungSetzen(gewaehltArt, o, Number(o.drehung) + 90);
  }

  /** Ganze Gruppe um ihre Mitte im Uhrzeigersinn drehen. */
  function gruppeDrehen() {
    const liste = beweglich;
    if (!liste.length) return;
    const h = huelle(liste.map((g) => g.o));
    const cx = h.x + h.w / 2, cy = h.y + h.h / 2;
    for (const { o } of liste) {
      const m = masse(o);
      const mx = o.x + m.w / 2, my = o.y + m.h / 2;
      const nx = cx - (my - cy), ny = cy + (mx - cx); // 90° im Uhrzeigersinn (y nach unten)
      o.drehung = (Number(o.drehung) + 90) % 360;
      const n = masse(o);
      o.x = runden(nx - n.w / 2);
      o.y = runden(ny - n.h / 2);
    }
    // in den Raum zurückschieben
    const neu = huelle(liste.map((g) => g.o));
    const dx = Math.min(Math.max(0, -neu.x), raum.breite) - Math.max(0, neu.x + neu.w - raum.breite);
    const dy = Math.min(Math.max(0, -neu.y), raum.tiefe) - Math.max(0, neu.y + neu.h - raum.tiefe);
    for (const { o } of liste) { o.x += dx; o.y += dy; }
    gruppeSpeichern(liste, `Gruppe gedreht (${liste.length})`);
  }

  function ausrichten(richtung) {
    const liste = beweglich;
    if (liste.length < 2) return;
    const h = huelle(liste.map((g) => g.o));
    for (const { o } of liste) {
      const m = masse(o);
      if (richtung === 'links') o.x = h.x;
      if (richtung === 'rechts') o.x = h.x + h.w - m.w;
      if (richtung === 'oben') o.y = h.y;
      if (richtung === 'unten') o.y = h.y + h.h - m.h;
    }
    gruppeSpeichern(liste, 'Ausgerichtet');
  }

  /** Lückenlos nebeneinander (waagrecht) bzw. untereinander (senkrecht) anordnen. */
  function aneinanderreihen(waagrecht) {
    const liste = [...beweglich].sort((a, b) => (waagrecht ? a.o.x - b.o.x : a.o.y - b.o.y));
    if (liste.length < 2) return;
    let pos = waagrecht ? liste[0].o.x : liste[0].o.y;
    const fest = waagrecht ? liste[0].o.y : liste[0].o.x;
    for (const { o } of liste) {
      const m = masse(o);
      if (waagrecht) { o.x = pos; o.y = fest; pos += m.w; } else { o.y = pos; o.x = fest; pos += m.h; }
    }
    const h = huelle(liste.map((g) => g.o));
    if (h.x + h.w > raum.breite || h.y + h.h > raum.tiefe) {
      melden('Aneinandergereiht passt die Gruppe nicht in den Raum – bitte erst verschieben.', 'fehler');
      for (const { art, o } of liste) Object.assign(o, JSON.parse(gespeichert[schluessel(art, o.id)]));
      return;
    }
    gruppeSpeichern(liste, waagrecht ? 'Nebeneinander gereiht' : 'Untereinander gereiht');
  }

  // Gemeinsame Eigenschaften aller ausgewählten Regale
  let gruppenRegale = $derived(gruppe.filter((g) => g.art === 'regal' && !istStell(g.o)).map((g) => g.o));
  function gemeinsam(feld) {
    const werte = new Set(gruppenRegale.map((r) => String(r[feld])));
    return werte.size === 1 ? [...werte][0] : '';
  }
  async function fuerAlleSetzen(feld, wert) {
    if (wert === '' || wert === null || wert === undefined) return;
    const liste = gruppenRegale.map((o) => ({ art: 'regal', o }));
    for (const { o } of liste) {
      if (feld === 'drehung') {
        const alt = masse(o);
        const cx = o.x + alt.w / 2, cy = o.y + alt.h / 2;
        o.drehung = Number(wert);
        const n = masse(o);
        o.x = begrenzen(runden(cx - n.w / 2), raum.breite - n.w);
        o.y = begrenzen(runden(cy - n.h / 2), raum.tiefe - n.h);
      } else {
        o[feld] = ['zugang'].includes(feld) ? wert : Number(wert);
      }
    }
    await gruppeSpeichern(liste, `Für ${liste.length} Regale geändert`);
  }

  // ------------------------------------------------------------ Start-Tür

  async function startTuerSetzen(e) {
    const id = raum.start_tuer === e.id ? null : e.id;
    if (await aktion('/api/admin/start-tuer', { method: 'PUT', body: { id } })) {
      raum.start_tuer = id;
      geaendert();
      melden(id ? `Wege beginnen jetzt an „${elementName(e)}“.` : 'Wege beginnen wieder an der ersten Tür.');
    }
  }
  let startTuerId = $derived(raum.start_tuer ?? elemente.find((e) => e.typ === 'tuer')?.id ?? null);

  // ------------------------------------------------------------ Raum

  function raumDaten() {
    return { breite: Number(raum.breite), tiefe: Number(raum.tiefe) };
  }
  let raumTimer;
  function raumAendern() {
    clearTimeout(raumTimer);
    status = 'speichert';
    raumTimer = setTimeout(raumSpeichern, 700);
  }
  async function raumSpeichern() {
    const d = raumDaten();
    if (JSON.stringify(d) === raumGespeichert) { status = 'ok'; return; }
    if (!(d.breite >= 100 && d.tiefe >= 100)) { status = 'fehler'; return melden('Der Raum muss mindestens 100 × 100 cm groß sein.', 'fehler'); }
    try {
      await api('/api/admin/raum', { method: 'PUT', body: d });
      raumGespeichert = JSON.stringify(d);
      status = 'ok';
      geaendert();
    } catch (e) {
      melden(e.message, 'fehler');
      Object.assign(raum, JSON.parse(raumGespeichert));
      status = 'fehler';
    }
  }

  // ------------------------------------------------------------ Tastatur

  function taste(ev) {
    if (ui.frage) return;
    const ziel = ev.target;
    if (ziel && ['INPUT', 'TEXTAREA', 'SELECT'].includes(ziel.tagName)) return;
    const strg = ev.ctrlKey || ev.metaKey;
    const k = ev.key.toLowerCase();
    if (strg && k === 'z') { ev.preventDefault(); rueckgaengig(); return; }
    if (strg && k === 'a') { ev.preventDefault(); auswahlListe = bloecke.map((b) => ({ art: b.art, id: b.o.id })); return; }
    if (ev.key === 'Escape') { keineAuswahl(); menueOffen = false; return; }
    if (!gruppe.length) return;
    if (strg && k === 'd') { ev.preventDefault(); kopieren(); return; }
    if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); loeschen(); return; }
    if (k === 'r' && !strg) { drehen(); return; }
    const schritt = ev.shiftKey ? 50 : RASTER;
    const bewegung = { ArrowLeft: [-schritt, 0], ArrowRight: [schritt, 0], ArrowUp: [0, -schritt], ArrowDown: [0, schritt] }[ev.key];
    if (!bewegung) return;
    ev.preventDefault();
    if (!gruppenModus && gewaehltArt === 'element' && istWand(gewaehlt)) {
      const o = gewaehlt;
      const waagrecht = o.wand === 'vorne' || o.wand === 'hinten';
      const d = waagrecht ? bewegung[0] : bewegung[1];
      if (!d) return;
      o.pos = begrenzen(Number(o.pos) + d, wandLaenge(o.wand, raum) - Number(o.breite));
      spaeterSpeichern('element', o, 700);
      return;
    }
    const liste = beweglich;
    const h = huelle(liste.map((g) => g.o));
    const dx = Math.min(Math.max(bewegung[0], -h.x), raum.breite - (h.x + h.w));
    const dy = Math.min(Math.max(bewegung[1], -h.y), raum.tiefe - (h.y + h.h));
    for (const { art, o } of liste) { o.x = Number(o.x) + dx; o.y = Number(o.y) + dy; spaeterSpeichern(art, o, 700); }
  }

  // ------------------------------------------------------------ Zeichnen

  const RICHTUNG = [
    { grad: 180, text: 'hinten', pfeil: '↑' },
    { grad: 90, text: 'links', pfeil: '←' },
    { grad: 0, text: 'vorne', pfeil: '↓' },
    { grad: 270, text: 'rechts', pfeil: '→' },
  ];
  const WANDPFEIL = { hinten: '↑', links: '←', rechts: '→', vorne: '↓' };

  /** Vorderkante (seite = 1) bzw. Rückkante (seite = −1) eines Regals im Grundriss. */
  function kante(r, seite = 1) {
    const { w, h } = masse(r);
    const d = (Number(r.drehung) + (seite === 1 ? 0 : 180)) % 360;
    switch (d) {
      case 90: return { x1: r.x, y1: r.y, x2: r.x, y2: r.y + h, nx: -1, ny: 0 };
      case 180: return { x1: r.x, y1: r.y, x2: r.x + w, y2: r.y, nx: 0, ny: -1 };
      case 270: return { x1: r.x + w, y1: r.y, x2: r.x + w, y2: r.y + h, nx: 1, ny: 0 };
      default: return { x1: r.x, y1: r.y + h, x2: r.x + w, y2: r.y + h, nx: 0, ny: 1 };
    }
  }

  function pfeil(k) {
    const mx = (k.x1 + k.x2) / 2 + k.nx * 14, my = (k.y1 + k.y2) / 2 + k.ny * 14;
    const s = 9, px = -k.ny, py = k.nx;
    return `${mx + k.nx * s},${my + k.ny * s} ${mx + px * s},${my + py * s} ${mx - px * s},${my - py * s}`;
  }

  function trennlinien(r) {
    const { w, h } = masse(r);
    const f = Number(r.faecher);
    const linien = [];
    const quer = Number(r.drehung) === 90 || Number(r.drehung) === 270;
    for (let i = 1; i < f; i++) {
      if (quer) linien.push({ x1: r.x, y1: r.y + (h * i) / f, x2: r.x + w, y2: r.y + (h * i) / f });
      else linien.push({ x1: r.x + (w * i) / f, y1: r.y, x2: r.x + (w * i) / f, y2: r.y + h });
    }
    return linien;
  }

  const belegung = (r) => r.faecherliste?.reduce((s, f) => s + f.stueck, 0) ?? 0;

  function wandForm(e) {
    const p = (u, v) => wandPunkt(e.wand, u, v, raum.breite, raum.tiefe);
    const a = Number(e.pos), b = Number(e.breite);
    const form = { start: p(a, 0), ende: p(a + b, 0), text: p(a + b / 2, e.typ === 'tuer' && schwenkRichtung(e) < 0 ? -30 - b * 0.6 : -30) };
    if (e.typ === 'tuer') {
      // Scharnier am Wandanfang oder -ende, Türblatt schwenkt nach innen (+v) oder außen (−v)
      const uS = scharnierAmAnfang(e) ? a : a + b;
      const uF = scharnierAmAnfang(e) ? a + b : a;
      const s = schwenkRichtung(e);
      const bogen = [];
      for (let i = 0; i <= 16; i++) {
        const w = (Math.PI / 2) * (i / 16);
        bogen.push(p(uS + (uF - uS) * Math.cos(w), s * b * Math.sin(w)).join(','));
      }
      form.blatt = [p(uS, 0), p(uS, s * b)];
      form.bogen = bogen.join(' ');
      form.scharnier = p(uS, 0);
    } else {
      form.innen = [p(a, 5), p(a + b, 5)];
      form.aussen = [p(a, -5), p(a + b, -5)];
    }
    return form;
  }

  let meterX = $derived(Array.from({ length: Math.floor(raum.breite / 100) + 1 }, (_, i) => i * 100));
  let meterY = $derived(Array.from({ length: Math.floor(raum.tiefe / 100) + 1 }, (_, i) => i * 100));
  let halbX = $derived(Array.from({ length: Math.floor(raum.breite / 50) }, (_, i) => (i + 1) * 50).filter((v) => v % 100 && v < raum.breite));
  let halbY = $derived(Array.from({ length: Math.floor(raum.tiefe / 50) }, (_, i) => (i + 1) * 50).filter((v) => v % 100 && v < raum.tiefe));

  let vorderansicht = $derived.by(() => {
    const r = !gruppenModus && gewaehltArt === 'regal' && !istStell(gewaehlt) ? gewaehlt : null;
    if (!r) return [];
    const zeilen = [];
    for (let e = Number(r.ebenen); e >= 1; e--) {
      const z = [];
      for (let s = 1; s <= Number(r.faecher); s++) {
        const f = r.faecherliste?.find((f) => f.ebene === e && f.spalte === s);
        z.push({ e, s, stueck: f?.stueck ?? 0 });
      }
      zeilen.push(z);
    }
    return zeilen;
  });

  function zahl(r, feld, delta) {
    r[feld] = Math.max(1, Math.min(20, Number(r[feld]) + delta));
    spaeterSpeichern('regal', r, 400);
  }

  const hatProblem = (art, o) => probleme.has(schluessel(art, o.id));
  let gewaehltProbleme = $derived(gewaehlt ? probleme.get(schluessel(gewaehltArt, gewaehlt.id)) ?? [] : []);
  let istWandElement = $derived(!gruppenModus && gewaehltArt === 'element' && istWand(gewaehlt));
  let markiertFuer3d = $derived(gruppe.filter((g) => g.art === 'regal').map((g) => g.id));
</script>

<svelte:window onkeydown={taste} onpointerdown={() => (menueOffen = false)} />

<div class="werkzeug">
  <div class="gruppe">
    <button class="knopf haupt" onclick={neuesRegal}>＋ Regal</button>
    <button class="knopf haupt hell" onclick={neueStellflaeche} title="Fester Platz auf dem Boden für Pakete, die in kein Regal passen">＋ Stellfläche</button>
    <button class="knopf" onclick={nummerieren} disabled={!nurRegale.length}
      title="Nummeriert alle Regale ab dem Eingang: erst an den Wänden entlang, dann die Mitte Reihe für Reihe">Ab Eingang nummerieren</button>
    <div class="menue" role="presentation" onpointerdown={(e) => e.stopPropagation()}>
      <button class="knopf haupt hell" onclick={() => (menueOffen = !menueOffen)} aria-expanded={menueOffen}>
        ＋ Tür, Fenster, Hindernis ▾
      </button>
      {#if menueOffen}
        <div class="aufklapp">
          <p>Startpunkt</p>
          <button onclick={() => neuesElement('computer')}><i style="background:{TYPEN.computer.farbe}"></i>Startpunkt (hier beginnen die Wege)</button>
          <p>In der Wand</p>
          {#each WAND_TYPEN as t}
            <button onclick={() => neuesElement(t)}><i style="background:{TYPEN[t].farbe}"></i>{TYPEN[t].name}</button>
          {/each}
          <p>Im Raum (Hindernisse)</p>
          {#each HINDERNISSE as t}
            <button onclick={() => neuesElement(t)}><i style="background:{TYPEN[t].farbe}"></i>{t === 'sonstiges' ? 'Sonstiges Hindernis' : TYPEN[t].name}</button>
          {/each}
        </div>
      {/if}
    </div>
    <span class="trenner"></span>
    <button class="knopf" class:aktiv={mehrfach} onclick={() => (mehrfach = !mehrfach)} title="Antippen fügt zur Auswahl hinzu (für Tablets)">
      {mehrfach ? '☑' : '☐'} Mehrfachauswahl
    </button>
    <button class="knopf" onclick={kopieren} disabled={!gruppe.length} title="Strg + D">⧉ {gruppenModus ? `${gruppe.length} kopieren` : 'Kopieren'}</button>
    <button class="knopf" onclick={drehen} disabled={!gruppe.length || istWandElement} title="Taste R">↻ Drehen</button>
    <button class="knopf gefahr" onclick={loeschen} disabled={!gruppe.length} title="Entf">Löschen{gruppenModus ? ` (${gruppe.length})` : ''}</button>
  </div>
  <div class="gruppe">
    <button class="knopf" onclick={rueckgaengig} disabled={!rueckgaengigListe.length} title="Strg + Z">
      ↶ Rückgängig{rueckgaengigListe.length ? ` (${rueckgaengigListe.length})` : ''}
    </button>
    <span class="status {status}">
      {#if status === 'speichert'}Speichert …{:else if status === 'ok'}✓ Gespeichert{:else if status === 'fehler'}Nicht gespeichert{:else}Speichert automatisch{/if}
    </span>
  </div>
</div>

<div class="editor">
  <div class="plan" class:zieht={ziehtGerade}>
    {#if geladen}
      <svg bind:this={svg} viewBox="{-RAND} {-RAND} {raum.breite + RAND * 2} {raum.tiefe + RAND * 2}"
        onpointermove={ziehen} onpointerup={ziehEnde} onpointercancel={ziehEnde} role="application" aria-label="Grundriss des Lagers">
        <defs>
          {#each FREI_TYPEN as t}
            <pattern id="schraffur-{t}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="12" height="12" fill={TYPEN[t].farbe} opacity=".12" />
              <line x1="0" y1="0" x2="0" y2="12" stroke={TYPEN[t].farbe} stroke-width="3" opacity=".35" />
            </pattern>
          {/each}
        </defs>

        <!-- Boden + Raster -->
        <rect x="0" y="0" width={raum.breite} height={raum.tiefe} class="boden" onpointerdown={bodenDruck} role="presentation" />
        {#each halbX as x}<line x1={x} y1="0" x2={x} y2={raum.tiefe} class="raster fein" />{/each}
        {#each halbY as y}<line x1="0" y1={y} x2={raum.breite} y2={y} class="raster fein" />{/each}
        {#each meterX.slice(1) as x}{#if x < raum.breite}<line x1={x} y1="0" x2={x} y2={raum.tiefe} class="raster" />{/if}{/each}
        {#each meterY.slice(1) as y}{#if y < raum.tiefe}<line x1="0" y1={y} x2={raum.breite} y2={y} class="raster" />{/if}{/each}

        <!-- Lineal -->
        {#each meterX as x}<text x={x} y="-36" class="lineal">{x / 100} m</text><line x1={x} y1="-26" x2={x} y2="-18" class="strich" />{/each}
        {#each meterY as y}<text x="-30" y={y + 6} class="lineal rechtsb">{y / 100} m</text><line x1="-26" y1={y} x2="-18" y2={y} class="strich" />{/each}

        <!-- Freiflächen vor Türen -->
        {#each elemente.filter((e) => e.typ === 'tuer') as t (t.id)}
          {@const b = tuerBereich(t)}
          <rect x={b.x} y={b.y} width={b.w} height={b.h} class="tuerfrei" class:warn={hatProblem('element', t)} />
        {/each}

        <rect x="0" y="0" width={raum.breite} height={raum.tiefe} class="wand" />

        <!-- Hindernisse -->
        {#each elemente.filter((e) => !istWand(e)).sort((a, b) => (a.typ === 'computer') - (b.typ === 'computer')) as e (e.id)}
          {@const m = masse(e)}
          {@const klein = Math.min(m.w, m.h)}
          <g class="hindernis" class:an={istGewaehlt('element', e)} class:kollision={hatProblem('element', e)}
            style="--f:{TYPEN[e.typ]?.farbe}" onpointerdown={(ev) => ziehStart(ev, 'element', e)} role="button" tabindex="-1" aria-label={elementName(e)}>
            <rect x={e.x} y={e.y} width={m.w} height={m.h} rx={e.typ === 'saeule' ? 4 : 2} fill="url(#schraffur-{e.typ})" class="koerper" />
            {#if e.typ === 'computer'}<polygon points={pfeil(kante(e))} style="fill: var(--f)" />{/if}
            <text x={e.x + m.w / 2} y={e.y + m.h / 2} class="elementname"
              style="font-size: {Math.min(18, Math.max(10, klein * 0.32))}px"
              transform={m.h > m.w * 1.6 ? `rotate(-90 ${e.x + m.w / 2} ${e.y + m.h / 2})` : undefined}>{e.typ === 'computer' ? '★ ' : ''}{elementName(e)}</text>
          </g>
        {/each}

        <!-- Regale -->
        {#each regale as r (r.id)}
          {@const m = masse(r)}
          {@const vk = kante(r, 1)}
          {@const hk = kante(r, -1)}
          {@const stueck = belegung(r)}
          {@const klein = Math.min(m.w, m.h)}
          {@const beid = r.zugang === 'beidseitig' && !istStell(r)}
          <g class="regal" class:an={istGewaehlt('regal', r)} class:kollision={hatProblem('regal', r)} class:belegt={stueck > 0} class:stell={istStell(r)}
            onpointerdown={(ev) => ziehStart(ev, 'regal', r)} role="button" tabindex="-1" aria-label={anzeigeName('regal', r)}>
            <rect x={r.x} y={r.y} width={m.w} height={m.h} rx="3" class="koerper" />
            {#each trennlinien(r) as l}<line {...l} class="trenn" />{/each}
            {#if !istStell(r)}
              <line x1={vk.x1} y1={vk.y1} x2={vk.x2} y2={vk.y2} class="front" />
              <polygon points={pfeil(vk)} class="pfeil" />
            {/if}
            {#if beid}
              <line x1={hk.x1} y1={hk.y1} x2={hk.x2} y2={hk.y2} class="front" />
              <polygon points={pfeil(hk)} class="pfeil" />
            {/if}
            <text x={r.x + m.w / 2} y={r.y + m.h / 2} class="name"
              style="font-size: {Math.min(34, Math.max(13, klein * 0.5))}px">{r.name}</text>
            {#if klein >= (istStell(r) ? 60 : 75) && Math.max(m.w, m.h) >= 110}
              <text x={r.x + m.w / 2} y={r.y + m.h / 2 + Math.min(34, Math.max(13, klein * 0.5)) * 0.75} class="info">
                {stueck ? `${stueck} Geräte` : istStell(r) ? 'Stellfläche' : 'leer'}{beid ? ' · beidseitig' : ''}
              </text>
            {/if}
          </g>
        {/each}

        <!-- Türen und Fenster -->
        {#each elemente.filter((e) => istWand(e)) as e (e.id)}
          {@const f = wandForm(e)}
          <g class="wandteil {e.typ}" class:an={istGewaehlt('element', e)} class:kollision={hatProblem('element', e)}
            style="--f:{TYPEN[e.typ]?.farbe}" onpointerdown={(ev) => ziehStart(ev, 'element', e)} role="button" tabindex="-1" aria-label={elementName(e)}>
            <line x1={f.start[0]} y1={f.start[1]} x2={f.ende[0]} y2={f.ende[1]} class="luecke" />
            {#if e.typ === 'tuer'}
              <line x1={f.blatt[0][0]} y1={f.blatt[0][1]} x2={f.blatt[1][0]} y2={f.blatt[1][1]} class="blatt" />
              <polyline points={f.bogen} class="bogen" />
              <circle cx={f.scharnier[0]} cy={f.scharnier[1]} r="6" class="scharnier" />
            {:else}
              <line x1={f.innen[0][0]} y1={f.innen[0][1]} x2={f.innen[1][0]} y2={f.innen[1][1]} class="glas" />
              <line x1={f.aussen[0][0]} y1={f.aussen[0][1]} x2={f.aussen[1][0]} y2={f.aussen[1][1]} class="glas" />
              <line x1={f.start[0]} y1={f.start[1]} x2={f.ende[0]} y2={f.ende[1]} class="glas mitte" />
            {/if}
            <line x1={f.start[0]} y1={f.start[1]} x2={f.ende[0]} y2={f.ende[1]} class="griff" />
            <text x={f.text[0]} y={f.text[1] + 6} class="wandtext">{e.typ === 'tuer' && e.id === startTuerId && !computer ? '★ ' : ''}{elementName(e)}</text>
          </g>
        {/each}

        <!-- Gruppenrahmen -->
        {#if gruppenModus && beweglich.length}
          {@const h = huelle(beweglich.map((g) => g.o))}
          <rect x={h.x - 8} y={h.y - 8} width={h.w + 16} height={h.h + 16} class="gruppenrahmen" />
        {/if}

        <!-- Maße des gewählten Objekts -->
        {#if gewaehlt && !gruppenModus && !istWandElement}
          {@const m = masse(gewaehlt)}
          {@const g = gewaehlt}
          {@const unten = gewaehltArt === 'regal' && Number(g.drehung) === 180}
          {@const rechts = gewaehltArt === 'regal' && Number(g.drehung) === 90}
          {@const my = unten ? g.y + m.h + 14 : g.y - 14}
          {@const mx = rechts ? g.x + m.w + 14 : g.x - 14}
          <g class="mass" pointer-events="none">
            <line x1={g.x} y1={my} x2={g.x + m.w} y2={my} />
            <line x1={g.x} y1={my - 6} x2={g.x} y2={my + 6} /><line x1={g.x + m.w} y1={my - 6} x2={g.x + m.w} y2={my + 6} />
            <text x={g.x + m.w / 2} y={unten ? my + 20 : my - 7}>{m.w} cm</text>
            <line x1={mx} y1={g.y} x2={mx} y2={g.y + m.h} />
            <line x1={mx - 6} y1={g.y} x2={mx + 6} y2={g.y} /><line x1={mx - 6} y1={g.y + m.h} x2={mx + 6} y2={g.y + m.h} />
            <text x={rechts ? mx + 18 : mx - 8} y={g.y + m.h / 2}
              transform="rotate(-90 {rechts ? mx + 18 : mx - 8} {g.y + m.h / 2})">{m.h} cm</text>
          </g>
        {/if}

        {#if fuehrung?.x != null}<line x1={fuehrung.x} y1="0" x2={fuehrung.x} y2={raum.tiefe} class="fuehrung" />{/if}
        {#if fuehrung?.y != null}<line x1="0" y1={fuehrung.y} x2={raum.breite} y2={fuehrung.y} class="fuehrung" />{/if}
        {#if rahmenRechteck}
          <rect x={rahmenRechteck.x} y={rahmenRechteck.y} width={rahmenRechteck.w} height={rahmenRechteck.h} class="auswahlrahmen" />
        {/if}

        {#if !elemente.some((e) => e.typ === 'tuer')}
          <text x={raum.breite / 2} y={raum.tiefe + 50} class="lineal">vorne</text>
        {/if}
      </svg>
    {/if}
    <div class="legende">
      <span><i class="l-front"></i>Regal-Vorderseite</span>
      <span><i class="l-belegt"></i>Regal mit Geräten</span>
      <span><i class="l-leer"></i>leeres Regal</span>
      <span><i class="l-stell"></i>Stellfläche (Boden)</span>
      <span><i class="l-hind"></i>Hindernis</span>
      <span><i class="l-tuer"></i>Tür</span>
      <span>★ = Start für Wege</span>
      <span><i class="l-fenster"></i>Fenster</span>
      <span class="tipp">Mehrere auswählen: <kbd>⇧</kbd>+Klick oder Rahmen ziehen</span>
    </div>
  </div>

  <aside>
    {#if gruppenModus}
      <!-- ================= Gruppe ================= -->
      <div class="kopf">
        <h3>{gruppe.length} ausgewählt</h3>
        <button class="knopf klein" onclick={keineAuswahl}>Fertig</button>
      </div>
      <p class="klein">
        {gruppenRegale.length} Regale{gruppe.length - gruppenRegale.length ? `, ${gruppe.length - gruppenRegale.length} weitere Teile` : ''}.
        Ziehen verschiebt alle zusammen. <kbd>⇧</kbd>+Klick nimmt einzelne heraus.
      </p>
      <section>
        <h4>Gruppe</h4>
        <div class="knopfreihe">
          <button class="knopf klein haupt" onclick={kopieren}>⧉ Gruppe kopieren</button>
          <button class="knopf klein" onclick={gruppeDrehen}>↻ Gruppe drehen</button>
          <button class="knopf klein gefahr" onclick={loeschen}>Alle löschen</button>
        </div>
        <p class="klein">Die Kopie wird mit 1 m Gang darunter (oder daneben) eingefügt und gleich ausgewählt – so lassen sich ganze Regalreihen schnell vervielfältigen.</p>
      </section>
      <section>
        <h4>Anordnen</h4>
        <div class="knopfreihe">
          <button class="knopf klein" onclick={() => aneinanderreihen(true)}>⇹ Lückenlos nebeneinander</button>
          <button class="knopf klein" onclick={() => aneinanderreihen(false)}>⇳ Lückenlos untereinander</button>
        </div>
        <div class="knopfreihe abstand">
          <button class="knopf klein" onclick={() => ausrichten('links')}>⇤ links</button>
          <button class="knopf klein" onclick={() => ausrichten('rechts')}>rechts ⇥</button>
          <button class="knopf klein" onclick={() => ausrichten('oben')}>⤒ oben</button>
          <button class="knopf klein" onclick={() => ausrichten('unten')}>⤓ unten</button>
        </div>
      </section>
      {#if gruppenRegale.length}
        <section>
          <h4>Für alle {gruppenRegale.length} Regale setzen</h4>
          <div class="drei">
            {#each [['breite', 'Breite'], ['tiefe', 'Tiefe'], ['hoehe', 'Höhe']] as [feld, text]}
              <label class="feld einheit"><span>{text}</span>
                <div><input type="number" min="10" step="5" value={gemeinsam(feld)} placeholder="gemischt"
                  onchange={(ev) => fuerAlleSetzen(feld, ev.currentTarget.value)} /><em>cm</em></div>
              </label>
            {/each}
          </div>
          <div class="zwei abstand">
            <label class="feld"><span>Fächer (übereinander)</span>
              <input type="number" min="1" max="20" value={gemeinsam('ebenen')} placeholder="gemischt"
                onchange={(ev) => fuerAlleSetzen('ebenen', ev.currentTarget.value)} /></label>
            <label class="feld"><span>Abschnitte je Fach</span>
              <input type="number" min="1" max="20" value={gemeinsam('faecher')} placeholder="gemischt"
                onchange={(ev) => fuerAlleSetzen('faecher', ev.currentTarget.value)} /></label>
          </div>
          <div class="feld abstand"><span>Zugang</span>
            <div class="wahl">
              <button class:an={gemeinsam('zugang') === 'vorne'} onclick={() => fuerAlleSetzen('zugang', 'vorne')}>Nur von vorne</button>
              <button class:an={gemeinsam('zugang') === 'beidseitig'} onclick={() => fuerAlleSetzen('zugang', 'beidseitig')}>Von beiden Seiten</button>
            </div>
          </div>
          <div class="feld abstand"><span>Vorderseite zeigt nach</span>
            <div class="wahl">
              {#each RICHTUNG as d}
                <button class:an={gemeinsam('drehung') === String(d.grad)} onclick={() => fuerAlleSetzen('drehung', d.grad)}>{d.pfeil} {d.text}</button>
              {/each}
            </div>
          </div>
        </section>
      {/if}

    {:else if gewaehlt && gewaehltArt === 'regal'}
      <!-- ================= Regal ================= -->
      {@const r = gewaehlt}
      <div class="kopf">
        <h3>{anzeigeName('regal', r)}</h3>
        <button class="knopf klein" onclick={keineAuswahl}>Fertig</button>
      </div>
      {#each gewaehltProbleme as p}<p class="warnung">⚠ {p}</p>{/each}

      <section>
        <h4>Bezeichnung</h4>
        <div class="zwei">
          <label class="feld"><span>Name</span>
            <input value={r.name} maxlength="20" title="Wird beim Verlassen des Feldes oder mit Enter übernommen"
              onkeydown={(ev) => { if (ev.key === 'Enter') ev.currentTarget.blur(); if (ev.key === 'Escape') { ev.currentTarget.value = r.name; ev.currentTarget.blur(); } }}
              onchange={(ev) => { const n = ev.currentTarget.value.trim(); if (!n) { ev.currentTarget.value = r.name; return; } if (n !== r.name) { r.name = n; speichern('regal', r, true, 'Name geändert'); } }} /></label>
          <label class="feld"><span>{istStell(r) ? 'Wo ist sie?' : 'Wo steht es?'}</span>
            <input bind:value={r.beschreibung} maxlength="120" placeholder={istStell(r) ? 'z. B. links neben der Tür' : 'z. B. rechts neben der Werkbank'} oninput={() => spaeterSpeichern('regal', r)} /></label>
        </div>
      </section>

      <section>
        <h4>Größe</h4>
        <div class={istStell(r) ? 'zwei' : 'drei'}>
          {#each [['breite', 'Breite'], ['tiefe', 'Tiefe'], ['hoehe', 'Höhe']].slice(0, istStell(r) ? 2 : 3) as [feld, text]}
            <label class="feld einheit"><span>{text}</span>
              <div><input type="number" min="10" step="5" bind:value={r[feld]} oninput={() => spaeterSpeichern('regal', r, 900)} /><em>cm</em></div>
            </label>
          {/each}
        </div>
      </section>

      {#if istStell(r)}
        <section>
          <h4>Belegung</h4>
          <p class="klein">{belegung(r) ? `Hier stehen ${belegung(r)} Geräte.` : 'Noch leer.'} Beim Einlagern, Scannen und Umlagern lässt sich „{r.name}“ wie ein Regalfach auswählen.
            Solange etwas darauf steht, führt der Weg in der 3D-Ansicht außen herum.</p>
        </section>
      {:else}
      <section>
        <h4>Aufteilung</h4>
        <div class="aufteilung">
          <div class="zaehlwerk">
            <span>Fächer (übereinander)</span>
            <div class="mini">
              <button onclick={() => zahl(r, 'ebenen', -1)} disabled={r.ebenen <= 1} aria-label="Weniger Fächer">−</button>
              <b>{r.ebenen}</b>
              <button onclick={() => zahl(r, 'ebenen', 1)} disabled={r.ebenen >= 20} aria-label="Mehr Fächer">+</button>
            </div>
            <span>Abschnitte je Fach</span>
            <div class="mini">
              <button onclick={() => zahl(r, 'faecher', -1)} disabled={r.faecher <= 1} aria-label="Weniger Abschnitte">−</button>
              <b>{r.faecher}</b>
              <button onclick={() => zahl(r, 'faecher', 1)} disabled={r.faecher >= 20} aria-label="Mehr Abschnitte">+</button>
            </div>
          </div>
          <div class="vorder" title="Vorderansicht: grün = Geräte drin">
            {#each vorderansicht as zeile}
              <div class="vzeile">
                {#each zeile as f}
                  <span class:voll={f.stueck > 0} title="Fach {f.e}{r.faecher > 1 ? ' · Abschnitt ' + f.s : ''}: {f.stueck ? f.stueck + ' Geräte' : 'leer'}">{f.stueck || ''}</span>
                {/each}
              </div>
            {/each}
            <div class="vboden">Vorderansicht</div>
          </div>
        </div>
        <p class="klein">Fächer = Böden übereinander (von unten gezählt). Abschnitte = Unterteilung eines Fachs nebeneinander. Werden belegte Fächer entfernt, fragt das Programm nach und lagert die Geräte ins nächstgelegene Fach um.</p>
      </section>

      <section>
        <h4>Zugang</h4>
        <div class="wahl">
          <button class:an={r.zugang !== 'beidseitig'} onclick={() => { r.zugang = 'vorne'; speichern('regal', r, true, 'Zugang'); }}>Nur von vorne</button>
          <button class:an={r.zugang === 'beidseitig'} onclick={() => { r.zugang = 'beidseitig'; speichern('regal', r, true, 'Zugang'); }}>Von beiden Seiten (Durchgangsregal)</button>
        </div>
      </section>

      <section>
        <h4>Vorderseite zeigt nach</h4>
        <div class="kompass">
          {#each RICHTUNG as d}
            <button class="r-{d.text}" class:an={Number(r.drehung) === d.grad} onclick={() => drehungSetzen('regal', r, d.grad)}>
              <b>{d.pfeil}</b>{d.text}
            </button>
          {/each}
          <span class="mitte">{r.name}</span>
        </div>
      </section>

      {/if}

      <section>
        <h4>Position</h4>
        <div class="zwei">
          <label class="feld einheit"><span>Abstand linke Wand</span>
            <div><input type="number" min="0" step="10" bind:value={r.x} oninput={() => spaeterSpeichern('regal', r, 900)} /><em>cm</em></div></label>
          <label class="feld einheit"><span>Abstand hintere Wand</span>
            <div><input type="number" min="0" step="10" bind:value={r.y} oninput={() => spaeterSpeichern('regal', r, 900)} /><em>cm</em></div></label>
        </div>
        <p class="klein">Rechts bis zur Wand: {Math.round(raum.breite - r.x - masse(r).w)} cm · Vorne bis zur Wand: {Math.round(raum.tiefe - r.y - masse(r).h)} cm</p>
      </section>

    {:else if gewaehlt && gewaehltArt === 'element'}
      <!-- ================= Tür / Fenster / Hindernis ================= -->
      {@const e = gewaehlt}
      <div class="kopf">
        <h3><i class="punkt" style="background:{TYPEN[e.typ]?.farbe}"></i>{elementName(e)}</h3>
        <button class="knopf klein" onclick={keineAuswahl}>Fertig</button>
      </div>
      {#each gewaehltProbleme as p}<p class="warnung">⚠ {p}</p>{/each}

      <section>
        {#if e.typ === 'computer'}
          <h4>Aufstellung</h4>
          <p class="klein">Hier schaut man nach, wo etwas liegt. Alle Wege in der 3D-Ansicht beginnen davor.</p>
          <div class="feld abstand"><span>Auf dieser Seite steht man davor</span></div>
          <div class="kompass">
            {#each RICHTUNG as d}
              <button class="r-{d.text}" class:an={Number(e.drehung) === d.grad} onclick={() => drehungSetzen('element', e, d.grad)}><b>{d.pfeil}</b>{d.text}</button>
            {/each}
            <span class="mitte">★</span>
          </div>
        {:else}
        <h4>Art</h4>
        <div class="wahl arten">
          {#each (istWand(e) ? WAND_TYPEN : HINDERNISSE) as t}
            <button class:an={e.typ === t} onclick={() => {
              if (!e.bezeichnung || e.bezeichnung === TYPEN[e.typ]?.name) e.bezeichnung = TYPEN[t].name;
              e.typ = t;
              speichern('element', e, true, 'Art geändert');
            }}><i style="background:{TYPEN[t].farbe}"></i>{t === 'sonstiges' ? 'Sonstiges' : TYPEN[t].name}</button>
          {/each}
        </div>
        {/if}
        <label class="feld abstand"><span>Beschriftung</span>
          <input bind:value={e.bezeichnung} maxlength="60" placeholder={TYPEN[e.typ]?.name} oninput={() => spaeterSpeichern('element', e)} /></label>
      </section>

      {#if e.typ === 'tuer'}
        <section>
          <h4>So geht die Tür auf</h4>
          <div class="feld"><span>Scharnier – vom Raum aus auf die Tür geschaut</span>
            <div class="wahl">
              <button class:an={(e.anschlag ?? 'links') === 'links'} onclick={() => { e.anschlag = 'links'; speichern('element', e, true, 'Türanschlag'); }}>⟲ links</button>
              <button class:an={e.anschlag === 'rechts'} onclick={() => { e.anschlag = 'rechts'; speichern('element', e, true, 'Türanschlag'); }}>rechts ⟳</button>
            </div>
          </div>
          <div class="feld abstand"><span>Öffnet nach</span>
            <div class="wahl">
              <button class:an={(e.oeffnet ?? 'innen') === 'innen'} onclick={() => { e.oeffnet = 'innen'; speichern('element', e, true, 'Türrichtung'); }}>innen (in den Raum)</button>
              <button class:an={e.oeffnet === 'aussen'} onclick={() => { e.oeffnet = 'aussen'; speichern('element', e, true, 'Türrichtung'); }}>außen</button>
            </div>
          </div>
          <p class="klein">Der Punkt im Plan zeigt das Scharnier, der gestrichelte Bogen den Schwenkbereich.</p>
        </section>
        <section>
          <h4>Wegbeschreibung</h4>
          {#if computer}
            <p class="klein">Wege beginnen am eingezeichneten Startpunkt.{e.id === startTuerId ? ' Diese Tür ist der Eingang für „Ab Eingang nummerieren“.' : ''}</p>
          {:else if e.id === startTuerId}
            <p class="start">★ Wege zu den Fächern beginnen an dieser Tür.</p>
            {#if raum.start_tuer === e.id}
              <button class="knopf klein" onclick={() => startTuerSetzen(e)}>Startpunkt zurücksetzen</button>
            {/if}
          {:else}
            <button class="knopf klein" onclick={() => startTuerSetzen(e)}>★ Als Startpunkt für Wege festlegen</button>
          {/if}
        </section>
      {/if}

      {#if istWand(e)}
        <section>
          <h4>Wand</h4>
          <div class="kompass">
            {#each WAENDE as w}
              <button class="r-{w}" class:an={e.wand === w} onclick={() => {
                e.wand = w;
                e.pos = begrenzen(Number(e.pos), wandLaenge(w, raum) - Number(e.breite));
                speichern('element', e, true, 'Wand gewechselt');
              }}><b>{WANDPFEIL[w]}</b>{w}</button>
            {/each}
            <span class="mitte">Raum</span>
          </div>
          <div class="zwei abstand">
            <label class="feld einheit"><span>{e.wand === 'vorne' || e.wand === 'hinten' ? 'Abstand von links' : 'Abstand von hinten'}</span>
              <div><input type="number" min="0" step="10" bind:value={e.pos} oninput={() => spaeterSpeichern('element', e, 900)} /><em>cm</em></div></label>
            <label class="feld einheit"><span>Breite</span>
              <div><input type="number" min="30" step="5" bind:value={e.breite} oninput={() => spaeterSpeichern('element', e, 900)} /><em>cm</em></div></label>
          </div>
          <input type="range" min="0" max={Math.max(0, wandLaenge(e.wand, raum) - e.breite)} step="10" bind:value={e.pos}
            oninput={() => spaeterSpeichern('element', e, 500)} class="schieber" style="accent-color:{TYPEN[e.typ]?.farbe}" aria-label="Position an der Wand" />
          <p class="klein">Tipp: {TYPEN[e.typ]?.name} im Plan anfassen und an eine beliebige Wand ziehen.</p>
        </section>
      {:else}
        <section>
          <h4>Größe</h4>
          <div class="drei">
            {#each [['breite', 'Breite'], ['tiefe', 'Tiefe'], ['hoehe', 'Höhe']] as [feld, text]}
              <label class="feld einheit"><span>{text}</span>
                <div><input type="number" min="5" step="5" bind:value={e[feld]} oninput={() => spaeterSpeichern('element', e, 900)} /><em>cm</em></div>
              </label>
            {/each}
          </div>
          <button class="knopf klein abstand" onclick={drehen}>↻ Um 90° drehen</button>
        </section>
        <section>
          <h4>Position</h4>
          <div class="zwei">
            <label class="feld einheit"><span>Abstand linke Wand</span>
              <div><input type="number" min="0" step="10" bind:value={e.x} oninput={() => spaeterSpeichern('element', e, 900)} /><em>cm</em></div></label>
            <label class="feld einheit"><span>Abstand hintere Wand</span>
              <div><input type="number" min="0" step="10" bind:value={e.y} oninput={() => spaeterSpeichern('element', e, 900)} /><em>cm</em></div></label>
          </div>
        </section>
      {/if}

    {:else}
      <!-- ================= Raum ================= -->
      <h3>Raum</h3>
      <p class="klein">Etwas im Plan anklicken, um es zu bearbeiten. Mehrere auswählen: <kbd>⇧</kbd>+Klick oder auf freier Fläche einen Rahmen ziehen.</p>
      {#if !computer}
        <section>
          <h4>Startpunkt der Wege</h4>
          <p class="klein">Zeichnen Sie ein, wo man beim Nachschauen steht. Die Wege beginnen dann dort statt an der Tür.</p>
          <button class="knopf klein" onclick={() => neuesElement('computer')}>＋ Startpunkt einzeichnen</button>
        </section>
      {/if}
      <section>
        <h4>Raumgröße (innen)</h4>
        <div class="zwei">
          <label class="feld einheit"><span>Breite (links → rechts)</span>
            <div><input type="number" min="100" step="10" bind:value={raum.breite} oninput={raumAendern} /><em>cm</em></div></label>
          <label class="feld einheit"><span>Tiefe (hinten → vorne)</span>
            <div><input type="number" min="100" step="10" bind:value={raum.tiefe} oninput={raumAendern} /><em>cm</em></div></label>
        </div>
      </section>
      <section>
        <h4>Regale ({regale.length})</h4>
        <div class="wahl liste">
          {#each regale as r (r.id)}
            <button onclick={(ev) => (ev.shiftKey ? umschalten('regal', r.id) : waehlen('regal', r.id))} class:warn={hatProblem('regal', r)}>
              {r.name}<small>{belegung(r) ? `${belegung(r)} Geräte` : 'leer'}</small>
            </button>
          {/each}
        </div>
        {#if regale.length > 1}
          <button class="knopf klein abstand" onclick={() => (auswahlListe = regale.map((r) => ({ art: 'regal', id: r.id })))}>Alle Regale auswählen</button>
        {/if}
      </section>
      <section>
        <h4>Türen, Fenster, Hindernisse ({elemente.length})</h4>
        {#if elemente.length === 0}
          <p class="klein">Noch nichts eingetragen. Über „＋ Tür, Fenster, Hindernis“ hinzufügen – das hilft beim Zurechtfinden.</p>
        {/if}
        <div class="wahl liste">
          {#each elemente as e (e.id)}
            <button onclick={(ev) => (ev.shiftKey ? umschalten('element', e.id) : waehlen('element', e.id))} class:warn={hatProblem('element', e)}>
              <span class="zeile"><i style="background:{TYPEN[e.typ]?.farbe}"></i>{(computer ? e.typ === 'computer' : e.id === startTuerId && e.typ === 'tuer') ? '★ ' : ''}{elementName(e)}</span>
              <small>{TYPEN[e.typ]?.wand ? `Wand ${e.wand}` : TYPEN[e.typ]?.name}</small>
            </button>
          {/each}
        </div>
      </section>
      <section class="tasten">
        <h4>Tastenkürzel</h4>
        <p><kbd>←↑→↓</kbd> verschieben (mit <kbd>⇧</kbd> 50 cm) · <kbd>R</kbd> drehen · <kbd>Strg</kbd>+<kbd>D</kbd> kopieren ·
          <kbd>Entf</kbd> löschen · <kbd>Strg</kbd>+<kbd>A</kbd> alles auswählen · <kbd>Strg</kbd>+<kbd>Z</kbd> rückgängig · <kbd>Esc</kbd> Auswahl aufheben</p>
        <p>Beim Ziehen rastet alles an Wänden und an Kanten von Regalen und Hindernissen ein (rosa Hilfslinie). Türen und Fenster lassen sich an jede Wand ziehen.</p>
      </section>
    {/if}
  </aside>
</div>

<div class="vorschaukopf">
  <h3>3D-Vorschau</h3>
  <button class="knopf klein" onclick={() => (zeige3d = !zeige3d)}>{zeige3d ? 'Ausblenden' : 'Einblenden'}</button>
</div>
{#if zeige3d && geladen}
  <Lager3D {raum} {regale} {elemente} markiert={markiertFuer3d} hoehe={440} />
{/if}

<style>
  .werkzeug {
    display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;
    background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 10px 12px; margin-bottom: 14px;
    position: relative; z-index: 5;
  }
  .gruppe { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  .werkzeug .knopf { padding: 10px 16px; font-size: 15px; }
  .knopf.hell { background: var(--flaeche); border-color: var(--linie); color: var(--text); }
  .knopf.hell:hover:not(:disabled) { background: var(--hell); border-color: var(--linie-stark); }
  .knopf.aktiv { background: var(--blau-hell); border-color: var(--blau); color: var(--blau); }
  .trenner { width: 2px; height: 30px; background: var(--linie); margin: 0 4px; }
  .status { font-size: 14px; color: var(--grau); min-width: 130px; }
  .status.ok { color: var(--gruen); font-weight: 600; }
  .status.speichert { color: var(--gelb-text); }
  .status.fehler { color: var(--rot-text); font-weight: 600; }

  .menue { position: relative; }
  .aufklapp {
    position: absolute; top: calc(100% + 6px); left: 0; z-index: 30; min-width: 250px;
    background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 8px;
    box-shadow: 0 14px 34px rgb(0 0 0 / .15); display: flex; flex-direction: column; gap: 2px;
  }
  .aufklapp p { margin: 6px 8px 2px; font-size: 11px; text-transform: uppercase; letter-spacing: .07em; color: var(--grau); font-weight: 600; }
  .aufklapp button {
    display: flex; align-items: center; gap: 10px; text-align: left; border: 0; background: none;
    padding: 9px 10px; border-radius: var(--r); font-size: 15px; font-weight: 600; cursor: pointer;
  }
  .aufklapp button:hover { background: var(--hell); }
  .aufklapp i, .liste i, .arten i { width: 12px; height: 12px; border-radius: 3px; display: inline-block; flex: none; }

  .editor { display: grid; grid-template-columns: 1fr 390px; gap: 16px; align-items: start; }
  @media (max-width: 1100px) { .editor { grid-template-columns: 1fr; } }

  .plan { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 8px; }
  svg { width: 100%; height: auto; max-height: 72vh; display: block; touch-action: none; user-select: none; }
  .plan.zieht svg, .plan.zieht g { cursor: grabbing; }
  .boden { fill: var(--hell); cursor: crosshair; }
  .raster { stroke: var(--linie); stroke-width: 1.5; pointer-events: none; }
  .raster.fein { stroke: var(--hell); stroke-width: 1; }
  .wand { fill: none; stroke: var(--text); stroke-width: 8; pointer-events: none; }
  .lineal { font-size: 17px; fill: var(--linie-stark); text-anchor: middle; font-weight: 600; pointer-events: none; }
  .lineal.rechtsb { text-anchor: end; }
  .strich { stroke: var(--linie-stark); stroke-width: 2; }
  .tuerfrei { fill: #99f6e4; opacity: .35; pointer-events: none; }
  .tuerfrei.warn { fill: var(--rot-linie); opacity: .7; }
  .auswahlrahmen { fill: color-mix(in srgb, var(--blau) 8%, transparent); stroke: var(--blau); stroke-width: 2; stroke-dasharray: 6 4; pointer-events: none; }
  .gruppenrahmen { fill: none; stroke: var(--blau); stroke-width: 2; stroke-dasharray: 10 6; pointer-events: none; opacity: .7; }

  .regal, .hindernis, .wandteil { cursor: grab; }
  .regal .koerper { fill: var(--hell); stroke: var(--linie-stark); stroke-width: 2; transition: fill .1s; }
  .regal.belegt .koerper { fill: color-mix(in srgb, var(--blau) 13%, var(--flaeche)); stroke: color-mix(in srgb, var(--blau) 50%, var(--linie-stark)); }
  .regal.stell .koerper { fill: color-mix(in srgb, var(--akzent) 12%, var(--flaeche)); stroke: var(--akzent); stroke-dasharray: 9 6; }
  .regal.stell.belegt .koerper { fill: color-mix(in srgb, var(--akzent) 28%, var(--flaeche)); stroke: var(--akzent); }
  .regal:hover .koerper { fill: var(--linie); }
  .regal.belegt:hover .koerper { fill: color-mix(in srgb, var(--blau) 22%, var(--flaeche)); }
  .regal.an .koerper { fill: var(--blau-hell); stroke: var(--blau); stroke-width: 4; }
  .kollision .koerper { stroke: #dc2626 !important; stroke-width: 4 !important; stroke-dasharray: 8 5; }
  .trenn { stroke: var(--linie-stark); stroke-width: 1.5; stroke-dasharray: 4 3; pointer-events: none; }
  .front { stroke: var(--dunkel); stroke-width: 6; stroke-linecap: round; }
  .regal.an .front { stroke: var(--blau); }
  .pfeil { fill: var(--dunkel); opacity: .55; }
  .regal.an .pfeil { fill: var(--blau); opacity: 1; }
  .name { text-anchor: middle; dominant-baseline: central; font-weight: 650; fill: var(--text); pointer-events: none; }
  .info { text-anchor: middle; dominant-baseline: central; font-size: 12px; fill: var(--grau); pointer-events: none; }

  .hindernis .koerper { stroke: var(--f); stroke-width: 2.5; }
  .hindernis:hover .koerper { stroke-width: 4; }
  .hindernis.an .koerper { stroke: var(--blau); stroke-width: 4; }
  .elementname { text-anchor: middle; dominant-baseline: central; font-weight: 600; fill: var(--f); pointer-events: none; paint-order: stroke; stroke: var(--hell); stroke-width: 4px; }

  .wandteil .luecke { stroke: var(--hell); stroke-width: 12; }
  .wandteil .blatt { stroke: var(--f); stroke-width: 4; stroke-linecap: round; }
  .wandteil .scharnier { fill: var(--f); }
  .wandteil .bogen { fill: none; stroke: var(--f); stroke-width: 2; stroke-dasharray: 6 5; }
  .wandteil .glas { stroke: var(--f); stroke-width: 2; }
  .wandteil .glas.mitte { stroke-width: 1; opacity: .6; }
  .wandteil .griff { stroke: transparent; stroke-width: 34; }
  .wandteil:hover .griff { stroke: rgb(37 99 235 / .1); }
  .wandteil.an .griff { stroke: rgb(37 99 235 / .22); }
  .wandteil.kollision .griff { stroke: rgb(220 38 38 / .2); }
  .wandtext { fill: var(--f); font-size: 16px; font-weight: 650; text-anchor: middle; pointer-events: none; paint-order: stroke; stroke: var(--hell); stroke-width: 4px; }

  .mass line { stroke: var(--blau); stroke-width: 1.5; }
  .mass text { fill: var(--blau); font-size: 14px; font-weight: 600; text-anchor: middle; }
  .fuehrung { stroke: #db2777; stroke-width: 2; stroke-dasharray: 8 6; pointer-events: none; }

  .legende { display: flex; gap: 14px; flex-wrap: wrap; font-size: 13px; color: var(--grau); padding: 6px 8px 2px; align-items: center; }
  .legende span { display: inline-flex; align-items: center; gap: 6px; }
  .legende i { display: inline-block; width: 18px; height: 12px; border-radius: 3px; }
  .legende .tipp { margin-left: auto; }
  .l-front { background: var(--dunkel); height: 5px !important; }
  .l-belegt { background: #e0e7ff; border: 1px solid #818cf8; }
  .l-leer { background: var(--hell); border: 1px solid var(--linie-stark); }
  .l-stell { background: color-mix(in srgb, var(--akzent) 18%, var(--flaeche)); border: 1px dashed var(--akzent); }
  .l-hind { background: repeating-linear-gradient(45deg, #fce7f3, #fce7f3 3px, #f9a8d4 3px, #f9a8d4 5px); border: 1px solid #be185d; }
  .l-tuer { background: #0f766e; height: 5px !important; }
  .l-fenster { background: #0284c7; height: 5px !important; }

  aside { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 16px 18px; }
  aside h3 { margin: 0; font-size: 20px; display: flex; align-items: center; gap: 8px; }
  .punkt { width: 14px; height: 14px; border-radius: 4px; display: inline-block; }
  .kopf { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; gap: 10px; }
  section { border-top: 1px solid var(--linie); padding-top: 12px; margin-top: 12px; }
  h4 { margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: .07em; color: var(--grau); }
  .zwei { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .drei { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
  aside .feld { margin: 0; }
  aside .feld > span { font-size: 13px; }
  aside .feld input { width: 100%; min-width: 0; font-size: 16px; padding: 8px 10px; }
  aside .feld input::placeholder { font-size: 13px; }
  .einheit div { position: relative; }
  .einheit input { padding-right: 34px !important; }
  .einheit em { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); font-style: normal; color: var(--grau); font-size: 13px; pointer-events: none; }
  .klein { font-size: 13px; color: var(--grau); margin: 8px 0 0; }
  .abstand { margin-top: 12px; }
  .warnung { background: var(--rot-hell); color: var(--rot-text); border: 1px solid var(--rot-linie); border-radius: var(--r); padding: 8px 12px; margin: 8px 0 0; font-size: 14px; font-weight: 600; }
  .start { margin: 0 0 8px; color: var(--gruen); font-weight: 600; font-size: 14px; }
  .knopfreihe { display: flex; gap: 6px; flex-wrap: wrap; }
  aside .wahl button { padding: 7px 11px; font-size: 14px; }

  .aufteilung { display: flex; gap: 14px; align-items: flex-start; }
  .zaehlwerk { display: grid; grid-template-columns: auto auto; gap: 8px 10px; align-items: center; font-size: 14px; }
  .mini { display: inline-flex; align-items: center; border: 1px solid var(--linie); border-radius: var(--r); overflow: hidden; }
  .mini button { width: 36px; height: 36px; border: 0; background: var(--hell); font-size: 20px; font-weight: 600; cursor: pointer; }
  .mini button:hover:not(:disabled) { background: var(--linie); }
  .mini button:disabled { opacity: .35; cursor: not-allowed; }
  .mini b { min-width: 36px; text-align: center; font-size: 17px; }
  .vorder { flex: 1; display: flex; flex-direction: column; gap: 3px; background: var(--hell); padding: 6px; border-radius: var(--r); max-height: 190px; overflow: auto; }
  .vzeile { display: flex; gap: 3px; }
  .vzeile span { flex: 1; height: 20px; min-width: 14px; border: 1.5px solid var(--linie-stark); border-radius: 3px; background: var(--flaeche); font-size: 10px; font-weight: 600; display: grid; place-items: center; color: #166534; }
  .vzeile span.voll { background: var(--gruen-linie); border-color: var(--gruen); }
  .vboden { border-top: 3px solid var(--grau); font-size: 10px; color: var(--grau); text-align: center; padding-top: 2px; }

  .kompass { display: grid; grid-template-columns: 1fr 1fr 1fr; grid-template-rows: auto auto auto; gap: 6px; max-width: 300px; margin: 0 auto; }
  .kompass button {
    border: 1px solid var(--linie); background: var(--flaeche); border-radius: var(--r); padding: 6px 4px; cursor: pointer;
    font-size: 13px; font-weight: 600; display: flex; flex-direction: column; align-items: center; line-height: 1.1;
  }
  .kompass button b { font-size: 20px; }
  .kompass button:hover { border-color: var(--grau); }
  .kompass button.an { background: var(--dunkel); border-color: var(--dunkel); color: var(--auf-dunkel); }
  .r-hinten { grid-column: 2; grid-row: 1; }
  .r-links { grid-column: 1; grid-row: 2; }
  .r-rechts { grid-column: 3; grid-row: 2; }
  .r-vorne { grid-column: 2; grid-row: 3; }
  .kompass .mitte { grid-column: 2; grid-row: 2; display: grid; place-items: center; font-weight: 650; background: var(--hell); border-radius: var(--r); font-size: 15px; }

  .schieber { width: 100%; margin-top: 10px; }
  .liste button { flex-direction: column; align-items: flex-start; gap: 0; padding: 6px 12px; font-size: 15px; }
  .liste .zeile { display: inline-flex; align-items: center; gap: 6px; }
  .liste small { font-size: 11px; color: var(--grau); font-weight: 500; }
  .liste button.warn { border-color: #dc2626; }
  .tasten p { font-size: 13px; color: var(--grau); margin: 0 0 6px; line-height: 1.7; }
  kbd { background: var(--hell); border: 1px solid var(--linie); border-bottom-width: 2px; border-radius: 4px; padding: 0 5px; font-size: 12px; font-family: inherit; }

  .vorschaukopf { display: flex; align-items: center; gap: 12px; margin: 22px 0 10px; }
  .vorschaukopf h3 { margin: 0; }
</style>
