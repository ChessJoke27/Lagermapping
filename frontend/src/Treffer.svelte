<script>
  // Ein Suchtreffer: Gerät + genauer Lagerplatz.
  import ArtikelBild from './ArtikelBild.svelte';
  let { treffer, farbe, onclick, begriff = '' } = $props();

  // Gesuchte Wörter hervorheben (Text wird vorher sicher maskiert)
  const ersetzen = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  const maskieren = (t) => String(t ?? '').replace(/[&<>"]/g, (z) => ersetzen[z]);
  let muster = $derived.by(() => {
    const w = begriff.split(/[\s\-_/.,]+/).filter((x) => x.length >= 2)
      .map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return w.length ? new RegExp(`(${w.join('|')})`, 'gi') : null;
  });
  const markieren = (t) => (muster ? maskieren(t).replace(muster, '<mark>$1</mark>') : maskieren(t));
</script>

<button class="treffer" style="--farbe: {farbe}" {onclick} title="Im 3D-Lager anzeigen">
  <div class="geraet">
    <ArtikelBild artikel={treffer.artikel} groesse={treffer.artikel?.bild ? 64 : 48} />
    <div>
      <h3>{@html markieren(treffer.name)}</h3>
      {#if treffer.artikel?.beschreibung}<p class="beschreibung">{@html markieren(treffer.artikel.beschreibung)}</p>{/if}
      {#if treffer.notiz}<p class="notiz">{treffer.notiz}</p>{/if}
    </div>
  </div>
  <div class="anzahl" title="Anzahl in diesem Fach">
    <b>{treffer.anzahl}</b><span>Stück</span>
  </div>
  <div class="ort">
    <div class="platz">
      <span class="regal">{treffer.regal.name}</span>
      <span class="teil">Fach <b>{treffer.fach.ebene}</b> von unten</span>
      {#if treffer.regal.faecher > 1}
        <span class="teil">Abschnitt <b>{treffer.fach.spalte}</b> von links</span>
      {/if}
    </div>
    {#if treffer.regal.beschreibung}
      <p class="wo">{treffer.regal.beschreibung}</p>
    {/if}
  </div>
  <span class="pfeil" aria-hidden="true">›</span>
</button>

<style>
  .treffer {
    width: 100%; text-align: left; cursor: pointer; font: inherit; color: inherit;
    transition: border-color .1s, box-shadow .1s;
    display: grid; grid-template-columns: 1fr auto minmax(280px, auto) 16px; gap: 20px; align-items: center; position: relative;
    background: var(--flaeche); border: 1px solid var(--linie);
    border-radius: var(--r); padding: 13px 18px 13px 20px;
  }
  .treffer::before { content: ""; position: absolute; left: 0; top: 12px; bottom: 12px; width: 3px; border-radius: 0 2px 2px 0; background: var(--farbe); }
  .treffer:hover { border-color: var(--linie-stark); box-shadow: var(--schatten); }
  .pfeil { font-size: 22px; color: var(--linie-stark); line-height: 1; }
  .treffer:hover .pfeil { color: var(--grau); }
  h3 { margin: 0; font-size: 15.5px; font-weight: 600; }
  .geraet { display: flex; gap: 14px; align-items: center; min-width: 0; }
  .beschreibung { margin: 2px 0 0; color: var(--grau); font-size: 13.5px; }
  .notiz { margin: 3px 0 0; color: var(--grau); font-size: 13px; }
  .anzahl { display: flex; flex-direction: column; align-items: center; min-width: 56px; }
  .anzahl b { font-size: 21px; line-height: 1.1; font-weight: 600; }
  .anzahl span { font-size: 11px; color: var(--grau); text-transform: uppercase; letter-spacing: .05em; }
  .ort { background: var(--hell); border: 1px solid var(--linie); border-radius: var(--r); padding: 8px 12px; }
  .platz { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; }
  .regal {
    font-size: 15px; font-weight: 650; background: var(--dunkel); color: var(--auf-dunkel);
    border-radius: var(--r-klein); padding: 1px 8px;
  }
  .teil { font-size: 13.5px; color: var(--grau); }
  .teil b { font-size: 16px; color: var(--text); font-weight: 600; }
  .wo { margin: 4px 0 0; color: var(--grau); font-size: 12.5px; }
  @media (max-width: 800px) { .treffer { grid-template-columns: 1fr auto; } .ort { grid-column: 1 / -1; } .pfeil { display: none; } }
  .treffer :global(mark) { background: color-mix(in srgb, var(--akzent, #b08d57) 28%, transparent); color: inherit; border-radius: 2px; padding: 0 1px; }
</style>
