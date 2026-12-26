<script>
  // Excel-Import/-Export und Datensicherung (Backups).
  import { onMount } from 'svelte';
  import { admin, api, aktion, melden, bestaetigen, geaendert, istChef } from './zustand.svelte.js';

  // ---- Abgleich mit der Bestandsliste aus Business Central
  let bcDatei = $state(null);
  let bc = $state(null);
  let bcArbeitet = $state(false);
  let bcFeld;
  async function bcSenden(pfad) {
    const r = await fetch(pfad, { method: 'POST', headers: { 'X-Token': admin.token }, body: await bcDatei.arrayBuffer() });
    const d = await r.json();
    if (!r.ok) throw new Error(d.fehler || `Fehler ${r.status}`);
    return d;
  }
  async function bcPruefen() {
    bcArbeitet = true;
    try { bc = await bcSenden('/api/admin/bc/pruefen'); } catch (e) { melden(e.message, 'fehler'); } finally { bcArbeitet = false; }
  }
  async function bcStammdaten() {
    if (!(await bestaetigen('„Was ist das?“, Bereich, Mindest- und Sollbestand aus der Liste übernehmen?\n\nMengen im Lager werden dabei NICHT verändert. Fehlende Firmen und Artikel werden angelegt.', 'Übernehmen', false))) return;
    bcArbeitet = true;
    try {
      const d = await bcSenden('/api/admin/bc/stammdaten');
      melden(`${d.neu} neue und ${d.aktualisierte ?? d.aktualisiert} aktualisierte Artikel.`); geaendert();
      bc = await bcSenden('/api/admin/bc/pruefen');
    } catch (e) { melden(e.message, 'fehler'); } finally { bcArbeitet = false; }
  }

  // ---- Excel
  let datei = $state(null);
  let vorschau = $state(null);
  let arbeitet = $state(false);
  let dateiFeld;

  function herunterladen(pfad) {
    window.location.href = `${pfad}?token=${encodeURIComponent(admin.token)}`;
  }

  async function hochladen(uebernehmen) {
    if (!datei) return;
    arbeitet = true;
    try {
      const r = await fetch(`/api/admin/excel/import?uebernehmen=${uebernehmen}`, {
        method: 'POST', headers: { 'X-Token': admin.token }, body: await datei.arrayBuffer(),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.fehler || `Fehler ${r.status}`);
      vorschau = d;
      if (d.uebernommen) {
        melden(`${d.gueltig} Zeilen eingelagert.`);
        geaendert();
        datei = null; vorschau = null; if (dateiFeld) dateiFeld.value = '';
        backupsLaden();
      }
    } catch (e) {
      melden(e.message, 'fehler');
    } finally {
      arbeitet = false;
    }
  }

  async function uebernehmen() {
    const ok = await bestaetigen(
      `${vorschau.gueltig} Zeilen ins Lager übernehmen?` +
      (vorschau.fehlerhaft ? `\n\n${vorschau.fehlerhaft} fehlerhafte Zeilen werden übersprungen.` : '') +
      '\n\nDie Geräte werden zum vorhandenen Bestand hinzugezählt. Vorher wird automatisch ein Backup angelegt.',
      'Übernehmen', false);
    if (ok) hochladen(true);
  }

  // ---- Backup
  let backups = $state([]);
  let ordner = $state('');
  let zusatz = $state('');
  let zusatzGespeichert = $state('');

  async function backupsLaden() {
    const d = await api('/api/admin/backups');
    backups = d.backups; ordner = d.ordner; zusatz = zusatzGespeichert = d.zusatzordner;
  }
  onMount(backupsLaden);

  async function backupJetzt() {
    const r = await aktion('/api/admin/backups', { method: 'POST' });
    if (r) { melden('Backup erstellt.'); backupsLaden(); }
  }

  async function wiederherstellen(b) {
    const ok = await bestaetigen(
      `Stand vom ${b.zeit} wiederherstellen?\n\nAlle Änderungen seit diesem Zeitpunkt gehen verloren. ` +
      'Der aktuelle Stand wird vorher als eigenes Backup gesichert, man kann also zurück.', 'Wiederherstellen');
    if (!ok) return;
    if (await aktion(`/api/admin/backups/${encodeURIComponent(b.name)}/wiederherstellen`, { method: 'POST' })) {
      melden('Backup wiederhergestellt.'); geaendert(); backupsLaden();
    }
  }

  async function zusatzSpeichern() {
    if (await aktion('/api/admin/backups/zusatzordner', { method: 'PUT', body: { ordner: zusatz } })) {
      melden(zusatz ? 'Zusätzlicher Backup-Ordner gespeichert.' : 'Zusätzlicher Backup-Ordner entfernt.');
      backupsLaden();
    }
  }

  // ---- Neu beginnen
  async function paketEinspielen(e) {
    const datei = e.currentTarget.files?.[0];
    e.currentTarget.value = '';
    if (!datei) return;
    if (!(await bestaetigen(`Das aktuelle Lager durch „${datei.name}“ ERSETZEN?\n\nLagerplan, Bestand, Artikel, Benutzer und Verlauf ` +
      'werden komplett durch den Inhalt der Datei ersetzt. Der jetzige Stand wird vorher automatisch gesichert. ' +
      'Danach muss man sich mit Name und PIN aus dem Paket neu anmelden.', 'Ja, ersetzen'))) return;
    try {
      const r = await fetch('/api/admin/paket', { method: 'POST', headers: { 'X-Token': admin.token }, body: await datei.arrayBuffer() });
      const d = await r.json();
      if (!r.ok) throw new Error(d.fehler || `Fehler ${r.status}`);
      melden(`Eingespielt: ${d.regale} Regale, ${d.teile} Teile. Bitte neu anmelden.`);
      admin.token = null; admin.id = null; admin.name = ''; admin.rolle = '';
      geaendert();
    } catch (err) { melden(err.message, 'fehler'); }
  }

  async function neuBeginnen(was) {
    const text = was === 'geraete'
      ? 'Alle Geräte aus dem Lager löschen?\n\nRegale, Lagerplan, Türen und Firmen bleiben erhalten. Vorher wird automatisch eine Sicherung angelegt.'
      : 'Wirklich ALLES löschen – Geräte, Regale, Lagerplan, Türen, Hindernisse, Firmen und Verlauf?\n\nNur die PIN bleibt. Vorher wird automatisch eine Sicherung angelegt, die man unten wiederherstellen kann.';
    if (!(await bestaetigen(text, was === 'geraete' ? 'Alle Geräte löschen' : 'Alles löschen'))) return;
    const r = await aktion('/api/admin/zuruecksetzen', { method: 'POST', body: { was } });
    if (r) { melden('Erledigt – das Lager ist leer. Die Sicherung steht unten in der Liste.'); geaendert(); backupsLaden(); }
  }

  const GRUND = { auto: 'automatisch', manuell: 'von Hand', 'vor-import': 'vor Excel-Import', 'vor-wiederherstellung': 'vor Wiederherstellung', 'vor-loeschen': 'vor Regal-Löschen', 'vor-neuanfang': 'vor Neuanfang', 'vor-einraeumen': 'vor dem Neu-Einräumen' };
  const kb = (n) => (n < 1024 * 1024 ? `${Math.round(n / 1024)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`);
</script>

<div class="karten">
  <section class="karte">
    <h3>Excel-Export</h3>
    <p class="grau">Kompletter Bestand als Excel-Datei (Blätter: Bestand, Regale, Verlauf) – z. B. zum Weitergeben an eine Firma.</p>
    <button class="knopf haupt" onclick={() => herunterladen('/api/admin/excel/export')}>Bestand als Excel herunterladen</button>
  </section>

  {#if istChef()}
  <section class="karte breit">
    <h3>Abgleich mit der Bestandsliste (Business Central)</h3>
    <p class="grau">Die Liste aus BC (Spalten Firma, Bereich, Produkt/Bezeichnung, Was ist das?, Lagerortbestand, Mindestbestand, Sollbestand)
      hochladen. Das Programm zeigt, wo die Mengen abweichen und was noch gar nicht eingelagert ist. Auf Wunsch übernimmt es
      Beschreibung, Bereich, Mindest- und Sollbestand – Mengen ändert es nie von selbst.</p>
    <div class="zeile">
      <input bind:this={bcFeld} type="file" accept=".xls,.xlsx" onchange={(e) => { bcDatei = e.currentTarget.files?.[0] ?? null; bc = null; }} />
      <button class="knopf haupt" disabled={!bcDatei || bcArbeitet} onclick={bcPruefen}>Vergleichen</button>
      {#if bc}<button class="knopf" disabled={bcArbeitet} onclick={bcStammdaten}>Beschreibungen & Mindest-/Sollbestand übernehmen</button>{/if}
    </div>
    {#if bc}
      <p><b>{bc.zeilen}</b> Zeilen gelesen · <b>{bc.abweichungen.length}</b> Mengen weichen ab · <b>{bc.nicht_eingelagert.length}</b> laut Liste vorhanden, aber nicht im Programm
        {#if bc.neue_konzerne.length} · neue Firmen: {bc.neue_konzerne.join(', ')}{/if}</p>
      {#if bc.abweichungen.length}
        <details open>
          <summary>Abweichende Mengen</summary>
          <table class="bc"><thead><tr><th>Firma</th><th>Artikel</th><th>Liste</th><th>Programm</th></tr></thead>
            <tbody>{#each bc.abweichungen as z}<tr><td>{z.firma}</td><td>{z.name}</td><td class="z">{z.bestand}</td><td class="z">{z.im_programm}</td></tr>{/each}</tbody></table>
        </details>
      {/if}
      {#if bc.nicht_eingelagert.length}
        <details>
          <summary>Laut Liste vorhanden, aber noch nicht eingelagert ({bc.nicht_eingelagert.length})</summary>
          <table class="bc"><thead><tr><th>Firma</th><th>Artikel</th><th>Liste</th></tr></thead>
            <tbody>{#each bc.nicht_eingelagert as z}<tr><td>{z.firma}</td><td>{z.name}</td><td class="z">{z.bestand}</td></tr>{/each}</tbody></table>
        </details>
      {/if}
    {/if}
  </section>
  {/if}

  {#if istChef()}
  <section class="karte">
    <h3>Excel-Import</h3>
    <p class="grau">Viele Geräte auf einmal einlagern. Spalten: Firma, Gerät, Anzahl, Regal, Fach (von unten), Abschnitt (nur bei unterteilten Fächern), Notiz. Bei Stellflächen den Namen (z. B. S1) unter Regal eintragen und Fach leer lassen. Regale und Stellflächen müssen im Lagerplan schon angelegt sein.</p>
    <button class="knopf klein" onclick={() => herunterladen('/api/admin/excel/vorlage')}>Leere Vorlage herunterladen</button>
    <input bind:this={dateiFeld} type="file" accept=".xlsx" onchange={(e) => { datei = e.currentTarget.files[0] ?? null; vorschau = null; if (datei) hochladen(false); }} />
  </section>

  {#if vorschau}
    <section class="karte breit">
      <h3>Vorschau: {vorschau.gueltig} gültige Zeilen{vorschau.fehlerhaft ? `, ${vorschau.fehlerhaft} mit Fehlern` : ''}</h3>
      <div class="tabelle">
        <table>
          <thead><tr><th>Zeile</th><th>Firma</th><th>Gerät</th><th>Anzahl</th><th>Platz</th><th>Prüfung</th></tr></thead>
          <tbody>
            {#each vorschau.zeilen as z (z.zeile)}
              <tr class:fehler={z.fehler}>
                <td>{z.zeile}</td><td>{z.konzern}</td><td>{z.geraet}</td><td>{z.anzahl ?? ''}</td>
                <td>{z.art === 'stellflaeche' ? z.regal : `${z.regal}-F${z.ebene ?? '?'}${z.fach > 1 ? `-A${z.fach}` : ''}`}</td>
                <td>{z.fehler || '✓ ok'}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
      <div class="reihe">
        <button class="knopf" onclick={() => { vorschau = null; datei = null; dateiFeld.value = ''; }}>Abbrechen</button>
        <button class="knopf haupt" disabled={arbeitet || !vorschau.gueltig} onclick={uebernehmen}>
          {vorschau.gueltig} Zeilen übernehmen
        </button>
      </div>
    </section>
  {/if}
  {/if}

  {#if istChef()}
  <section class="karte breit">
    <h3>Lager umziehen (anderer Rechner)</h3>
    <p class="grau">Das komplette Lager – Lagerplan, Bestand, Artikel mit Teilenummern und Fotos, Benutzer und Verlauf – als eine Datei
      (<code>.lagerpaket</code>). Auf dem neuen Rechner nach der Installation auf der Startseite oder hier einspielen.
      Die PINs kommen mit: Dort meldet man sich mit denselben PINs an wie hier.</p>
    <div class="zeile">
      <button class="knopf haupt" onclick={() => herunterladen('/api/admin/paket')}>Lagerpaket herunterladen</button>
      <label class="knopf">
        Lagerpaket einspielen …
        <input type="file" accept=".lagerpaket,.zip" hidden onchange={paketEinspielen} />
      </label>
    </div>
  </section>
  {/if}

  {#if istChef()}
  <section class="karte breit neu">
    <h3>Neu beginnen</h3>
    <p class="grau">Zum Beispiel um die Demodaten loszuwerden, bevor das echte Lager eingerichtet wird. Vor dem Löschen wird immer automatisch gesichert.</p>
    <div class="reihe links">
      <button class="knopf gefahr" onclick={() => neuBeginnen('geraete')}>Nur alle Geräte löschen</button>
      <button class="knopf gefahr voll" onclick={() => neuBeginnen('alles')}>Alles löschen (leeres Lager)</button>
    </div>
  </section>
  {/if}

  <section class="karte breit">
    <h3>Datensicherung</h3>
    <p class="grau">Einmal am Tag wird automatisch gesichert (die letzten 30 Sicherungen bleiben erhalten). Ablage: <code>{ordner}</code></p>
    <div class="zusatz">
      <label class="feld">
        <span>Zusätzlich sichern nach (optional, z. B. USB-Stick oder Netzlaufwerk)</span>
        <input bind:value={zusatz} placeholder="/Volumes/USB-STICK/Lager-Backup   bzw. unter Windows  E:\Lager-Backup" />
      </label>
      <button class="knopf" disabled={zusatz === zusatzGespeichert} onclick={zusatzSpeichern}>Speichern</button>
    </div>
    <button class="knopf haupt" onclick={backupJetzt}>Jetzt sichern</button>
    <div class="tabelle">
      <table>
        <thead><tr><th>Zeitpunkt</th><th>Anlass</th><th>Größe</th><th></th></tr></thead>
        <tbody>
          {#each backups as b (b.name)}
            <tr>
              <td>{b.zeit}</td><td>{GRUND[b.grund] ?? b.grund}</td><td>{kb(b.groesse)}</td>
              <td class="rechts">
                <button class="knopf klein" onclick={() => herunterladen(`/api/admin/backups/${encodeURIComponent(b.name)}`)}>Herunterladen</button>
                <button class="knopf klein gefahr" onclick={() => wiederherstellen(b)}>Wiederherstellen</button>
              </td>
            </tr>
          {:else}
            <tr><td colspan="4" class="grau">Noch keine Sicherung vorhanden.</td></tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>
</div>

<style>
  .karten { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  @media (max-width: 900px) { .karten { grid-template-columns: 1fr; } }
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 18px 20px; display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }
  .breit { grid-column: 1 / -1; }
  h3 { margin: 0; }
  .grau { color: var(--grau); margin: 0; }
  code { background: var(--hell); padding: 2px 6px; border-radius: var(--r-klein); font-size: 13px; word-break: break-all; }
  input[type='file'] { font-size: 15px; }
  .bc { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 6px; }
  .bc td, .bc th { padding: 4px 6px; border-bottom: 1px solid var(--linie); text-align: left; }
  .bc .z { text-align: right; font-weight: 600; }
  .zeile { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
  details { width: 100%; max-height: 360px; overflow: auto; }
  summary { cursor: pointer; font-weight: 600; }
  .tabelle { width: 100%; max-height: 420px; overflow: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  th { text-align: left; font-size: 12px; text-transform: uppercase; color: var(--grau); padding: 6px 8px; border-bottom: 1px solid var(--linie); position: sticky; top: 0; background: var(--flaeche); }
  td { padding: 6px 8px; border-bottom: 1px solid var(--linie); }
  tr.fehler td { background: var(--rot-hell); color: var(--rot-text); }
  .rechts { text-align: right; white-space: nowrap; }
  .reihe { display: flex; gap: 10px; align-self: flex-end; }
  .reihe.links { align-self: flex-start; flex-wrap: wrap; }
  .neu { border-color: var(--rot-linie); }
  .zusatz { display: flex; gap: 10px; align-items: flex-end; width: 100%; }
  .zusatz .feld { flex: 1; margin: 0; }
</style>
