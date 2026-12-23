// Wie Jörn die Fächer zählt: von unten. Bei einem Regal mit 5 Fächern liegen 1–4 IM Regal,
// das oberste (5) ist die Fläche OBEN AUF dem Regal.
export const obenDrauf = (regal, ebene) => Number(regal?.ebenen) > 1 && Number(ebene) === Number(regal.ebenen);
export const innenFaecher = (regal) => (Number(regal?.ebenen) > 1 ? Number(regal.ebenen) - 1 : 1);

// Stellfläche = fester Platz auf dem Boden für Pakete, die in kein Regal passen (ein Platz, keine Fächer)
export const istStell = (regal) => regal?.art === 'stellflaeche';
/** Kurzname: „R3-F2“, „R3-F2-A1“ oder bei Stellflächen „S1“ */
export const platzKurz = (r, ebene, spalte = 1) => (istStell(r) ? r.name : `${r.name}-F${ebene}` + (Number(r.faecher) > 1 ? `-A${spalte}` : ''));
/** „R3 · Fach 2“ bzw. „Stellfläche S1“ */
export const platzName = (r, ebene, spalte = 1) => (istStell(r) ? `Stellfläche ${r.name}` : `${r.name} · Fach ${ebene}` + (Number(r.faecher) > 1 ? ` · Abschnitt ${spalte}` : ''));
