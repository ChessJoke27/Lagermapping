<script>
  // Inventur Regal für Regal: gezählte Menge eintragen, Abweichungen werden übernommen und protokolliert.
  // Mit „Zählen und Nummern erfassen“ lassen sich dabei Teilenummern und Seriennummern scannen – jede wird sofort gespeichert.
  import { onMount } from 'svelte';
  import { api, aktion, melden, bestaetigen, geaendert } from './zustand.svelte.js';

  import SnWahl from './SnWahl.svelte';
  import NummernFeld from './NummernFeld.svelte';
  import Modal from './Modal.svelte';
  import GeraetForm from './GeraetForm.svelte';
  import { istStell } from './fachlage.js';

  let regale = $state([]);
  let regalId = $state(null);
  let faecher = $state([]);   // [{ fach, inhalt: [{ id, name, anzahl, ist }] }]
  let laedt = $state(false);
  let erledigt = $state(new Set());
  let mitNummern = $state(lesen('lager.inventur-nummern') === '1');
  let neuesGeraet = $state(null);   // Fach, in das gerade ein fehlendes Gerät eingetragen wird
  const felder = {};                // Eingabefelder je Gerät: { t: Teilenummer, s: Seriennummern }

  function lesen(k) { try { return localStorage.getItem(k); } catch { return null; } }
  function modusSetzen(an) { mitNummern = an; try { localStorage.setItem('lager.inventur-nummern', an ? '1' : '0'); } catch { /* egal */ } }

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
      liste.push({ fach: f, regal: r, inhalt: f.eintraege ? await fachLaden(f.id) : [] });
    }
    if (id !== regalId) return; // inzwischen ein anderes Regal gewählt
    faecher = liste;
    laedt = false;
  }
  const fachLaden = async (id) => (await api(`/api/faecher/${id}`)).map((g) => (felder[g.id] ??= {}, {
    ...g, ist: g.anzahl, fehlen: [], offen: false, stand: '', fehler: '',
    sn: g.seriennummern.map((n) => n.seriennummer), teile: g.artikel.codes.split('\n').filter(Boolean),
  }));

  async function regalWaehlen(id) {
    if (id === regalId) return;
    if (abweichungen.length && !(await bestaetigen(`${abweichungen.length} gezählte Mengen sind noch nicht übernommen. Trotzdem wechseln?`, 'Ohne Übernehmen wechseln'))) return;
    regalId = id;
  }

  /** Nummern eines Geräts speichern. Wird schneller gescannt als gespeichert, folgt danach gleich der neueste Stand. */
  async function sichern(g) {
    if (g.stand === 'speichert') { g.nochmal = true; return; }
    g.stand = 'speichert'; g.fehler = '';
    do {
      g.nochmal = false;
      try {
        const vorher = g.anzahl;
        const r = await api(`/api/admin/geraete/${g.id}/nummern`, {
          method: 'PUT', body: { nummern: g.sn, teilenummern: g.teile, anzahl: g.sn.length > g.anzahl ? g.sn.length : null },
        });
        g.anzahl = r.anzahl; g.seriennummern = r.seriennummern;
        if (Number(g.ist) === vorher || Number(g.ist) < g.sn.length) g.ist = r.anzahl;
        for (const f of faecher) for (const x of f.inhalt) if (x.artikel.id === g.artikel.id && x.id !== g.id) x.teile = r.teilenummern;
      } catch (e) {
        g.fehler = e.message;
        const nr = e.daten?.nummer?.toLowerCase();
        if (e.code === 'nummer' && nr) {   // nur diese eine Nummer passt nicht, der Rest wird gespeichert
          const n = g.sn.length + g.teile.length;
          g.sn = g.sn.filter((x) => x.toLowerCase() !== nr);
          g.teile = g.teile.filter((x) => x.replace(/\s+/g, '').toLowerCase() !== nr);
          g.nochmal = g.sn.length + g.teile.length < n;
        } else g.nochmal = false;
        if (!g.nochmal) { g.stand = 'fehler'; return; }
      }
    } while (g.nochmal);
    g.stand = 'ok';
  }

  /** Enter im leeren Feld: weiter zum nächsten Gerät. */
  function weiter(g) {
    const alle = faecher.flatMap((f) => f.inhalt), n = alle[alle.indexOf(g) + 1];
    if (n) (n.teile.length ? felder[n.id]?.s : felder[n.id]?.t)?.focus();
  }

  async function geraetDazu() {
    const f = neuesGeraet; neuesGeraet = null;
    const neu = await fachLaden(f.fach.id).catch(() => null);
    if (!neu) return;
    for (const g of neu) { // noch nicht übernommene Zählungen behalten
      const alt = f.inhalt.find((x) => x.id === g.id);
      if (alt && Number(alt.ist) !== alt.anzahl) g.ist = alt.ist;
    }
    f.inhalt = neu;
  }

  let inhalte = $derived(faecher.flatMap((f) => f.inhalt));
  let summe = $derived({ geraete: inhalte.length, mitTeil: inhalte.filter((g) => g.teile.length).length,
    stueck: inhalte.reduce((n, g) => n + g.anzahl, 0), sn: inhalte.reduce((n, g) => n + g.sn.length, 0) });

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
  <div class="wahl modus" role="group" aria-label="Was wird erfasst?">
    <button class:an={!mitNummern} onclick={() => modusSetzen(false)}>Nur zählen</button>
    <button class:an={mitNummern} onclick={() => modusSetzen(true)}>Zählen und Nummern erfassen</button>
  </div>
  <p class="grau">Regal oder Stellfläche wählen, Fach für Fach zählen und die gezählte Zahl eintragen. Stimmt alles: auf „stimmt – weiter“ klicken.
    Abweichungen werden erst mit „Übernehmen“ gespeichert.</p>
  {#if mitNummern}
    <p class="tipp"><b>Teilenummer</b> = auf jedem Gerät dieser Sorte gleich. <b>Seriennummer</b> = bei jedem Gerät anders.
      Feld anklicken und scannen: Jede Nummer wird sofort gespeichert. Beides ist freiwillig, zum Beispiel bei Kabeln.</p>
  {/if}
  <div class="wahl">
    {#each regale as r (r.id)}
      <button class:an={r.id === regalId} class:fertig={erledigt.has(r.id)} onclick={() => regalWaehlen(r.id)}>
        {erledigt.has(r.id) ? '✓ ' : ''}{r.name}
      </button>
    {/each}
  </div>

  {#if laedt}<p>Lade …</p>
  {:else}
    {#if mitNummern && summe.geraete}
      <p class="stand">Teilenummer bei <b>{summe.mitTeil} von {summe.geraete}</b> Geräten · Seriennummern für <b>{summe.sn} von {summe.stueck}</b> Stück</p>
    {/if}
    {#each faecher as f (f.fach.id)}
      <div class="fach">
        <div class="fachkopf"><h4>{istStell(f.regal) ? `Stellfläche ${f.regal.name}` : `Fach ${f.fach.ebene}${f.regal.faecher > 1 ? ` · Abschnitt ${f.fach.spalte}` : ''}`}</h4>
          <button class="knopf klein" onclick={() => (neuesGeraet = f)}>+ Gerät fehlt hier</button></div>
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
          {#if mitNummern}
            <div class="erfassen">
              <div><small>Teilenummer</small>
                <NummernFeld bind:werte={g.teile} bind:el={felder[g.id].t} name="Teilenummer" verboten={g.sn} verbotenText="ist schon als Seriennummer eingetragen."
                  ongeaendert={() => sichern(g)} onneu={() => felder[g.id].s?.focus()} onleer={() => felder[g.id].s?.focus()} /></div>
              <div><small>Seriennummern · {g.sn.length} von {g.anzahl}
                  {#if g.stand === 'speichert'}· speichert …{:else if g.stand === 'ok'}<b class="ok">✓ gespeichert</b>{/if}</small>
                <NummernFeld bind:werte={g.sn} bind:el={felder[g.id].s} name="Seriennummer" verboten={g.teile} verbotenText="ist die Teilenummer, keine Seriennummer."
                  ongeaendert={() => sichern(g)} onleer={() => weiter(g)} /></div>
              {#if g.fehler}<p class="fehler" role="alert">{g.fehler}</p>{/if}
            </div>
          {/if}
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

{#if neuesGeraet}
  <Modal titel="Gerät in dieses Fach eintragen" breit onschliessen={geraetDazu}>
    <GeraetForm startFach={neuesGeraet.fach.id} onabbrechen={geraetDazu} />
  </Modal>
{/if}

<style>
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 16px 18px; }
  .grau { color: var(--grau); } .klein { font-size: 13px; margin: 0; }
  .wahl button.fertig { border-color: var(--gruen); color: var(--gruen); }
  .fach { border-top: 1px solid var(--linie); padding: 10px 0; }
  .fachkopf { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
  h4 { margin: 0; }
  .modus { margin-bottom: 12px; }
  .tipp { background: var(--hell); padding: 10px 14px; border-radius: var(--r); font-size: 14.5px; }
  .stand { margin: 14px 0 10px; font-size: 14.5px; }
  .erfassen { display: grid; grid-template-columns: minmax(200px, 1fr) minmax(0, 2fr); gap: 4px 12px; padding: 0 8px 14px; }
  .erfassen small { display: block; color: var(--grau); margin-bottom: 3px; font-size: 12.5px; }
  .ok { color: var(--gruen); margin-left: 4px; }
  .fehler { grid-column: 1 / -1; margin: 2px 0 0; color: var(--rot-text); font-weight: 600; font-size: 14px; }
  @media (max-width: 760px) { .erfassen { grid-template-columns: 1fr; } }
  .zeile { display: flex; align-items: center; gap: 14px; padding: 6px 8px; border-radius: var(--r); }
  .zeile.anders { background: var(--gelb-hell); }
  .name { flex: 1; display: flex; flex-direction: column; }
  .name small { color: var(--grau); }
  .soll { color: var(--grau); font-size: 14px; white-space: nowrap; }
  .knoepfe { display: flex; gap: 12px; justify-content: flex-end; align-items: center; margin-top: 12px; }
  .hinweis { color: var(--gelb-text); font-weight: 600; }
</style>
