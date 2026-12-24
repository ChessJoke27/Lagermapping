<script>
  // Anmeldung für die Verwaltung: erst den Namen wählen, dann die eigene PIN (4 bis 8 Ziffern).
  // Beim allerersten Mal wird hier die PIN für „Chef“ festgelegt. Wer vom Chef eine Start-PIN bekommen hat,
  // legt nach dem ersten Anmelden gleich die eigene fest.
  import { onMount, tick } from 'svelte';
  import Modal from './Modal.svelte';
  import { admin, api, melden } from './zustand.svelte.js';

  let { onschliessen } = $props();

  const MAX = 8;
  let bereit = $state(false);
  let personen = $state([]);
  let person = $state(null);
  let schritt = $state('pin');     // name | pin | neu | nochmal
  let ersteMal = $state(false);    // es gibt noch gar keine PIN
  let pin = $state('');
  let fehler = $state('');
  let laeuft = $state(false);
  let gemerkt = '';                // erste Eingabe beim Festlegen
  let sitzung = null;              // angemeldet mit Start-PIN, eigene fehlt noch
  let startPin = '';
  let feld = $state();

  onMount(async () => {
    try {
      const s = await api('/api/admin/status');
      personen = s.personen;
      ersteMal = !s.pin_gesetzt;
      if (ersteMal) schritt = 'neu';
      else if (personen.length === 1) person = personen[0];
      else schritt = 'name';
    } catch (e) { fehler = e.message; }
    bereit = true;
    fokus();
  });

  async function fokus() { await tick(); feld?.focus(); }
  function waehlen(p) { person = p; schritt = 'pin'; pin = fehler = ''; fokus(); }
  function zurueck() { person = null; schritt = 'name'; pin = fehler = ''; }

  function taste(z) {
    fehler = '';
    if (z === '⌫') pin = pin.slice(0, -1);
    else if (pin.length < MAX) pin += z;
    feld?.focus();
  }

  function fertig(r) {
    admin.token = r.token; admin.id = r.id; admin.name = r.name; admin.rolle = r.rolle;
    onschliessen();
  }

  async function los() {
    if (laeuft) return;
    fehler = '';
    if (!/^\d{4,8}$/.test(pin)) { fehler = 'Die PIN hat 4 bis 8 Ziffern.'; return; }
    if (schritt === 'neu') {
      if (sitzung && pin === startPin) { fehler = 'Bitte eine andere PIN als die Start-PIN wählen.'; pin = ''; return; }
      gemerkt = pin; pin = ''; schritt = 'nochmal'; return;
    }
    if (schritt === 'nochmal' && pin !== gemerkt) {
      fehler = 'Die beiden Eingaben stimmen nicht überein. Bitte noch einmal.'; schritt = 'neu'; pin = ''; return;
    }
    laeuft = true;
    try {
      if (sitzung) {
        await api('/api/admin/pin', { method: 'POST', body: { alt: startPin, neu: pin }, token: sitzung.token });
        melden('Eigene PIN gespeichert.');
        fertig(sitzung);
        return;
      }
      const r = await api('/api/admin/anmelden', { method: 'POST', body: { pin, benutzer_id: person?.id ?? null } });
      if (!r.wechsel) { fertig(r); return; }
      sitzung = r; startPin = pin; pin = ''; schritt = 'neu';
    } catch (e) {
      fehler = e.message;
      pin = '';
    } finally {
      laeuft = false;
      feld?.focus();
    }
  }

  const FARBEN = ['#b5121b', '#2f5fa8', '#2d7d5a', '#8a5a14', '#6a4a9c', '#1f7482', '#a03d6d', '#55606e'];
  let titel = $derived(schritt === 'name' ? 'Wer bist du?' : schritt === 'pin' ? (person ? `Hallo ${person.name}` : 'Anmelden')
    : schritt === 'neu' ? 'Eigene PIN festlegen' : 'PIN wiederholen');
  let info = $derived(schritt === 'pin' ? 'Bitte deine PIN eingeben.'
    : schritt === 'nochmal' ? 'Bitte dieselbe PIN zur Kontrolle noch einmal eingeben.'
    : ersteMal ? 'Es gibt noch keine PIN. Denk dir 4 bis 8 Ziffern aus – sie gehören dem Benutzer „Chef“. Weitere Personen lassen sich danach unter „Benutzer“ anlegen.'
    : 'Das war deine Start-PIN. Denk dir jetzt eine eigene mit 4 bis 8 Ziffern aus – dann kennt sie sonst niemand.');
