// Gemeinsamer Zustand der Oberfläche: Anmeldung, Meldungen, Rückfragen, Datenstand.

export const admin = $state({ token: null, id: null, name: '', rolle: '' });
export const istChef = () => admin.rolle === 'chef';
export const ui = $state({ meldung: null, frage: null, dunkel: false });

// ---- Hell / Dunkel: gemerkt im Browser, sonst wie im Betriebssystem eingestellt
function themaLesen() {
  try { const t = localStorage.getItem('lager.thema'); if (t === 'hell' || t === 'dunkel') return t; } catch { /* egal */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dunkel' : 'hell';
}
export function themaSetzen(t) {
  ui.dunkel = t === 'dunkel';
  document.documentElement.dataset.thema = t;
  try { localStorage.setItem('lager.thema', t); } catch { /* egal */ }
}
themaSetzen(themaLesen());
// Wird nach jeder Änderung hochgezählt – Ansichten laden dann ihre Daten neu.
export const daten = $state({ version: 0 });

let meldungTimer;
/** Kurze Meldung unten. Optional mit Knopf, z. B. { text: 'Rückgängig', aktion: () => … }. */
export function melden(text, art = 'ok', knopf = null) {
  clearTimeout(meldungTimer);
  ui.meldung = { text, art, knopf };
  meldungTimer = setTimeout(() => (ui.meldung = null), knopf ? 12000 : art === 'fehler' ? 6000 : 3000);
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
export async function api(url, { method = 'GET', body, token = admin.token } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers['X-Token'] = token;
  let r;
  try {
    r = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch {
    throw new Error('Keine Verbindung zum Lager-Programm. Läuft das schwarze Fenster noch?');
  }
  if (r.status === 401 && admin.token) {
    admin.token = null; admin.id = null; admin.name = ''; admin.rolle = '';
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
