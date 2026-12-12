<script>
  // Verwaltungsbereich (nur mit PIN): Lagerplan, Konzerne, Verlauf, PIN ändern.
  import { onMount } from 'svelte';
  import Lagerplan from './Lagerplan.svelte';
  import Drucken from './Drucken.svelte';
  import Daten from './Daten.svelte';
  import Tablet from './Tablet.svelte';
  import Artikel from './Artikel.svelte';
  import Nachbestellen from './Nachbestellen.svelte';
  import Inventur from './Inventur.svelte';
  import Benutzer from './Benutzer.svelte';
  import { api, aktion, melden, bestaetigen, geaendert, daten, istChef } from './zustand.svelte.js';

  let reiter = $state(istChef() ? 'lagerplan' : 'artikel');

  // ---- Konzerne
  let konzerne = $state([]);
  let neuName = $state('');
  async function konzerneLaden() { konzerne = (await api('/api/konzerne')).map((k) => ({ ...k, _name: k.name, _farbe: k.farbe })); }

  async function konzernSpeichern(k) {
    if (await aktion(`/api/admin/konzerne/${k.id}`, { method: 'PUT', body: { name: k._name, farbe: k._farbe } })) {
      melden(`${k._name} gespeichert.`); geaendert(); konzerneLaden();
    }
  }
  async function konzernLoeschen(k) {
    if (!(await bestaetigen(`Konzern ${k.name} wirklich löschen?`, 'Löschen'))) return;
    if (await aktion(`/api/admin/konzerne/${k.id}`, { method: 'DELETE' })) { melden(`${k.name} gelöscht.`); geaendert(); konzerneLaden(); }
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
  let vTimer;
  async function verlaufLaden() {
    verlauf = await api(`/api/admin/verlauf?q=${encodeURIComponent(verlaufSuche)}`).catch(() => []);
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
    ['inventur', 'Inventur', false], ['verlauf', 'Verlauf', false], ['drucken', 'Drucken & Etiketten', false],
    ['konzerne', 'Konzerne', true], ['daten', 'Excel & Backup', false], ['benutzer', 'Benutzer', true],
    ['tablet', 'Tablet / iPad', true], ['pin', 'Meine PIN', false]];
  let REITER = $derived(ALLE_REITER.filter(([, , chef]) => !chef || istChef()));
  const AKTION_FARBE = { Entnahme: '#15803d', 'Entnahme (Rückgabe möglich)': '#15803d', Eingelagert: '#1d4ed8', Umgelagert: '#ca8a04',
    Gelöscht: '#dc2626', Zurückgebracht: '#0891b2', Verbaut: '#7c3aed', Inventur: '#a16207' };
</script>

<nav class="wahl reiter">
  {#each REITER as [id, text]}
    <button class:an={reiter === id} onclick={() => (reiter = id)}>{text}</button>
  {/each}
</nav>

{#if reiter === 'lagerplan'}
  <Lagerplan />
{:else if reiter === 'artikel'}
  <Artikel />
{:else if reiter === 'nachbestellen'}
  <Nachbestellen />
{:else if reiter === 'inventur'}
  <Inventur />
{:else if reiter === 'benutzer'}
  <Benutzer />
{:else if reiter === 'konzerne'}
  <div class="karte">
    <table>
      <thead><tr><th>Farbe</th><th>Name</th><th>Bestand</th><th></th></tr></thead>
      <tbody>
        {#each konzerne as k (k.id)}
          <tr>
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
      <input class="txt" bind:value={neuName} placeholder="Neuer Konzern, z. B. Netto" maxlength="60" />
      <button class="knopf haupt" disabled={!neuName.trim()}>+ Anlegen</button>
    </form>
  </div>
{:else if reiter === 'verlauf'}
  <div class="karte">
    <input class="txt such" bind:value={verlaufSuche} placeholder="Verlauf durchsuchen (Gerät, Konzern, Person, Regal …)"
      oninput={() => { clearTimeout(vTimer); vTimer = setTimeout(verlaufLaden, 200); }} />
    {#if verlauf.length === 0}
      <p class="grau">Noch keine Einträge.</p>
    {:else}
      <table>
        <thead><tr><th>Wann</th><th>Was</th><th>Gerät</th><th>Konzern</th><th>Anzahl</th><th>Von → Nach</th><th>Wer</th></tr></thead>
        <tbody>
          {#each verlauf as v (v.id)}
            <tr>
              <td class="nw">{datum(v.zeit)}</td>
              <td><span class="aktion" style="--f:{AKTION_FARBE[v.aktion] ?? '#64748b'}">{v.aktion}</span></td>
              <td>{v.geraet}</td>
              <td>{v.konzern}</td>
              <td>{v.anzahl ?? ''}</td>
              <td class="ort">{v.von}{v.von && v.nach ? ' → ' : ''}{v.nach}</td>
              <td>{v.person}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {/if}
  </div>
{:else if reiter === 'drucken'}
  <Drucken />
{:else if reiter === 'daten'}
  <Daten />
{:else if reiter === 'tablet'}
  <Tablet />
{:else if reiter === 'pin'}
  <form class="karte pin" onsubmit={(e) => { e.preventDefault(); pinAendern(); }}>
    <label class="feld"><span>Bisherige PIN</span><input type="password" inputmode="numeric" bind:value={pinAlt} /></label>
    <label class="feld"><span>Neue PIN (4–8 Ziffern)</span><input type="password" inputmode="numeric" bind:value={pinNeu} /></label>
    <label class="feld"><span>Neue PIN wiederholen</span><input type="password" inputmode="numeric" bind:value={pinNeu2} /></label>
    <button class="knopf haupt" disabled={!pinAlt || !pinNeu || !pinNeu2}>PIN ändern</button>
  </form>
{/if}

<style>
  .reiter { gap: 0; border-bottom: 1px solid var(--linie); margin-bottom: 22px; }
  .reiter button {
    border: 0; background: none; border-radius: 0; padding: 10px 13px; color: var(--grau); font-weight: 550;
    border-bottom: 2px solid transparent; margin-bottom: -1px;
  }
  .reiter button:hover { background: none; color: var(--text); border-color: transparent; border-bottom-color: var(--linie-stark); }
  .reiter button.an { background: none; color: var(--text); border-bottom-color: var(--dunkel); }
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 16px 18px; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th { text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: .05em; color: var(--grau); padding: 8px; border-bottom: 1px solid var(--linie); }
  td { padding: 8px; border-bottom: 1px solid var(--linie); vertical-align: middle; }
  .rechts { text-align: right; white-space: nowrap; }
  .grau { color: var(--grau); }
  .txt { padding: 9px 12px; border: 1px solid var(--linie); border-radius: var(--r); font-size: 16px; width: 100%; }
  input[type='color'] { width: 44px; height: 36px; border: 0; background: none; cursor: pointer; }
  .neu { display: flex; gap: 10px; margin-top: 14px; }
  .such { margin-bottom: 12px; }
  .nw { white-space: nowrap; }
  .ort { font-size: 13px; }
  .aktion { color: var(--f); font-weight: 600; }
  .pin { max-width: 420px; }
</style>
