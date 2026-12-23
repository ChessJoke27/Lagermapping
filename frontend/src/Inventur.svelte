<script>
  // Inventur Regal für Regal: gezählte Menge eintragen, Abweichungen werden übernommen und protokolliert.
  import { onMount } from 'svelte';
  import { api, aktion, melden, bestaetigen, geaendert } from './zustand.svelte.js';

  import SnWahl from './SnWahl.svelte';
  import { istStell } from './fachlage.js';

  let regale = $state([]);
  let regalId = $state(null);
  let faecher = $state([]);   // [{ fach, inhalt: [{ id, name, anzahl, ist }] }]
  let laedt = $state(false);
  let erledigt = $state(new Set());

  onMount(async () => {
    regale = (await api('/api/regale')).regale;
    regalId = regale[0]?.id ?? null;
  });

  $effect(() => { if (regalId) regalLaden(regalId); });

  async function regalLaden(id) {
    laedt = true;
    const r = regale.find((x) => x.id === id);
    const liste = [];
    for (const f of [...r.faecherliste].sort((a, b) => b.ebene - a.ebene || a.spalte - b.spalte)) {
      const inhalt = f.eintraege ? await api(`/api/faecher/${f.id}`) : [];
      liste.push({ fach: f, regal: r, inhalt: inhalt.map((g) => ({ ...g, ist: g.anzahl, fehlen: [], offen: false })) });
    }
    faecher = liste;
    laedt = false;
  }

  let abweichungen = $derived(faecher.flatMap((f) => f.inhalt.filter((g) => Number(g.ist) !== g.anzahl)));

  async function uebernehmen() {
    const text = abweichungen.map((g) => `${g.name}: ${g.anzahl} → ${g.ist}`).join('\n');
    if (!(await bestaetigen(`${abweichungen.length} Abweichungen übernehmen?\n\n${text}`, 'Übernehmen', false))) return;
    const r = await aktion('/api/admin/inventur', {
      method: 'POST', body: { eintraege: abweichungen.map((g) => ({ id: g.id, ist: Number(g.ist), seriennummern: g.fehlen })) },
    });
    if (r) {
      melden(`${r.geaendert} Mengen korrigiert. Steht im Verlauf unter „Inventur“.`);
      geaendert();
      erledigt = new Set([...erledigt, regalId]);
      regale = (await api('/api/regale')).regale;
      regalLaden(regalId);
    }
  }

  function regalFertig() {
    erledigt = new Set([...erledigt, regalId]);
    const i = regale.findIndex((r) => r.id === regalId);
    if (regale[i + 1]) regalId = regale[i + 1].id;
  }
</script>

<div class="karte">
  <p class="grau">Regal oder Stellfläche wählen, Fach für Fach zählen und die gezählte Zahl eintragen. Stimmt alles: auf „stimmt – weiter“ klicken.
    Abweichungen werden erst mit „Übernehmen“ gespeichert.</p>
  <div class="wahl">
    {#each regale as r (r.id)}
      <button class:an={r.id === regalId} class:fertig={erledigt.has(r.id)} onclick={() => (regalId = r.id)}>
        {erledigt.has(r.id) ? '✓ ' : ''}{r.name}
      </button>
    {/each}
  </div>

  {#if laedt}<p>Lade …</p>
  {:else}
    {#each faecher as f (f.fach.id)}
      <div class="fach">
        <h4>{istStell(f.regal) ? `Stellfläche ${f.regal.name}` : `Fach ${f.fach.ebene}${f.regal.faecher > 1 ? ` · Abschnitt ${f.fach.spalte}` : ''}`}</h4>
        {#if !f.inhalt.length}<p class="grau klein">leer</p>{/if}
        {#each f.inhalt as g (g.id)}
          <div class="zeile" class:anders={Number(g.ist) !== g.anzahl}>
            <span class="name">{g.name}<small>{g.konzern.name}</small></span>
            <span class="soll">laut Programm <b>{g.anzahl}</b></span>
            <div class="zaehler">
              <button onclick={() => (g.ist = Math.max(0, Number(g.ist) - 1))}>−</button>
              <input type="number" min="0" bind:value={g.ist} aria-label="gezählt" />
              <button onclick={() => (g.ist = Number(g.ist) + 1)}>+</button>
            </div>
          </div>
          <SnWahl nummern={g.seriennummern} gesamt={g.anzahl} menge={g.anzahl - Number(g.ist)} bind:wahl={g.fehlen} bind:offen={g.offen} frage="Welche fehlen?" />
        {/each}
      </div>
    {/each}
    <div class="knoepfe">
      {#if abweichungen.length}
        <span class="hinweis">{abweichungen.length} Abweichung{abweichungen.length === 1 ? '' : 'en'}</span>
        <button class="knopf haupt" disabled={abweichungen.some((g) => g.offen)} onclick={uebernehmen}>Übernehmen</button>
      {:else}
        <button class="knopf gruen" onclick={regalFertig}>✓ {istStell(regale.find((r) => r.id === regalId)) ? 'Stellfläche' : 'Regal'} stimmt – weiter</button>
      {/if}
    </div>
  {/if}
</div>

<style>
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 16px 18px; }
  .grau { color: var(--grau); } .klein { font-size: 13px; margin: 0; }
  .wahl button.fertig { border-color: var(--gruen); color: var(--gruen); }
  .fach { border-top: 1px solid var(--linie); padding: 10px 0; }
  h4 { margin: 0 0 6px; }
  .zeile { display: flex; align-items: center; gap: 14px; padding: 6px 8px; border-radius: var(--r); }
  .zeile.anders { background: var(--gelb-hell); }
  .name { flex: 1; display: flex; flex-direction: column; }
  .name small { color: var(--grau); }
  .soll { color: var(--grau); font-size: 14px; white-space: nowrap; }
  .knoepfe { display: flex; gap: 12px; justify-content: flex-end; align-items: center; margin-top: 12px; }
  .hinweis { color: var(--gelb-text); font-weight: 600; }
</style>
