<script module>
  // Offene Dialoge übereinander: Esc schließt nur den obersten.
  const stapel = [];
</script>

<script>
  // Dialogfenster über der Seite. Schließt mit Esc oder Klick daneben.
  import { onMount } from 'svelte';
  let { titel = '', breit = false, mittel = false, onschliessen, children, fuss } = $props();
  const ich = {};

  onMount(() => {
    stapel.push(ich);
    return () => stapel.splice(stapel.indexOf(ich), 1);
  });

  function taste(e) {
    if (e.key === 'Escape' && stapel[stapel.length - 1] === ich) {
      e.stopPropagation();
      onschliessen?.();
    }
  }
</script>

<svelte:window onkeydown={taste} />

<div class="hintergrund" role="presentation" onmousedown={(e) => e.target === e.currentTarget && onschliessen?.()}>
  <div class="fenster" class:breit class:mittel role="dialog" aria-modal="true" aria-label={titel}>
    <div class="kopf">
      <h2>{titel}</h2>
      {#if onschliessen}
        <button class="zu" onclick={onschliessen} aria-label="Schließen">✕</button>
      {/if}
    </div>
    <div class="inhalt">{@render children()}</div>
    {#if fuss}<div class="fuss">{@render fuss()}</div>{/if}
  </div>
</div>

<style>
  .hintergrund {
    position: fixed; inset: 0; z-index: 50; background: rgb(0 0 0 / .5);
    display: grid; place-items: center; padding: 24px; animation: ein .12s ease-out;
  }
  .fenster {
    background: var(--flaeche); border-radius: var(--r); width: min(560px, 100%); max-height: calc(100vh - 48px);
    display: flex; flex-direction: column; box-shadow: var(--schatten-gross); border: 1px solid var(--linie);
  }
  .fenster.breit { width: min(1400px, 100%); }
  .fenster.mittel { width: min(780px, 100%); }
  .kopf { display: flex; align-items: center; justify-content: space-between; padding: 16px 22px 12px; gap: 12px; border-bottom: 1px solid var(--linie); }
  h2 { margin: 0; font-size: 17px; font-weight: 600; }
  .zu {
    border: 1px solid var(--linie); background: var(--flaeche); width: 32px; height: 32px; border-radius: var(--r);
    font-size: 14px; cursor: pointer; flex: none; color: var(--grau);
  }
  .zu:hover { background: var(--linie); }
  .inhalt { padding: 16px 22px 20px; overflow: auto; }
  .fuss {
    display: flex; justify-content: flex-end; gap: 10px; padding: 14px 22px;
    border-top: 1px solid var(--linie);
  }
  @keyframes ein { from { opacity: 0; } }
</style>
