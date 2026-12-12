<script>
  // Anmeldung für die Verwaltung. Beim allerersten Mal wird hier die PIN festgelegt.
  import { onMount } from 'svelte';
  import Modal from './Modal.svelte';
  import { admin, api } from './zustand.svelte.js';

  let { onschliessen } = $props();

  let pinGesetzt = $state(true);
  let pin = $state('');
  let wiederholung = $state(null); // beim Festlegen: erste Eingabe merken
  let fehler = $state('');
  let feld;

  onMount(async () => {
    pinGesetzt = (await api('/api/admin/status')).pin_gesetzt;
    feld?.focus();
  });

  function taste(z) {
    fehler = '';
    if (z === '⌫') pin = pin.slice(0, -1);
    else if (pin.length < 8) pin += z;
    feld?.focus();
  }

  async function los() {
    fehler = '';
    if (!/^\d{4,8}$/.test(pin)) { fehler = 'Die PIN hat 4 bis 8 Ziffern.'; return; }
    if (!pinGesetzt) {
      if (wiederholung === null) { wiederholung = pin; pin = ''; return; }
      if (wiederholung !== pin) { fehler = 'Die beiden Eingaben stimmen nicht überein. Bitte neu beginnen.'; wiederholung = null; pin = ''; return; }
    }
    try {
      const r = await api('/api/admin/anmelden', { method: 'POST', body: { pin } });
      admin.token = r.token; admin.name = r.name; admin.rolle = r.rolle;
      onschliessen();
    } catch (e) {
      fehler = e.message;
      pin = '';
    }
  }

  let titel = $derived(pinGesetzt ? 'Verwaltung – eigene PIN eingeben' : 'Neue PIN festlegen');
</script>

<Modal {titel} {onschliessen}>
  {#if !pinGesetzt}
    <p class="info">
      {wiederholung === null
        ? 'Es gibt noch keine PIN. Bitte eine PIN mit 4–8 Ziffern ausdenken – sie gehört dem Benutzer „Chef“. Weitere Personen mit eigener PIN lassen sich danach unter „Benutzer“ anlegen.'
        : 'Bitte dieselbe PIN zur Kontrolle noch einmal eingeben.'}
    </p>
  {/if}
  <form onsubmit={(e) => { e.preventDefault(); los(); }}>
    <input bind:this={feld} class="pin" type="password" inputmode="numeric" autocomplete="off"
      bind:value={pin} maxlength="8" aria-label="PIN"
      oninput={() => { pin = pin.replace(/\D/g, ''); fehler = ''; }} />
    {#if fehler}<p class="fehler">{fehler}</p>{/if}
    <div class="block">
      {#each ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'] as z}
        <button type="button" onclick={() => taste(z)}>{z}</button>
      {/each}
      <button type="submit" class="ok">OK</button>
    </div>
  </form>
</Modal>

<style>
  .info { margin: 0 0 14px; color: var(--grau); }
  .pin {
    width: 100%; font-size: 34px; letter-spacing: .4em; text-align: center; padding: 12px;
    border: 1px solid var(--linie); border-radius: var(--r);
  }
  .pin:focus { outline: 0; border-color: var(--dunkel); }
  .fehler { color: var(--rot-text); margin: 10px 0 0; font-weight: 600; }
  .block { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 16px; }
  .block button {
    height: 64px; font-size: 26px; font-weight: 600; border-radius: var(--r); border: 1px solid var(--linie);
    background: var(--flaeche); cursor: pointer;
  }
  .block button:hover { background: var(--hell); }
  .block .ok { background: var(--dunkel); color: var(--auf-dunkel); border-color: var(--dunkel); }
</style>
