<script>
  // Geräte per Scan raus- und zurückbuchen: Gerätenummer + Seriennummer.
  import { onMount, tick } from 'svelte';
  import { api, melden, geaendert } from './zustand.svelte.js';

  let { modus: startModus = 'raus' } = $props();
  let modus = $state(startModus);            // 'raus' | 'rein'
  let sn = $state('');
  let code = $state('');
  let info = $state(null);                   // Antwort von /pruefen
  let wahl = $state(null);                   // gewähltes Gerät {konzern_id, name, konzern}
  let suche = $state('');
  let treffer = $state([]);
  let fachId = $state(null);
  let plaetze = $state([]);                  // Vorschläge fürs Einlagern
  let arbeitet = $state(false);
  let fertig = $state(null);                 // Ergebnis zum Anzeigen
  let snFeld, codeFeld;

  const fokus = async (f) => { await tick(); f?.focus(); f?.select?.(); };
  onMount(() => fokus(modus === 'raus' ? snFeld : codeFeld));

  function neu(m = modus) {
    modus = m; sn = ''; code = ''; info = null; wahl = null; suche = ''; treffer = []; fachId = null; plaetze = []; fertig = null;
    fokus(m === 'raus' ? snFeld : codeFeld);
  }

  async function pruefen() {
    if (!sn.trim() && !code.trim()) return;
    info = await api(`/api/admin/scan/pruefen?sn=${encodeURIComponent(sn.trim())}&code=${encodeURIComponent(code.trim())}`);
    if (info.einzel) wahl = { konzern_id: info.einzel.konzern_id, name: info.einzel.name, konzern: info.einzel.konzern };
    else if (info.artikel.length === 1) wahl = info.artikel[0];
    else wahl = null;
    if (wahl && modus === 'rein') await platzVorschlaege();
  }

  async function platzVorschlaege() {
    plaetze = wahl ? await api(`/api/platz?konzern_id=${wahl.konzern_id}&name=${encodeURIComponent(wahl.name)}`) : [];
    if (!fachId && plaetze.length) fachId = plaetze[0].fach_id;
  }

  // Scanner schicken „Enter“ – dann zum nächsten Feld bzw. prüfen
  async function weiter(feld) {
    if (modus === 'raus') { await pruefen(); if (!info?.einzel && !code) fokus(codeFeld); return; }
    if (feld === 'code' && !sn) { fokus(snFeld); await pruefen(); return; }
    await pruefen();
  }

  let geraeteSuche;
  async function geraetSuchen() {
    clearTimeout(geraeteSuche);
    geraeteSuche = setTimeout(async () => {
      treffer = suche.trim().length >= 2 ? (await api(`/api/admin/artikel?q=${encodeURIComponent(suche)}&grenze=12`)) : [];
    }, 200);
  }
  async function waehlen(a) {
    wahl = { konzern_id: a.konzern_id, name: a.name, konzern: a.konzern?.name ?? '' };
    treffer = []; suche = '';
    if (modus === 'rein') await platzVorschlaege();
  }

  async function ausfuehren(ziel) {
    arbeitet = true;
    try {
      const body = { seriennummer: sn.trim(), code: code.trim(), konzern_id: wahl?.konzern_id, name: wahl?.name };
      let r;
      if (modus === 'raus') r = await api('/api/admin/scan/raus', { method: 'POST', body });
      else r = await api('/api/admin/scan/rein', { method: 'POST', body: { ...body, ziel, fach_id: ziel === 'versand' ? null : fachId } });
      fertig = { ...r, ziel };
      geaendert();
    } catch (e) { melden(e.message, 'fehler'); }
    arbeitet = false;
  }

  let gleichesZurueck = $derived(modus === 'rein' && info?.einzel?.status === 'raus');
  let bekanntImLager = $derived(info?.einzel?.status === 'lager');
</script>

