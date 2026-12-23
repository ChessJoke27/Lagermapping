// Wegsuche vom Computer (sonst vom Eingang) zum gesuchten Fach.
// Der Raum wird in ein 10-cm-Raster zerlegt; Regale und Hindernisse (plus etwas Abstand
// für eine Person) sind gesperrt. A* findet den kürzesten Weg, danach wird er geglättet.
// Alle Maße in cm, Koordinaten im Grundriss (x nach rechts, y nach vorne).

import { istWand, wandPunkt, computerVon } from './elementtypen.js';
import { istStell } from './fachlage.js';

const ZELLE = 10;

function masse(o) {
  const quer = Number(o.drehung) === 90 || Number(o.drehung) === 270;
  return { w: Number(quer ? o.tiefe : o.breite), h: Number(quer ? o.breite : o.tiefe) };
}

/** Lage eines Regals: Mitte, Richtung der Vorderseite (n) und Richtung „nach rechts“ entlang der Breite (u). */
export function regalAchsen(r) {
  const { w, h } = masse(r);
  const a = (Number(r.drehung) * Math.PI) / 180;
  return {
    mx: Number(r.x) + w / 2,
    my: Number(r.y) + h / 2,
    n: [-Math.sin(a), Math.cos(a)],  // Vorderseite zeigt in diese Richtung
    u: [Math.cos(a), Math.sin(a)],   // Fach 1 liegt auf der −u-Seite (links von vorne gesehen)
  };
}

/** Startpunkt: vor dem Computer, sonst gewählte Start-Tür, erste Tür, Mitte der vorderen Wand.
 *  nurTuer: immer die Tür (für „Ab Eingang nummerieren“). */
export function startPunkt(raum, elemente, nurTuer = false) {
  const tueren = (elemente ?? []).filter((e) => e.typ === 'tuer');
  const tuer = tueren.find((t) => t.id === raum.start_tuer) ?? tueren[0];
  const computer = nurTuer ? null : computerVon(elemente);
  if (computer) {
    const a = regalAchsen(computer), vor = Number(computer.tiefe) / 2 + 45;
    return { punkt: [a.mx + a.n[0] * vor, a.my + a.n[1] * vor], aussen: null, tuer: tuer ?? null, computer };
  }
  if (!tuer) return { punkt: [raum.breite / 2, raum.tiefe - 40], aussen: [raum.breite / 2, raum.tiefe + 60], tuer: null };
  const u = Number(tuer.pos) + Number(tuer.breite) / 2;
  return {
    punkt: wandPunkt(tuer.wand, u, 45, raum.breite, raum.tiefe),
    aussen: wandPunkt(tuer.wand, u, -70, raum.breite, raum.tiefe), // vor der Tür (draußen)
    tuer,
  };
}

function rasterBauen(raum, regale, elemente, abstand) {
  const sp = Math.ceil(raum.breite / ZELLE), ze = Math.ceil(raum.tiefe / ZELLE);
  const gesperrt = new Uint8Array(sp * ze);
  const sperren = (x1, y1, x2, y2) => {
    const c1 = Math.max(0, Math.floor(x1 / ZELLE)), c2 = Math.min(sp - 1, Math.floor((x2 - 0.01) / ZELLE));
    const r1 = Math.max(0, Math.floor(y1 / ZELLE)), r2 = Math.min(ze - 1, Math.floor((y2 - 0.01) / ZELLE));
    for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) gesperrt[r * sp + c] = 1;
  };
  const wand = Math.max(15, abstand - 10);
  sperren(0, 0, raum.breite, wand);
  sperren(0, raum.tiefe - wand, raum.breite, raum.tiefe);
  sperren(0, 0, wand, raum.tiefe);
  sperren(raum.breite - wand, 0, raum.breite, raum.tiefe);
  for (const o of [...regale, ...(elemente ?? []).filter((e) => !istWand(e))]) {
    const { w, h } = masse(o);
    sperren(Number(o.x) - abstand, Number(o.y) - abstand, Number(o.x) + w + abstand, Number(o.y) + h + abstand);
  }
  return { sp, ze, gesperrt };
}

function zelleVon(g, [x, y]) {
  return [Math.min(g.sp - 1, Math.max(0, Math.floor(x / ZELLE))), Math.min(g.ze - 1, Math.max(0, Math.floor(y / ZELLE)))];
}
const mitteVon = ([c, r]) => [c * ZELLE + ZELLE / 2, r * ZELLE + ZELLE / 2];

