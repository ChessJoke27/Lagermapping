<script>
  // Detailansicht eines Lagerplatzes: wo genau (Text + 3D), Entnahme für Kunden,
  // Bearbeiten/Umlagern/Löschen für die Verwaltung.
  import { onMount } from 'svelte';
  import Modal from './Modal.svelte';
  import Lager3D from './Lager3D.svelte';
  import FachWahl from './FachWahl.svelte';
  import GeraetForm from './GeraetForm.svelte';
  import ArtikelForm from './ArtikelForm.svelte';
  import SnWahl from './SnWahl.svelte';
  import ArtikelBild from './ArtikelBild.svelte';
  import { wegPlanen } from './wegsuche.js';
  import { admin, api, aktion, melden, bestaetigen, geaendert } from './zustand.svelte.js';

  let { gid, onschliessen, start = null } = $props();

  let g = $state(null);
  let lager = $state(null);
  let fehler = $state('');
  let modus = $state('ansicht'); // ansicht | entnahme | umlagern | bearbeiten | artikel
  let artikel = $state(null);     // Stammdaten + alle Fächer, in denen der Artikel liegt
  let rueckgabe = $state(false);
  let fotoGross = $state(false);
  let menge = $state(1);
  let person = $state('');
  let zielFach = $state(null);
  let snWahl = $state([]);        // gewählte Seriennummern
  let snOffen = $state(false);     // es fehlt noch eine Auswahl
  let arbeitet = $state(false);

  let aktuelleId = gid;

  async function laden(id = aktuelleId) {
    try {
      [g, lager] = await Promise.all([api(`/api/geraete/${id}`), api('/api/regale')]);
      aktuelleId = id;
      artikel = g.artikel?.id ? await api(`/api/artikel/${g.artikel.id}`).catch(() => null) : null;
    } catch (e) {
      fehler = e.message;
    }
  }
  onMount(async () => {
    await laden();
    if (start === 'entnahme' && g?.anzahl > 0) zuModus('entnahme');  // nach Barcode-Scan: gleich entnehmen
  });

  function zuModus(m) {
    modus = m;
    menge = m === 'umlagern' ? g.anzahl : 1;
    zielFach = null;
    snWahl = [];
  }

  let zielText = $derived.by(() => {
    if (!zielFach || !lager) return '';
    for (const r of lager.regale) {
      const f = r.faecherliste.find((f) => f.id === zielFach);
      if (f) return `${r.name} · Fach ${f.ebene}${r.faecher > 1 ? ` · Abschnitt ${f.spalte}` : ''}`;
    }
    return '';
  });

  async function entnehmen() {
    const ok = await bestaetigen(
      `${menge} × ${g.name} aus ${g.fach.lang} entnehmen?` +
      (menge === g.anzahl ? '\n\nDanach ist dieser Lagerplatz leer und verschwindet aus der Liste.' : ''),
      `${menge} Stück entnehmen`, false);
    if (!ok) return;
    arbeitet = true;
    const r = await aktion(`/api/geraete/${g.id}/entnahme`, { method: 'POST', body: { anzahl: menge, person, rueckgabe, seriennummern: snWahl } });
    arbeitet = false;
    if (!r) return;
    geaendert();
    const name = g.name;
    melden(`${menge} × ${name} entnommen. Noch ${r.rest} im Fach.` + (rueckgabe ? ' Steht unter „Unterwegs“ auf der Startseite.' : ''), 'ok', {
      text: '↶ Rückgängig',
      aktion: async () => {
        if (await aktion('/api/entnahme/rueckgaengig', { method: 'POST', body: { token: r.rueckgaengig } })) {
          geaendert(); melden(`Entnahme von ${name} zurückgenommen.`);
        }
      },
    });
    rueckgabe = false;
    if (r.rest === 0) onschliessen();
    else { await laden(); modus = 'ansicht'; }
  }

  async function umlagern() {
    const ok = await bestaetigen(`${menge} × ${g.name} von ${g.fach.lang} nach ${zielText} umlagern?`, 'Umlagern', false);
    if (!ok) return;
    arbeitet = true;
    const r = await aktion(`/api/admin/geraete/${g.id}/umlagern`, {
      method: 'POST', body: { fach_id: zielFach, anzahl: menge, seriennummern: snWahl },
    });
    arbeitet = false;
    if (!r) return;
    geaendert();
    melden(`Umgelagert nach ${zielText}.`);
    modus = 'ansicht';
    await laden(r.id); // zeigt jetzt den neuen Lagerplatz
  }

  async function loeschen() {
    const ok = await bestaetigen(
      `Lagerplatz wirklich löschen?\n\n${g.anzahl} × ${g.name} (${g.konzern.name}) in ${g.fach.lang}\n\n` +
      'Nur löschen, wenn die Geräte nicht mehr im Lager sind. Für Kunden-Abholungen bitte „Entnehmen“ nutzen.',
      'Endgültig löschen');
    if (!ok) return;
    if (await aktion(`/api/admin/geraete/${g.id}`, { method: 'DELETE' })) {
      geaendert();
      melden('Lagerplatz gelöscht.');
      onschliessen();
    }
  }

  let ziel3d = $derived(g ? { regal_id: g.regal.id, ebene: g.fach.ebene, spalte: g.fach.spalte } : null);
  // Weg vom Eingang zum Fach (wird im Browser berechnet)
  let ansicht3d;
  let weg = $derived(g && lager ? wegPlanen({ raum: lager.raum, regale: lager.regale, elemente: lager.elemente, ziel: ziel3d }) : null);
