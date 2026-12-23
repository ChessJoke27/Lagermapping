<script>
  // Ein Gerät im Suchergebnis: Gesamtzahl und alle Plätze in einer Zeile.
  import ArtikelBild from './ArtikelBild.svelte';
  import { istStell } from './fachlage.js';
  let { g, begriff = '', oeffnen } = $props();
  // Gesuchte Wörter hervorheben (Text wird vorher sicher maskiert)
  const ersetzen = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  const maskieren = (t) => String(t ?? '').replace(/[&<>"]/g, (z) => ersetzen[z]);
  let muster = $derived.by(() => {
    const w = begriff.split(/[\s\-_/.,]+/).filter((x) => x.length >= 2)
      .map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return w.length ? new RegExp(`(${w.join('|')})`, 'gi') : null;
  });
  const markieren = (t) => (muster ? maskieren(t).replace(muster, '<mark>$1</mark>') : maskieren(t));
  const oben = (p) => p.regal.ebenen > 1 && p.fach.ebene === p.regal.ebenen;
</script>

<div class="zeile">
  <button class="geraet" onclick={() => oeffnen(g.plaetze[0].id)} title="Im 3D-Lager anzeigen">
    <ArtikelBild artikel={g.artikel} groesse={g.artikel?.bild ? 60 : 44} />
    <span class="text">
      <b>{@html markieren(g.name)}</b>
      {#if g.artikel?.beschreibung}<small>{@html markieren(g.artikel.beschreibung)}</small>{/if}
    </span>
  </button>
  <div class="summe"><b>{g.summe}</b><span>Stück{g.plaetze.length > 1 ? ' gesamt' : ''}</span></div>
  <div class="plaetze">
    {#each g.plaetze as p (p.id)}
      <button onclick={() => oeffnen(p.id)} title={p.regal.beschreibung}>
        <b>{p.regal.name}</b><span>{#if istStell(p.regal)}Stellfläche{:else}Fach {p.fach.ebene}{oben(p) ? ' (oben drauf)' : ''}{p.regal.faecher > 1 ? ` · Abschnitt ${p.fach.spalte}` : ''}{/if}</span>
        {#if g.plaetze.length > 1}<em>{p.anzahl}</em>{/if}<i>›</i>
      </button>
    {/each}
  </div>
</div>

<style>
  .zeile { display: grid; grid-template-columns: minmax(0, 1fr) 84px 270px; gap: 22px; align-items: center; background: var(--flaeche); border-bottom: 1px solid var(--linie); padding: 12px 16px 12px 20px; }
  .zeile:last-child { border-bottom: 0; }
  .geraet { display: flex; gap: 14px; align-items: center; min-width: 0; text-align: left; border: 0; background: none; cursor: pointer; padding: 0; }
  .geraet:hover b { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
  .text { min-width: 0; } .text b { display: block; font-size: 16px; font-weight: 500; }
  .text small { color: var(--grau); font-size: 13.5px; }
  .summe { text-align: right; } .summe b { display: block; font-size: 22px; font-weight: 500; line-height: 1.1; }
  .summe span { font-size: 12px; color: var(--grau); }
  .plaetze { display: flex; flex-direction: column; gap: 5px; }
  .plaetze button { display: grid; grid-template-columns: 42px 1fr auto 10px; gap: 8px; align-items: baseline; text-align: left; border: 1px solid var(--linie); background: var(--flaeche); border-radius: var(--r); padding: 7px 10px; cursor: pointer; font-size: 13.5px; }
  .plaetze button:hover { border-color: var(--text); }
  .plaetze b { font-family: var(--mono); font-weight: 600; font-size: 14.5px; }
  .plaetze span { color: var(--grau); } .plaetze em { font-style: normal; font-weight: 600; }
  .plaetze i { font-style: normal; color: var(--grau); }
  .zeile :global(mark) { background: none; box-shadow: inset 0 -2px 0 var(--akzent); font-weight: 600; color: inherit; }
  @media (max-width: 760px) { .zeile { grid-template-columns: minmax(0, 1fr) auto; } .plaetze { grid-column: 1 / -1; } }
</style>
