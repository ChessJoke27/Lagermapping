<script>
  // Stammdaten eines Artikels: „Was ist das?“, Bereich, Codes, Mindest-/Sollbestand, Piktogramm, Foto.
  // Alles freiwillig – leer gelassene Angaben werden nirgends als „fehlt“ angezeigt.
  import { onMount } from 'svelte';
  import ArtikelBild from './ArtikelBild.svelte';
  import { PIKTOGRAMME, GRUPPEN, PIKTO } from './piktogramme.js';
  import { api, aktion, melden, bestaetigen, geaendert } from './zustand.svelte.js';

  let { artikelId, onfertig = null, onabbrechen = null } = $props();

  let a = $state(null);
  let beschreibung = $state(''), bereich = $state(''), codes = $state('');
  let mindest = $state(''), soll = $state(''), piktogramm = $state('');
  let bereiche = $state([]);
  let piktoOffen = $state(false);
  let piktoSuche = $state('');
  let speichert = $state(false);
  let dateiFeld;

  async function laden() {
    a = await api(`/api/artikel/${artikelId}`);
    beschreibung = a.beschreibung; bereich = a.bereich; codes = a.codes;
    mindest = a.mindestbestand ?? ''; soll = a.sollbestand ?? ''; piktogramm = a.piktogramm;
  }
  onMount(async () => {
    await laden();
    const alle = await api('/api/admin/artikel?grenze=2000').catch(() => []);
    bereiche = [...new Set(alle.map((x) => x.bereich).filter(Boolean))].sort();
  });

  const zahl = (v) => (v === '' || v === null || v === undefined ? null : Number(v));

  async function speichern() {
    speichert = true;
    const r = await aktion(`/api/admin/artikel/${artikelId}`, {
      method: 'PUT',
      body: { beschreibung, bereich, codes, mindestbestand: zahl(mindest), sollbestand: zahl(soll), piktogramm },
    });
    speichert = false;
    if (r) { melden('Gespeichert.'); geaendert(); onfertig?.(); }
  }

  /** Foto im Browser verkleinern (max. 1200 px) und als JPEG hochladen. */
  async function fotoGewaehlt(e) {
    const datei = e.currentTarget.files?.[0];
    e.currentTarget.value = '';
    if (!datei) return;
    try {
      const bild = await createImageBitmap(datei);
      const faktor = Math.min(1, 1200 / Math.max(bild.width, bild.height));
      const c = document.createElement('canvas');
      c.width = Math.round(bild.width * faktor); c.height = Math.round(bild.height * faktor);
      c.getContext('2d').drawImage(bild, 0, 0, c.width, c.height);
      const daten = c.toDataURL('image/jpeg', 0.82);
      if (await aktion(`/api/admin/artikel/${artikelId}/bild`, { method: 'POST', body: { daten } })) {
        melden('Foto gespeichert.'); geaendert(); await laden();
      }
    } catch {
      melden('Das Foto konnte nicht gelesen werden.', 'fehler');
    }
  }

  async function fotoEntfernen() {
    if (!(await bestaetigen('Foto wirklich entfernen?', 'Entfernen'))) return;
    if (await aktion(`/api/admin/artikel/${artikelId}/bild`, { method: 'DELETE' })) { geaendert(); await laden(); }
  }

  let piktoListe = $derived.by(() => {
    const q = piktoSuche.trim().toLowerCase();
    return PIKTOGRAMME.filter((p) => !q || `${p.name} ${p.stichworte} ${p.gruppe}`.toLowerCase().includes(q));
  });
</script>

