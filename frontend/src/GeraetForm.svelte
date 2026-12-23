<script>
  // Gerät einlagern (neu) oder bearbeiten. Beim Einlagern bleiben Firma und Fach nach dem
  // Speichern stehen, damit man mehrere Geräte hintereinander ins selbe Fach legen kann.
  import { onMount } from 'svelte';
  import { api, aktion, melden, geaendert } from './zustand.svelte.js';
  import FachWahl from './FachWahl.svelte';
  import SnWahl from './SnWahl.svelte';

  let { geraet = null, startFach = null, onfertig, onabbrechen } = $props();
  const neu = !geraet;

  let konzerne = $state([]);
  let regale = $state([]);
  let lagerplan = $state(null);
  const planLaden = () => api('/api/regale').then((d) => { lagerplan = d; return d.regale; });
  let namen = $state([]);
  let konzernId = $state(geraet?.konzern.id ?? null);
  let name = $state(geraet?.name ?? '');
  let anzahl = $state(geraet?.anzahl ?? 1);
  let notiz = $state(geraet?.notiz ?? '');
  let fachId = $state(startFach);
  let neuerKonzern = $state(null);
  let speichert = $state(false);
  let snWahl = $state([]);      // Anzahl verkleinert: welche Seriennummern fehlen
  let snOffen = $state(false);
  let zuletzt = $state([]);
  let vorschlaege = $state([]);   // „Wo ist Platz?“
  let namensFeld;
  let vTimer;

  // Platzvorschläge, sobald Firma (und evtl. Name) feststehen
  $effect(() => {
    if (!neu || !konzernId) { vorschlaege = []; return; }
    const n = name.trim();
    clearTimeout(vTimer);
    vTimer = setTimeout(async () => {
      vorschlaege = await api(`/api/platz?konzern_id=${konzernId}&name=${encodeURIComponent(n)}`).catch(() => []);
    }, 250);
  });

  const FARBEN = ['#eab308', '#1d4ed8', '#16a34a', '#dc2626', '#9333ea', '#ea580c', '#0891b2', '#db2777', '#4d7c0f', '#64748b'];

  async function laden() {
    [konzerne, regale, namen] = await Promise.all([api('/api/konzerne'), planLaden(), api('/api/geraetenamen')]);
  }
  onMount(laden);

  let fehlt = $derived(
    !konzernId ? 'Bitte eine Firma wählen.' :
    !name.trim() ? 'Bitte den Gerätenamen eingeben.' :
    !(anzahl >= 1) ? 'Die Anzahl muss mindestens 1 sein.' :
    snOffen ? 'Bitte wählen, welche Geräte fehlen.' :
    neu && !fachId ? 'Bitte einen Platz wählen.' : ''
  );

  async function konzernAnlegen() {
    const n = neuerKonzern.trim();
    if (!n) return;
    const farbe = FARBEN[konzerne.length % FARBEN.length];
    const r = await aktion('/api/admin/konzerne', { method: 'POST', body: { name: n, farbe } });
    if (r) {
      neuerKonzern = null;
      await laden();
      konzernId = r.id;
      geaendert();
    }
  }

  async function speichern() {
    if (fehlt) return melden(fehlt, 'fehler');
    speichert = true;
    try {
      if (neu) {
        const r = await aktion('/api/admin/geraete', {
          method: 'POST', body: { konzern_id: konzernId, fach_id: fachId, name, anzahl: Number(anzahl), notiz },
        });
        if (r) {
          melden(`${anzahl} × ${name} eingelagert.`);
          zuletzt = [{ name, anzahl }, ...zuletzt].slice(0, 5);
          geaendert();
          name = ''; anzahl = 1; notiz = '';
          [regale, namen] = await Promise.all([planLaden(), api('/api/geraetenamen')]);
          namensFeld?.focus();
        }
      } else {
        const r = await aktion(`/api/admin/geraete/${geraet.id}`, {
          method: 'PUT', body: { konzern_id: konzernId, name, anzahl: Number(anzahl), notiz, seriennummern: snWahl },
        });
        if (r) { melden('Änderungen gespeichert.'); geaendert(); onfertig?.(); }
      }
    } finally {
      speichert = false;
    }
  }
</script>

