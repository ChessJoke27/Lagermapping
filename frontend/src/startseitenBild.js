// Zeichnet die Startseite als Standbild für den Computer im 3D-Lager: einmal malen, danach kostet es nichts mehr.
import { api } from './zustand.svelte.js';

const B = 1300, H = 712, FEIN = 1.25;
let letzte = null; // zuletzt geladene Daten – damit das Bild beim nächsten Öffnen sofort da ist

/** Firmen gleichmäßig auf Reihen verteilen; jede Reihe füllt die volle Breite (z. B. 11 → 4 + 4 + 3). */
export function reihenVerteilen(firmen) {
  const n = firmen.length;
  if (!n) return [];
  const max = n <= 4 ? n : n <= 12 ? 4 : n <= 20 ? 5 : 6;
  const r = Math.ceil(n / max), basis = Math.floor(n / r), mehr = n % r;
  const aus = []; let i = 0;
  for (let z = 0; z < r; z++) { const m = basis + (z < mehr ? 1 : 0); aus.push(firmen.slice(i, i + m)); i += m; }
  return aus;
}

const bildLaden = (url) => new Promise((ok) => {
  const b = new Image();
  b.onload = () => ok(b); b.onerror = () => ok(null);
  b.src = url;
});

async function datenLaden() {
  const [firmen, status] = await Promise.all([api('/api/konzerne'), api('/api/status')]);
  firmen.sort((a, b) => (!a.stueck - !b.stueck) || a.name.localeCompare(b.name, 'de', { sensitivity: 'base' }));
  const logos = new Map(await Promise.all(firmen.filter((f) => f.logo).map(async (f) => [f.id, await bildLaden(f.logo)])));
  return { firmen, status, logos };
}

function malen(c, { firmen, status, logos }) {
  const x = c.getContext('2d'), stil = getComputedStyle(document.documentElement);
  const f = (n) => stil.getPropertyValue(`--${n}`).trim();
  const kasten = (l, o, b, h, farbe, rand) => { x.beginPath(); x.rect(l, o, b, h); if (farbe) { x.fillStyle = farbe; x.fill(); } if (rand) { x.strokeStyle = rand; x.lineWidth = 1; x.stroke(); } };
  const text = (t, l, o, { g = 15, s = 400, farbe = f('text'), aus = 'left', max } = {}) => {
    x.font = `${s} ${g}px ${f('schrift') || 'sans-serif'}`; x.fillStyle = farbe; x.textAlign = aus; x.textBaseline = 'middle';
    x.fillText(t, l, o, max);
    return x.measureText(t).width;
  };
  x.setTransform(FEIN, 0, 0, FEIN, 0, 0);
  kasten(0, 0, B, H, f('bg'));

  // Kopf
  kasten(0, 0, B, 59, f('flaeche')); kasten(0, 59, B, 1, f('linie'));
  const w = text('mITs', 32, 28, { g: 18, s: 700 });
  const w2 = text(' Lager', 32 + w, 28, { g: 18 });
  kasten(32, 40, w + w2, 2, f('akzent'));
  if (status) text(`${status.stueck} Geräte     ${status.regale} Regale`, 1108, 30, { g: 13.5, farbe: f('grau'), aus: 'right' });
  kasten(1126, 13, 142, 34, f('flaeche'), f('linie-stark')); text('Verwaltung', 1197, 30, { g: 14, s: 600, aus: 'center' });

  // Suche
  kasten(32, 88, 1236, 60, f('flaeche'), f('linie-stark'));
  text('Gerät suchen – oder Barcode scannen …', 73, 118, { g: 19, farbe: f('grau') });
  kasten(1165, 96, 96, 44, f('dunkel')); text('Suchen', 1213, 118, { g: 15, s: 600, farbe: f('auf-dunkel'), aus: 'center' });

  // Firmen
  text('FIRMEN', 32, 184, { g: 12, s: 600, farbe: f('grau') });
  const L = 32, O = 210, BR = 852, HO = H - O - 26;
  kasten(L, O, BR, HO, f('flaeche'), f('linie'));
  const reihen = reihenVerteilen(firmen), rh = HO / Math.max(1, reihen.length);
  reihen.forEach((reihe, r) => {
    const kb = BR / reihe.length, oben = O + r * rh;
    if (r) kasten(L, oben, BR, 1, f('linie'));
    reihe.forEach((k, i) => {
      const mitte = L + (i + 0.5) * kb, bild = logos.get(k.id), platz = rh - 84;
      if (i) kasten(L + i * kb, oben, 1, rh, f('linie'));
      x.globalAlpha = k.stueck ? 1 : 0.45;
      if (bild?.width) {
        const m = Math.min((kb * 0.62) / bild.width, (platz * 0.8) / bild.height);
        x.drawImage(bild, mitte - (bild.width * m) / 2, oben + 14 + (platz - bild.height * m) / 2, bild.width * m, bild.height * m);
      } else text(k.name.slice(0, 2).toUpperCase(), mitte, oben + 14 + platz / 2, { g: 34, s: 600, farbe: f('grau'), aus: 'center' });
      text(k.name, mitte, oben + rh - 54, { g: 18, s: 600, aus: 'center', max: kb - 16 });
      text(k.stueck ? `${k.stueck} Geräte · ${k.eintraege} Plätze` : 'zurzeit leer', mitte, oben + rh - 28, { g: 13, farbe: f('grau'), aus: 'center', max: kb - 16 });
      x.globalAlpha = 1;
    });
  });

  // Hinweise rechts
  text('SO GEHT’S', 908, 218, { g: 12, s: 600, farbe: f('grau') });
  kasten(908, 239, 360, 156, f('flaeche'), f('linie'));
  [['1.  Gerät suchen', 'Namen eintippen oder scannen'], ['2.  Platz ablesen', 'Regal und Fach sind rot'], ['3.  Entnehmen', 'damit der Bestand stimmt']].forEach(([a, b], i) => {
    if (i) kasten(926, 239 + i * 52, 324, 1, f('linie'));
    text(a, 926, 265 + i * 52, { g: 14, s: 600 }); text(b, 1052, 265 + i * 52, { g: 13, farbe: f('grau'), max: 200 });
  });
}

/** Leinwand mit der Startseite. Steht sofort; `neu` wird gerufen, sobald Firmen und Logos darauf sind. */
export function startseitenBild(neu) {
  const c = document.createElement('canvas');
  c.width = B * FEIN; c.height = H * FEIN;
  malen(c, letzte ?? { firmen: [], status: null, logos: new Map() });
  Promise.all([datenLaden(), document.fonts?.ready]).then(([d]) => { letzte = d; malen(c, d); neu(); }).catch(() => { /* dann bleibt das bisherige Bild */ });
  return c;
}
