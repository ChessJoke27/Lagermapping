<script module>
  // Offene Dialoge übereinander: Esc schließt nur den obersten.
  const stapel = [];
</script>

<script>
  // Dialogfenster über der Seite. Schließt mit Esc oder Klick daneben.
  // voll: eigene Ansicht über das ganze Fenster (statt eines Kastens vor abgedunkeltem Hintergrund).
  import { onMount } from 'svelte';
  let { titel = '', breit = false, mittel = false, voll = false, onschliessen, children, fuss, kopf } = $props();
  const ich = {};

  onMount(() => {
    stapel.push(ich);
    const wurzel = document.documentElement, vorher = wurzel.style.overflow;
    if (voll) wurzel.style.overflow = 'hidden'; // die Seite darunter soll nicht mitscrollen
    return () => { stapel.splice(stapel.indexOf(ich), 1); if (voll) wurzel.style.overflow = vorher; };
  });

  function taste(e) {
    if (e.key === 'Escape' && stapel[stapel.length - 1] === ich) {
      e.stopPropagation();
      onschliessen?.();
    }
  }
</script>

<svelte:window onkeydown={taste} />

<div class="hintergrund" class:voll role="presentation" onmousedown={(e) => e.target === e.currentTarget && onschliessen?.()}>
  <div class="fenster" class:breit class:mittel class:voll role="dialog" aria-modal="true" aria-label={titel}>
    <div class="kopf">
      {#if voll}<button class="zurueck" onclick={onschliessen}><span>‹</span> Zurück <kbd>Esc</kbd></button>{/if}
      {#if kopf}{@render kopf()}{:else}<h2>{titel}</h2>{/if}
      {#if onschliessen && !voll}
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
  .hintergrund.voll { padding: 0; grid-template: minmax(0, 1fr) / minmax(0, 1fr); background: var(--bg); animation: none; }
  .fenster.voll { width: 100%; height: 100vh; height: 100dvh; max-height: none; border: 0; border-radius: 0; box-shadow: none; background: var(--bg); }
  .voll .kopf { justify-content: flex-start; padding: 0 20px; height: 60px; flex: none; background: var(--flaeche); gap: 18px; }
  .voll .inhalt { flex: 1; min-height: 0; padding: 0; }
  .zurueck { display: inline-flex; align-items: center; gap: 8px; border: 1px solid var(--linie); background: var(--flaeche); border-radius: var(--r); padding: 7px 12px; font-size: 14px; font-weight: 550; cursor: pointer; flex: none; }
  .zurueck:hover { border-color: var(--linie-stark); background: var(--hell); }
  .zurueck span { font-size: 18px; line-height: 1; }
  kbd { font-family: var(--mono); font-size: 11.5px; color: var(--grau); border: 1px solid var(--linie); border-radius: var(--r-klein); padding: 1px 5px; }
  @media (max-width: 700px) { kbd { display: none; } .voll .kopf { padding: 0 12px; gap: 12px; } }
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
