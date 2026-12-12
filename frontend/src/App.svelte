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
  import { admin, ui, daten, api, aktion, melden } from './zustand.svelte.js';

  let suchbegriff = $state('');
  let ergebnis = $state(null);
  let konzerne = $state([]);
  let status = $state(null);
  let laedt = $state(false);
  let fehler = $state('');

  let ansicht = $state('suche');     // suche | verwaltung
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

<header class:admin={!!admin.token}>
  <button class="marke" onclick={() => { ansicht = 'suche'; suchen(''); }} title="Zur Startseite">
    <span class="logo" aria-hidden="true">▦</span>
    <span>
      <span class="titel">Lager</span>
      <span class="unter">{admin.token ? `Angemeldet: ${admin.name}${admin.rolle === 'chef' ? ' (Chef)' : ''}` : 'Wo liegt was?'}</span>
    </span>
  </button>

  <div class="rechts">
    {#if status && !admin.token}
      <div class="zahlen">
        <span><b>{status.stueck}</b> Geräte</span>
        <span><b>{status.regale}</b> Regale</span>
      </div>
    {/if}
    {#if admin.token}
      <button class="knopf kopfknopf gelb" onclick={() => (einlagernOffen = true)}>+ Gerät einlagern</button>
      {#if ansicht === 'suche'}
        <button class="knopf kopfknopf" onclick={() => (ansicht = 'verwaltung')}>Lagerplan & Verwaltung</button>
      {:else}
        <button class="knopf kopfknopf" onclick={() => (ansicht = 'suche')}>Zur Suche</button>
      {/if}
      <button class="knopf kopfknopf" onclick={() => abmelden()}>Abmelden</button>
    {:else}
      <button class="knopf kopfknopf leise" onclick={() => (pinOffen = true)}>🔒 Verwaltung</button>
    {/if}
  </div>
</header>

{#if neueVersion}
  <div class="update" role="status">
    <span>Das Programm wurde aktualisiert.</span>
    <button class="knopf gelb" onclick={() => location.reload()}>Jetzt neu laden</button>
  </div>
{/if}

<main class:breit={ansicht === 'verwaltung'}>
  {#if ansicht === 'verwaltung' && admin.token}
    <Verwaltung />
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
          <h2><span class="punkt"></span>{gruppe.konzern.name}</h2>
          <div class="liste">
            {#each gruppe.treffer as t (t.id)}
              <Treffer treffer={t} farbe={gruppe.konzern.farbe} onclick={() => (detailId = t.id)} />
            {/each}
          </div>
        </section>
      {/each}
    {:else}
      <Unterwegs />
      <h2 class="abschnitt">Nach Konzern stöbern</h2>
      {#if konzerne.filter((k) => k.stueck > 0).length === 0}
        <p class="grau">Noch keine Geräte erfasst.{admin.token ? ' Oben auf „+ Gerät einlagern“ klicken.' : ''}</p>
      {/if}
      <div class="konzerne">
        {#each konzerne.filter((k) => k.stueck > 0) as k (k.id)}
          <button class="konzern" style="--farbe: {k.farbe}" onclick={() => suchen(k.name)}>
            <span class="name">{k.name}</span>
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
    padding: 14px 32px; background: var(--dunkel); color: #fff; position: sticky; top: 0; z-index: 20;
  }
  header.admin { background: #3b1d1d; }
  .marke { display: flex; align-items: center; gap: 14px; background: none; border: 0; color: inherit; cursor: pointer; text-align: left; padding: 0; }
  .logo {
    display: grid; place-items: center; width: 46px; height: 46px; border-radius: 10px;
    background: var(--akzent); font-size: 28px; color: var(--dunkel);
  }
  .titel { display: block; font-size: 24px; font-weight: 800; letter-spacing: .02em; }
  .unter { display: block; opacity: .7; font-size: 14px; }
  .rechts { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }
  @media (max-width: 900px) { header { padding: 12px 16px; } main { padding: 20px 16px; } .zahlen { display: none; } }
  .zahlen { display: flex; gap: 22px; font-size: 15px; opacity: .85; margin-right: 10px; }
  .zahlen b { font-size: 20px; }
  .kopfknopf { background: rgb(255 255 255 / .1); border-color: rgb(255 255 255 / .2); color: #fff; padding: 10px 16px; font-size: 15px; }
  .kopfknopf:hover:not(:disabled) { background: rgb(255 255 255 / .2); border-color: rgb(255 255 255 / .5); }
  .kopfknopf.leise { opacity: .75; }
  .kopfknopf.gelb { background: var(--akzent); border-color: var(--akzent); color: var(--dunkel); }
  .kopfknopf.gelb:hover:not(:disabled) { background: #fde047; }

  main { max-width: 1100px; margin: 0 auto; padding: 32px; }
  main.breit { max-width: 1400px; }

  .abschnitt { font-size: 15px; text-transform: uppercase; letter-spacing: .08em; color: var(--grau); margin: 36px 0 14px; }
  .konzerne { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 14px; }
  .konzern {
    text-align: left; padding: 20px 22px; border-radius: 14px; cursor: pointer;
    background: #fff; border: 2px solid var(--linie); border-left: 10px solid var(--farbe);
    display: flex; flex-direction: column; gap: 6px; transition: transform .1s, box-shadow .1s;
  }
  .konzern:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgb(0 0 0 / .08); }
  .konzern .name { font-size: 22px; font-weight: 700; }
  .konzern .info { color: var(--grau); font-size: 14px; }

  .ergebniskopf { display: flex; align-items: center; justify-content: space-between; margin: 24px 0 8px; gap: 16px; }
  .ergebniskopf p { margin: 0; color: var(--grau); font-size: 16px; }
  .ergebniskopf .leer { color: var(--text); font-size: 18px; }

  .gruppe { margin-top: 26px; }
  .gruppe h2 { display: flex; align-items: center; gap: 10px; font-size: 22px; margin: 0 0 12px; }
  .punkt { width: 16px; height: 16px; border-radius: 50%; background: var(--farbe); }
  .liste { display: flex; flex-direction: column; gap: 10px; }
  .grau { color: var(--grau); }
  .update {
    display: flex; gap: 14px; align-items: center; justify-content: center; flex-wrap: wrap;
    padding: 10px 16px; background: #fef3c7; border-bottom: 2px solid #f59e0b; font-weight: 600;
  }
  .fehler {
    margin-top: 18px; padding: 14px 18px; border-radius: 12px; display: flex; flex-direction: column; gap: 4px;
    background: #fef2f2; border: 2px solid #fecaca; color: #991b1b; font-size: 16px;
  }
  .fehler small { color: #b91c1c; opacity: .8; }

  .frage { white-space: pre-line; font-size: 18px; line-height: 1.45; margin: 4px 0 8px; }

  .meldung {
    position: fixed; left: 50%; bottom: 28px; transform: translateX(-50%); z-index: 100;
    background: #14532d; color: #fff; padding: 14px 22px; border-radius: 12px; font-size: 17px; font-weight: 600;
    box-shadow: 0 10px 30px rgb(0 0 0 / .25); max-width: min(720px, calc(100vw - 40px)); animation: hoch .15s ease-out;
  }
  .meldung.fehler { background: #991b1b; }
  .meldung { display: flex; align-items: center; gap: 16px; }
  .meldeknopf { background: #fff; color: #14532d; border: 0; border-radius: 8px; padding: 8px 14px; font-weight: 800; font-size: 15px; cursor: pointer; white-space: nowrap; }
  @keyframes hoch { from { opacity: 0; transform: translate(-50%, 10px); } }
</style>
