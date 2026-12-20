// Wie Jörn die Fächer zählt: von unten. Bei einem Regal mit 5 Fächern liegen 1–4 IM Regal,
// das oberste (5) ist die Fläche OBEN AUF dem Regal.
export const obenDrauf = (regal, ebene) => Number(regal?.ebenen) > 1 && Number(ebene) === Number(regal.ebenen);
export const innenFaecher = (regal) => (Number(regal?.ebenen) > 1 ? Number(regal.ebenen) - 1 : 1);
