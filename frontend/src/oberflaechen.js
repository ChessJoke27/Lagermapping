// Oberflächen für die 3D-Ansicht. Alles wird im Browser gezeichnet – keine Bilddateien, läuft offline.
// Jede Textur entsteht einmal und wird dann wiederverwendet.
import * as THREE from 'three';

const fertig = new Map();
function einmal(name, bauen) {
  if (!fertig.has(name)) fertig.set(name, bauen());
  return fertig.get(name);
}

function zufall(saat) { let x = saat; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); }

function leinwand(b, h, zeichnen, { farbe = true, kacheln = false } = {}) {
  const c = document.createElement('canvas');
  c.width = b; c.height = h;
  zeichnen(c.getContext('2d'), b, h, zufall(b * 7 + h * 3 + 11));
  const t = new THREE.CanvasTexture(c);
  if (farbe) t.colorSpace = THREE.SRGBColorSpace;
  if (kacheln) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

function sprenkel(g, b, h, r, n, staerke, groesse = 1.6) {
  for (let i = 0; i < n; i++) {
    const d = r() > 0.5 ? 255 : 0;
    g.fillStyle = `rgba(${d},${d},${d},${r() * staerke})`;
    const s = 0.5 + r() * groesse;
    g.fillRect(r() * b, r() * h, s, s);
  }
}

function flecken(g, b, h, r, n, staerke) { // am Rand gespiegelt, damit die Kachel nahtlos bleibt
  for (let i = 0; i < n; i++) {
    const x = r() * b, y = r() * h, rad = 30 + r() * b * 0.22, d = r() > 0.55 ? 255 : 0, a = r() * staerke;
    for (const dx of [-b, 0, b]) for (const dy of [-h, 0, h]) {
      const v = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
      v.addColorStop(0, `rgba(${d},${d},${d},${a})`); v.addColorStop(1, `rgba(${d},${d},${d},0)`);
      g.fillStyle = v; g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2);
    }
  }
}

/** Alter Estrich: fleckig, abgelaufen, ohne Fugen */
export function beton(wx, wy) {
  const t = einmal('beton', () => leinwand(1024, 1024, (g, b, h, r) => {
    g.fillStyle = '#dddcd9'; g.fillRect(0, 0, b, h);
    flecken(g, b, h, r, 60, 0.13);
    flecken(g, b, h, r, 40, 0.08);
    sprenkel(g, b, h, r, 20000, 0.16, 2.2);
    g.strokeStyle = 'rgba(0,0,0,.035)'; g.lineWidth = 1; // feine Kratzer
    for (let i = 0; i < 26; i++) { const x = r() * b, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 160, y + (r() - 0.5) * 160); g.stroke(); }
  }, { kacheln: true }));
  t.repeat.set(wx, wy);
  return t;
}

export const putz = () => einmal('putz', () => leinwand(512, 512, (g, b, h, r) => {
  g.fillStyle = '#f3f1ec'; g.fillRect(0, 0, b, h);
  flecken(g, b, h, r, 24, 0.035); sprenkel(g, b, h, r, 9000, 0.05, 2);
  const v = g.createLinearGradient(0, 0, 0, h); // unten etwas dunkler
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(.7, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(40,34,26,.16)');
  g.fillStyle = v; g.fillRect(0, 0, b, h);
}));

export const holz = () => einmal('holz', () => leinwand(512, 256, (g, b, h, r) => {
  g.fillStyle = '#efe4d2'; g.fillRect(0, 0, b, h);
  for (let y = 0; y < h; y += 1.5) {
    g.strokeStyle = `rgba(90,56,22,${0.03 + r() * 0.13})`; g.lineWidth = 0.6 + r() * 1.4;
    const w = 1.5 + r() * 3, p = r() * 9;
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= b; x += 16) g.lineTo(x, y + Math.sin(x / 70 + p) * w);
    g.stroke();
  }
}));

