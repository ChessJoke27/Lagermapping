// Gemeinsamer Zustand der Oberfläche: Anmeldung, Meldungen, Rückfragen, Datenstand.

export const admin = $state({ token: null });
export const ui = $state({ meldung: null, frage: null });
// Wird nach jeder Änderung hochgezählt – Ansichten laden dann ihre Daten neu.
export const daten = $state({ version: 0 });

let meldungTimer;
export function melden(text, art = 'ok') {
  clearTimeout(meldungTimer);
  ui.meldung = { text, art };
  meldungTimer = setTimeout(() => (ui.meldung = null), art === 'fehler' ? 6000 : 3000);
}

/** Rückfrage vor gefährlichen Aktionen. Liefert true (bestätigt) oder false. */
export function bestaetigen(text, knopf = 'Ja', gefahr = true) {
  return new Promise((antwort) => {
    ui.frage = { text, knopf, gefahr, antwort };
  });
}

export function geaendert() {
  daten.version++;
}

/** Ruft die Server-API auf. Fehler kommen als Error mit deutscher Meldung. */
export async function api(url, { method = 'GET', body } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (admin.token) headers['X-Token'] = admin.token;
  let r;
  try {
    r = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch {
    throw new Error('Keine Verbindung zum Lager-Programm. Läuft das schwarze Fenster noch?');
  }
  if (r.status === 401 && admin.token) {
    admin.token = null;
    throw new Error('Die Anmeldung ist abgelaufen. Bitte erneut mit PIN anmelden.');
  }
  let inhalt = null;
  try { inhalt = await r.json(); } catch { /* leer */ }
  if (!r.ok) {
    const fehler = new Error(inhalt?.fehler || `Serverfehler ${r.status}`);
    fehler.code = inhalt?.code;   // z. B. 'belegt' → Rückfrage möglich
    fehler.daten = inhalt;
    throw fehler;
  }
  return inhalt;
}

/** Wie api(), zeigt Fehler aber direkt als Meldung an und gibt dann null zurück. */
export async function aktion(url, optionen) {
  try {
    return await api(url, optionen);
  } catch (e) {
    melden(e.message, 'fehler');
    return null;
  }
}
