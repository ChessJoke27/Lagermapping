<script>
  // Foto oder Piktogramm eines Artikels – erscheint nur, wenn eins hinterlegt ist.
  import { PIKTO } from './piktogramme.js';

  let { artikel, groesse = 48, onclick = null } = $props();
  let pikto = $derived(artikel?.piktogramm ? PIKTO[artikel.piktogramm] : null);
</script>

{#if artikel?.bild}
  {#if onclick}
    <button type="button" class="bild foto knopflos" style="--g:{groesse}px" {onclick} title="Foto groß anzeigen">
      <img src={`/api/bilder/${artikel.bild}`} alt="" loading="lazy" />
    </button>
  {:else}
    <span class="bild foto" style="--g:{groesse}px"><img src={`/api/bilder/${artikel.bild}`} alt="" loading="lazy" /></span>
  {/if}
{:else if pikto}
  <span class="bild pikto" style="--g:{groesse}px" title={pikto.name}>
    <svg viewBox="0 0 48 48" aria-hidden="true">{@html pikto.svg}</svg>
  </span>
{/if}

<style>
  .bild { width: var(--g); height: var(--g); flex: none; display: inline-grid; place-items: center; border-radius: var(--r); overflow: hidden; }
  .foto { background: var(--hell); border: 1px solid var(--linie); padding: 0; cursor: default; }
  .knopflos { cursor: zoom-in; }
  .foto img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .pikto { background: var(--hell); color: var(--text); }
  .pikto svg { width: 78%; height: 78%; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
</style>