<div class="scan" data-scan-ziel>
  <div class="umschalter">
    <button class:an={modus === 'raus'} onclick={() => neu('raus')}>Raus aus dem Lager</button>
    <button class:an={modus === 'rein'} onclick={() => neu('rein')}>Rein ins Lager</button>
  </div>

  {#if fertig}
    <div class="ergebnis" class:versand={fertig.versand}>
      {#if modus === 'raus'}
        <b>✓ {fertig.name} ist raus.</b><span>Kam aus {fertig.fach}.</span>
      {:else if fertig.versand}
        <b>Bitte ins Versandregal legen: {fertig.fach}</b><span>{fertig.name} geht zurück an flex|pos.</span>
      {:else}
        <b>Bitte ins Regal legen: {fertig.fach}</b><span>{fertig.name} ist wieder im Bestand.</span>
      {/if}
    </div>
    <div class="knoepfe">
      <button class="knopf haupt" onclick={() => neu()}>Nächstes Gerät scannen</button>
    </div>
  {:else}
    <div class="felder">
      {#if modus === 'rein'}
        <label>Gerätenummer
          <input class="txt" bind:this={codeFeld} bind:value={code} placeholder="Barcode des Gerätetyps scannen"
            onkeydown={(e) => e.key === 'Enter' && (e.preventDefault(), weiter('code'))} />
        </label>
      {/if}
      <label>Seriennummer
        <input class="txt" bind:this={snFeld} bind:value={sn} placeholder="Seriennummer scannen"
          onkeydown={(e) => e.key === 'Enter' && (e.preventDefault(), weiter('sn'))} />
      </label>
      {#if modus === 'raus' && info && !info.einzel}
        <label>Gerätenummer <span class="grau">(Seriennummer ist noch unbekannt)</span>
          <input class="txt" bind:this={codeFeld} bind:value={code} placeholder="Barcode des Gerätetyps scannen"
            onkeydown={(e) => e.key === 'Enter' && (e.preventDefault(), pruefen())} />
        </label>
      {/if}
    </div>

    {#if info}
      {#if bekanntImLager && modus === 'rein'}
        <p class="warnung">Dieses Gerät ist laut Programm schon im Lager ({info.einzel.fach}).</p>
      {:else if info.einzel?.status === 'versand'}
        <p class="warnung">Dieses Gerät liegt im Versandregal ({info.einzel.fach}) und geht an flex|pos.</p>
      {:else if modus === 'raus' && info.einzel?.status === 'raus'}
        <p class="warnung">Dieses Gerät ist schon raus.</p>
      {:else}
        <!-- Welches Gerät ist es? -->
        {#if wahl}
          <div class="geraet"><span class="grau">Gerät</span><b>{wahl.name}</b><span class="grau">{wahl.konzern}</span>
            {#if !info.einzel}<button class="knopf klein" onclick={() => (wahl = null)}>Anderes wählen</button>{/if}</div>
        {:else if sn.trim() && (modus === 'rein' ? true : code.trim() || info.artikel.length !== 1)}
          <div class="auswahl">
            {#if info.artikel.length > 1}
              <p class="grau">Diese Gerätenummer passt zu mehreren Geräten:</p>
              {#each info.artikel as a (a.konzern_id + a.name)}<button class="knopf" onclick={() => waehlen({ ...a, konzern: { name: a.konzern } })}>{a.name} · {a.konzern}</button>{/each}
            {:else}
              <p class="grau">{code.trim() ? 'Gerätenummer unbekannt' : 'Seriennummer unbekannt'} – bitte das Gerät auswählen (die Gerätenummer wird dann gemerkt):</p>
            {/if}
            <input class="txt" bind:value={suche} oninput={geraetSuchen} placeholder="Gerät suchen, z. B. TM-T88" />
            {#each treffer as a (a.id)}<button class="treffer" onclick={() => waehlen(a)}>{a.name} <span class="grau">· {a.konzern?.name}</span></button>{/each}
          </div>
        {/if}

        {#if wahl && sn.trim()}
          {#if modus === 'raus'}
            {#if info.einzel?.fach || info.plaetze?.length}
              <p class="grau">Wird aus {info.einzel?.fach ?? info.plaetze[0].fach} genommen.</p>
            {/if}
            <div class="knoepfe"><button class="knopf haupt gross" disabled={arbeitet} onclick={() => ausfuehren()}>Gerät ist raus</button></div>
          {:else if gleichesZurueck}
            <p>Das ist <b>dasselbe Gerät</b>, das rausgegeben wurde. Es kommt zurück an seinen Platz.</p>
            <div class="knoepfe">
              <button class="knopf haupt gross" disabled={arbeitet} onclick={() => { fachId = info.einzel.letzter_fach_id; ausfuehren('zurueck'); }}>
                Zurück ins Lager ({info.einzel.letzter_fach ?? 'alter Platz'})</button>
              <button class="knopf gross" disabled={arbeitet || !info.versand_fach} onclick={() => ausfuehren('versand')}>Defekt → Versand</button>
            </div>
          {:else}
            <p><b>Anderes Gerät.</b> Ist das ein neues Gerät für den Bestand – oder ein altes, das an flex|pos zurückgeht?</p>
            <div class="knoepfe">
              <button class="knopf haupt gross" disabled={arbeitet || !fachId} onclick={() => ausfuehren('neu')}>Neues Gerät → Bestand</button>
              <button class="knopf gross" disabled={arbeitet || !info.versand_fach} onclick={() => ausfuehren('versand')}>
                Altgerät → Versand{info.versand_fach ? ` (${info.versand_fach})` : ''}</button>
            </div>
            {#if plaetze.length}
              <label class="platz">Platz für „Neues Gerät“:
                <select bind:value={fachId}>{#each plaetze as p (p.fach_id)}<option value={p.fach_id}>{p.fach} – {p.grund}</option>{/each}</select>
              </label>
            {/if}
            {#if !info.versand_fach}<p class="grau klein">Für „Versand“ muss der Chef zuerst unter Verwaltung → Versand das Versandregal festlegen.</p>{/if}
          {/if}
        {/if}
      {/if}
    {/if}
  {/if}
</div>

<style>
  .scan { display: flex; flex-direction: column; gap: 16px; min-width: min(560px, 80vw); padding: 4px 20px 20px; }
  .umschalter { display: flex; border: 1px solid var(--linie); border-radius: var(--r); overflow: hidden; }
  .umschalter button { flex: 1; font: inherit; font-size: 14px; padding: 10px; background: none; border: 0; color: var(--grau); cursor: pointer; }
  .umschalter button + button { border-left: 1px solid var(--linie); }
  .umschalter button.an { background: var(--dunkel); color: var(--auf-dunkel); font-weight: 600; }
  .felder { display: flex; flex-direction: column; gap: 12px; }
  .felder label, .platz { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--grau); }
  .felder .txt { font-size: 17px; padding: 10px 12px; font-family: var(--mono); }
  .geraet { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; padding: 12px 14px; border: 1px solid var(--linie); border-radius: var(--r); }
  .geraet b { font-size: 16px; }
  .geraet .knopf { margin-left: auto; }
  .auswahl { display: flex; flex-direction: column; gap: 6px; }
  .auswahl p { margin: 0; }
  .treffer { text-align: left; font: inherit; padding: 8px 10px; background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); color: var(--text); cursor: pointer; }
  .treffer:hover { border-color: var(--grau); }
  .knoepfe { display: flex; gap: 10px; flex-wrap: wrap; }
  .gross { padding: 12px 18px; font-size: 15px; }
  .warnung { margin: 0; padding: 10px 14px; border: 1px solid #d97706; border-radius: var(--r); color: #d97706; }
  .ergebnis { display: flex; flex-direction: column; gap: 4px; padding: 18px; border: 1px solid var(--linie); border-left: 3px solid #16a34a; border-radius: var(--r); }
  .ergebnis.versand { border-left-color: #d97706; }
  .ergebnis b { font-size: 18px; }
  p { margin: 0; }
</style>
