<script>
  // Was fehlt? Artikel unter Mindestbestand (rot) bzw. unter Sollbestand (gelb).
  import { api, daten } from './zustand.svelte.js';

  let liste = $state([]);
  let nurMindest = $state(false);
  $effect(() => { daten.version; api('/api/admin/nachbestellen').then((l) => (liste = l)).catch(() => (liste = [])); });

  let sichtbar = $derived(nurMindest ? liste.filter((a) => a.stufe === 'unter_mindest') : liste);
  let gruppen = $derived.by(() => {
    const g = new Map();
    for (const a of sichtbar) {
      if (!g.has(a.konzern.id)) g.set(a.konzern.id, { konzern: a.konzern, artikel: [] });
      g.get(a.konzern.id).artikel.push(a);
    }
    return [...g.values()];
  });

  function drucken() { window.print(); }
</script>

<div class="karte">
  <div class="kopf">
    <p>
      <span class="punkt rot"></span> unter Mindestbestand ({liste.filter((a) => a.stufe === 'unter_mindest').length})
      <span class="punkt gelb"></span> unter Sollbestand ({liste.filter((a) => a.stufe === 'unter_soll').length})
    </p>
    <label class="haken"><input type="checkbox" bind:checked={nurMindest} /> nur unter Mindestbestand</label>
    <button class="knopf klein" onclick={drucken}>Drucken</button>
  </div>
  <p class="grau">Mindest- und Sollbestand kommen aus der BC-Liste oder werden je Artikel unter „Artikel“ eingetragen. Artikel ohne diese Angaben erscheinen hier nie.</p>

  {#if !sichtbar.length}
    <p class="ok">Nichts nachzubestellen.</p>
  {/if}
  {#each gruppen as g (g.konzern.id)}
    <h3><i style="background:{g.konzern.farbe}"></i>{g.konzern.name}</h3>
    <table>
      <thead><tr><th></th><th>Artikel</th><th>Bereich</th><th class="zahl">Im Lager</th><th class="zahl">Mindest</th><th class="zahl">Soll</th><th class="zahl">Bis Soll fehlen</th></tr></thead>
      <tbody>
        {#each g.artikel as a (a.id)}
          <tr>
            <td><span class="punkt {a.stufe === 'unter_mindest' ? 'rot' : 'gelb'}"></span></td>
            <td><b>{a.name}</b>{#if a.beschreibung}<div class="grau klein">{a.beschreibung}</div>{/if}</td>
            <td class="klein">{a.bereich}</td>
            <td class="zahl">{a.bestand}</td>
            <td class="zahl">{a.mindestbestand ?? '–'}</td>
            <td class="zahl">{a.sollbestand ?? '–'}</td>
            <td class="zahl fett">{a.fehlt_bis_soll}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/each}
</div>

<style>
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 16px 18px; }
  .kopf { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; }
  .kopf p { margin: 0; margin-right: auto; display: flex; gap: 8px; align-items: center; }
  .haken { display: flex; gap: 6px; align-items: center; cursor: pointer; }
  .punkt { display: inline-block; width: 12px; height: 12px; border-radius: 50%; }
  .rot { background: #dc2626; } .gelb { background: #eab308; }
  h3 { display: flex; align-items: center; gap: 8px; margin: 20px 0 6px; }
  h3 i { width: 12px; height: 12px; border-radius: 50%; display: inline-block; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  th { text-align: left; font-size: 12px; text-transform: uppercase; color: var(--grau); padding: 6px; border-bottom: 1px solid var(--linie); }
  td { padding: 6px; border-bottom: 1px solid var(--linie); vertical-align: top; }
  .zahl { text-align: right; } .fett { font-weight: 650; }
  .grau { color: var(--grau); } .klein { font-size: 12.5px; }
  .ok { font-size: 18px; }
  @media (max-width: 1100px) { th:nth-child(3), td:nth-child(3) { display: none; } }
</style>
