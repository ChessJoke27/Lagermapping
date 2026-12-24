<script>
  // Druckfunktionen: Bestandsliste je Firma, Regalschilder, Fachetiketten.
  import { onMount } from 'svelte';
  import { admin, api } from './zustand.svelte.js';

  let konzerne = $state([]);
  let regale = $state([]);
  let formate = $state({});
  let konzernWahl = $state([]);   // leer = alle
  let regalWahl = $state([]);     // leer = alle
  let format = $state('3x8');
  let start = $state(1);
  let rahmen = $state(false);
  let qr = $state(true);

  onMount(async () => {
    [konzerne, regale, formate] = await Promise.all([
      api('/api/konzerne').then((k) => k.filter((x) => x.stueck > 0)),
      api('/api/regale').then((d) => d.regale),
      api(`/druck/formate?token=${admin.token}`),
    ]);
  });

  function umschalten(liste, id) {
    return liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id];
  }

  function oeffnen(pfad, params) {
    const q = new URLSearchParams({ ...params, token: admin.token });
    window.open(`${pfad}?${q}`, '_blank');
  }

  let anzahlEtiketten = $derived(
    regale.filter((r) => !regalWahl.length || regalWahl.includes(r.id)).reduce((s, r) => s + r.ebenen * r.faecher, 0),
  );
</script>

<div class="karten">
  <section class="karte">
    <h3>Bestandsliste je Firma</h3>
    <p class="grau">Alles, was eine Firma im Lager hat, sortiert nach Regal und Fach. Jede Firma auf eigener Seite, mit Kästchen zum Abhaken bei der Inventur.</p>
    <div class="wahl">
      <button class:an={konzernWahl.length === 0} onclick={() => (konzernWahl = [])}>Alle</button>
      {#each konzerne as k (k.id)}
        <button class:an={konzernWahl.includes(k.id)} onclick={() => (konzernWahl = umschalten(konzernWahl, k.id))}>
          <i style="background:{k.farbe}"></i>{k.name}
        </button>
      {/each}
    </div>
    <button class="knopf haupt" onclick={() => oeffnen('/druck/liste', { konzerne: konzernWahl.join(',') || 'alle' })}>
      Liste öffnen & drucken
    </button>
  </section>

  <section class="karte">
    <h3>Einräumliste je Regal</h3>
    <p class="grau">Regal für Regal, oberstes Fach zuerst – so wie man davor steht. Mit „Was ist das?“ und Kästchen zum Abhaken.
      Ideal zum Einräumen nach der neuen Einteilung oder zur Kontrolle.</p>
    <button class="knopf haupt" onclick={() => oeffnen('/druck/liste', { konzerne: konzernWahl.join(',') || 'alle', nach: 'regal' })}>
      Einräumliste öffnen & drucken
    </button>
  </section>

  <section class="karte">
    <h3>Regalschilder</h3>
    <p class="grau">Ein großes Schild pro Regal oder Stellfläche (A4 quer) mit Name, Standort und Fachübersicht – zum Aufhängen am Regal oder über der Stellfläche.</p>
    <div class="wahl">
      <button class:an={regalWahl.length === 0} onclick={() => (regalWahl = [])}>Alle Regale</button>
      {#each regale as r (r.id)}
        <button class:an={regalWahl.includes(r.id)} onclick={() => (regalWahl = umschalten(regalWahl, r.id))}>{r.name}</button>
      {/each}
    </div>
    <button class="knopf haupt" onclick={() => oeffnen('/druck/regalschilder', { regale: regalWahl.join(',') || 'alle' })}>
      Schilder öffnen & drucken
    </button>
  </section>

  <section class="karte breit">
    <h3>Fachetiketten</h3>
    <p class="grau">Ein Aufkleber pro Fach, z. B. „R3 · Fach 2“ (bei unterteilten Fächern mit Abschnitt). Regalauswahl wie oben bei den Regalschildern
      ({anzahlEtiketten} Etiketten).</p>
    <label class="feld">
      <span>Etikettenbogen</span>
      <select bind:value={format}>
        {#each Object.entries(formate) as [id, name]}<option value={id}>{name}</option>{/each}
      </select>
    </label>
    <div class="reihe">
      <label class="feld klein">
        <span>Beginnen bei Etikett Nr.</span>
        <input type="number" min="1" bind:value={start} />
      </label>
      <label class="haken"><input type="checkbox" bind:checked={rahmen} /> Schnittlinien mitdrucken (für normales Papier)</label>
      <label class="haken"><input type="checkbox" bind:checked={qr} /> QR-Code für den Barcode-Scanner mitdrucken</label>
    </div>
    <p class="tipp">Tipp: Bei einem angefangenen Bogen die Nummer des ersten freien Etiketts eintragen (gezählt von links oben, zeilenweise).
      Beim Drucken „Tatsächliche Größe / 100 %“ und „Ränder: keine“ wählen. Erst einen Probedruck auf normalem Papier machen und gegen den Bogen halten.</p>
    <button class="knopf haupt" onclick={() => oeffnen('/druck/fachetiketten', {
      regale: regalWahl.join(',') || 'alle', format, start: String(Math.max(1, Number(start) || 1)), rahmen: String(rahmen), qr: String(qr),
    })}>Etiketten öffnen & drucken</button>
  </section>
</div>

<style>
  .karten { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  @media (max-width: 900px) { .karten { grid-template-columns: 1fr; } }
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 18px 20px; display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }
  .karte.breit { grid-column: 1 / -1; }
  h3 { margin: 0; }
  .grau { color: var(--grau); margin: 0; }
  .wahl i { width: 12px; height: 12px; border-radius: 50%; display: inline-block; }
  .feld { margin: 0; width: 100%; max-width: 560px; }
  .reihe { display: flex; gap: 22px; align-items: flex-end; flex-wrap: wrap; }
  .klein { max-width: 220px; }
  .haken { display: flex; gap: 8px; align-items: center; font-size: 15px; padding-bottom: 12px; cursor: pointer; }
  .haken input { width: 20px; height: 20px; }
  .tipp { margin: 0; font-size: 14px; background: var(--hell); padding: 10px 14px; border-radius: var(--r); }
</style>
