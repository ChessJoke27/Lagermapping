<script>
  // Piktogramm aussuchen (Knopf, der die Auswahl aufklappt).
  import { PIKTOGRAMME, GRUPPEN, PIKTO } from './piktogramme.js';
  let { wert = $bindable('') } = $props();
  let offen = $state(false);
  let piktoSuche = $state('');
  let piktoListe = $derived.by(() => {
    const q = piktoSuche.trim().toLowerCase();
    return PIKTOGRAMME.filter((p) => !q || `${p.name} ${p.stichworte} ${p.gruppe}`.toLowerCase().includes(q));
  });
</script>

<button type="button" class="knopf" onclick={() => (offen = !offen)}>{wert ? `Piktogramm: ${PIKTO[wert]?.name ?? wert}` : 'Piktogramm wählen'}</button>
{#if wert}<button type="button" class="knopf klein" onclick={() => (wert = '')}>Piktogramm entfernen</button>{/if}
{#if offen}
  <div class="piktos">
    <input class="suche" bind:value={piktoSuche} placeholder="Piktogramm suchen, z. B. Kabel, Scanner …" />
    {#each GRUPPEN as gruppe}
      {@const teil = piktoListe.filter((p) => p.gruppe === gruppe)}
      {#if teil.length}
        <h4>{gruppe}</h4>
        <div class="raster">
          {#each teil as p (p.id)}
            <button type="button" class="pikto" class:an={p.id === wert} title={p.name}
              onclick={() => { wert = p.id; offen = false; }}>
              <svg viewBox="0 0 48 48" aria-hidden="true">{@html p.svg}</svg>
              <span>{p.name}</span>
            </button>
          {/each}
        </div>
      {/if}
    {/each}
  </div>
{/if}

<style>
  .piktos { flex-basis: 100%; border: 1px solid var(--linie); border-radius: var(--r); padding: 12px; max-height: 420px; overflow: auto; background: var(--flaeche); }
  .suche { width: 100%; padding: 9px 12px; border: 1px solid var(--linie); border-radius: var(--r); font-size: 15px; }
  h4 { margin: 12px 0 6px; font-size: 13px; text-transform: uppercase; letter-spacing: .06em; color: var(--grau); }
  .raster { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 6px; }
  .pikto {
    display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 4px; cursor: pointer;
    border: 1px solid var(--linie); border-radius: var(--r); background: var(--hell); color: var(--text); font-size: 11.5px; overflow-wrap: anywhere; text-align: center; line-height: 1.2;
  }
  .pikto:hover { border-color: var(--grau); }
  .pikto.an { border-color: var(--blau); background: var(--blau-hell); }
  .pikto svg { width: 38px; height: 38px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
</style>
