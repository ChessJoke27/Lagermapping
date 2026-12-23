// Arten von Raumelementen. „wand: true“ = sitzt in einer Wand (Tür, Fenster),
// alle anderen stehen frei im Raum (Hindernisse zur Orientierung).
export const TYPEN = {
  tuer:        { name: 'Tür',                 wand: true,  farbe: '#0f766e', breite: 90,  tiefe: 10, hoehe: 200 },
  fenster:     { name: 'Fenster',             wand: true,  farbe: '#0284c7', breite: 120, tiefe: 10, hoehe: 120 },
  werkbank:    { name: 'Werkbank',            wand: false, farbe: '#a16207', breite: 200, tiefe: 80, hoehe: 90 },
  regal_eigen: { name: 'Regal (Eigenbedarf)', wand: false, farbe: '#64748b', breite: 100, tiefe: 40, hoehe: 200 },
  schrank:     { name: 'Schrank',             wand: false, farbe: '#7c3aed', breite: 100, tiefe: 60, hoehe: 200 },
  tisch:       { name: 'Tisch',               wand: false, farbe: '#ca8a04', breite: 160, tiefe: 80, hoehe: 75 },
  saeule:      { name: 'Säule',               wand: false, farbe: '#334155', breite: 40,  tiefe: 40, hoehe: 300 },
  computer:    { name: 'Computer',            wand: false, farbe: '#2563eb', breite: 70,  tiefe: 50, hoehe: 75 },
  sonstiges:   { name: 'Hindernis',           wand: false, farbe: '#be185d', breite: 100, tiefe: 100, hoehe: 100 },
};

export const WAND_TYPEN = Object.keys(TYPEN).filter((t) => TYPEN[t].wand);
export const FREI_TYPEN = Object.keys(TYPEN).filter((t) => !TYPEN[t].wand);

/** Der Computer, an dem man nachschaut: Dort beginnen die Wege. */
export const computerVon = (elemente) => (elemente ?? []).find((e) => e.typ === 'computer') ?? null;

export function istWand(e) {
  return !!TYPEN[e?.typ]?.wand;
}

export function elementName(e) {
  return e.bezeichnung?.trim() || TYPEN[e.typ]?.name || 'Element';
}

/** Punkt (u entlang der Wand, v in den Raum hinein) → Grundriss-Koordinaten (x, y). */
export function wandPunkt(wand, u, v, breite, tiefe) {
  switch (wand) {
    case 'hinten': return [u, v];
    case 'links': return [v, u];
    case 'rechts': return [breite - v, u];
    default: return [u, tiefe - v]; // vorne
  }
}

export function wandLaenge(wand, raum) {
  return wand === 'vorne' || wand === 'hinten' ? Number(raum.breite) : Number(raum.tiefe);
}

/**
 * Türen: Liegt das Scharnier am Wandanfang (u = pos) oder am Wandende (u = pos + breite)?
 * „anschlag“ ist vom Raum aus auf die Wand geschaut angegeben (links/rechts).
 * Wandanfang = links (vorne/hinten) bzw. hinten (links/rechts) im Grundriss.
 */
export function scharnierAmAnfang(e) {
  const links = (e.anschlag ?? 'links') === 'links';
  return e.wand === 'hinten' || e.wand === 'rechts' ? links : !links;
}

/** +1 = Tür schwenkt in den Raum, −1 = nach draußen. */
export function schwenkRichtung(e) {
  return e.oeffnet === 'aussen' ? -1 : 1;
}
