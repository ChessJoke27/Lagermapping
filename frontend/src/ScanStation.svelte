<script>
  // Geräte per Scan raus- und zurückbuchen: Teilenummer + Seriennummer.
  import { platzKurz, istStell } from './fachlage.js';
  import { onMount, tick } from 'svelte';
  import { api, melden, geaendert, istChef } from './zustand.svelte.js';
  import FachWahl from './FachWahl.svelte';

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
  let regale = $state([]);
  let konzerne = $state([]);
  let menge = $state(1);                    // nur ohne Seriennummer
  let neuName = $state('');                 // ganz neues Gerät anlegen
  let neuKonzern = $state(null);
  let gesucht = $state(false);
  api('/api/konzerne').then((k) => (konzerne = k)).catch(() => {});
  let lagerplan = $state(null);
  let andererPlatz = $state(false);         // Fach selbst wählen statt Vorschlag/alter Platz
  let versandRegalWahl = $state('');
  api('/api/regale').then((l) => { regale = l.regale; lagerplan = l; }).catch(() => {});
  const fachName = (id) => {
    for (const r of regale) { const f = r.faecherliste.find((x) => x.id === id); if (f) return platzKurz(r, f.ebene, f.spalte); }
    return '';
  };

  const fokus = async (f) => { await tick(); f?.focus(); f?.select?.(); };
  onMount(() => fokus(modus === 'raus' ? snFeld : codeFeld));

  function neu(m = modus) {
    modus = m; sn = ''; code = ''; info = null; wahl = null; suche = ''; treffer = []; fachId = null; plaetze = []; fertig = null; andererPlatz = false; menge = 1; neuName = ''; neuKonzern = null; gesucht = false;
    fokus(m === 'raus' ? snFeld : codeFeld);
  }

  async function pruefen() {
    if (!sn.trim() && !code.trim()) return;
    info = await api(`/api/admin/scan/pruefen?sn=${encodeURIComponent(sn.trim())}&code=${encodeURIComponent(code.trim())}`);
    andere = false;
    if (info.einzel) wahl = { konzern_id: info.einzel.konzern_id, name: info.einzel.name, konzern: info.einzel.konzern };
    else if (info.artikel.length === 1) wahl = info.artikel[0];
    else wahl = null;
    await nachPruefung();
  }
  async function nachPruefung() {
    if (info.einzel?.status === 'raus') fachId = info.einzel.letzter_fach_id;
    else if (info.einzel?.status === 'lager') { fachId = null; andererPlatz = true; }
    else if (wahl && modus === 'rein') await platzVorschlaege();
  }

  // Kurze Seriennummern („01“) gibt es bei mehreren Geräten
  let andere = $state(false);
  async function einzelWaehlen(e) {
    info.einzel = e; info.mehrere = [];
    wahl = { konzern_id: e.konzern_id, name: e.name, konzern: e.konzern };
    await nachPruefung();
  }
  function anderesGeraet() {
    info.einzel = null; info.mehrere = []; info.plaetze = []; wahl = null; fachId = null; andererPlatz = false; andere = true;
  }

  async function umlagern() {
    arbeitet = true;
    try {
      const r = await api('/api/admin/scan/umlagern', { method: 'POST', body: { seriennummer: sn.trim(), fach_id: fachId, konzern_id: info.einzel.konzern_id, name: info.einzel.name } });
      fertig = { ...r, ziel: 'umlagern' }; geaendert();
    } catch (e) { melden(e.message, 'fehler'); }
    arbeitet = false;
  }

  async function versandRegalSetzen() {
    try {
      await api('/api/admin/scan/versandregal', { method: 'POST', body: { regal_id: Number(versandRegalWahl) } });
      melden('Versandregal festgelegt.'); await pruefen();
    } catch (e) { melden(e.message, 'fehler'); }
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
      const q = suche.trim().replace(/,/g, ' ');
      treffer = q.length >= 2 ? (await api(`/api/admin/artikel?q=${encodeURIComponent(q)}&grenze=12`)) : [];
      gesucht = q.length >= 2;
      if (!neuName || neuName === letzterVorschlag) { neuName = suche.trim(); letzterVorschlag = neuName; }
    }, 200);
  }
  let letzterVorschlag = '';
  async function neuesGeraet() {
    const k = konzerne.find((x) => x.id === Number(neuKonzern));
    await waehlen({ konzern_id: k.id, name: neuName.trim(), konzern: { name: k.name } });
    wahl.neu = true;
  }
  async function waehlen(a) {
    wahl = { konzern_id: a.konzern_id, name: a.name, konzern: a.konzern?.name ?? '' };
    treffer = []; suche = '';
    if (modus === 'rein') await platzVorschlaege();
  }

  async function ausfuehren(ziel) {
    arbeitet = true;
    try {
      const body = { seriennummer: sn.trim(), code: code.trim(), konzern_id: wahl?.konzern_id, name: wahl?.name, anzahl: sn.trim() ? 1 : Number(menge) || 1 };
      let r;
      if (modus === 'raus') r = await api('/api/admin/scan/raus', { method: 'POST', body });
      else r = await api('/api/admin/scan/rein', { method: 'POST', body: { ...body, ziel, fach_id: ziel === 'versand' ? null : fachId } });
      fertig = { ...r, ziel };
      geaendert();
    } catch (e) { melden(e.message, 'fehler'); }
    arbeitet = false;
  }

  let gleichesZurueck = $derived(modus === 'rein' && info?.einzel?.status === 'raus');
  const STATUS = { lager: 'im Lager', raus: 'gerade raus', versand: 'im Versandregal', versendet: 'schon versendet' };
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
        <b>✓ {fertig.name} ist raus.</b><span>Kam aus {fertig.fach}. {fertig.hinweis ?? ''}</span>
      {:else if fertig.ziel === 'umlagern'}
        <b>Bitte umräumen nach: {fertig.fach}</b><span>{fertig.name} ist jetzt dort eingetragen.</span>
      {:else if fertig.versand}
        <b>Bitte ins Versandregal legen: {fertig.fach}</b><span>{fertig.name} geht zurück an flex|pos.</span>
      {:else}
        <b>Bitte hier ablegen: {fertig.fach}</b><span>{fertig.anzahl > 1 ? `${fertig.anzahl} × ` : ''}{fertig.name} ist im Bestand.</span>
      {/if}
    </div>
    <div class="knoepfe">
      <button class="knopf haupt" onclick={() => neu()}>Nächstes Gerät scannen</button>
    </div>
  {:else}
    <div class="felder">
      {#if modus === 'rein'}
        <label>Teilenummer
          <input class="txt" bind:this={codeFeld} bind:value={code} placeholder="Teilenummer scannen"
            onkeydown={(e) => e.key === 'Enter' && (e.preventDefault(), weiter('code'))} />
        </label>
      {/if}
      <label>Seriennummer <span class="grau">(falls vorhanden – sonst leer lassen)</span>
        <input class="txt" bind:this={snFeld} bind:value={sn} placeholder="Seriennummer scannen"
          onkeydown={(e) => e.key === 'Enter' && (e.preventDefault(), weiter('sn'))} />
      </label>
      {#if modus === 'raus' && (!sn.trim() || (info && !info.einzel))}
        <label>Teilenummer <span class="grau">{sn.trim() ? (info?.mehrere?.length ? '(Seriennummer gibt es mehrfach)' : '(Seriennummer ist noch unbekannt)') : '(für Geräte ohne Seriennummer)'}</span>
          <input class="txt" bind:this={codeFeld} bind:value={code} placeholder="Teilenummer scannen"
            onkeydown={(e) => e.key === 'Enter' && (e.preventDefault(), pruefen())} />
        </label>
      {/if}
    </div>
    {#if !info && (code.trim() || sn.trim())}
      <div class="knoepfe"><button class="knopf haupt" onclick={pruefen}>Weiter{!sn.trim() ? ' ohne Seriennummer' : ''}</button></div>
    {/if}

    {#if info}
      {#if info.mehrere?.length}
        <div class="auswahl">
          <p class="grau">Die Seriennummer {sn} gibt es bei mehreren Geräten. Welches ist es?</p>
          {#each info.mehrere as m (m.id)}
            <button class="treffer" onclick={() => einzelWaehlen(m)}>{m.name} <span class="grau">· {m.konzern} · {STATUS[m.status]}</span><span class="nehmen">Auswählen ›</span></button>
          {/each}
          <button class="knopf klein" onclick={anderesGeraet}>Keins davon</button>
        </div>
      {:else if bekanntImLager && modus === 'rein'}
        <div class="geraet"><span class="grau">Gerät</span><b>{info.einzel.name}</b><span class="grau">liegt in {info.einzel.fach}</span>
          <button class="knopf klein" onclick={anderesGeraet}>Anderes Gerät</button></div>
        <p>Dieses Gerät ist schon im Lager. An einen anderen Platz umlagern?</p>
        {#if regale.length}<FachWahl {regale} raum={lagerplan?.raum} elemente={lagerplan?.elemente ?? []} bind:wert={fachId} aktuell={info.einzel.fach_id} />{/if}
        <div class="knoepfe fertigleiste">
          <button class="knopf haupt gross" disabled={arbeitet || !fachId || fachId === info.einzel.fach_id} onclick={umlagern}>
            {fachId && fachId !== info.einzel.fach_id ? `Nach ${fachName(fachId)} umlagern` : 'Neuen Platz wählen'}</button>
        </div>
      {:else if info.einzel?.status === 'versand'}
        <p class="warnung">Dieses Gerät liegt im Versandregal ({info.einzel.fach}) und geht an flex|pos.</p>
        <div class="knoepfe"><button class="knopf klein" onclick={anderesGeraet}>Es ist ein anderes Gerät</button></div>
      {:else if modus === 'raus' && info.einzel?.status === 'raus'}
        <p class="warnung">{info.einzel.name} (SN {info.einzel.seriennummer}) ist schon raus.</p>
        <div class="knoepfe"><button class="knopf klein" onclick={anderesGeraet}>Es ist ein anderes Gerät</button></div>
      {:else}
        <!-- Welches Gerät ist es? -->
        {#if wahl}
          <div class="geraet"><span class="grau">Gerät</span><b>{wahl.name}</b><span class="grau">{wahl.konzern}</span>
            <button class="knopf klein" onclick={() => (info.einzel ? anderesGeraet() : (wahl = null))}>Anderes Gerät</button></div>
        {:else if sn.trim() || code.trim()}
          <div class="auswahl">
            {#if info.artikel.length > 1}
              <p class="grau">Diese Teilenummer passt zu mehreren Geräten:</p>
              {#each info.artikel as a (a.konzern_id + a.name)}<button class="knopf" onclick={() => waehlen({ ...a, konzern: { name: a.konzern } })}>{a.name} · {a.konzern}</button>{/each}
            {:else}
              <p class="grau">{andere ? 'Anderes Gerät mit derselben Seriennummer' : code.trim() ? 'Teilenummer unbekannt' : 'Seriennummer unbekannt'} – bitte das Gerät auswählen (die Teilenummer wird dann gemerkt):</p>
            {/if}
            <input class="txt" bind:value={suche} oninput={geraetSuchen} placeholder="Gerät suchen, z. B. TM-T88"
              onkeydown={(e) => e.key === 'Enter' && treffer.length && (e.preventDefault(), waehlen(treffer[0]))} />
            {#each treffer as a (a.id)}<button class="treffer" onclick={() => waehlen(a)}>{a.name} <span class="grau">· {a.konzern?.name}</span><span class="nehmen">Auswählen ›</span></button>{/each}
            {#if modus === 'rein'}
              <div class="neugeraet">
                <span>{gesucht && !treffer.length ? 'Kein Gerät gefunden. ' : 'Oder gleich '}neues Gerät anlegen (Name und Firma):</span>
                <div class="knoepfe">
                  <input class="txt" bind:value={neuName} placeholder="Name, z. B. Mouse USB" />
                  <select bind:value={neuKonzern}><option value={null}>Firma wählen …</option>{#each konzerne as k (k.id)}<option value={k.id}>{k.name}</option>{/each}</select>
                  <button class="knopf haupt" disabled={!neuName.trim() || !neuKonzern} onclick={neuesGeraet}>Anlegen</button>
                </div>
              </div>
            {/if}
          </div>
        {/if}

        {#if wahl && (sn.trim() || code.trim())}
          {#if modus === 'raus'}
            {#if info.einzel?.fach || info.plaetze?.length}
              <p class="grau">Wird aus {info.einzel?.fach ?? info.plaetze[0].fach} genommen.</p>
            {/if}
            <div class="knoepfe fertigleiste"><button class="knopf haupt gross" disabled={arbeitet} onclick={() => ausfuehren()}>✓ Fertig: Gerät ist raus</button></div>
          {:else if gleichesZurueck}
            <p>Das ist <b>dasselbe Gerät</b>, das rausgegeben wurde{info.einzel.letzter_fach ? ` (vorher ${info.einzel.letzter_fach})` : ''}.</p>
            <div class="platz">
              <span>Vorausgewählt ist der alte Platz – zum Ändern einfach einen anderen Platz wählen:</span>
              {#if regale.length}<FachWahl {regale} raum={lagerplan?.raum} elemente={lagerplan?.elemente ?? []} bind:wert={fachId} />{/if}
            </div>
            <div class="knoepfe fertigleiste">
              <button class="knopf haupt gross" disabled={arbeitet || !fachId} onclick={() => ausfuehren('zurueck')}>
                ✓ Fertig: zurück nach {fachName(fachId) || '…'}</button>
              <button class="knopf gross" disabled={arbeitet || !info.versand_fach} onclick={() => ausfuehren('versand')}>Defekt → Versand</button>
            </div>
          {:else}
            <p><b>Anderes Gerät.</b> Ist das ein neues Gerät für den Bestand – oder ein altes, das an flex|pos zurückgeht?</p>
            {#if sn.trim()}
              <div class="knoepfe">
                <button class="knopf gross" disabled={arbeitet || !info.versand_fach} onclick={() => ausfuehren('versand')}>
                  Altgerät → Versand{info.versand_fach ? ` (${info.versand_fach})` : ''}</button>
              </div>
              <p class="grau">Neues Gerät für den Bestand? Dann unten den Platz wählen und bestätigen.</p>
            {:else}
              <label class="menge">Anzahl <input class="txt" type="number" min="1" max="999" bind:value={menge} /></label>
              <p class="grau">Ohne Seriennummer wird nur die Stückzahl gezählt. Platz wählen und bestätigen.</p>
            {/if}
            <div class="platz">
              <span>Platz für „Neues Gerät“ – jedes Fach und jede Stellfläche ist wählbar{plaetze.length ? ', Vorschläge:' : ':'}</span>
              {#if plaetze.length}
                <div class="vorschlaege">
                  {#each plaetze as p (p.fach_id)}
                    <button class="knopf klein" class:an={fachId === p.fach_id} onclick={() => (fachId = p.fach_id)} title={p.grund}>{p.fach} · {p.grund}</button>
                  {/each}
                </div>
              {/if}
              {#if regale.length}<FachWahl {regale} raum={lagerplan?.raum} elemente={lagerplan?.elemente ?? []} bind:wert={fachId} />{/if}
            </div>
            <div class="knoepfe fertigleiste">
              <button class="knopf haupt gross" disabled={arbeitet || !fachId} onclick={() => ausfuehren('neu')}>
                ✓ Fertig: {sn.trim() ? 'neues Gerät' : `${menge} Stück`} nach {fachName(fachId) || '…'}</button>
            </div>
          {/if}
          {#if modus === 'rein' && !info.versand_fach && sn.trim()}
            {#if istChef()}
              <div class="platz">
                <span>„Versand“ ist gesperrt, weil noch kein Versandregal festgelegt ist. Jetzt festlegen:</span>
                <div class="knoepfe">
                  <select bind:value={versandRegalWahl}><option value="">Platz wählen …</option>{#each regale as r (r.id)}<option value={r.id}>{istStell(r) ? `Stellfläche ${r.name}` : `Regal ${r.name}`}</option>{/each}</select>
                  <button class="knopf klein haupt" disabled={!versandRegalWahl} onclick={versandRegalSetzen}>Als Versandregal festlegen</button>
                </div>
              </div>
            {:else}
              <p class="grau klein">„Versand“ ist gesperrt, bis der Chef ein Versandregal festlegt (Verwaltung → Versand).</p>
            {/if}
          {/if}
        {/if}
      {/if}
    {/if}
  {/if}
</div>

<style>
  .scan { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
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
  .platz { gap: 10px; }
  .vorschlaege { display: flex; flex-wrap: wrap; gap: 6px; }
  .vorschlaege .an { background: var(--dunkel); color: var(--auf-dunkel); border-color: var(--dunkel); }
  .fertigleiste { position: sticky; bottom: -20px; z-index: 5; background: var(--flaeche); padding: 12px 0 14px;
    border-top: 1px solid var(--linie); margin-bottom: -6px; }
  .treffer { display: flex; gap: 8px; align-items: center; }
  .treffer .nehmen { margin-left: auto; font-size: 13px; font-weight: 600; color: var(--text); }
  .neugeraet { display: flex; flex-direction: column; gap: 6px; margin-top: 6px; padding-top: 10px; border-top: 1px solid var(--linie); font-size: 13px; color: var(--grau); }
  .neugeraet .txt { flex: 1; min-width: 180px; }
  .menge { display: flex; align-items: center; gap: 10px; font-size: 14px; }
  .menge .txt { width: 90px; }
</style>
