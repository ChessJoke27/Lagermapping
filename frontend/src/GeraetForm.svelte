<script>
  // Gerät einlagern (neu) oder bearbeiten. Beim Einlagern bleiben Firma und Fach nach dem
  // Speichern stehen, damit man mehrere Geräte hintereinander ins selbe Fach legen kann.
  import { onMount } from 'svelte';
  import { api, aktion, melden, geaendert } from './zustand.svelte.js';
  import FachWahl from './FachWahl.svelte';
  import NummernFeld from './NummernFeld.svelte';
  import PiktoWahl from './PiktoWahl.svelte';
  import { fotoLesen } from './foto.js';

  // platzFest: der Platz kommt von außen (Neu einräumen) und wird hier nicht noch einmal abgefragt; alleInfos: gleich aufgeklappt
  let { geraet = null, startFach = null, onfertig, onabbrechen, platzFest = false, alleInfos = false, vorgabe = null } = $props();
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
  $effect(() => { if (platzFest) fachId = startFach; });
  let neuerKonzern = $state(null);
  let speichert = $state(false);
  let nummern = $state(geraet?.seriennummern?.map((n) => n.seriennummer) ?? []);
  let teilenummern = $state(geraet?.artikel?.codes?.split('\n').filter(Boolean) ?? []);
  // Beschreibung, Bild usw. – gehören zum Gerät allgemein, nicht zu diesem Platz
  const LEER = { beschreibung: '', bereich: '', piktogramm: '', mindestbestand: '', sollbestand: '' };
  let mehr = $state(alleInfos);
  let info = $state({ ...LEER });
  let bekannt = $state(null);    // Artikel, den das Programm unter diesem Namen schon kennt
  let vorbelegt = { ...LEER };
  let bereiche = $state([]);
  let foto = $state(null), fotoFeld = $state();
  function bekanntSetzen(a) {
    bekannt = a ?? null;
    hinterlegt = a?.codes.split('\n').filter(Boolean) ?? [];
    for (const k in LEER) { // selbst Eingetipptes bleibt stehen
      const neu = a?.[k] ?? '';
      if (info[k] === '' || info[k] === vorbelegt[k]) info[k] = neu;
      vorbelegt[k] = neu;
    }
  }
  async function fotoGewaehlt(e) {
    const datei = e.currentTarget.files?.[0];
    e.currentTarget.value = '';
    if (datei) foto = await fotoLesen(datei).catch(() => (melden('Das Foto konnte nicht gelesen werden.', 'fehler'), null));
  }
  // Teilenummer gescannt, bevor ein Name dasteht: kennt das Programm das Gerät, füllt es Firma und Name aus
  async function teilGescannt() {
    snFeld?.focus();
    if (!neu || name.trim()) return;
    const c = teilenummern.at(-1);
    const r = await api(`/api/code?c=${encodeURIComponent(c)}`).catch(() => null);
    if (r?.typ !== 'artikel' || name.trim()) return;
    const a = r.artikel.find((x) => x.konzern_id === konzernId) ?? (r.artikel.length === 1 || !konzernId ? r.artikel[0] : null);
    if (!a) return;
    if (r.artikel.length > 1 && a.konzern_id !== konzernId) return melden('Dieses Gerät gibt es bei mehreren Firmen. Bitte zuerst die Firma wählen.', 'fehler');
    konzernId = a.konzern_id; name = a.name;
    teilenummern = teilenummern.filter((x) => x !== c);
    melden(`Erkannt: ${a.name}`);
  }
  // Von außen vorgeschlagenes Gerät (Merkliste beim Neu-Einräumen)
  $effect(() => { if (vorgabe) { konzernId = vorgabe.konzern_id; name = vorgabe.name; namensFeld?.scrollIntoView({ block: 'center', behavior: 'smooth' }); } });

  let hinterlegt = $state([]);   // beim Einlagern: Teilenummern, die das Programm zu diesem Gerät schon kennt
  let snFeld = $state();
  // Mehr Seriennummern als Stück: Anzahl geht mit hoch
  const snGeaendert = (w) => { if (w.length > Number(anzahl)) anzahl = w.length; };
  let zuletzt = $state([]);
  let vorschlaege = $state([]);   // „Wo ist Platz?“
  let namensFeld;
  let vTimer;

  // Platzvorschläge, sobald Firma (und evtl. Name) feststehen
  $effect(() => {
    if (!neu || !konzernId) { vorschlaege = []; if (neu) bekanntSetzen(null); return; }
    const n = name.trim();
    clearTimeout(vTimer);
    vTimer = setTimeout(async () => {
      const passt = n ? await api(`/api/admin/artikel?konzern_id=${konzernId}&q=${encodeURIComponent(n)}`).catch(() => []) : [];
      if (n !== name.trim()) return;
      bekanntSetzen(passt.find((a) => a.name.toLowerCase() === n.toLowerCase()));
      if (platzFest) return;
      vorschlaege = await api(`/api/platz?konzern_id=${konzernId}&name=${encodeURIComponent(n)}`).catch(() => []);
    }, 250);
  });

  const FARBEN = ['#eab308', '#1d4ed8', '#16a34a', '#dc2626', '#9333ea', '#ea580c', '#0891b2', '#db2777', '#4d7c0f', '#64748b'];

  async function laden() {
    [konzerne, regale, namen] = await Promise.all([api('/api/konzerne'), planLaden(), api('/api/geraetenamen')]);
  }
  onMount(async () => {
    await laden();
    if (neu) bereiche = [...new Set((await api('/api/admin/artikel?grenze=2000').catch(() => [])).map((x) => x.bereich).filter(Boolean))].sort();
  });

  let fehlt = $derived(
    !konzernId ? 'Bitte eine Firma wählen.' :
    !name.trim() ? 'Bitte den Gerätenamen eingeben.' :
    !(anzahl >= 1) ? 'Die Anzahl muss mindestens 1 sein.' :
    nummern.length > Number(anzahl) ? `Bitte noch ${nummern.length - Number(anzahl)} Seriennummer${nummern.length - Number(anzahl) === 1 ? '' : 'n'} entfernen (×).` :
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
    const zahl = (v) => (v === '' || v === null ? null : Number(v));
    try {
      if (neu) {
        const artikel = { ...info, mindestbestand: zahl(info.mindestbestand), sollbestand: zahl(info.sollbestand) };
        const r = await aktion('/api/admin/geraete', {
          method: 'POST', body: { konzern_id: konzernId, fach_id: fachId, name, anzahl: Number(anzahl), notiz, nummern, teilenummern, artikel },
        });
        if (r) {
          if (foto) await aktion(`/api/admin/artikel/${r.artikel_id}/bild`, { method: 'POST', body: { daten: foto } });
          melden(`${anzahl} × ${name} eingelagert.`);
          zuletzt = [{ name, anzahl }, ...zuletzt].slice(0, 5);
          geaendert();
          name = ''; anzahl = 1; notiz = ''; nummern = []; teilenummern = []; foto = null;
          info = { ...LEER }; vorbelegt = { ...LEER }; bekannt = null; hinterlegt = [];
          [regale, namen] = await Promise.all([planLaden(), api('/api/geraetenamen')]);
          namensFeld?.focus();
        }
      } else {
        const r = await aktion(`/api/admin/geraete/${geraet.id}`, {
          method: 'PUT', body: { konzern_id: konzernId, name, anzahl: Number(anzahl), notiz, nummern, teilenummern },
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

  <div class="feld">
    <span>Teilenummer <small>steht auf jedem Gerät dieser Sorte gleich (auch Barcode)</small></span>
    <NummernFeld bind:werte={teilenummern} name="Teilenummer" onneu={teilGescannt}
      verboten={nummern} verbotenText="ist schon als Seriennummer eingetragen." />
    {#if neu && hinterlegt.length}<small class="grau">Schon hinterlegt: {hinterlegt.join(', ')}</small>{/if}
  </div>
  <div class="feld">
    <span>Seriennummern <small>bei jedem Gerät anders · {nummern.length} von {anzahl} eingetragen</small></span>
    <NummernFeld bind:werte={nummern} name="Seriennummer" bind:el={snFeld} ongeaendert={snGeaendert}
      verboten={[...teilenummern, ...hinterlegt]} verbotenText="ist die Teilenummer, keine Seriennummer." />
    {#if nummern.length > Number(anzahl)}<small class="zuviel">Es sind mehr Seriennummern als Stück. Bitte die Geräte, die nicht mehr da sind, mit × entfernen.</small>{/if}
  </div>

  <label class="feld">
    <span>Notiz (optional)</span>
    <input bind:value={notiz} placeholder="z. B. Filiale Rostock, Karton mit Netzteil" />
  </label>

  {#if neu}
    {#if !mehr}
      <button type="button" class="knopf klein auf" onclick={() => (mehr = true)}>+ Beschreibung, Bild und Mindestbestand</button>
    {:else}
      <fieldset class="infos">
        <legend>Zum Gerät allgemein{bekannt ? ' – schon bekannt' : ''} <small>(alles freiwillig)</small></legend>
        <label class="feld"><span>Was ist das?</span>
          <input bind:value={info.beschreibung} maxlength="300" placeholder="z. B. Netzwerkkabel 3 m, grau" /></label>
        <div class="zeile">
          <label class="feld name"><span>Bereich</span>
            <input bind:value={info.bereich} list="neubereiche" maxlength="80" placeholder="z. B. Scanner" autocomplete="off" />
            <datalist id="neubereiche">{#each bereiche as b}<option value={b}></option>{/each}</datalist></label>
          <label class="feld klein"><span>Mindestbestand</span><input type="number" min="0" bind:value={info.mindestbestand} placeholder="–" /></label>
          <label class="feld klein"><span>Sollbestand</span><input type="number" min="0" bind:value={info.sollbestand} placeholder="–" /></label>
        </div>
        <div class="bilder">
          {#if foto || bekannt?.bild}<img src={foto ?? `/api/bilder/${bekannt.bild}`} alt="Foto des Geräts" />{/if}
          <button type="button" class="knopf" onclick={() => fotoFeld.click()}>{foto || bekannt?.bild ? 'Anderes Foto' : 'Foto hinzufügen'}</button>
          {#if foto}<button type="button" class="knopf klein" onclick={() => (foto = null)}>Foto verwerfen</button>{/if}
          <input bind:this={fotoFeld} type="file" accept="image/*" hidden onchange={fotoGewaehlt} />
          <PiktoWahl bind:wert={info.piktogramm} />
        </div>
      </fieldset>
    {/if}
  {/if}

  {#if neu && !platzFest}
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

  {#if zuletzt.length && !platzFest}
    <div class="zuletzt">
      <b>Gerade eingelagert:</b>
      {#each zuletzt as z}<span>{z.anzahl} × {z.name}</span>{/each}
      <small>Firma und Platz bleiben gewählt – einfach das nächste Gerät eintippen.</small>
    </div>
  {/if}

  <div class="knoepfe">
    {#if fehlt}<span class="fehlt">{fehlt}</span>{/if}
    {#if onabbrechen}<button type="button" class="knopf" onclick={onabbrechen}>{neu && zuletzt.length ? 'Fertig' : 'Abbrechen'}</button>{/if}
    <button type="submit" class="knopf haupt" disabled={speichert || !!fehlt}>
      {neu ? (platzFest ? 'Eintragen' : 'Einlagern') : 'Speichern'}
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
  .klein.feld { flex: 0 1 130px; min-width: 0; }
  .auf { margin-bottom: 14px; }
  .infos { border: 1px solid var(--linie); border-radius: var(--r); padding: 12px 14px; margin: 0 0 14px; min-width: 0; }
  .infos legend { font-size: 13px; font-weight: 600; color: var(--grau); padding: 0 6px; }
  .infos legend small { font-weight: 400; }
  .bilder { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  .bilder img { width: 56px; height: 56px; object-fit: cover; border-radius: var(--r); border: 1px solid var(--linie); }
  .feld > span small { font-weight: 400; margin-left: 4px; }
  .grau { color: var(--grau); }
  .zuviel { color: var(--rot-text); font-weight: 600; }
  .zuletzt {
    display: flex; flex-wrap: wrap; gap: 6px 12px; align-items: center; margin: 4px 0 14px;
    background: var(--gruen-hell); border: 1px solid var(--gruen-linie); padding: 10px 14px; border-radius: var(--r); font-size: 14px;
  }
  .zuletzt span { background: var(--flaeche); padding: 2px 8px; border-radius: var(--r-klein); }
  .zuletzt small { width: 100%; color: var(--gruen); }
  .knoepfe { display: flex; gap: 10px; justify-content: flex-end; align-items: center; margin-top: 8px; }
  .fehlt { margin-right: auto; color: var(--grau); font-size: 14px; }
</style>