/** Nächstgelegene freie Zelle (Breitensuche, max. ~1 m Umkreis). */
function freieZelle(g, start, max = 12) {
  const [c0, r0] = start;
  if (!g.gesperrt[r0 * g.sp + c0]) return start;
  for (let d = 1; d <= max; d++) {
    let best = null, bestAbstand = Infinity;
    for (let r = r0 - d; r <= r0 + d; r++) for (let c = c0 - d; c <= c0 + d; c++) {
      if (c < 0 || r < 0 || c >= g.sp || r >= g.ze || g.gesperrt[r * g.sp + c]) continue;
      const a = (c - c0) ** 2 + (r - r0) ** 2;
      if (a < bestAbstand) { bestAbstand = a; best = [c, r]; }
    }
    if (best) return best;
  }
  return null;
}

/** A* mit 8 Nachbarn (keine Ecken abschneiden). Liefert Liste von Zellen oder null. */
function aStern(g, start, ziel) {
  const { sp, ze, gesperrt } = g;
  const n = sp * ze;
  const kosten = new Float64Array(n).fill(Infinity);
  const herkunft = new Int32Array(n).fill(-1);
  const zu = new Uint8Array(n);
  const s = start[1] * sp + start[0], z = ziel[1] * sp + ziel[0];
  const h = (i) => {
    const dx = Math.abs((i % sp) - ziel[0]), dy = Math.abs(Math.floor(i / sp) - ziel[1]);
    return Math.max(dx, dy) + (Math.SQRT2 - 1) * Math.min(dx, dy);
  };
  // einfacher Binär-Heap
  const heap = [];
  const push = (i, f) => {
    heap.push([f, i]);
    let k = heap.length - 1;
    while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; }
  };
  const pop = () => {
    const oben = heap[0], letzt = heap.pop();
    if (heap.length) {
      heap[0] = letzt;
      let k = 0;
      for (;;) {
        const l = 2 * k + 1, r = l + 1;
        let m = k;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === k) break;
        [heap[m], heap[k]] = [heap[k], heap[m]]; k = m;
      }
    }
    return oben[1];
  };
  kosten[s] = 0;
  push(s, h(s));
  const nachbarn = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]];
  while (heap.length) {
    const i = pop();
    if (i === z) break;
    if (zu[i]) continue;
    zu[i] = 1;
    const c = i % sp, r = Math.floor(i / sp);
    for (const [dc, dr, k] of nachbarn) {
      const nc = c + dc, nr = r + dr;
      if (nc < 0 || nr < 0 || nc >= sp || nr >= ze) continue;
      const j = nr * sp + nc;
      if (gesperrt[j] || zu[j]) continue;
      if (dc && dr && (gesperrt[r * sp + nc] || gesperrt[nr * sp + c])) continue; // keine Ecken schneiden
      const neu = kosten[i] + k;
      if (neu < kosten[j]) { kosten[j] = neu; herkunft[j] = i; push(j, neu + h(j)); }
    }
  }
  if (kosten[z] === Infinity) return null;
  const weg = [];
  for (let i = z; i !== -1; i = herkunft[i]) weg.push([i % sp, Math.floor(i / sp)]);
  return weg.reverse();
}

function freieSicht(g, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const schritte = Math.ceil(Math.hypot(dx, dy) / (ZELLE / 3));
  for (let i = 0; i <= schritte; i++) {
    const t = schritte ? i / schritte : 0;
    const [c, r] = zelleVon(g, [a[0] + dx * t, a[1] + dy * t]);
    if (g.gesperrt[r * g.sp + c]) return false;
  }
  return true;
}

/** Überflüssige Knicke entfernen: so weit wie möglich geradeaus gehen. */
function glaetten(g, punkte) {
  if (punkte.length < 3) return punkte;
  const aus = [punkte[0]];
  let i = 0;
  while (i < punkte.length - 1) {
    let j = punkte.length - 1;
    while (j > i + 1 && !freieSicht(g, punkte[i], punkte[j])) j--;
    aus.push(punkte[j]);
    i = j;
  }
  return aus;
}

/** Schneidet die Strecke a→b ein Rechteck { x, y, w, h }? (Liang-Barsky) */
function streckeSchneidet(a, b, r) {
  let t0 = 0, t1 = 1;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const pruefe = (p, q) => {
    if (p === 0) return q >= 0;
    const t = q / p;
    if (p < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
    return true;
  };
  return pruefe(-dx, a[0] - r.x) && pruefe(dx, r.x + r.w - a[0]) && pruefe(-dy, a[1] - r.y) && pruefe(dy, r.y + r.h - a[1]) && t0 < t1;
}

function rechteckVon(o) {
  const { w, h } = masse(o);
  return { x: Number(o.x), y: Number(o.y), w, h };
}

const laenge = (p) => p.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);