<form onsubmit={(e) => { e.preventDefault(); speichern(); }}>
  <div class="feld">
    <span>Firma</span>
    <div class="wahl">
      {#each konzerne as k (k.id)}
        <button type="button" class:an={k.id === konzernId} onclick={() => (konzernId = k.id)}>
          <i style="background:{k.farbe}"></i>{k.name}
        </button>
      {/each}
      {#if neuerKonzern === null}
        <button type="button" class="plus" onclick={() => (neuerKonzern = '')}>+ Neue Firma</button>
      {/if}
    </div>
    {#if neuerKonzern !== null}
      <div class="neuk">
        <!-- svelte-ignore a11y_autofocus -->
        <input bind:value={neuerKonzern} placeholder="Name, z. B. Netto" autofocus
          onkeydown={(e) => { if (e.key === 'Enter') { e.preventDefault(); konzernAnlegen(); } }} />
        <button type="button" class="knopf klein haupt" onclick={konzernAnlegen}>Anlegen</button>
        <button type="button" class="knopf klein" onclick={() => (neuerKonzern = null)}>Abbrechen</button>
      </div>
    {/if}
  </div>

  <div class="zeile">
    <label class="feld name">
      <span>Gerät</span>
      <input bind:this={namensFeld} bind:value={name} list="geraetenamen" placeholder="z. B. Bondrucker Epson TM-T88VI" autocomplete="off" />
      <datalist id="geraetenamen">
        {#each namen as n}<option value={n}></option>{/each}
      </datalist>
    </label>
    <div class="feld">
      <span>Anzahl</span>
      <div class="zaehler">
        <button type="button" onclick={() => (anzahl = Math.max(1, Number(anzahl) - 1))} disabled={anzahl <= 1}>−</button>
        <input type="number" min="1" bind:value={anzahl} aria-label="Anzahl" />
        <button type="button" onclick={() => (anzahl = Number(anzahl) + 1)}>+</button>
      </div>
    </div>
  </div>

  {#if !neu}
    <SnWahl nummern={geraet.seriennummern} gesamt={geraet.anzahl} menge={geraet.anzahl - Number(anzahl)} bind:wahl={snWahl} bind:offen={snOffen} frage="Welche Geräte sind nicht mehr da?" />
  {/if}

  <label class="feld">
    <span>Notiz (optional)</span>
    <input bind:value={notiz} placeholder="z. B. Filiale Rostock, Karton mit Netzteil" />
  </label>

  {#if neu}
    <div class="feld">
      <span>Platz (Regalfach oder Stellfläche)</span>
      {#if vorschlaege.length}
        <div class="vorschlaege">
          <small>Vorschläge:</small>
          {#each vorschlaege as v (v.fach_id)}
            <button type="button" class:an={v.fach_id === fachId} onclick={() => (fachId = v.fach_id)} title={v.grund}>
              <b>{v.fach}</b> <span>{v.grund}</span>
            </button>
          {/each}
        </div>
      {/if}
      <FachWahl {regale} raum={lagerplan?.raum} elemente={lagerplan?.elemente} bind:wert={fachId} />
    </div>
  {/if}

  {#if zuletzt.length}
    <div class="zuletzt">
      <b>Gerade eingelagert:</b>
      {#each zuletzt as z}<span>{z.anzahl} × {z.name}</span>{/each}
      <small>Firma und Platz bleiben gewählt – einfach das nächste Gerät eintippen.</small>
    </div>
  {/if}

  <div class="knoepfe">
    {#if fehlt}<span class="fehlt">{fehlt}</span>{/if}
    <button type="button" class="knopf" onclick={onabbrechen}>{neu && zuletzt.length ? 'Fertig' : 'Abbrechen'}</button>
    <button type="submit" class="knopf haupt" disabled={speichert || !!fehlt}>
      {neu ? 'Einlagern' : 'Speichern'}
    </button>
  </div>
</form>

<style>
  .wahl i { width: 12px; height: 12px; border-radius: 50%; display: inline-block; }
  .wahl .plus { border-style: dashed; color: var(--grau); }
  .neuk { display: flex; gap: 8px; margin-top: 8px; }
  .neuk input { flex: 1; padding: 9px 12px; border: 1px solid var(--linie); border-radius: var(--r); font-size: 16px; }
  .zeile { display: flex; flex-wrap: wrap; gap: 0 16px; align-items: flex-start; }
  .vorschlaege { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 8px; }
  .vorschlaege small { color: var(--grau); margin-right: 4px; }
  .vorschlaege button { border: 1px solid var(--linie); background: var(--flaeche); border-radius: var(--r); padding: 5px 12px; cursor: pointer; font-size: 14px; }
  .vorschlaege button span { color: var(--grau); font-size: 12px; }
  .vorschlaege button.an { border-color: #dc2626; background: var(--rot-hell); }
  .name { flex: 1 1 260px; }
  .zuletzt {
    display: flex; flex-wrap: wrap; gap: 6px 12px; align-items: center; margin: 4px 0 14px;
    background: var(--gruen-hell); border: 1px solid var(--gruen-linie); padding: 10px 14px; border-radius: var(--r); font-size: 14px;
  }
  .zuletzt span { background: var(--flaeche); padding: 2px 8px; border-radius: var(--r-klein); }
  .zuletzt small { width: 100%; color: var(--gruen); }
  .knoepfe { display: flex; gap: 10px; justify-content: flex-end; align-items: center; margin-top: 8px; }
  .fehlt { margin-right: auto; color: var(--grau); font-size: 14px; }
</style>