</script>

<Modal titel={g ? g.name : 'Lade …'} breit {onschliessen}>
  {#if fehler}
    <p class="fehler">{fehler}</p>
  {:else if g && lager}
    <div class="raster">
      <div class="links">
        <div class="konzern" style="--farbe:{g.konzern.farbe}">{#if g.konzern.logo}<img class="dlogo" src={g.konzern.logo} alt="" />{:else}<i></i>{/if}{g.konzern.name}</div>

        <div class="wo">
          <span class="label">Hier liegt es</span>
          <div class="ortschild">
            <span class="regal">Regal {g.regal.name}</span>
            <span>Fach <b>{g.fach.ebene}</b> {g.regal.ebenen > 1 && g.fach.ebene === g.regal.ebenen ? '– oben auf dem Regal' : 'von unten'}</span>
            {#if g.regal.faecher > 1}<span>Abschnitt <b>{g.fach.spalte}</b> von links</span>{/if}
          </div>
          {#if g.regal.beschreibung}<p class="beschr">Regal steht: {g.regal.beschreibung}</p>{/if}
          <p class="menge"><b>{g.anzahl}</b> Stück in diesem Fach</p>
          {#if g.seriennummern?.length}
            <details class="nummern"><summary>{g.seriennummern.length} Seriennummer{g.seriennummern.length === 1 ? '' : 'n'} erfasst</summary>
              {g.seriennummern.map((n) => n.seriennummer).join(' · ')}</details>
          {/if}
          {#if g.notiz}<p class="notiz">{g.notiz}</p>{/if}
        </div>

        {#if g.artikel?.beschreibung || g.artikel?.bild || g.artikel?.piktogramm || g.artikel?.bereich}
          <div class="was">
            <ArtikelBild artikel={g.artikel} groesse={g.artikel.bild ? 96 : 64} onclick={() => (fotoGross = true)} />
            <div>
              {#if g.artikel.beschreibung}<p class="beschreibung">{g.artikel.beschreibung}</p>{/if}
              {#if g.artikel.bereich}<p class="bereich">{g.artikel.bereich}</p>{/if}
            </div>
          </div>
        {/if}

        {#if artikel && artikel.faecher.length > 1}
          <div class="auch">
            <span class="label">Liegt außerdem in</span>
            <div class="wahl">
              {#each artikel.faecher.filter((f) => f.geraet_id !== g.id) as f (f.geraet_id)}
                <button onclick={() => { laden(f.geraet_id); modus = 'ansicht'; }}>{f.fach} · {f.anzahl} Stück</button>
              {/each}
            </div>
            <small class="grau">Insgesamt {artikel.bestand} Stück im Lager</small>
          </div>
        {/if}

        {#if modus === 'ansicht'}
          <div class="aktionen">
            <button class="knopf gruen gross" onclick={() => zuModus('entnahme')}>Gerät entnehmen</button>
            {#if admin.token}
              <div class="verw">
                <button class="knopf" onclick={() => zuModus('umlagern')}>Umlagern</button>
                <button class="knopf" onclick={() => window.open(`/druck/geraet/${g.id}?token=${admin.token}`, '_blank')}>Etikett drucken</button>
                <button class="knopf" onclick={() => zuModus('bearbeiten')}>Bearbeiten</button>
                {#if g.artikel?.id}<button class="knopf" onclick={() => zuModus('artikel')}>Beschreibung, Codes, Bild</button>{/if}
                <button class="knopf gefahr" onclick={loeschen}>Löschen</button>
              </div>
            {/if}
          </div>
        {:else if modus === 'entnahme'}
          <div class="box">
            <h3>Wie viele nehmen Sie mit?</h3>
            <div class="zaehler">
              <button onclick={() => (menge = Math.max(1, menge - 1))} disabled={menge <= 1}>−</button>
              <input type="number" min="1" max={g.anzahl} bind:value={menge} aria-label="Anzahl" />
              <button onclick={() => (menge = Math.min(g.anzahl, menge + 1))} disabled={menge >= g.anzahl}>+</button>
            </div>
            <button class="knopf klein alle" onclick={() => (menge = g.anzahl)}>Alle {g.anzahl}</button>
            <SnWahl nummern={g.seriennummern} gesamt={g.anzahl} {menge} bind:wahl={snWahl} bind:offen={snOffen} frage="Welche nehmen Sie mit?" />
            <label class="feld">
              <span>Wer holt ab? (optional)</span>
              <input bind:value={person} placeholder="z. B. Herr Meier, Edeka Rostock" maxlength="80" />
            </label>
            <label class="haken">
              <input type="checkbox" bind:checked={rueckgabe} />
              <span><b>Kommt evtl. zurück</b> – z. B. zwei zum Einbau mitgenommen, eins bleibt übrig.
                Erscheint dann unter „Unterwegs“ auf der Startseite.</span>
            </label>
            <div class="reihe">
              <button class="knopf" onclick={() => (modus = 'ansicht')}>Abbrechen</button>
              <button class="knopf gruen" onclick={entnehmen}
                disabled={arbeitet || snOffen || !(menge >= 1 && menge <= g.anzahl)}>{menge} Stück entnehmen</button>
            </div>
          </div>
        {:else if modus === 'umlagern'}
          <div class="box">
            <h3>Umlagern</h3>
            {#if g.anzahl > 1}
              <div class="mengenzeile">
                <span>Wie viele?</span>
                <div class="zaehler">
                  <button onclick={() => (menge = Math.max(1, menge - 1))} disabled={menge <= 1}>−</button>
                  <input type="number" min="1" max={g.anzahl} bind:value={menge} aria-label="Anzahl" />
                  <button onclick={() => (menge = Math.min(g.anzahl, menge + 1))} disabled={menge >= g.anzahl}>+</button>
                </div>
                <span class="grau">von {g.anzahl}</span>
              </div>
            {/if}
            <SnWahl nummern={g.seriennummern} gesamt={g.anzahl} {menge} bind:wahl={snWahl} bind:offen={snOffen} frage="Welche ziehen um?" />
            <p class="grau">Neues Fach wählen:</p>
            <FachWahl regale={lager.regale} bind:wert={zielFach} aktuell={g.fach.id} />
            <div class="reihe">
              <button class="knopf" onclick={() => (modus = 'ansicht')}>Abbrechen</button>
              <button class="knopf haupt" onclick={umlagern}
                disabled={arbeitet || snOffen || !zielFach || !(menge >= 1 && menge <= g.anzahl)}>
                {zielFach ? `Nach ${zielText}` : 'Fach wählen'}
              </button>
            </div>
          </div>
        {:else if modus === 'artikel'}
          <div class="box">
            <h3>Beschreibung, Codes, Bild</h3>
            <ArtikelForm artikelId={g.artikel.id} onfertig={async () => { await laden(); modus = 'ansicht'; }}
              onabbrechen={() => (modus = 'ansicht')} />
          </div>
        {:else if modus === 'bearbeiten'}
          <div class="box">
            <h3>Bearbeiten</h3>
            <GeraetForm geraet={g} onfertig={async () => { await laden(); modus = 'ansicht'; }}
              onabbrechen={() => (modus = 'ansicht')} />
          </div>
        {/if}
      </div>

      <div class="rechts">
        <Lager3D bind:this={ansicht3d} raum={lager.raum} regale={lager.regale} elemente={lager.elemente} ziel={ziel3d} {weg} hoehe={600} />
        <div class="unter3d">
          {#if weg?.ok}<p class="wegtext">Weg vom Eingang: ca. {Math.round(weg.laenge / 100 * 10) / 10} m{weg.seite === -1 ? ' – von der Rückseite des Regals aus' : ''}</p>{/if}
          <button class="knopf haupt" onclick={() => ansicht3d?.vollbildAn()}>⛶ Weg im Vollbild zeigen</button>
        </div>
      </div>
    </div>
  {:else}
    <p>Lade …</p>
  {/if}
</Modal>

{#if fotoGross && g?.artikel?.bild}
  <Modal titel={g.name} breit onschliessen={() => (fotoGross = false)}>
    <img class="gross" src={`/api/bilder/${g.artikel.bild}`} alt={g.name} />
  </Modal>
{/if}

<style>
  .nummern { font-size: 13px; color: var(--grau); overflow-wrap: anywhere; }
  .nummern summary { cursor: pointer; }
  .raster { display: grid; grid-template-columns: minmax(300px, 380px) minmax(0, 1fr); gap: 22px; align-items: start; }
  @media (max-width: 900px) { .raster { grid-template-columns: 1fr; } }
  .konzern { display: inline-flex; align-items: center; gap: 8px; font-weight: 600; font-size: 18px; margin-bottom: 12px; }
  .dlogo { width: 44px; height: 26px; object-fit: contain; object-position: left center; }
  .konzern i { width: 14px; height: 14px; border-radius: 50%; background: var(--farbe); }
  .wo { background: var(--hell); border-radius: var(--r); padding: 16px 18px; border-left: 3px solid #dc2626; }
  .label { display: block; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; color: var(--grau); font-weight: 600; margin-bottom: 8px; }
  .beschr { margin: 10px 0 0; color: var(--grau); }
  .menge { margin: 10px 0 0; font-size: 17px; }
  .menge b { font-size: 22px; }
  .notiz { margin: 8px 0 0; font-size: 14px; background: var(--flaeche); padding: 6px 10px; border-radius: var(--r); }
  .aktionen { margin-top: 18px; display: flex; flex-direction: column; gap: 12px; }
  .verw { display: flex; gap: 8px; flex-wrap: wrap; }
  .box { margin-top: 18px; border: 1px solid var(--linie); border-radius: var(--r); padding: 16px 18px; }
  .box h3 { margin: 0 0 12px; font-size: 18px; }
  .alle { margin-left: 10px; vertical-align: middle; }
  .box .feld { margin-top: 16px; }
  .reihe { display: flex; gap: 10px; justify-content: flex-end; margin-top: 14px; }
  .mengenzeile { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
  .grau { color: var(--grau); }
  .fehler { color: var(--rot-text); }
  .was { display: flex; gap: 14px; align-items: center; margin-top: 12px; }
  .beschreibung { margin: 0; font-size: 16px; font-weight: 600; }
  .bereich { margin: 2px 0 0; color: var(--grau); font-size: 14px; }
  .auch { margin-top: 14px; }
  .auch .wahl { margin: 4px 0; }
  .haken { display: flex; gap: 10px; align-items: flex-start; margin-top: 14px; font-size: 14px; cursor: pointer;
           background: var(--hell); border: 1px solid var(--linie); border-radius: var(--r); padding: 10px 12px; }
  .haken input { width: 22px; height: 22px; flex: none; margin-top: 1px; }
  .gross { max-width: 100%; max-height: 75vh; display: block; margin: 0 auto; border-radius: var(--r); }
  .unter3d { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 10px; flex-wrap: wrap; }
  .wegtext { margin: 0 2px; color: var(--grau); font-size: 14px; }
</style>