/**
 * Weg vom Computer bzw. Eingang zu einem Fach planen.
 * @returns {{ok, punkte, laenge, blick, fach, griffHoehe, start}}  punkte in cm (Grundriss)
 */
export function wegPlanen({ raum, regale: alle, elemente, ziel }) {
  const regal = alle.find((r) => r.id === ziel.regal_id);
  if (!regal) return null;
  // Leere Stellflächen kann man überqueren, belegte nicht
  const regale = alle.filter((r) => !istStell(r) || r === regal || r.faecherliste?.some((f) => f.stueck));
  const start = startPunkt(raum, elemente);
  const ax = regalAchsen(regal);
  const breite = Number(regal.breite), tiefe = Number(regal.tiefe);
  const lx = -breite / 2 + (Number(ziel.spalte) - 0.5) * (breite / Number(regal.faecher));
  const fach = [ax.mx + ax.u[0] * lx, ax.my + ax.u[1] * lx];
  const innen = Number(regal.ebenen) > 1 ? Number(regal.ebenen) - 1 : 1;
  const fachH = Number(regal.hoehe) / innen;
  const obenAuf = Number(regal.ebenen) > 1 && Number(ziel.ebene) === Number(regal.ebenen);
  const griffHoehe = istStell(regal) ? 60 : obenAuf ? Number(regal.hoehe) + 15 : fachH * (Number(ziel.ebene) - 0.5);

  // Standpunkte vor dem Regal (bei Durchgangsregalen auch dahinter, bei Stellflächen ringsum):
  // [Seite, Richtung nach außen, halbe Ausdehnung in diese Richtung]
  const seiten = [[1, ax.n, tiefe / 2]];
  if (regal.zugang === 'beidseitig' || istStell(regal)) seiten.push([-1, ax.n.map((v) => -v), tiefe / 2]);
  if (istStell(regal)) seiten.push([1, ax.u, breite / 2], [1, ax.u.map((v) => -v), breite / 2]);

  // alles, was zwischen Standpunkt und Fach nicht im Weg sein darf (außer dem Zielregal selbst)
  const hindernisse = [...regale.filter((r) => r.id !== regal.id), ...(elemente ?? []).filter((e) => !istWand(e))].map(rechteckVon);

  let bester = null;
  for (const abstand of [30, 22, 14]) {
    const g = rasterBauen(raum, regale, elemente, abstand);
    const s = freieZelle(g, zelleVon(g, start.punkt));
    if (!s) continue;
    for (const [seite, n, halb] of seiten) {
      const vor = halb + abstand + 15;
      const stand = [fach[0] + n[0] * vor, fach[1] + n[1] * vor];
      const z = freieZelle(g, zelleVon(g, stand));
      if (!z) continue;
      // Der Standpunkt muss wirklich direkt vor dem Fach liegen: nah genug zum Greifen und
      // ohne Werkbank, Regal oder Hindernis dazwischen. Sonst ist diese Seite zugestellt.
      const standPunkt = mitteVon(z);
      const flaeche = [fach[0] + n[0] * halb, fach[1] + n[1] * halb];
      const reichweite = abstand + 15 + 45; // Standabstand + Armlänge
      if (Math.hypot(standPunkt[0] - flaeche[0], standPunkt[1] - flaeche[1]) > reichweite) continue;
      const imWeg = hindernisse.some((h) => streckeSchneidet(standPunkt, flaeche, h));
      if (imWeg) continue;
      const zellen = aStern(g, s, z);
      if (!zellen) continue;
      let punkte = glaetten(g, zellen.map(mitteVon));
      punkte = [start.computer ? mitteVon(s) : start.punkt, ...punkte.slice(1, -1), mitteVon(z)];
      const l = laenge(punkte);
      if (!bester || l < bester.laenge) {
        bester = { ok: true, punkte, laenge: l, blick: [-n[0], -n[1]], seite: istStell(regal) ? 1 : seite };
      }
    }
    if (bester) break;
  }
  if (!bester) {
    // Kein Weg gefunden (zu eng) – dann wenigstens eine gerade Linie zeigen
    const vor = tiefe / 2 + 50;
    const stand = [fach[0] + ax.n[0] * vor, fach[1] + ax.n[1] * vor];
    bester = { ok: false, punkte: [start.punkt, stand], laenge: laenge([start.punkt, stand]), blick: [-ax.n[0], -ax.n[1]], seite: 1 };
  }
  return { ...bester, punkte: start.aussen ? [start.aussen, ...bester.punkte] : bester.punkte, fach, griffHoehe, start };
}
