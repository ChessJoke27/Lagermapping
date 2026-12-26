<script>
  // Verwaltungsbereich (nur mit PIN): Lagerplan, Firmen, Verlauf, PIN ändern.
  import { onMount } from 'svelte';
  import Lagerplan from './Lagerplan.svelte';
  import Drucken from './Drucken.svelte';
  import Daten from './Daten.svelte';
  import Artikel from './Artikel.svelte';
  import Nachbestellen from './Nachbestellen.svelte';
  import Inventur from './Inventur.svelte';
  import Einraeumen from './Einraeumen.svelte';
  import Benutzer from './Benutzer.svelte';
  import Updates from './Updates.svelte';
  import Aufraeumen from './Aufraeumen.svelte';
  import Versand from './Versand.svelte';
  import KonzernLogo from './KonzernLogo.svelte';
  import Modal from './Modal.svelte';
  import { admin, api, aktion, melden, bestaetigen, geaendert, daten, istChef } from './zustand.svelte.js';

  let { start = null } = $props();
  let reiter = $state(start ?? (istChef() ? 'lagerplan' : 'artikel'));

  // ---- Firmen
  let konzerne = $state([]);
  let neuName = $state('');
  async function konzerneLaden() { konzerne = (await api('/api/konzerne')).map((k) => ({ ...k, _name: k.name, _farbe: k.farbe })); }

  async function konzernSpeichern(k) {
    if (await aktion(`/api/admin/konzerne/${k.id}`, { method: 'PUT', body: { name: k._name, farbe: k._farbe } })) {
      melden(`${k._name} gespeichert.`); geaendert(); konzerneLaden();
    }
  }
  async function konzernLoeschen(k) {
    if (!(await bestaetigen(`Firma ${k.name} wirklich löschen?`, 'Löschen'))) return;
    try {
      await api(`/api/admin/konzerne/${k.id}`, { method: 'DELETE' });
    } catch (e) {
      if (e.code !== 'ausser_haus') return melden(e.message, 'fehler');
      // Es sind noch Geräte „raus“ gemerkt (z. B. längst verbaut): ein zweites Mal nachfragen
      if (!(await bestaetigen(`${e.message}\n\nMit der Firma werden auch diese Merker gelöscht. Der Verlauf bleibt.`, 'Trotzdem löschen'))) return;
      if (!(await aktion(`/api/admin/konzerne/${k.id}?trotzdem=true`, { method: 'DELETE' }))) return;
    }
    melden(`${k.name} gelöscht.`); geaendert(); konzerneLaden();
  }
  async function konzernNeu() {
    if (!neuName.trim()) return;
    const farben = ['#eab308', '#1d4ed8', '#16a34a', '#dc2626', '#9333ea', '#ea580c', '#0891b2', '#db2777'];
    if (await aktion('/api/admin/konzerne', { method: 'POST', body: { name: neuName, farbe: farben[konzerne.length % farben.length] } })) {
      melden(`${neuName} angelegt.`); neuName = ''; geaendert(); konzerneLaden();
    }
  }

  // ---- Verlauf
  let verlauf = $state([]);
  let verlaufSuche = $state('');
  let verlaufVon = $state('');
  let verlaufBis = $state('');
  let vTimer;
  const verlaufFilter = () => new URLSearchParams({ q: verlaufSuche, von: verlaufVon, bis: verlaufBis });
  async function verlaufLaden() {
    verlauf = await api(`/api/admin/verlauf?${verlaufFilter()}&grenze=1000`).catch(() => []);
  }
  function verlaufExcel() {
    const q = verlaufFilter(); q.set('token', admin.token);
    window.location.href = `/api/admin/verlauf/excel?${q}`;
  }
  function verlaufPdf() {
    const q = verlaufFilter(); q.set('token', admin.token);
    window.open(`/druck/verlauf?${q}`, '_blank');
  }

  // Verlauf löschen (nur Chef)
  let loeschOffen = $state(false);
  let loeschArt = $state('bis');      // bis | alles
  let loeschBis = $state('');
  function loeschDialog() {
    const d = new Date(); d.setFullYear(d.getFullYear() - 1);
    loeschBis = d.toISOString().slice(0, 10);
    loeschArt = 'bis';
    loeschOffen = true;
  }
  async function verlaufLoeschen() {
    const [j, m, t] = loeschBis.split('-');
    const text = loeschArt === 'alles'
      ? 'Den GESAMTEN Verlauf löschen?'
      : `Alle Verlaufseinträge bis einschließlich ${t}.${m}.${j} löschen?`;
    if (!(await bestaetigen(`${text}\n\nVorher wird automatisch eine Sicherung angelegt (Excel & Backup → Datensicherung). ` +
      'Tipp: Vorher als Excel herunterladen, wenn die Einträge aufgehoben werden sollen.', 'Verlauf löschen'))) return;
    const r = await aktion('/api/admin/verlauf/loeschen', { method: 'POST', body: { bis: loeschArt === 'alles' ? null : loeschBis } });
    if (r) { loeschOffen = false; melden(`${r.geloescht} Einträge gelöscht.`); verlaufLaden(); }
  }
  function datum(z) {
    const [d, t] = z.split(' ');
    const [j, m, tag] = d.split('-');
    return `${tag}.${m}.${j} ${t.slice(0, 5)}`;
  }

  // ---- PIN
  let pinAlt = $state(''), pinNeu = $state(''), pinNeu2 = $state('');
  async function pinAendern() {
    if (pinNeu !== pinNeu2) return melden('Die neue PIN und die Wiederholung stimmen nicht überein.', 'fehler');
    if (await aktion('/api/admin/pin', { method: 'POST', body: { alt: pinAlt, neu: pinNeu } })) {
      melden('PIN geändert.'); pinAlt = pinNeu = pinNeu2 = '';
    }
  }

  onMount(konzerneLaden);
  $effect(() => {
    daten.version;
    if (reiter === 'verlauf') verlaufLaden();
    if (reiter === 'konzerne') konzerneLaden();
  });

  // [id, Text, nur für Chef]
  const ALLE_REITER = [['lagerplan', 'Lagerplan', true], ['artikel', 'Artikel', false], ['nachbestellen', 'Nachbestellen', false],
    ['inventur', 'Inventur', false], ['einraeumen', 'Neu einräumen', false], ['aufraeumen', 'Aufräumen', true], ['versand', 'Versand', false], ['verlauf', 'Verlauf', false], ['drucken', 'Drucken & Etiketten', false],
    ['konzerne', 'Firmen', true], ['daten', 'Excel & Backup', false], ['benutzer', 'Benutzer', true],
    ['updates', 'Updates', true], ['pin', 'Meine PIN', false]];
  let REITER = $derived(ALLE_REITER.filter(([, , chef]) => !chef || istChef()));
  // Vier Bereiche statt einer langen Reihe – alles bleibt mit einem Klick erreichbar
  const BEREICHE = [
    ['Lager', ['lagerplan', 'einraeumen', 'inventur', 'aufraeumen', 'drucken']],
    ['Bestand', ['artikel', 'konzerne', 'versand']],
    ['Auswertung', ['nachbestellen', 'verlauf']],
    ['Einstellungen', ['benutzer', 'pin', 'daten', 'updates']],
  ];
  let bereiche = $derived(BEREICHE.map(([name, ids]) => ({ name, punkte: ids.map((i) => REITER.find(([r]) => r === i)).filter(Boolean) })).filter((b) => b.punkte.length));
  const AKTION_FARBE = { Entnahme: '#15803d', 'Entnahme (Rückgabe möglich)': '#15803d', Eingelagert: '#1d4ed8', Umgelagert: '#ca8a04',
    Gelöscht: '#dc2626', Zurückgebracht: '#0891b2', Verbaut: '#7c3aed', Inventur: '#a16207' };
