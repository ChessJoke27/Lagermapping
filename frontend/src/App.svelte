<script>
  import { onMount } from 'svelte';
  import Suchzeile from './Suchzeile.svelte';
  import Treffer from './Treffer.svelte';
  import Detail from './Detail.svelte';
  import PinDialog from './PinDialog.svelte';
  import Modal from './Modal.svelte';
  import GeraetForm from './GeraetForm.svelte';
  import Verwaltung from './Verwaltung.svelte';
  import FachAnsicht from './FachAnsicht.svelte';
  import CodeUnbekannt from './CodeUnbekannt.svelte';
  import Unterwegs from './Unterwegs.svelte';
  import { admin, ui, daten, api, aktion, melden, themaSetzen, geaendert } from './zustand.svelte.js';

  let suchbegriff = $state('');
  let ergebnis = $state(null);
  let konzerne = $state([]);
  let status = $state(null);
  let laedt = $state(false);
  let fehler = $state('');

  let ansicht = $state('suche');     // suche | verwaltung
  let verwaltungStart = $state(null);
  let updateNeu = $state(null);       // neue Version, falls verfügbar (nur für Chefs sichtbar)

  $effect(() => {
    if (admin.token && admin.rolle === 'chef') {
      api('/api/admin/update').then((u) => (updateNeu = u.verfuegbar ? u.neu : null)).catch(() => {});
    } else updateNeu = null;
  });
  let detailId = $state(null);
  let pinOffen = $state(false);
  let einlagernOffen = $state(false);
  let fachOffen = $state(null);        // Fach-ID (nach Scan des Fachetiketts)
  let unbekannterCode = $state(null);

  async function suchen(q) {
    suchbegriff = q;
    fehler = '';
    if (!q.trim()) { ergebnis = null; return; }
    laedt = true;
    try {
      ergebnis = await api(`/api/suche?q=${encodeURIComponent(q)}`);
    } catch (e) {
      ergebnis = null;
      fehler = e.message;
    } finally {
      laedt = false;
    }
  }

  async function erstesPaket(e) {
    const datei = e.currentTarget.files?.[0];
    e.currentTarget.value = '';
    if (!datei) return;
    try {
      const r = await fetch('/api/einrichtung/paket', { method: 'POST', body: await datei.arrayBuffer() });
      const d = await r.json();
      if (!r.ok) throw new Error(d.fehler || `Fehler ${r.status}`);
      melden(`Lager übernommen: ${d.regale} Regale, ${d.teile} Teile${d.fotos ? `, ${d.fotos} Fotos` : ''}.`);
      geaendert();
    } catch (err) { melden(err.message, 'fehler'); }
  }

  async function uebersichtLaden() {
    try {
      [konzerne, status] = await Promise.all([api('/api/konzerne'), api('/api/status')]);
    } catch (e) {
      fehler = e.message;
    }
  }

  onMount(uebersichtLaden);

  // ---- Barcode-Scanner: tippt wie eine Tastatur, nur sehr schnell, und schließt mit Enter ab
  let scanPuffer = [];
  let scanErst = 0, scanLetzt = 0;
  function tasteFuerScanner(e) {
    const jetzt = performance.now();
    if (e.key === 'Enter') {
      const code = scanPuffer.join('');
      const schnell = scanPuffer.length >= 4 && (jetzt - scanErst) / scanPuffer.length < 40 && jetzt - scanLetzt < 120;
      scanPuffer = [];
      if (!schnell) return;
      const ziel = document.activeElement;
      if (ziel?.closest?.('[data-scan-ziel]')) return; // z. B. Codes-Feld: dort soll der Code hinein
      e.preventDefault();
      e.stopPropagation();
      // vom Scanner in ein Eingabefeld getippte Zeichen wieder entfernen
      if (ziel && 'value' in ziel && typeof ziel.value === 'string' && ziel.value.endsWith(code)) {
        ziel.value = ziel.value.slice(0, -code.length);
        ziel.dispatchEvent(new Event('input', { bubbles: true }));
      }
      codeGescannt(code);
      return;
    }
    if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
    if (jetzt - scanLetzt > 80) { scanPuffer = []; scanErst = jetzt; }
    scanPuffer.push(e.key);
    scanLetzt = jetzt;
  }

  async function codeGescannt(code) {
    let r;
    try { r = await api(`/api/code?c=${encodeURIComponent(code)}`); } catch (e) { return melden(e.message, 'fehler'); }
    detailId = null;
    if (r.typ === 'fach') { fachOffen = r.fach_id; return; }
    if (r.typ === 'unbekannt') { unbekannterCode = r.code; return; }
    const a = r.artikel.find((x) => x.bestand > 0) ?? r.artikel[0];
    if (!a.bestand) return melden(`${a.name} (${a.konzern.name}) ist gerade nicht im Lager.`, 'fehler');
    const voll = await api(`/api/artikel/${a.id}`);
    if (voll.faecher.length === 1) detailId = voll.faecher[0].geraet_id;
    else { ansicht = 'suche'; suchen(a.name); melden(`${a.name} liegt in ${voll.faecher.length} Fächern.`); }
  }

  // QR-Code auf dem Fachetikett mit der iPad-Kamera gescannt: …/#fach=123
  function hashPruefen() {
    const m = /fach=(\d+)/.exec(location.hash);
    if (m) { fachOffen = Number(m[1]); history.replaceState(null, '', location.pathname); }
  }
  onMount(hashPruefen);

  // Wurde das Programm im Hintergrund aktualisiert, die Seite neu laden lassen
  let neueVersion = $state(false);
  let ersterStand = null;
  $effect(() => { if (status?.stand && !ersterStand) ersterStand = status.stand; });
  onMount(() => {
    const t = setInterval(async () => {
      try {
        const s = await fetch('/api/status', { cache: 'no-store' }).then((r) => r.json());
        if (ersterStand && s.stand && s.stand !== ersterStand) neueVersion = true;
      } catch { /* Server startet gerade neu */ }
    }, 30000);
    return () => clearInterval(t);
  });

  // Nach jeder Änderung (Entnahme, Umlagern …) Übersicht und Suchergebnis aktualisieren
  let ersterLauf = true;
  $effect(() => {
    daten.version;
    if (ersterLauf) { ersterLauf = false; return; }
    uebersichtLaden();
    if (suchbegriff.trim()) suchen(suchbegriff);
  });

  async function abmelden(hinweis = 'Abgemeldet.') {
    if (admin.token) await aktion('/api/admin/abmelden', { method: 'POST' });
    admin.token = null; admin.name = ''; admin.rolle = '';
    ansicht = 'suche';
    einlagernOffen = false;
    melden(hinweis);
  }

  // Automatisch abmelden, wenn 10 Minuten niemand etwas tut (Kunden bedienen den Mac selbst)
  let ruheTimer;
  function aktivitaet() {
    clearTimeout(ruheTimer);
    if (admin.token) ruheTimer = setTimeout(() => abmelden('Automatisch abgemeldet (10 Minuten keine Eingabe).'), 10 * 60 * 1000);
  }
  $effect(() => {
    if (admin.token) aktivitaet();
    else { clearTimeout(ruheTimer); if (ansicht === 'verwaltung') ansicht = 'suche'; }
  });

  function frageBeantworten(ja) {
    const f = ui.frage;
    ui.frage = null;
    f?.antwort(ja);
  }
