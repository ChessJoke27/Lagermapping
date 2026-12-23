<script>
  // Inhalt eines Fachs – z. B. nach dem Scannen des QR-Codes auf dem Fachetikett.
  import { istStell, platzName } from './fachlage.js';
  import { onMount } from 'svelte';
  import Modal from './Modal.svelte';
  import Lager3D from './Lager3D.svelte';
  import ArtikelBild from './ArtikelBild.svelte';
  import { wegPlanen } from './wegsuche.js';
  import { api } from './zustand.svelte.js';

  let { fachId, onschliessen, onoeffnen } = $props();

  let inhalt = $state([]);
  let lager = $state(null);
  let fehler = $state('');

  onMount(async () => {
    try {
      [inhalt, lager] = await Promise.all([api(`/api/faecher/${fachId}`), api('/api/regale')]);
    } catch (e) { fehler = e.message; }
  });

  let ort = $derived.by(() => {
    if (!lager) return null;
    for (const r of lager.regale) {
      const f = r.faecherliste.find((x) => x.id === fachId);
      if (f) return { regal: r, fach: f };
    }
    return null;
  });
  let ziel = $derived(ort ? { regal_id: ort.regal.id, ebene: ort.fach.ebene, spalte: ort.fach.spalte } : null);
  let weg = $derived(lager && ziel ? wegPlanen({ raum: lager.raum, regale: lager.regale, elemente: lager.elemente, ziel }) : null);
</script>

<Modal titel={ort ? (istStell(ort.regal) ? '' : 'Regal ') + platzName(ort.regal, ort.fach.ebene, ort.fach.spalte) : 'Fach'} voll {onschliessen}>
  {#if fehler}
    <p class="fehler">{fehler}</p>
  {:else if lager && ort}
    <div class="raster">
      <div class="links">
        {#if inhalt.length === 0}
          <p class="leer">{istStell(ort?.regal) ? 'Diese Stellfläche' : 'Dieses Fach'} ist leer.</p>
        {:else}
          <p class="grau">{inhalt.length} {inhalt.length === 1 ? 'Gerät' : 'Geräte'} {istStell(ort?.regal) ? 'auf dieser Stellfläche' : 'in diesem Fach'} – zum Entnehmen oder Umlagern anklicken:</p>
          <div class="liste">
            {#each inhalt as g (g.id)}
              <button class="zeile" style="--farbe:{g.konzern.farbe}" onclick={() => onoeffnen(g.id)}>
                <ArtikelBild artikel={g.artikel} groesse={40} />
                <span class="text">
                  <b>{g.name}</b>
                  <small>{g.konzern.name}{g.artikel?.beschreibung ? ` · ${g.artikel.beschreibung}` : ''}</small>
                </span>
                <span class="anz"><b>{g.anzahl}</b> Stück</span>
              </button>
            {/each}
          </div>
        {/if}
      </div>
      <div class="rechts"><Lager3D raum={lager.raum} regale={lager.regale} elemente={lager.elemente} {ziel} {weg} fuellen /></div>
    </div>
  {:else}
    <p class="grau" style="padding:20px">Lade …</p>
  {/if}
</Modal>

<style>
  .raster { display: grid; grid-template-columns: 420px minmax(0, 1fr); height: 100%; }
  .links { overflow-y: auto; padding: 20px; background: var(--flaeche); border-right: 1px solid var(--linie); }
  .rechts { min-width: 0; min-height: 0; }
  @media (max-width: 1000px) { .raster { grid-template-columns: 330px minmax(0, 1fr); } }
  @media (max-width: 760px) { .raster { display: block; height: auto; } .links { border-right: 0; } .rechts { height: 72vh; } }
  .grau { color: var(--grau); margin-top: 0; }
  .leer { font-size: 18px; }
  .fehler { color: var(--rot-text); }
  .liste { display: flex; flex-direction: column; gap: 8px; }
  .zeile {
    display: flex; align-items: center; gap: 12px; text-align: left; cursor: pointer; font: inherit; color: inherit;
    background: var(--flaeche); border: 1px solid var(--linie); border-left: 3px solid var(--farbe); border-radius: var(--r); padding: 10px 12px;
  }
  .zeile:hover { border-color: var(--linie-stark); }
  .text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .text small { color: var(--grau); }
  .anz { white-space: nowrap; color: var(--grau); }
  .anz b { color: var(--text); font-size: 20px; }
</style>