</script>

<div class="rahmen">
<nav class="seitennav" aria-label="Verwaltung">
  {#each bereiche as b (b.name)}
    <div class="bereich">
      <h3>{b.name}</h3>
      {#each b.punkte as [id, text] (id)}<button class:an={reiter === id} aria-current={reiter === id ? 'page' : undefined} onclick={() => (reiter = id)}>{text}</button>{/each}
    </div>
  {/each}
</nav>
<div class="inhaltsspalte">

{#if reiter === 'lagerplan'}
  <Lagerplan />
{:else if reiter === 'artikel'}
  <Artikel />
{:else if reiter === 'nachbestellen'}
  <Nachbestellen />
{:else if reiter === 'einraeumen'}
  <Einraeumen />
{:else if reiter === 'inventur'}
  <Inventur />
{:else if reiter === 'benutzer'}
  <Benutzer />
{:else if reiter === 'versand'}
  <Versand />
{:else if reiter === 'aufraeumen'}
  <Aufraeumen />
{:else if reiter === 'updates'}
  <Updates />
{:else if reiter === 'konzerne'}
  <div class="karte">
    <table>
      <thead><tr><th>Logo</th><th>Farbe</th><th>Name</th><th>Bestand</th><th></th></tr></thead>
      <tbody>
        {#each konzerne as k (k.id)}
          <tr>
            <td><KonzernLogo konzern={k} geaendert={() => { geaendert(); konzerneLaden(); }} /></td>
            <td><input type="color" bind:value={k._farbe} aria-label="Farbe" /></td>
            <td><input class="txt" bind:value={k._name} maxlength="60" /></td>
            <td class="grau">{k.stueck} Geräte · {k.eintraege} Plätze</td>
            <td class="rechts">
              <button class="knopf klein" disabled={k._name === k.name && k._farbe === k.farbe} onclick={() => konzernSpeichern(k)}>Speichern</button>
              <button class="knopf klein gefahr" onclick={() => konzernLoeschen(k)}>Löschen</button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
    <form class="neu" onsubmit={(e) => { e.preventDefault(); konzernNeu(); }}>
      <input class="txt" bind:value={neuName} placeholder="Neue Firma, z. B. Netto" maxlength="60" />
      <button class="knopf haupt" disabled={!neuName.trim()}>+ Anlegen</button>
    </form>
  </div>
{:else if reiter === 'verlauf'}
  <div class="karte">
    <div class="vfilter">
      <input class="txt such" bind:value={verlaufSuche} placeholder="Verlauf durchsuchen (Gerät, Firma, Person, Regal …)"
        oninput={() => { clearTimeout(vTimer); vTimer = setTimeout(verlaufLaden, 200); }} />
      <label class="datum"><span>von</span><input type="date" class="txt" bind:value={verlaufVon} onchange={verlaufLaden} /></label>
      <label class="datum"><span>bis</span><input type="date" class="txt" bind:value={verlaufBis} onchange={verlaufLaden} /></label>
      {#if verlaufVon || verlaufBis}
        <button class="knopf klein" onclick={() => { verlaufVon = ''; verlaufBis = ''; verlaufLaden(); }}>Zeitraum zurücksetzen</button>
      {/if}
    </div>
    <div class="vwerkzeug">
      <span class="grau">{verlauf.length >= 1000 ? 'Die neuesten 1000' : verlauf.length} Einträge{verlaufSuche || verlaufVon || verlaufBis ? ' (gefiltert)' : ''}</span>
      <button class="knopf klein" onclick={verlaufExcel} title="Alle Einträge mit den aktuellen Filtern">Als Excel herunterladen</button>
      <button class="knopf klein" onclick={verlaufPdf} title="Druckansicht – dort „Als PDF speichern“ wählen">Drucken / als PDF</button>
      {#if istChef()}<button class="knopf klein gefahr" onclick={loeschDialog}>Verlauf löschen …</button>{/if}
    </div>
    {#if verlauf.length === 0}
      <p class="grau">Keine Einträge.</p>
    {:else}
      <div class="vliste">
        {#each verlauf as v, i (v.id)}
          {#if i === 0 || verlauf[i - 1].zeit.slice(0, 10) !== v.zeit.slice(0, 10)}
            <div class="vtag">{new Date(v.zeit.slice(0, 10) + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</div>
          {/if}
          <div class="vzeile">
            <time>{v.zeit.slice(11, 16)}</time>
            <span class="aktion" style="--f:{AKTION_FARBE[v.aktion] ?? '#64748b'}">{v.aktion}</span>
            <span class="was">{v.anzahl > 1 ? `${v.anzahl} × ` : ''}{v.geraet || v.nach}
              <small>{[v.konzern, [v.von, v.geraet ? v.nach : ''].filter(Boolean).join(' → ')].filter(Boolean).join(' · ')}</small></span>
            <span class="wer">{v.person}</span>
          </div>
        {/each}
      </div>
    {/if}
  </div>
{:else if reiter === 'drucken'}
  <Drucken />
{:else if reiter === 'daten'}
  <Daten />
{:else if reiter === 'pin'}
  <form class="karte pin" onsubmit={(e) => { e.preventDefault(); pinAendern(); }}>
    <label class="feld"><span>Bisherige PIN</span><input type="password" inputmode="numeric" maxlength="8" autocomplete="off" bind:value={pinAlt} /></label>
    <label class="feld"><span>Neue PIN (4 bis 8 Ziffern)</span><input type="password" inputmode="numeric" maxlength="8" autocomplete="off" bind:value={pinNeu} /></label>
    <label class="feld"><span>Neue PIN wiederholen</span><input type="password" inputmode="numeric" maxlength="8" autocomplete="off" bind:value={pinNeu2} /></label>
    <button class="knopf haupt" disabled={!pinAlt || !/^\d{4,8}$/.test(pinNeu) || !pinNeu2}>PIN ändern</button>
  </form>
{/if}

</div></div>

{#if loeschOffen}
  <Modal titel="Verlauf löschen" onschliessen={() => (loeschOffen = false)}>
    <div class="wahl spalte">
      <button class:an={loeschArt === 'bis'} onclick={() => (loeschArt = 'bis')}>Ältere Einträge löschen</button>
      <button class:an={loeschArt === 'alles'} onclick={() => (loeschArt = 'alles')}>Gesamten Verlauf löschen</button>
    </div>
    {#if loeschArt === 'bis'}
      <label class="feld" style="margin-top:14px"><span>Alles bis einschließlich</span><input type="date" bind:value={loeschBis} /></label>
    {/if}
    <p class="grau">Vorher wird automatisch gesichert. Der Löschvorgang selbst wird im Verlauf vermerkt.</p>
    {#snippet fuss()}
      <button class="knopf" onclick={() => (loeschOffen = false)}>Abbrechen</button>
      <button class="knopf gefahr voll" disabled={loeschArt === 'bis' && !loeschBis} onclick={verlaufLoeschen}>Löschen …</button>
    {/snippet}
  </Modal>
{/if}

<style>
  .rahmen { display: grid; grid-template-columns: 168px minmax(0, 1fr); gap: 28px; align-items: start; }
  .inhaltsspalte { min-width: 0; }
  .seitennav { position: sticky; top: 80px; max-height: calc(100vh - 100px); overflow-y: auto; padding-left: 10px; margin-left: -10px; display: flex; flex-direction: column; gap: 18px; }
  .bereich { display: flex; flex-direction: column; }
  .bereich h3 { margin: 0 0 4px; font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--grau); font-weight: 600; }
  .bereich button { text-align: left; border: 0; background: none; padding: 7px 10px; margin-left: -10px; border-radius: var(--r); font-size: 14.5px; color: var(--text); cursor: pointer; }
  .bereich button:hover { background: var(--hell); }
  .bereich button.an { background: var(--dunkel); color: var(--auf-dunkel); font-weight: 600; }
  @media (max-width: 1000px) { .rahmen { grid-template-columns: 140px minmax(0, 1fr); gap: 20px; } .bereich button { font-size: 13.5px; padding: 9px 10px; } }
  @media (max-width: 680px) { /* Handy: Bereiche übereinander, Punkte nebeneinander */
    .rahmen { grid-template-columns: minmax(0, 1fr); }
    .seitennav { position: static; max-height: none; gap: 10px; }
    .bereich { flex-direction: row; flex-wrap: wrap; gap: 4px; }
    .bereich h3 { width: 100%; margin: 0; }
    .bereich button { margin: 0; border: 1px solid var(--linie); background: var(--flaeche); }
  }
  .vliste { border-top: 1px solid var(--linie); }
  .vtag { font-size: 12px; font-weight: 600; color: var(--grau); padding: 16px 0 6px; }
  .vzeile { display: grid; grid-template-columns: 48px 118px minmax(0, 1fr) auto; gap: 14px; padding: 9px 0; border-bottom: 1px solid var(--linie); align-items: baseline; font-size: 14.5px; }
  .vzeile time, .vzeile small { color: var(--grau); font-size: 13px; }
  .vzeile .aktion { font-size: 13.5px; }
  .vzeile .was { min-width: 0; } .vzeile .was small { display: block; }
  .vzeile .wer { color: var(--grau); font-size: 13px; text-align: right; }
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 16px 18px; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th { text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: .05em; color: var(--grau); padding: 8px; border-bottom: 1px solid var(--linie); }
  td { padding: 8px; border-bottom: 1px solid var(--linie); vertical-align: middle; }
  .rechts { text-align: right; white-space: nowrap; }
  .grau { color: var(--grau); }
  .txt { padding: 9px 12px; border: 1px solid var(--linie); border-radius: var(--r); font-size: 16px; width: 100%; }
  input[type='color'] { width: 44px; height: 36px; border: 0; background: none; cursor: pointer; }
  .neu { display: flex; gap: 10px; margin-top: 14px; }
  .such { flex: 1; min-width: 240px; }
  .vfilter { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 10px; }
  .datum { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--grau); }
  .datum input { width: 150px; }
  .vwerkzeug { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-bottom: 12px; }
  .vwerkzeug .grau { margin-right: auto; font-size: 13px; }
  .spalte { flex-direction: column; align-items: stretch; }
  .aktion { color: var(--f); font-weight: 600; }
  :global([data-thema=dunkel]) .aktion { color: color-mix(in oklab, var(--f) 52%, white); }
  .pin { max-width: 420px; }
  @media (max-width: 680px) { .vzeile { grid-template-columns: 44px minmax(0, 1fr) auto; } .vzeile .was { grid-column: 2 / -1; } .vzeile .aktion { grid-column: 2; } .vzeile .wer { grid-row: 1; grid-column: 3; } }
</style>