</script>

<svelte:window onpointerdown={aktivitaet} onkeydown={aktivitaet} onkeydowncapture={tasteFuerScanner} onhashchange={hashPruefen} />

<header>
  <button class="marke" onclick={() => { ansicht = 'suche'; suchen(''); }} title="Zur Startseite">
    <span class="logo" aria-hidden="true">
      <svg viewBox="0 0 64 64"><path d="M14 27.5 32 17l18 10.5V48H14z"/><path d="M21 48V34h22v14M21 41h22"/><path class="akz" d="M26 37.5h12"/></svg>
    </span>
    <span class="titel">Lager</span>
    {#if admin.token}
      <span class="angemeldet"><i></i>{admin.name}{admin.rolle === 'chef' ? ' · Chef' : ''}</span>
    {/if}
  </button>

  <div class="rechts">
    {#if status && !admin.token}
      <div class="zahlen">
        <span><b>{status.stueck}</b> Geräte</span>
        <span><b>{status.regale}</b> Regale</span>
      </div>
    {/if}
    {#if admin.token}
      <button class="knopf kopfknopf primaer" onclick={() => (einlagernOffen = true)}>+ Gerät einlagern</button>
      {#if ansicht === 'suche'}
        <button class="knopf kopfknopf" onclick={() => { verwaltungStart = null; ansicht = 'verwaltung'; }}>Lagerplan & Verwaltung</button>
      {:else}
        <button class="knopf kopfknopf" onclick={() => (ansicht = 'suche')}>Zur Suche</button>
      {/if}
      <button class="knopf kopfknopf" onclick={() => abmelden()}>Abmelden</button>
    {:else}
      <button class="knopf kopfknopf" onclick={() => (pinOffen = true)}>Verwaltung</button>
    {/if}
    <button class="thema" onclick={() => themaSetzen(ui.dunkel ? 'hell' : 'dunkel')}
      title={ui.dunkel ? 'Heller Modus' : 'Dunkler Modus'} aria-label="Hell/Dunkel umschalten">
      {#if ui.dunkel}
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>
      {:else}
        <svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>
      {/if}
    </button>
  </div>
</header>

{#if neueVersion}
  <div class="update" role="status">
    <span>Das Programm wurde aktualisiert.</span>
    <button class="knopf haupt klein" onclick={() => location.reload()}>Jetzt neu laden</button>
  </div>
{:else if updateNeu && !(ansicht === 'verwaltung' && verwaltungStart === 'updates')}
  <div class="update" role="status">
    <span>Version {updateNeu} ist verfügbar.</span>
    <button class="knopf haupt klein" onclick={() => { verwaltungStart = 'updates'; ansicht = 'verwaltung'; }}>Ansehen & aktualisieren</button>
  </div>
{/if}

<main class:breit={ansicht === 'verwaltung'}>
  {#if ansicht === 'verwaltung' && admin.token}
    {#key verwaltungStart}<Verwaltung start={verwaltungStart} />{/key}
  {:else}
    <Suchzeile wert={suchbegriff} onsuche={suchen} />

    {#if fehler}
      <div class="fehler" role="alert">
        <b>Das hat nicht geklappt.</b>
        <span>{fehler}</span>
        <small>Details stehen im Programmordner in daten\fehler.log.</small>
      </div>
    {/if}

    {#if ergebnis}
      <div class="ergebniskopf">
        {#if ergebnis.anzahl === 0}
          <p class="leer">Nichts gefunden für „{suchbegriff}“. Versuche ein kürzeres Wort, z.&nbsp;B. nur „Drucker“.</p>
        {:else}
          <p>{ergebnis.anzahl} {ergebnis.anzahl === 1 ? 'Lagerplatz' : 'Lagerplätze'} für „{suchbegriff}“ – zum Anzeigen im Lager anklicken</p>
        {/if}
        <button class="knopf klein" onclick={() => suchen('')}>Suche leeren</button>
      </div>

      {#each ergebnis.gruppen as gruppe (gruppe.konzern.id)}
        <section class="gruppe" style="--farbe: {gruppe.konzern.farbe}">
          <h2>{#if gruppe.konzern.logo}<span class="glogo"><img src={gruppe.konzern.logo} alt="" /></span>{:else}<span class="punkt"></span>{/if}{gruppe.konzern.name}</h2>
          <div class="liste">
            {#each gruppe.treffer as t (t.id)}
              <Treffer treffer={t} farbe={gruppe.konzern.farbe} onclick={() => (detailId = t.id)} />
            {/each}
          </div>
        </section>
      {/each}
    {:else}
      <Unterwegs />
      {#if status?.neu}
        <section class="neuanfang">
          <h2>Willkommen – das Lager ist noch leer</h2>
          <p>Lager von einem anderen Rechner übernehmen? Dort unter <b>Verwaltung → Excel &amp; Backup → „Lagerpaket herunterladen“</b>
            eine Datei erzeugen und sie hier einspielen. Lagerplan, Bestand, Artikel, Benutzer und Fotos kommen dann mit –
            angemeldet wird sich danach mit den PINs aus dem Paket.</p>
          <label class="knopf haupt">
            Lagerpaket einspielen …
            <input type="file" accept=".lagerpaket,.zip" hidden onchange={erstesPaket} />
          </label>
          <p class="grau klein">Oder neu anfangen: oben rechts auf „Verwaltung“, eine PIN festlegen und den Lagerplan anlegen.</p>
        </section>
      {/if}
      <h2 class="abschnitt">Nach Konzern stöbern</h2>
      {#if konzerne.filter((k) => k.stueck > 0).length === 0}
        <p class="grau">Noch keine Geräte erfasst.{admin.token ? ' Oben auf „+ Gerät einlagern“ klicken.' : ''}</p>
      {/if}
      <div class="konzerne">
        {#each konzerne.filter((k) => k.stueck > 0) as k (k.id)}
          <button class="konzern" style="--farbe: {k.farbe}" onclick={() => suchen(k.name)}>
            {#if k.logo}
              <span class="logo"><img src={k.logo} alt="" /></span>
              <span class="name mitlogo">{k.name}</span>
            {:else}
              <span class="name">{k.name}</span>
            {/if}
            <span class="info">{k.stueck} Geräte · {k.eintraege} Lagerplätze</span>
          </button>
        {/each}
      </div>
    {/if}

    {#if laedt}<p class="grau">Suche …</p>{/if}
  {/if}
</main>

{#if detailId}
  {#key detailId}
    <Detail gid={detailId} onschliessen={() => (detailId = null)} />
  {/key}
{/if}

{#if fachOffen}
  {#key fachOffen}
    <FachAnsicht fachId={fachOffen} onschliessen={() => (fachOffen = null)} onoeffnen={(id) => { fachOffen = null; detailId = id; }} />
  {/key}
{/if}

{#if unbekannterCode}
  <CodeUnbekannt code={unbekannterCode} onschliessen={() => (unbekannterCode = null)}
    onzugeordnet={() => { const c = unbekannterCode; unbekannterCode = null; codeGescannt(c); }} />
{/if}

{#if pinOffen}
  <PinDialog onschliessen={() => (pinOffen = false)} />
{/if}

{#if einlagernOffen && admin.token}
  <Modal titel="Gerät einlagern" breit onschliessen={() => (einlagernOffen = false)}>
    <GeraetForm onabbrechen={() => (einlagernOffen = false)} />
  </Modal>
{/if}

{#if ui.frage}
  <Modal titel="Bitte bestätigen" onschliessen={() => frageBeantworten(false)}>
    <p class="frage">{ui.frage.text}</p>
    {#snippet fuss()}
      <button class="knopf" onclick={() => frageBeantworten(false)}>Abbrechen</button>
      <!-- svelte-ignore a11y_autofocus -->
      <button class="knopf {ui.frage.gefahr ? 'gefahr voll' : 'haupt'}" autofocus onclick={() => frageBeantworten(true)}>
        {ui.frage.knopf}
      </button>
    {/snippet}
  </Modal>
{/if}

{#if ui.meldung}
  <div class="meldung {ui.meldung.art}" role="status">
    <span>{ui.meldung.text}</span>
    {#if ui.meldung.knopf}
      <button class="meldeknopf" onclick={() => { const k = ui.meldung.knopf; ui.meldung = null; k.aktion(); }}>{ui.meldung.knopf.text}</button>
    {/if}
  </div>
{/if}

<style>
  header {
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
    padding: 0 32px; height: 60px; background: color-mix(in srgb, var(--flaeche) 88%, transparent);
    backdrop-filter: saturate(1.4) blur(10px); border-bottom: 1px solid var(--linie);
    position: sticky; top: 0; z-index: 20;
  }
  .marke { display: flex; align-items: center; gap: 12px; background: none; border: 0; color: inherit; cursor: pointer; text-align: left; padding: 0; }
  .logo { display: grid; place-items: center; width: 30px; height: 30px; border-radius: var(--r); background: var(--dunkel); }
  .logo { background: #18181b; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08); }
  .logo svg { width: 26px; height: 26px; fill: none; stroke: #f4f4f5; stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; }
  .logo .akz { stroke: #c9a46b; }
  .titel { font-size: 16px; font-weight: 650; letter-spacing: -.01em; }
  .angemeldet {
    display: inline-flex; align-items: center; gap: 7px; margin-left: 6px; padding: 3px 10px; font-size: 12.5px; font-weight: 550;
    border: 1px solid var(--linie); border-radius: 999px; color: var(--grau);
  }
  .angemeldet i { width: 7px; height: 7px; border-radius: 50%; background: var(--akzent); }
  .rechts { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
  @media (max-width: 900px) { header { padding: 0 16px; } main { padding: 20px 16px; } .zahlen { display: none; } }
  .zahlen { display: flex; gap: 18px; font-size: 13px; color: var(--grau); margin-right: 10px; }
  .zahlen b { color: var(--text); font-weight: 600; }
  .kopfknopf { padding: 7px 13px; font-size: 13.5px; }
  .kopfknopf.primaer { background: var(--dunkel); border-color: var(--dunkel); color: var(--auf-dunkel); }
  .kopfknopf.primaer:hover:not(:disabled) { background: var(--dunkel-hover); border-color: var(--dunkel-hover); }
  .thema {
    width: 34px; height: 34px; display: grid; place-items: center; border: 1px solid var(--linie); border-radius: var(--r);
    background: var(--flaeche); cursor: pointer; color: var(--text);
  }
  .thema:hover { background: var(--hell); border-color: var(--linie-stark); }
  .thema svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

  main { max-width: 1100px; margin: 0 auto; padding: 32px; }
  main.breit { max-width: 1400px; }

  .abschnitt { font-size: 12px; text-transform: uppercase; letter-spacing: .09em; color: var(--grau); margin: 36px 0 12px; font-weight: 600; }
  .konzerne { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px; }
  .konzern {
    position: relative; text-align: left; padding: 16px 18px 16px 22px; border-radius: var(--r); cursor: pointer; color: var(--text);
    background: var(--flaeche); border: 1px solid var(--linie);
    display: flex; flex-direction: column; gap: 4px; transition: border-color .12s, box-shadow .12s;
  }
  .konzern::before { content: ""; position: absolute; left: 0; top: 14px; bottom: 14px; width: 3px; border-radius: 0 2px 2px 0; background: var(--farbe); }
  .konzern:hover { border-color: var(--linie-stark); box-shadow: var(--schatten); }
  .konzern .name { font-size: 17px; font-weight: 600; }
  .konzern .logo {
    align-self: stretch; width: 100%; box-sizing: border-box; height: 72px; margin-bottom: 6px; padding: 10px 14px; border-radius: var(--r); background: #fff;
    display: flex; align-items: center; justify-content: center; border: 1px solid var(--linie);
  }
  .konzern .logo img { width: 100%; height: 100%; object-fit: contain; }
  .konzern .name.mitlogo { font-size: 14px; }
  .glogo { height: 28px; width: 64px; padding: 3px 6px; border-radius: 4px; background: #fff; border: 1px solid var(--linie); display: inline-grid; place-items: center; }
  .glogo img { max-width: 100%; max-height: 100%; object-fit: contain; }
  .konzern .info { color: var(--grau); font-size: 13px; }

  .ergebniskopf { display: flex; align-items: center; justify-content: space-between; margin: 24px 0 8px; gap: 16px; }
  .ergebniskopf p { margin: 0; color: var(--grau); font-size: 14px; }
  .ergebniskopf .leer { color: var(--text); font-size: 16px; }

  .gruppe { margin-top: 24px; }
  .gruppe h2 { display: flex; align-items: center; gap: 9px; font-size: 15px; margin: 0 0 10px; font-weight: 600; }
  .punkt { width: 9px; height: 9px; border-radius: 50%; background: var(--farbe); }
  .liste { display: flex; flex-direction: column; gap: 8px; }
  .grau { color: var(--grau); }
  .klein { font-size: 13px; }
  .neuanfang { margin-top: 28px; background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 22px 24px; }
  .neuanfang h2 { margin: 0 0 8px; font-size: 18px; }
  .neuanfang p { margin: 0 0 14px; color: var(--text); max-width: 760px; }
  .neuanfang .grau { color: var(--grau); margin: 12px 0 0; }
  .update {
    display: flex; gap: 14px; align-items: center; justify-content: center; flex-wrap: wrap;
    padding: 10px 16px; background: var(--gelb-hell); border-bottom: 1px solid var(--gelb-linie); font-weight: 600;
  }
  .fehler {
    margin-top: 18px; padding: 14px 18px; border-radius: var(--r); display: flex; flex-direction: column; gap: 4px;
    background: var(--rot-hell); border: 1px solid var(--rot-linie); color: var(--rot-text); font-size: 16px;
  }
  .fehler small { color: var(--rot-text); opacity: .8; }

  .frage { white-space: pre-line; font-size: 15px; line-height: 1.55; margin: 2px 0 6px; }

  .meldung {
    position: fixed; left: 50%; bottom: 28px; transform: translateX(-50%); z-index: 100;
    background: var(--dunkel); color: var(--auf-dunkel); padding: 11px 16px; border-radius: var(--r); font-size: 14.5px; font-weight: 500;
    box-shadow: var(--schatten-gross); max-width: min(720px, calc(100vw - 40px)); animation: hoch .15s ease-out;
  }
  .meldung.fehler { background: var(--rot); color: #fff; }
  .meldung { display: flex; align-items: center; gap: 16px; }
  .meldeknopf { background: transparent; color: inherit; border: 1px solid currentColor; border-radius: var(--r); padding: 5px 11px; font-weight: 550; font-size: 13.5px; opacity: .9; cursor: pointer; white-space: nowrap; }
  @keyframes hoch { from { opacity: 0; transform: translate(-50%, 10px); } }
</style>
