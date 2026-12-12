<script>
  // Ein Suchtreffer: Gerät + genauer Lagerplatz.
  import ArtikelBild from './ArtikelBild.svelte';
  let { treffer, farbe, onclick } = $props();
</script>

<button class="treffer" style="--farbe: {farbe}" {onclick} title="Im 3D-Lager anzeigen">
  <div class="geraet">
    <ArtikelBild artikel={treffer.artikel} groesse={treffer.artikel?.bild ? 64 : 48} />
    <div>
      <h3>{treffer.name}</h3>
      {#if treffer.artikel?.beschreibung}<p class="beschreibung">{treffer.artikel.beschreibung}</p>{/if}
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
    display: grid; grid-template-columns: 1fr auto minmax(300px, auto) 20px; gap: 22px; align-items: center;
    background: #fff; border: 2px solid var(--linie); border-left: 8px solid var(--farbe);
    border-radius: 14px; padding: 16px 20px;
  }
  .treffer:hover { border-color: #94a3b8; box-shadow: 0 6px 18px rgb(0 0 0 / .07); }
  .pfeil { font-size: 34px; color: var(--grau); line-height: 1; }
  h3 { margin: 0; font-size: 20px; }
  .geraet { display: flex; gap: 14px; align-items: center; min-width: 0; }
  .beschreibung { margin: 3px 0 0; color: #334155; font-size: 15px; }
  .notiz { margin: 4px 0 0; color: var(--grau); font-size: 14px; }
  .anzahl { display: flex; flex-direction: column; align-items: center; min-width: 64px; }
  .anzahl b { font-size: 28px; line-height: 1; }
  .anzahl span { font-size: 12px; color: var(--grau); }
  .ort { background: var(--hell); border-radius: 10px; padding: 10px 16px; }
  .platz { display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap; }
  .regal {
    font-size: 22px; font-weight: 800; background: var(--dunkel); color: #fff;
    border-radius: 8px; padding: 2px 10px;
  }
  .teil { font-size: 16px; }
  .teil b { font-size: 20px; }
  .wo { margin: 6px 0 0; color: var(--grau); font-size: 14px; }
  @media (max-width: 800px) { .treffer { grid-template-columns: 1fr auto; } .ort { grid-column: 1 / -1; } .pfeil { display: none; } }
</style>