{#if a}
  <form class="artikel" onsubmit={(e) => { e.preventDefault(); speichern(); }}>
    <div class="kopf">
      <ArtikelBild artikel={{ bild: a.bild, piktogramm }} groesse={72} />
      <div>
        <b>{a.name}</b>
        <span class="grau">{a.konzern.name} · {a.bestand} Stück im Lager</span>
      </div>
    </div>

    <label class="feld">
      <span>Was ist das? <small>(Alltagssprache – wird bei der Suche mit durchsucht)</small></span>
      <input bind:value={beschreibung} maxlength="300" placeholder="z. B. Netzwerkkabel 3 m, grau" />
    </label>

    <div class="zeile">
      <label class="feld">
        <span>Bereich</span>
        <input bind:value={bereich} list="bereichsliste" maxlength="80" placeholder="z. B. Scanner" />
        <datalist id="bereichsliste">{#each bereiche as b}<option value={b}></option>{/each}</datalist>
      </label>
      <label class="feld klein">
        <span>Mindestbestand</span>
        <input type="number" min="0" bind:value={mindest} placeholder="–" />
      </label>
      <label class="feld klein">
        <span>Sollbestand</span>
        <input type="number" min="0" bind:value={soll} placeholder="–" />
      </label>
    </div>

    <label class="feld">
      <span>Codes <small>(Barcode, Artikel- oder Seriennummer – je Zeile einer. Ins Feld klicken und mit dem Scanner scannen.)</small></span>
      <textarea bind:value={codes} rows="3" data-scan-ziel placeholder="optional"></textarea>
    </label>

    <div class="feld">
      <span>Bild <small>(optional – erscheint nur, wenn eins gewählt ist)</small></span>
      <div class="bildzeile">
        <button type="button" class="knopf" onclick={() => (piktoOffen = !piktoOffen)}>
          {piktogramm ? `Piktogramm: ${PIKTO[piktogramm]?.name ?? piktogramm}` : 'Piktogramm wählen'}
        </button>
        {#if piktogramm}<button type="button" class="knopf klein" onclick={() => (piktogramm = '')}>Piktogramm entfernen</button>{/if}
        <button type="button" class="knopf" onclick={() => dateiFeld.click()}>{a.bild ? 'Anderes Foto' : 'Foto hinzufügen'}</button>
        {#if a.bild}<button type="button" class="knopf klein gefahr" onclick={fotoEntfernen}>Foto entfernen</button>{/if}
        <input bind:this={dateiFeld} type="file" accept="image/*" hidden onchange={fotoGewaehlt} />
      </div>
      {#if a.bild && piktogramm}<small class="grau">Wenn ein Foto da ist, wird das Foto gezeigt.</small>{/if}
    </div>

    {#if piktoOffen}
      <div class="piktos">
        <input class="suche" bind:value={piktoSuche} placeholder="Piktogramm suchen, z. B. Kabel, Scanner …" />
        {#each GRUPPEN as gruppe}
          {@const teil = piktoListe.filter((p) => p.gruppe === gruppe)}
          {#if teil.length}
            <h4>{gruppe}</h4>
            <div class="raster">
              {#each teil as p (p.id)}
                <button type="button" class="pikto" class:an={p.id === piktogramm} title={p.name}
                  onclick={() => { piktogramm = p.id; piktoOffen = false; }}>
                  <svg viewBox="0 0 48 48" aria-hidden="true">{@html p.svg}</svg>
                  <span>{p.name}</span>
                </button>
              {/each}
            </div>
          {/if}
        {/each}
      </div>
    {/if}

    <div class="knoepfe">
      {#if onabbrechen}<button type="button" class="knopf" onclick={onabbrechen}>Abbrechen</button>{/if}
      <button class="knopf haupt" disabled={speichert}>Speichern</button>
    </div>
  </form>
{:else}
  <p>Lade …</p>
{/if}

<style>
  .artikel { display: flex; flex-direction: column; gap: 4px; }
  .kopf { display: flex; gap: 14px; align-items: center; margin-bottom: 10px; }
  .kopf b { display: block; font-size: 17px; }
  .grau { color: var(--grau); }
  small { color: var(--grau); font-weight: 400; }
  .zeile { display: flex; gap: 12px; flex-wrap: wrap; }
  .zeile .feld { flex: 1; min-width: 160px; }
  .zeile .klein { flex: 0 0 140px; min-width: 120px; }
  textarea { padding: 9px 12px; border: 1px solid var(--linie); border-radius: var(--r); font: inherit; font-size: 15px; resize: vertical; }
  .bildzeile { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .piktos { border: 1px solid var(--linie); border-radius: var(--r); padding: 12px; max-height: 420px; overflow: auto; background: var(--flaeche); }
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
  .knoepfe { display: flex; gap: 10px; justify-content: flex-end; margin-top: 12px; }
</style>