export const blech = () => einmal('blech', () => leinwand(256, 128, (g, b, h, r) => {
  g.fillStyle = '#eceded'; g.fillRect(0, 0, b, h);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() > .5 ? '255,255,255' : '40,45,52'},${r() * 0.022})`; g.fillRect(0, r() * h, b, 0.6 + r()); }
  sprenkel(g, b, h, r, 1200, 0.05);
}));

function pappe(g, b, h, r) {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, b, h);
  for (let x = 0; x < b; x += 4) { g.fillStyle = `rgba(90,60,30,${0.02 + r() * 0.035})`; g.fillRect(x, 0, 2, h); }
  sprenkel(g, b, h, r, 1500, 0.07);
}
function kanten(g, b, h, a) { // abgegriffene, dunklere Kanten
  for (const [x0, y0, x1, y1] of [[0, 0, b * .1, 0], [b, 0, b * .9, 0], [0, h, 0, h * .84], [0, 0, 0, h * .08]]) {
    const v = g.createLinearGradient(x0, y0, x1, y1);
    v.addColorStop(0, `rgba(58,36,14,${a})`); v.addColorStop(1, 'rgba(58,36,14,0)');
    g.fillStyle = v; g.fillRect(0, 0, b, h);
  }
}

export const kartonSeite = () => einmal('kartonSeite', () => leinwand(256, 256, (g, b, h, r) => {
  pappe(g, b, h, r); kanten(g, b, h, .3);
  g.fillStyle = 'rgba(255,246,226,.5)'; g.fillRect(b * .44, 0, b * .12, h * .2); // Klebeband läuft über die Kante
  g.strokeStyle = 'rgba(70,44,18,.42)'; g.lineWidth = 3; // Pfeile „oben“
  for (const x of [22, 44]) { g.beginPath(); g.moveTo(x, 66); g.lineTo(x, 36); g.moveTo(x - 7, 45); g.lineTo(x, 35); g.lineTo(x + 7, 45); g.stroke(); }
  g.beginPath(); g.moveTo(13, 72); g.lineTo(53, 72); g.stroke();
}));

export const kartonDeckel = () => einmal('kartonDeckel', () => leinwand(256, 256, (g, b, h, r) => {
  pappe(g, b, h, r); kanten(g, b, h, .16);
  g.fillStyle = 'rgba(60,38,16,.5)'; g.fillRect(b / 2 - 1, 0, 2, h);            // Stoß der Deckelklappen
  g.fillStyle = 'rgba(255,244,220,.55)'; g.fillRect(b * .44, 0, b * .12, h);     // Klebeband
  g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(b * .45, 0, b * .015, h);
}));

export const aufkleber = () => einmal('aufkleber', () => leinwand(256, 160, (g, b, h, r) => {
  g.fillStyle = '#fbfbf9'; g.fillRect(0, 0, b, h);
  g.fillStyle = '#26262a';
  for (let x = 22; x < 160;) { const w = 1.5 + r() * 5; g.fillRect(x, 74, w, 54); x += w + 2 + r() * 4; }
  g.fillStyle = 'rgba(40,40,46,.6)';
  for (const [y, w] of [[78, 52], [94, 40], [110, 48]]) g.fillRect(180, y, w, 6);
  g.fillRect(22, 138, 96, 6);
}));

export const kontaktschatten = () => einmal('kontakt', () => leinwand(128, 128, (g, b, h) => {
  const px = g.createImageData(b, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) {
    const d = Math.min(x, b - 1 - x, y, h - 1 - y) / 34, k = Math.min(1, Math.max(0, d));
    const i = (y * b + x) * 4;
    px.data[i] = px.data[i + 1] = px.data[i + 2] = 255; px.data[i + 3] = 255 * k * k * (3 - 2 * k);
  }
  g.putImageData(px, 0, 0);
}));

/** Regalpfosten aus schwarzem Lochwinkel */
export function lochwinkel() {
  const t = einmal('loch', () => leinwand(32, 64, (g, b, h) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, b, h);
    g.fillStyle = 'rgba(190,195,200,.0)'; g.fillRect(0, 0, b, h);
    g.fillStyle = '#000000'; g.beginPath(); g.roundRect(11, 14, 10, 34, 5); g.fill();
  }, { kacheln: true }));
  t.repeat.set(1, 28);
  return t;
}

/** Graue Kunststoffkiste mit Rippen, Griff und Deckelrand */
export const kisteSeite = () => einmal('kisteSeite', () => leinwand(256, 256, (g, b, h, r) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, b, h);
  sprenkel(g, b, h, r, 700, 0.04);
  g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(0, 46, b, 5); g.fillRect(0, h - 26, b, 4);
  for (const x of [30, 64, 188, 222]) { g.fillStyle = 'rgba(0,0,0,.10)'; g.fillRect(x, 56, 4, h - 88); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 4, 56, 2, h - 88); }
  g.fillStyle = 'rgba(20,22,26,.55)'; g.beginPath(); g.roundRect(b / 2 - 34, 14, 68, 20, 8); g.fill();
  kanten(g, b, h, .16);
}));
export const kisteDeckel = () => einmal('kisteDeckel', () => leinwand(128, 128, (g, b, h, r) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, b, h); sprenkel(g, b, h, r, 260, 0.04);
  g.strokeStyle = 'rgba(0,0,0,.16)'; g.lineWidth = 3; g.strokeRect(10, 10, b - 20, h - 20);
}));

/** Klarsichtbox: heller Kunststoff, aufgerollte Kabel scheinen durch */
export const klarSeite = () => einmal('klarSeite', () => leinwand(256, 256, (g, b, h, r) => {
  g.fillStyle = '#e9edef'; g.fillRect(0, 0, b, h);
  g.lineWidth = 7;
  for (let i = 0; i < 26; i++) {
    const v = 34 + r() * 60;
    g.strokeStyle = `rgba(${v},${v + 4},${v + 10},${0.4 + r() * 0.35})`;
    g.beginPath(); g.ellipse(b / 2 + (r() - .5) * 60, h * .64 + (r() - .5) * 50, 40 + r() * 62, 24 + r() * 46, r() * 3, 0, 7); g.stroke();
  }
  g.fillStyle = 'rgba(240,245,248,.42)'; g.fillRect(0, 0, b, h);
  g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(0, 0, b, 30);
  g.fillStyle = 'rgba(70,80,90,.35)'; g.fillRect(0, 30, b, 4);
  g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(26, 48, 9, h - 80);
}));
