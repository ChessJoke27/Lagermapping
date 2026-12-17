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
  let detailStart = $state(null);    // 'entnahme' nach Barcode-Scan: gleich „1 Stück entnehmen“
  let hinweise = $state([]);          // nur für Chefs: Mindestbestand, lange unterwegs, Sicherung

  $effect(() => {
    void status;
    if (admin.token && admin.rolle === 'chef') api('/api/admin/hinweise').then((h) => (hinweise = h)).catch(() => {});
    else hinweise = [];
  });

  // Zuletzt bewegt (nur für Angemeldete): Entnahmen, Einlagerungen, Umlagerungen …
  let bewegt = $state([]);
  $effect(() => {
    void status;
    if (admin.token) api('/api/admin/verlauf?grenze=40')
      .then((v) => (bewegt = v.filter((e) => e.geraet && BEWEGUNG.test(e.aktion)).slice(0, 7))).catch(() => {});
    else bewegt = [];
  });
  const BEWEGUNG = /^(Entn|Eingelagert|Umgelagert|Verbaut|Zurück)/;
  const aktionKurz = (a) => (a.startsWith('Entnahme (Rückgabe') ? 'Mitgenommen' : a.startsWith('Entn') ? 'Entnommen' : a);
  function zeitKurz(z) {
    const d = new Date(z.replace(' ', 'T')), heute = new Date();
    const tage = Math.round((new Date(heute.toDateString()) - new Date(d.toDateString())) / 864e5);
    if (tage === 0) return d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    if (tage === 1) return 'Gestern';
    return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
  }

  // Zuletzt gesucht (nur auf diesem Gerät gemerkt)
  function zuletztLesen() { try { return JSON.parse(localStorage.getItem('lager.zuletzt') || '[]'); } catch { return []; } }
  let zuletzt = $state(zuletztLesen());
  function zuletztMerken(q) {
    zuletzt = [q, ...zuletzt.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 6);
    try { localStorage.setItem('lager.zuletzt', JSON.stringify(zuletzt)); } catch {}
  }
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
      if (ergebnis.anzahl && !konzerne.some((k) => k.name.toLowerCase() === q.trim().toLowerCase())) zuletztMerken(q.trim());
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
    // „/“ springt in die Suche (wie auf vielen Webseiten)
    const feld = document.activeElement;
    if (e.key === '/' && !(feld && (feld.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(feld.tagName)))) {
      const eingabe = document.querySelector('.such input');
      if (eingabe) { e.preventDefault(); ansicht = 'suche'; eingabe.focus(); eingabe.select?.(); return; }
    }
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
    if (voll.faecher.length === 1) { detailStart = 'entnahme'; detailId = voll.faecher[0].geraet_id; }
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
    <span class="titel"><b>mITs</b> Lager</span>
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
        {:else if ergebnis.unscharf}
          <p>Keine genauen Treffer für „{suchbegriff}“ – <b>ähnliche Ergebnisse</b> (vielleicht ein Tippfehler):</p>
        {:else}
          <p>{ergebnis.anzahl} {ergebnis.anzahl === 1 ? 'Lagerplatz' : 'Lagerplätze'} für „{suchbegriff}“ – zum Anzeigen im Lager anklicken</p>
        {/if}
        <button class="knopf klein" onclick={() => suchen('')}>Suche leeren</button>
      </div>

      {#each ergebnis.gruppen as gruppe (gruppe.konzern.id)}
        <section class="gruppe" style="--farbe: {gruppe.konzern.farbe}">
          <h2>{#if gruppe.konzern.logo}<img class="glogo" src={gruppe.konzern.logo} alt="" />{:else}<span class="punkt"></span>{/if}{gruppe.konzern.name}</h2>
          <div class="liste">
            {#each gruppe.treffer as t (t.id)}
              <Treffer treffer={t} farbe={gruppe.konzern.farbe} begriff={ergebnis.unscharf ? '' : suchbegriff} onclick={() => { detailStart = null; detailId = t.id; }} />
            {/each}
          </div>
        </section>
      {/each}
    {:else}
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

      <h2 class="abschnitt">Konzerne</h2>
      {#if konzerne.length === 0}
        <p class="grau">Noch keine Konzerne angelegt.</p>
      {:else}
        <!-- Alle Konzerne in einer Leiste, die immer genau die Breite füllt (bei vielen: seitlich schieben) -->
        <div class="leiste" style="--n: {konzerne.length}">
          {#each konzerne as k (k.id)}
            <button class="kachel" class:leer={!k.stueck} disabled={!k.stueck} onclick={() => suchen(k.name)}
              title={k.stueck ? `Alle Geräte von ${k.name} anzeigen` : `${k.name}: zurzeit nichts im Lager`}>
              {#if k.logo}<img class="klogo" src={k.logo} alt="" />
              {:else}<span class="klogo kmono">{k.name.split(/[\s|]+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()}</span>{/if}
              <span class="kname">{k.name}</span>
              <span class="kinfo">{k.stueck ? `${k.stueck} Geräte · ${k.eintraege} Plätze` : 'leer'}</span>
            </button>
          {/each}
        </div>
      {/if}

      {#if !admin.token}
        {#if zuletzt.length}
          <h2 class="abschnitt">Zuletzt gesucht</h2>
          <div class="zuletzt">
            {#each zuletzt as z (z)}<button class="chip" onclick={() => suchen(z)}>{z}</button>{/each}
          </div>
        {/if}
        <Unterwegs />
      {:else}
      <div class="unten">
        <div>
          {#if admin.token}
            <h2 class="abschnitt">Zuletzt bewegt</h2>
            {#if bewegt.length}
              <div class="tafel">
                {#each bewegt as b (b.id)}
                  <div class="bzeile">
                    <span class="bzeit">{zeitKurz(b.zeit)}</span>
                    <span class="baktion">{aktionKurz(b.aktion)}</span>
                    <span class="bgeraet">{b.anzahl > 1 ? `${b.anzahl} × ` : ''}{b.geraet}</span>
                    <span class="bort">{[b.von, b.nach].filter(Boolean).join(' → ')}</span>
                    <span class="bperson">{b.person}</span>
                  </div>
                {/each}
              </div>
            {:else}
              <p class="grau">Noch keine Entnahmen oder Einlagerungen.</p>
            {/if}
          {/if}
          <Unterwegs />
        </div>
        <aside>
          {#if hinweise.length}
            <h2 class="abschnitt">Hinweise</h2>
            <div class="tafel">
              {#each hinweise as h (h.art)}
                <button class="hinweis" onclick={() => { if (h.ziel !== 'unterwegs') { verwaltungStart = h.ziel; ansicht = 'verwaltung'; } else document.querySelector('.unterwegs')?.scrollIntoView({ behavior: 'smooth' }); }}>
                  <span class="hpunkt" data-art={h.art}></span><span>{h.text}</span><span class="hpfeil">›</span>
                </button>
              {/each}
            </div>
          {/if}
          {#if zuletzt.length}
            <h2 class="abschnitt">Zuletzt gesucht</h2>
            <div class="zuletzt">
              {#each zuletzt as z (z)}<button class="chip" onclick={() => suchen(z)}>{z}</button>{/each}
            </div>
          {/if}
        </aside>
      </div>
      {/if}
    {/if}

    {#if laedt}<p class="grau">Suche …</p>{/if}
  {/if}
</main>

{#if detailId}
  {#key detailId}
    <Detail gid={detailId} start={detailStart} onschliessen={() => { detailId = null; detailStart = null; }} />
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
  .titel { font-size: 18px; font-weight: 400; letter-spacing: -.01em; padding-bottom: 3px; border-bottom: 2px solid var(--akzent); line-height: 1.1; }
  .titel b { font-weight: 600; }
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

  main { max-width: 1320px; margin: 0 auto; padding: 28px 32px; }
  main.breit { max-width: 1400px; }

  .abschnitt { font-size: 12px; text-transform: uppercase; letter-spacing: .09em; color: var(--grau); margin: 36px 0 12px; font-weight: 600; }
  .leiste { display: grid; grid-template-columns: repeat(var(--n), minmax(136px, 1fr)); overflow-x: auto;
    background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); }
  .kachel { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 24px 10px 18px; font: inherit; color: var(--text);
    background: none; border: 0; border-right: 1px solid var(--linie); cursor: pointer; transition: background .12s; min-width: 0; }
  .kachel:last-child { border-right: 0; }
  .kachel:hover:not(:disabled) { background: color-mix(in srgb, var(--text) 4%, transparent); }
  .kachel.leer { cursor: default; }
  .kachel.leer > * { opacity: .4; }
  .klogo { width: 96px; height: 62px; object-fit: contain; margin-bottom: 6px; }
  .kmono { display: grid; place-items: center; width: 62px; font-family: var(--mono); font-size: 22px; color: var(--grau);
    border: 1px dashed var(--linie-stark); border-radius: var(--r); }
  .kname { font-size: 16px; font-weight: 500; text-align: center; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .kinfo { font-size: 12.5px; color: var(--grau); white-space: nowrap; }
  .glogo { width: 56px; height: 28px; object-fit: contain; object-position: left center; }
  .unten { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: 32px; align-items: start; }
  @media (max-width: 1000px) { .unten { grid-template-columns: 1fr; } }
  .tafel { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); overflow: hidden; }
  .bzeile { display: grid; grid-template-columns: 64px 104px minmax(0, 1fr) auto 90px; gap: 14px; align-items: center;
    padding: 11px 16px; font-size: 14px; border-bottom: 1px solid var(--linie); }
  .bzeile:last-child { border-bottom: 0; }
  .bzeit, .bort, .bperson { color: var(--grau); }
  .bperson { text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .bgeraet { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .baktion { justify-self: start; font-size: 12px; border: 1px solid var(--linie); border-radius: var(--r-klein); padding: 1px 7px; color: var(--grau); }

  .ergebniskopf { display: flex; align-items: center; justify-content: space-between; margin: 24px 0 8px; gap: 16px; }
  .ergebniskopf p { margin: 0; color: var(--grau); font-size: 14px; }
  .ergebniskopf .leer { color: var(--text); font-size: 16px; }

  .gruppe { margin-top: 28px; }
  .gruppe h2 { display: flex; align-items: center; gap: 12px; font-size: 12.5px; margin: 0 0 10px; font-weight: 600;
    text-transform: uppercase; letter-spacing: .08em; color: var(--grau); }
  .punkt { width: 9px; height: 9px; border-radius: 50%; background: var(--farbe); }
  .liste { display: flex; flex-direction: column; border: 1px solid var(--linie); border-radius: var(--r); overflow: hidden; }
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
  .hinweis { display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; font: inherit; font-size: 14px; cursor: pointer;
    color: var(--text); background: none; border: 0; border-bottom: 1px solid var(--linie); padding: 12px 16px; }
  .hinweis:last-child { border-bottom: 0; }
  .hinweis:hover { background: color-mix(in srgb, var(--text) 4%, transparent); }
  .hpunkt { width: 8px; height: 8px; border-radius: 50%; background: #d97706; flex: none; }
  .hpunkt[data-art="nachbestellen"] { background: #dc2626; }
  .hpfeil { margin-left: auto; color: var(--grau); }
  .zuletzt { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 13px; }
  .chip { font: inherit; font-size: 13px; cursor: pointer; color: var(--text); background: var(--flaeche);
    border: 1px solid var(--linie); border-radius: 999px; padding: 4px 11px; }
  .chip:hover { border-color: var(--grau); }
</style>
