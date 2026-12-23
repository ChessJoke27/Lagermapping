// Reihenfolge der Regale „ab dem Eingang“:
// 1. zuerst die Regale an den Wänden – im Kreis an den Wänden entlang, beginnend an der Eingangstür,
//    in die Richtung, in der das erste Wandregal näher liegt;
// 2. danach die Regale in der Raummitte – Reihe für Reihe in Schlangenlinien, jeweils am
//    näheren Ende der Reihe beginnend.

import { startPunkt } from './wegsuche.js';

const WANDNAEHE = 30; // cm – so nah an der Wand gilt ein Regal als Wandregal
const REIHENABSTAND = 40; // cm – Mittelpunkte, die quer weniger auseinander liegen, bilden eine Reihe

function masse(o) {
  const quer = Number(o.drehung) % 180 === 90;
  return { w: Number(quer ? o.tiefe : o.breite), h: Number(quer ? o.breite : o.tiefe) };
}
const mitte = (r) => { const m = masse(r); return [Number(r.x) + m.w / 2, Number(r.y) + m.h / 2]; };

export function reihenfolgeAbEingang(raum, regale, elemente) {
  const B = Number(raum.breite), T = Number(raum.tiefe), U = 2 * (B + T);
  // Position auf dem Raumumfang, im Uhrzeigersinn ab der Ecke hinten links
  const umfang = ([x, y]) => {
    const wand = [[y, 'h'], [B - x, 'r'], [T - y, 'v'], [x, 'l']].sort((a, b) => a[0] - b[0])[0][1];
    return wand === 'h' ? x : wand === 'r' ? B + y : wand === 'v' ? B + T + (B - x) : 2 * B + T + (T - y);
  };
  const anWand = (r) => {
    const m = masse(r);
    return Math.min(Number(r.y), B - Number(r.x) - m.w, T - Number(r.y) - m.h, Number(r.x)) <= WANDNAEHE;
  };
  const start = startPunkt(raum, elemente, true).punkt;
  const t0 = umfang(start);

  // 1. Wandregale im Kreis
  const wand = regale.filter(anWand).map((r) => ({ r, t: umfang(mitte(r)) }));
  const rechts = (t) => (t - t0 + U) % U, links = (t) => (t0 - t + U) % U;
  const richtung = wand.length && Math.min(...wand.map((e) => rechts(e.t))) > Math.min(...wand.map((e) => links(e.t))) ? links : rechts;
  wand.sort((a, b) => richtung(a.t) - richtung(b.t));
  const reihe = wand.map((e) => e.r);

  // 2. Regale in der Mitte, Reihe für Reihe
  const innen = regale.filter((r) => !anWand(r));
  if (innen.length) {
    const gruppieren = (achse) => {
      const s = [...innen].sort((a, b) => mitte(a)[achse] - mitte(b)[achse]);
      const gruppen = [];
      for (const r of s) {
        const g = gruppen.at(-1);
        if (g && mitte(r)[achse] - mitte(g.at(-1))[achse] <= REIHENABSTAND) g.push(r);
        else gruppen.push([r]);
      }
      return gruppen;
    };
    const spalten = gruppieren(0), zeilen = gruppieren(1);
    // weniger, dafür längere Reihen = die erkennbare Aufstellung
    const [gruppen, laengs] = spalten.length <= zeilen.length ? [spalten, 1] : [zeilen, 0];
    for (const g of gruppen) g.sort((a, b) => mitte(a)[laengs] - mitte(b)[laengs]);
    let hier = reihe.length ? mitte(reihe.at(-1)) : start;
    const abstand = (r) => Math.hypot(mitte(r)[0] - hier[0], mitte(r)[1] - hier[1]);
    // mit der Reihe beginnen, die am nächsten liegt; dann der Reihe nach weiter
    const erste = gruppen.reduce((m, g, i) => (Math.min(abstand(g[0]), abstand(g.at(-1))) <
      Math.min(abstand(gruppen[m][0]), abstand(gruppen[m].at(-1))) ? i : m), 0);
    const folge = erste <= (gruppen.length - 1) / 2
      ? [...gruppen.slice(erste), ...gruppen.slice(0, erste).reverse()]
      : [...gruppen.slice(0, erste + 1).reverse(), ...gruppen.slice(erste + 1)];
    for (const g of folge) {
      const teil = abstand(g[0]) <= abstand(g.at(-1)) ? g : [...g].reverse();
      reihe.push(...teil);
      hier = mitte(teil.at(-1));
    }
  }
  return reihe;
}
