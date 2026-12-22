<script>
  // Mitgenommen mit möglicher Rückgabe – auf der Startseite. Zurückbringen geht ohne PIN.
  import Modal from './Modal.svelte';
  import SnWahl from './SnWahl.svelte';
  import { api, aktion, melden, geaendert, daten } from './zustand.svelte.js';

  let liste = $state([]);
  let offen = $state(null);
  let zurueck = $state(0);
  let snWahl = $state([]);
  let snOffen = $state(false);

  async function laden() { liste = await api('/api/unterwegs').catch(() => []); }
  $effect(() => { daten.version; laden(); });

  function datum(z) {
    const [d, t] = z.split(' ');
    const [, m, tag] = d.split('-');
    return `${tag}.${m}. ${t.slice(0, 5)}`;
  }

  function oeffnen(u) { offen = u; zurueck = Math.min(1, u.anzahl); snWahl = []; }

  async function erledigen() {
    const u = offen;
    const r = await aktion(`/api/unterwegs/${u.id}/zurueck`, { method: 'POST', body: { zurueck, seriennummern: snWahl } });
    if (!r) return;
    offen = null;
    geaendert();
    const teile = [];
    if (zurueck) teile.push(`${zurueck} zurück in ${u.fach}`);
    if (r.verbaut) teile.push(`${r.verbaut} verbaut`);
    melden(`${u.name}: ${teile.join(', ')}.`);
  }
</script>

{#if liste.length}
  <section class="unterwegs">
    <h2>Unterwegs <small>– mitgenommen, kommt evtl. zurück</small></h2>
    <div class="liste">
      {#each liste as u (u.id)}
        <div class="zeile" style="--farbe:{u.konzern.farbe}">
          <span class="text">
            <b>{u.anzahl} × {u.name}</b>
            <small>{u.konzern.name} · aus {u.fach} · {datum(u.zeit)}{u.person ? ` · ${u.person}` : ''}</small>
          </span>
          <button class="knopf" onclick={() => oeffnen(u)}>Erledigen …</button>
        </div>
      {/each}
    </div>
  </section>
{/if}

{#if offen}
  <Modal titel={`${offen.anzahl} × ${offen.name}`} onschliessen={() => (offen = null)}>
    <p>Wie viele kommen zurück ins Lager? Der Rest gilt als verbaut.</p>
    <div class="wahl gross">
      {#each Array.from({ length: offen.anzahl + 1 }, (_, i) => i) as n}
        <button class:an={zurueck === n} onclick={() => (zurueck = n)}>{n === 0 ? 'Keins' : n === offen.anzahl ? `Alle ${n}` : n}</button>
      {/each}
    </div>
    <div class="snz"><SnWahl nummern={offen.seriennummern} gesamt={offen.anzahl} menge={zurueck} bind:wahl={snWahl} bind:offen={snOffen} frage="Welche kommen zurück?" /></div>
    <p class="grau">
      {#if zurueck}{zurueck} Stück kommen zurück in <b>{offen.fach}</b>.{/if}
      {#if offen.anzahl - zurueck}{offen.anzahl - zurueck} Stück {offen.anzahl - zurueck === 1 ? 'wurde' : 'wurden'} verbaut.{/if}
    </p>
    {#snippet fuss()}
      <button class="knopf" onclick={() => (offen = null)}>Abbrechen</button>
      <button class="knopf gruen" disabled={snOffen} onclick={erledigen}>Übernehmen</button>
    {/snippet}
  </Modal>
{/if}

<style>
  .unterwegs { margin-top: 28px; background: var(--gelb-hell); border: 1px solid var(--gelb-linie); border-radius: var(--r); padding: 14px 18px; }
  h2 { margin: 0 0 10px; font-size: 19px; }
  h2 small { font-weight: 400; color: var(--grau); font-size: 14px; }
  .liste { display: flex; flex-direction: column; gap: 8px; }
  .zeile { display: flex; align-items: center; gap: 12px; background: var(--flaeche); border: 1px solid var(--linie); border-left: 3px solid var(--farbe); border-radius: var(--r); padding: 8px 12px; }
  .text { flex: 1; display: flex; flex-direction: column; min-width: 0; }
  .text small { color: var(--grau); }
  .gross button { min-width: 64px; font-size: 18px; }
  .grau { color: var(--grau); }
  .snz { margin-top: 14px; }
</style>
