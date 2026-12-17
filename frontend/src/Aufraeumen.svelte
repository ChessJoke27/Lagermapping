<script>
  // Aufräumen: Geräte einem Konzern zuordnen (z. B. aus „Ohne Angabe“) und verstreute Geräte zusammenlegen.
  import { onMount } from 'svelte';
  import { api, melden, bestaetigen, geaendert } from './zustand.svelte.js';

  let konzerne = $state([]);
  let von = $state(null);
  let nach = $state(null);
  let liste = $state([]);
  let gewaehlt = $state(new Set());
  let filter = $state('');
  let verstreut = $state([]);
  let arbeitet = $state(false);

  async function laden() {
    konzerne = await api('/api/konzerne');
    if (von === null) von = (konzerne.find((k) => /ohne/i.test(k.name)) ?? konzerne[0])?.id ?? null;
    await Promise.all([listeLaden(), verstreutLaden()]);
  }
  async function listeLaden() {
    gewaehlt = new Set();
    liste = von ? await api(`/api/admin/aufraeumen/konzern/${von}`) : [];
  }
  async function verstreutLaden() { verstreut = await api('/api/admin/aufraeumen/verstreut'); }
  onMount(laden);

  let sichtbar = $derived(liste.filter((g) => !filter || g.name.toLowerCase().includes(filter.toLowerCase())));
  const kname = (id) => konzerne.find((k) => k.id === id)?.name ?? '';

  function umschalten(name) {
    const s = new Set(gewaehlt);
    s.has(name) ? s.delete(name) : s.add(name);
    gewaehlt = s;
  }
  function alleSichtbaren() {
    const alle = sichtbar.every((g) => gewaehlt.has(g.name));
    const s = new Set(gewaehlt);
    for (const g of sichtbar) alle ? s.delete(g.name) : s.add(g.name);
    gewaehlt = s;
  }

  async function zuordnen() {
    const n = gewaehlt.size;
    if (!(await bestaetigen(`${n} ${n === 1 ? 'Gerät' : 'Geräte'} von „${kname(von)}“ zu „${kname(nach)}“ verschieben?\n\nLagerplätze und Stückzahlen bleiben gleich.`, 'Verschieben', false))) return;
    arbeitet = true;
    try {
      await api('/api/admin/aufraeumen/konzern', { method: 'POST', body: { von, nach, namen: [...gewaehlt] } });
      melden(`${n} ${n === 1 ? 'Gerät' : 'Geräte'} jetzt bei ${kname(nach)}.`);
      geaendert();
      await Promise.all([listeLaden(), verstreutLaden()]);
    } catch (e) { melden(e.message, 'fehler'); }
    arbeitet = false;
  }

  async function zusammenlegen(eintrag, platz) {
    const summe = eintrag.plaetze.reduce((s, p) => s + p.anzahl, 0);
    if (!(await bestaetigen(`Alle ${summe} × „${eintrag.name}“ nach ${platz.fach} legen?\n\nBitte die Geräte danach auch wirklich dorthin räumen.`, 'Zusammenlegen', false))) return;
    try {
      await api('/api/admin/aufraeumen/zusammenlegen', { method: 'POST', body: { ziel: platz.id } });
      melden(`„${eintrag.name}“ liegt jetzt komplett in ${platz.fach}.`);
      geaendert();
      await verstreutLaden();
    } catch (e) { melden(e.message, 'fehler'); }
  }
</script>

<section class="karte">
  <h2>Geräte einem Konzern zuordnen</h2>
  <p class="grau">Zum Beispiel alles aus „Ohne Angabe“ dem richtigen Konzern geben. Mehrere Geräte anhaken und auf einmal verschieben.</p>
  <div class="zeile">
    <label>Von
      <select bind:value={von} onchange={listeLaden}>
        {#each konzerne as k (k.id)}<option value={k.id}>{k.name}</option>{/each}
      </select>
    </label>
    <input class="txt" placeholder="Liste filtern …" bind:value={filter} />
  </div>

  {#if liste.length === 0}
    <p class="grau">Keine Geräte bei diesem Konzern.</p>
  {:else}
    <div class="tabelle">
      <label class="kopf"><input type="checkbox" checked={sichtbar.length > 0 && sichtbar.every((g) => gewaehlt.has(g.name))} onchange={alleSichtbaren} />
        <span>Gerät ({sichtbar.length})</span><span>Stück</span><span>Plätze</span></label>
      {#each sichtbar as g (g.name)}
        <label class="reihe"><input type="checkbox" checked={gewaehlt.has(g.name)} onchange={() => umschalten(g.name)} />
          <span>{g.name}</span><span>{g.stueck}</span><span>{g.plaetze}</span></label>
      {/each}
    </div>
    <div class="zeile fuss">
      <span>{gewaehlt.size} ausgewählt → nach</span>
      <select bind:value={nach}>
        <option value={null} disabled>Konzern wählen</option>
        {#each konzerne.filter((k) => k.id !== von) as k (k.id)}<option value={k.id}>{k.name}</option>{/each}
      </select>
      <button class="knopf haupt" disabled={arbeitet || !gewaehlt.size || !nach} onclick={zuordnen}>Verschieben</button>
    </div>
  {/if}
</section>

<section class="karte">
  <h2>Verstreute Geräte zusammenlegen</h2>
  <p class="grau">Diese Geräte liegen in mehreren Fächern. Auf ein Fach klicken, um alle dorthin zu legen.</p>
  {#if verstreut.length === 0}
    <p class="grau">Alles ordentlich – kein Gerät liegt verstreut.</p>
  {:else}
    <ul class="verstreut">
      {#each verstreut as v (v.konzern + v.name)}
        <li>
          <div><b>{v.name}</b> <span class="grau">· {v.konzern}</span></div>
          <div class="plaetze">
            {#each v.plaetze as p (p.id)}
              <button class="knopf klein" title="Alles nach {p.fach} legen" onclick={() => zusammenlegen(v, p)}>{p.fach} · {p.anzahl} Stück</button>
            {/each}
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</section>

<style>
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 18px 20px; margin-bottom: 16px; }
  h2 { font-size: 16px; margin: 0 0 4px; }
  .zeile { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin: 12px 0; }
  .zeile label { display: flex; gap: 8px; align-items: center; }
  .zeile .txt { flex: 1; min-width: 180px; }
  .tabelle { border: 1px solid var(--linie); border-radius: var(--r); max-height: 420px; overflow: auto; }
  .kopf, .reihe { display: grid; grid-template-columns: 28px 1fr 70px 70px; gap: 8px; align-items: center; padding: 7px 12px; cursor: pointer; }
  .kopf { position: sticky; top: 0; background: var(--flaeche); border-bottom: 1px solid var(--linie); font-size: 12px; color: var(--grau); text-transform: uppercase; letter-spacing: .04em; }
  .reihe + .reihe { border-top: 1px solid var(--linie); }
  .reihe:hover { background: color-mix(in srgb, var(--text) 4%, transparent); }
  .fuss { justify-content: flex-end; }
  .verstreut { list-style: none; margin: 12px 0 0; padding: 0; display: flex; flex-direction: column; }
  .verstreut li { display: flex; justify-content: space-between; gap: 16px; align-items: center; padding: 10px 0; border-top: 1px solid var(--linie); flex-wrap: wrap; }
  .plaetze { display: flex; gap: 6px; flex-wrap: wrap; }
</style>
