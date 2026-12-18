<script>
  // Versand an flex|pos und Geräte, die gerade raus sind
  import { onMount } from 'svelte';
  import { api, melden, bestaetigen, geaendert, istChef } from './zustand.svelte.js';

  let d = $state({ regal_id: null, regale: [], versand: [], raus: [] });
  async function laden() { d = await api('/api/admin/scan/versand'); }
  onMount(laden);

  async function regalSetzen(e) {
    const regal_id = e.currentTarget.value ? Number(e.currentTarget.value) : null;
    try { await api('/api/admin/scan/versandregal', { method: 'POST', body: { regal_id } }); melden('Versandregal gespeichert.'); await laden(); }
    catch (x) { melden(x.message, 'fehler'); }
  }
  async function versendet(g) {
    if (!(await bestaetigen(`${g.name} (SN ${g.seriennummer}) wurde an flex|pos verschickt?`, 'Versendet', false))) return;
    try { await api(`/api/admin/scan/versand/${g.id}/versendet`, { method: 'POST' }); geaendert(); await laden(); }
    catch (x) { melden(x.message, 'fehler'); }
  }
  const datum = (z) => new Date(z.replace(' ', 'T')).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' });
</script>

<section class="karte">
  <div class="kopf">
    <div>
      <h2>Versand an flex|pos</h2>
      <p class="grau">Altgeräte, die beim Scannen „Rein ins Lager“ als Versand markiert wurden. Nach dem Verschicken abhaken.</p>
    </div>
    <label class="regal">Versandregal
      <select value={d.regal_id ?? ''} onchange={regalSetzen} disabled={!istChef()}>
        <option value="">– keins –</option>
        {#each d.regale as r (r.id)}<option value={r.id}>{r.name}</option>{/each}
      </select>
    </label>
  </div>
  {#if d.versand.length === 0}
    <p class="grau">Im Versandregal liegt nichts.</p>
  {:else}
    <div class="liste">
      {#each d.versand as g (g.id)}
        <div class="zeile">
          <span><b>{g.name}</b> <span class="grau">· {g.konzern}</span></span>
          <span class="mono">SN {g.seriennummer}</span>
          <span class="grau">{g.fach} · seit {datum(g.geaendert)}</span>
          <button class="knopf klein haupt" onclick={() => versendet(g)}>Versendet</button>
        </div>
      {/each}
    </div>
  {/if}
</section>

<section class="karte">
  <h2>Gerade raus</h2>
  <p class="grau">Geräte mit Seriennummer, die rausgegeben und noch nicht zurückgescannt wurden.</p>
  {#if d.raus.length === 0}
    <p class="grau">Nichts raus.</p>
  {:else}
    <div class="liste">
      {#each d.raus as g (g.id)}
        <div class="zeile">
          <span><b>{g.name}</b> <span class="grau">· {g.konzern}</span></span>
          <span class="mono">SN {g.seriennummer}</span>
          <span class="grau">seit {datum(g.geaendert)}{g.letzter_fach ? ` · vorher ${g.letzter_fach}` : ''}</span>
          <span></span>
        </div>
      {/each}
    </div>
  {/if}
</section>

<style>
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 18px 20px; margin-bottom: 16px; }
  h2 { font-size: 16px; margin: 0 0 4px; }
  p { margin: 0 0 12px; }
  .kopf { display: flex; justify-content: space-between; gap: 20px; align-items: flex-start; }
  .regal { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--grau); }
  .liste { border: 1px solid var(--linie); border-radius: var(--r); }
  .zeile { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1.2fr) auto; gap: 14px; align-items: center; padding: 10px 14px; }
  .zeile + .zeile { border-top: 1px solid var(--linie); }
  .mono { font-family: var(--mono); font-size: 13px; }
</style>
