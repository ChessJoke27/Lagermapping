<script>
  // Stammdaten eines Artikels: „Was ist das?“, Bereich, Teilenummern, Mindest-/Sollbestand, Piktogramm, Foto.
  // Alles freiwillig – leer gelassene Angaben werden nirgends als „fehlt“ angezeigt.
  import { onMount } from 'svelte';
  import ArtikelBild from './ArtikelBild.svelte';
  import NummernFeld from './NummernFeld.svelte';
  import PiktoWahl from './PiktoWahl.svelte';
  import { fotoLesen } from './foto.js';
  import { api, aktion, melden, bestaetigen, geaendert } from './zustand.svelte.js';

  let { artikelId, onfertig = null, onabbrechen = null } = $props();

  let a = $state(null);
  let beschreibung = $state(''), bereich = $state(''), codes = $state([]);
  let mindest = $state(''), soll = $state(''), piktogramm = $state('');
  let bereiche = $state([]);
  let speichert = $state(false);
  let dateiFeld;

  async function laden() {
    a = await api(`/api/artikel/${artikelId}`);
    beschreibung = a.beschreibung; bereich = a.bereich; codes = a.codes.split('\n').filter(Boolean);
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
      body: { beschreibung, bereich, codes: codes.join('\n'), mindestbestand: zahl(mindest), sollbestand: zahl(soll), piktogramm },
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
      const daten = await fotoLesen(datei);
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

    <div class="feld">
      <span>Teilenummer <small>(steht auf jedem Gerät dieser Sorte gleich, auch Barcode. Seriennummern bitte unter „Bearbeiten“ am Lagerplatz eintragen.)</small></span>
      <NummernFeld bind:werte={codes} name="Teilenummer" />
    </div>

    <div class="feld">
      <span>Bild <small>(optional – erscheint nur, wenn eins gewählt ist)</small></span>
      <div class="bildzeile">
        <PiktoWahl bind:wert={piktogramm} />
        <button type="button" class="knopf" onclick={() => dateiFeld.click()}>{a.bild ? 'Anderes Foto' : 'Foto hinzufügen'}</button>
        {#if a.bild}<button type="button" class="knopf klein gefahr" onclick={fotoEntfernen}>Foto entfernen</button>{/if}
        <input bind:this={dateiFeld} type="file" accept="image/*" hidden onchange={fotoGewaehlt} />
      </div>
      {#if a.bild && piktogramm}<small class="grau">Wenn ein Foto da ist, wird das Foto gezeigt.</small>{/if}
    </div>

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
  .bildzeile { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .knoepfe { display: flex; gap: 10px; justify-content: flex-end; margin-top: 12px; }
</style>
