<script module>
  // Offene Dialoge übereinander: Esc schließt nur den obersten.
  const stapel = [];
</script>

<script>
  // Dialogfenster über der Seite. Schließt mit Esc oder Klick daneben.
  import { onMount } from 'svelte';
  let { titel = '', breit = false, onschliessen, children, fuss } = $props();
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
  <div class="fenster" class:breit role="dialog" aria-modal="true" aria-label={titel}>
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
    position: fixed; inset: 0; z-index: 50; background: rgb(15 23 42 / .55);
    display: grid; place-items: center; padding: 24px; animation: ein .12s ease-out;
  }
  .fenster {
    background: #fff; border-radius: 18px; width: min(560px, 100%); max-height: calc(100vh - 48px);
    display: flex; flex-direction: column; box-shadow: 0 24px 60px rgb(0 0 0 / .25);
  }
  .fenster.breit { width: min(1400px, 100%); }
  .kopf { display: flex; align-items: center; justify-content: space-between; padding: 18px 22px 8px; gap: 12px; }
  h2 { margin: 0; font-size: 22px; }
  .zu {
    border: 0; background: var(--hell); width: 40px; height: 40px; border-radius: 50%;
    font-size: 18px; cursor: pointer; flex: none;
  }
  .zu:hover { background: var(--linie); }
  .inhalt { padding: 8px 22px 20px; overflow: auto; }
  .fuss {
    display: flex; justify-content: flex-end; gap: 10px; padding: 14px 22px;
    border-top: 1px solid var(--linie);
  }
  @keyframes ein { from { opacity: 0; } }
</style>
