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
    if (admin.token) api('/api/admin/verlauf?grenze=400')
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

  // Darstellung der Startseite: Leiste (Standard), Raster oder Tabelle – wird auf diesem Gerät gemerkt
  let startDesign = $state((() => { try { return localStorage.getItem('lager.startansicht') || 'leiste'; } catch { return 'leiste'; } })());
  function designSetzen(d) { startDesign = d; try { localStorage.setItem('lager.startansicht', d); } catch {} }
  const kuerzel = (n) => n.split(/[\s|]+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  // Erst die mit Bestand, dann die leeren – jeweils alphabetisch
  let sortiert = $derived([...konzerne].sort((a, b) => (!a.stueck - !b.stueck) || a.name.localeCompare(b.name, 'de', { sensitivity: 'base' })));
  let gesamtStueck = $derived(konzerne.reduce((s, k) => s + k.stueck, 0));

  // Konzerne gleichmäßig auf Reihen verteilen; jede Reihe füllt die volle Breite (z. B. 11 → 4 + 4 + 3).
  // So bleibt nie eine Lücke, egal wie viele Konzerne es sind – und gescrollt wird auch nicht.
  let reihen = $derived.by(() => {
    const n = konzerne.length;
    if (!n) return [];
    const max = startDesign === 'leiste' ? Math.min(n, 10) : n <= 4 ? n : n <= 12 ? 4 : n <= 20 ? 5 : 6;
    const r = Math.ceil(n / max), basis = Math.floor(n / r), mehr = n % r;
    const aus = []; let i = 0;
    for (let z = 0; z < r; z++) { const m = basis + (z < mehr ? 1 : 0); aus.push(sortiert.slice(i, i + m)); i += m; }
    return aus;
  });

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

<main class:breit={ansicht === 'verwaltung'} class:startseite={ansicht === 'suche' && !ergebnis && !status?.neu && startDesign !== 'leiste'}>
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

      {#snippet hinweisListe()}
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
      {/snippet}
      {#snippet bewegtListe()}
        {#if admin.token}
          <h2 class="abschnitt">Zuletzt bewegt</h2>
          {#if bewegt.length}
            <div class="tafel">
              {#each bewegt as b (b.id)}
                <div class="bzeile">
                  <div class="boben"><span class="baktion">{aktionKurz(b.aktion)}</span><span class="bzeit">{zeitKurz(b.zeit)}{b.person ? ` · ${b.person}` : ''}</span></div>
                  <div class="bgeraet">{b.anzahl > 1 ? `${b.anzahl} × ` : ''}{b.geraet}</div>
                  {#if b.von || b.nach}<div class="bort">{[b.von, b.nach].filter(Boolean).join(' → ')}</div>{/if}
                </div>
              {/each}
            </div>
          {:else}
            <p class="grau">Noch keine Entnahmen oder Einlagerungen.</p>
          {/if}
        {/if}
      {/snippet}
      {#snippet zuletztListe()}
        {#if zuletzt.length}
          <h2 class="abschnitt">Zuletzt gesucht</h2>
          <div class="zuletzt">
            {#each zuletzt as z (z)}<button class="chip" onclick={() => suchen(z)}>{z}</button>{/each}
          </div>
        {/if}
      {/snippet}
      {#snippet hilfe()}
        {#if !admin.token}
          <h2 class="abschnitt">So geht's</h2>
          <ol class="hilfe tafel">
            <li><b>Gerät suchen</b> – Namen eintippen oder den Barcode scannen.</li>
            <li><b>Platz ablesen</b> – Regal und Fach werden im Lagerplan rot gezeigt, mit Weg vom Eingang.</li>
            <li><b>Entnehmen</b> – im Gerät auf „Gerät entnehmen“ tippen, damit der Bestand stimmt.</li>
          </ol>
        {/if}
      {/snippet}
      {#snippet kachel(k)}
        <button class="kachel" class:leer={!k.stueck} disabled={!k.stueck} onclick={() => suchen(k.name)}
          title={k.stueck ? `Alle Geräte von ${k.name} anzeigen` : `${k.name}: zurzeit nichts im Lager`}>
          <span class="kbild">
            {#if k.logo}<img class="klogo" src={k.logo} alt="" />
            {:else}<span class="kmono">{kuerzel(k.name)}</span>{/if}
          </span>
          <span class="kname">{k.name}</span>
          <span class="kinfo">{k.stueck ? `${k.stueck} Geräte · ${k.eintraege} Plätze` : 'zurzeit leer'}</span>
        </button>
      {/snippet}

      <div class="startkopf">
        <h2 class="abschnitt">Konzerne</h2>
        <div class="umschalter" role="group" aria-label="Darstellung der Konzerne">
          {#each [['leiste', 'Leiste'], ['raster', 'Raster'], ['tabelle', 'Tabelle']] as [wert, text] (wert)}
            <button class:an={startDesign === wert} onclick={() => designSetzen(wert)}>{text}</button>
          {/each}
        </div>
      </div>

      {#if startDesign === 'leiste'}
        <!-- Entwurf C: Logo-Leiste über die volle Breite, darunter Bewegungen und Infos -->
        <section class="kasten leiste">
          {#each reihen as reihe, ri (ri)}
            <div class="kreihe">{#each reihe as k (k.id)}{@render kachel(k)}{/each}</div>
          {/each}
          {#if konzerne.length === 0}<p class="grau kleer">Noch keine Konzerne angelegt.</p>{/if}
        </section>
        <div class="unten">
          <div>{@render bewegtListe()}{@render hilfe()}</div>
          <aside>{@render hinweisListe()}{@render zuletztListe()}<Unterwegs /></aside>
        </div>
      {:else}
        <!-- Raster (füllt den Bildschirm) oder Tabelle mit Anteil am Lager – rechts eine Spalte mit Infos -->
        <div class="start">
          {#if startDesign === 'raster'}
            <section class="kasten">
              {#each reihen as reihe, ri (ri)}
                <div class="kreihe">{#each reihe as k (k.id)}{@render kachel(k)}{/each}</div>
              {/each}
              {#if konzerne.length === 0}<p class="grau kleer">Noch keine Konzerne angelegt.</p>{/if}
            </section>
          {:else}
            <section class="ktabelle tafel">
              <div class="tzeile tkopf"><span></span><span>Konzern</span><span class="rechts">Geräte</span><span class="rechts">Plätze</span><span>Anteil am Lager</span></div>
              {#each sortiert as k (k.id)}
                <button class="tzeile" class:leer={!k.stueck} disabled={!k.stueck} onclick={() => suchen(k.name)}>
                  <span class="tlogo">{#if k.logo}<img src={k.logo} alt="" />{:else}<span class="kmono">{kuerzel(k.name)}</span>{/if}</span>
                  <span class="tname">{k.name}</span>
                  <span class="rechts">{k.stueck || '–'}</span>
                  <span class="rechts grau">{k.eintraege || '–'}</span>
                  <span class="balken"><i style="width: {gesamtStueck ? (k.stueck / gesamtStueck) * 100 : 0}%"></i><small>{gesamtStueck && k.stueck ? Math.round((k.stueck / gesamtStueck) * 100) + ' %' : ''}</small></span>
                </button>
              {/each}
              <div class="tzeile tsumme"><span></span><span>Gesamt</span><span class="rechts">{gesamtStueck}</span><span class="rechts grau">{konzerne.reduce((s, k) => s + k.eintraege, 0)}</span><span></span></div>
            </section>
          {/if}
          <aside class="seite">{@render hinweisListe()}{@render bewegtListe()}{@render zuletztListe()}<Unterwegs />{@render hilfe()}</aside>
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
  main.startseite { display: flex; flex-direction: column; min-height: calc(100vh - 61px); box-sizing: border-box; max-width: 1600px; }
  .start { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 24px; margin-top: 12px; min-height: 0; }
  .kasten { display: flex; flex-direction: column; gap: 1px; background: var(--linie); border: 1px solid var(--linie);
    border-radius: var(--r); overflow: hidden; align-self: stretch; }
  .kreihe { flex: 1 1 0; display: flex; gap: 1px; min-height: 150px; }
  .kreihe .kachel { flex: 1 1 0; }
  .kachel { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 18px 12px; min-width: 0; min-height: 0;
    font: inherit; color: var(--text); background: var(--flaeche); border: 0; cursor: pointer; transition: background .12s; }
  .kachel:hover:not(:disabled) { background: color-mix(in srgb, var(--text) 4%, var(--flaeche)); }
  .kachel.leer { cursor: default; }
  .kachel.leer > * { opacity: .38; }
  .kbild { flex: 0 1 auto; width: 62%; max-width: 190px; height: 46%; max-height: 150px; min-height: 48px; display: flex; align-items: center; justify-content: center; margin-bottom: 8px; }
  .klogo { width: 100%; height: 100%; object-fit: contain; }
  .kmono { display: grid; place-items: center; aspect-ratio: 1; height: 100%; font-family: var(--mono); font-size: 28px; color: var(--grau);
    border: 1px dashed var(--linie-stark); border-radius: var(--r); }
  .kname { font-size: 18px; font-weight: 500; text-align: center; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .kinfo { font-size: 13px; color: var(--grau); white-space: nowrap; }
  .kleer { grid-column: 1 / -1; padding: 20px; background: var(--flaeche); margin: 0; }
  .seite { min-height: 0; overflow: auto; }
  .seite > .abschnitt:first-child { margin-top: 0; }
  .seite :global(.unterwegs) { margin-top: 28px; }
  .startkopf { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 22px; }
  .startkopf .abschnitt { margin: 0; }
  .umschalter { display: inline-flex; border: 1px solid var(--linie); border-radius: var(--r); overflow: hidden; }
  .umschalter button { font: inherit; font-size: 12.5px; padding: 4px 12px; background: none; border: 0; color: var(--grau); cursor: pointer; }
  .umschalter button + button { border-left: 1px solid var(--linie); }
  .umschalter button.an { background: var(--dunkel); color: var(--auf-dunkel); }
  .kasten.leiste { margin-top: 12px; }
  .kasten.leiste .kreihe { min-height: 0; flex: none; }
  .kasten.leiste .kachel { padding: 22px 8px 16px; }
  .kasten.leiste .kbild { width: 90px; height: 60px; min-height: 0; margin-bottom: 4px; }
  .kasten.leiste .kname { font-size: 15.5px; }
  .kasten.leiste .kinfo { font-size: 12px; }
  .kasten.leiste .kmono { font-size: 20px; }
  .unten { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: 32px; align-items: start; }
  .unten aside :global(.unterwegs) { margin-top: 28px; }
  @media (max-width: 1000px) { .unten { grid-template-columns: 1fr; } }
  .ktabelle { align-self: start; }
  .tzeile { display: grid; grid-template-columns: 88px minmax(0, 1.2fr) 90px 80px minmax(0, 1.6fr); gap: 18px; align-items: center;
    width: 100%; padding: 12px 20px; font: inherit; font-size: 15px; color: var(--text); text-align: left;
    background: none; border: 0; border-bottom: 1px solid var(--linie); cursor: pointer; }
  button.tzeile:hover:not(:disabled) { background: color-mix(in srgb, var(--text) 4%, transparent); }
  .tzeile.leer { cursor: default; }
  .tzeile.leer > * { opacity: .4; }
  .tkopf { cursor: default; font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--grau); font-weight: 600; padding: 10px 20px; }
  .tsumme { cursor: default; border-bottom: 0; font-weight: 600; }
  .tlogo { height: 40px; display: flex; align-items: center; justify-content: center; }
  .tlogo img { width: 100%; height: 100%; object-fit: contain; }
  .tlogo .kmono { height: 38px; font-size: 14px; }
  .tname { font-size: 16.5px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .rechts { text-align: right; }
  .balken { display: flex; align-items: center; gap: 10px; }
  .balken i { display: block; height: 6px; border-radius: 3px; background: var(--akzent); min-width: 0; }
  .balken small { color: var(--grau); font-size: 12px; }
  .glogo { width: 56px; height: 28px; object-fit: contain; object-position: left center; }
  @media (max-width: 1000px) { .start { grid-template-columns: 1fr; } main.startseite { min-height: 0; } }
  .hilfe { margin: 0; padding: 6px 16px 6px 34px; font-size: 14px; line-height: 1.5; }
  .hilfe li { padding: 8px 0; }
  .hilfe li + li { border-top: 1px solid var(--linie); }
  .tafel { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); overflow: hidden; }
  .bzeile { padding: 10px 14px; font-size: 14px; border-bottom: 1px solid var(--linie); display: flex; flex-direction: column; gap: 3px; }
  .bzeile:last-child { border-bottom: 0; }
  .boben { display: flex; justify-content: space-between; gap: 10px; }
  .bzeit, .bort { color: var(--grau); font-size: 12.5px; }
  .bgeraet { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .baktion { font-size: 11.5px; border: 1px solid var(--linie); border-radius: var(--r-klein); padding: 0 6px; color: var(--grau); }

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