</script>

<Modal {titel} {onschliessen}>
  {#if !bereit}
    <p class="info">Einen Moment …</p>
  {:else if schritt === 'name'}
    <div class="personen">
      {#each personen as p (p.id)}
        <button type="button" onclick={() => waehlen(p)}>
          <i style="background:{FARBEN[p.id % FARBEN.length]}">{p.name.slice(0, 1).toUpperCase()}</i><span>{p.name}</span>
        </button>
      {/each}
    </div>
    {#if fehler}<p class="fehler" role="alert">{fehler}</p>{/if}
  {:else}
    <p class="info">{info}</p>
    <form onsubmit={(e) => { e.preventDefault(); los(); }}>
      <!-- Acht Plätze: die ersten vier müssen gefüllt sein, die übrigen sind freiwillig -->
      <div class="stellen" class:falsch={fehler}>
        {#each Array(MAX) as _, i}<span class:voll={i < pin.length} class:dran={i === pin.length} class:frei={i > 3}></span>{/each}
        <input bind:this={feld} type="password" inputmode="numeric" autocomplete="off" maxlength={MAX}
          bind:value={pin} aria-label="PIN, 4 bis 8 Ziffern"
          oninput={() => { pin = pin.replace(/\D/g, '').slice(0, MAX); fehler = ''; }} />
      </div>
      <p class="fehler" role="alert">{fehler}</p>
      <div class="block">
        {#each ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'] as z}
          <button type="button" onclick={() => taste(z)} aria-label={z === '⌫' ? 'Letzte Ziffer löschen' : z}>{z}</button>
        {/each}
        <button type="submit" class="ok" disabled={pin.length < 4 || laeuft}>{schritt === 'neu' ? 'Weiter' : 'OK'}</button>
      </div>
    </form>
    {#if schritt === 'pin' && personen.length > 1}
      <button type="button" class="knopf andere" onclick={zurueck}>← Andere Person</button>
    {/if}
  {/if}
</Modal>

<style>
  .info { margin: 0 0 14px; color: var(--grau); }
  .personen { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; }
  .personen button {
    display: flex; align-items: center; gap: 12px; padding: 14px; font-size: 18px; font-weight: 600; text-align: left;
    border: 1px solid var(--linie); border-radius: var(--r); background: var(--flaeche); color: inherit; cursor: pointer; min-width: 0;
  }
  .personen button:hover { background: var(--hell); border-color: var(--grau); }
  .personen span { overflow: hidden; text-overflow: ellipsis; }
  .personen i {
    flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center;
    color: #fff; font-style: normal; font-size: 18px; font-weight: 700;
  }
  .stellen { position: relative; display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; }
  .stellen span {
    height: 54px; border: 1.5px solid var(--grau); border-radius: var(--r); display: grid; place-items: center; background: var(--flaeche);
  }
  .stellen span.frei { border-style: dashed; opacity: .55; }
  .stellen span.voll { opacity: 1; border-style: solid; border-color: var(--dunkel); }
  .stellen span.voll::after { content: ''; width: 14px; height: 14px; border-radius: 50%; background: var(--text, currentColor); }
  .stellen:focus-within span.dran { border: 2px solid var(--dunkel); }
  .stellen.falsch span { border-color: var(--rot-text); }
  .stellen input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: text; }
  .fehler { color: var(--rot-text); margin: 8px 0 0; font-weight: 600; min-height: 1.4em; }
  .block { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 8px; }
  .block button {
    height: 60px; font-size: 25px; font-weight: 600; border-radius: var(--r); border: 1px solid var(--linie);
    background: var(--flaeche); color: inherit; cursor: pointer;
  }
  .block button:hover { background: var(--hell); }
  .block .ok { background: var(--dunkel); color: var(--auf-dunkel); border-color: var(--dunkel); font-size: 21px; }
  .block .ok:disabled { opacity: .4; cursor: default; }
  .andere { margin-top: 14px; }
</style>
