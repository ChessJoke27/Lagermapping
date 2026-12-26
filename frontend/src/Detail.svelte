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
  import { platzName, istStell } from './fachlage.js';
  import ArtikelBild from './ArtikelBild.svelte';
  import { wegPlanen } from './wegsuche.js';
  import { admin, api, aktion, melden, bestaetigen, geaendert } from './zustand.svelte.js';

  let { gid, onschliessen, start = null, startSn = null } = $props(); // startSn: diese Seriennummer wurde gescannt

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
    if (start === 'entnahme' && g?.anzahl > 0) { zuModus('entnahme'); if (startSn) snWahl = [startSn]; }  // nach Barcode-Scan: gleich entnehmen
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
      if (f) return platzName(r, f.ebene, f.spalte);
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
  let alleSn = $state(false);
  let ganzOben = $derived(g && g.regal.ebenen > 1 && g.fach.ebene === g.regal.ebenen);
  let weg = $derived(g && lager ? wegPlanen({ raum: lager.raum, regale: lager.regale, elemente: lager.elemente, ziel: ziel3d }) : null);
</script>

{#snippet kopf()}
  {#if g?.konzern.logo}<img class="dlogo" src={g.konzern.logo} alt={g.konzern.name} />{/if}
  <div class="titel">
    <h2>{g ? g.name : 'Lade …'}</h2>
    {#if g}<p>{[g.artikel?.beschreibung, g.konzern.name].filter(Boolean).join(' · ')}</p>{/if}
  </div>
{/snippet}

<Modal titel={g ? g.name : 'Lade …'} voll {kopf} {onschliessen}>
  {#if fehler}
    <p class="fehler">{fehler}</p>
  {:else if g && lager}
    <div class="raster">
      <div class="links">
        <section class="ort" class:zwei={istStell(g.regal)} aria-label="Hier liegt es">
          <div class="regal"><span>{istStell(g.regal) ? 'Stellfläche' : 'Regal'}</span><b>{g.regal.name}</b></div>
          {#if !istStell(g.regal)}<div><span>Fach</span><b>{g.fach.ebene}</b></div>{/if}
          <div><span>Stück</span><b>{g.anzahl}</b></div>
        </section>
        <p class="ortstext">
          {istStell(g.regal) ? 'Steht auf dem Boden' : ganzOben ? 'Oben auf dem Regal' : `Fach ${g.fach.ebene} von unten`}{g.regal.faecher > 1 ? `, Abschnitt ${g.fach.spalte} von links` : ''}{#if g.regal.beschreibung}<br />{istStell(g.regal) ? 'Wo' : 'Regal steht'}: {g.regal.beschreibung}{/if}{#if weg?.ok}<br />{weg.laenge < 100 ? `Direkt am ${weg.start?.computer ? 'Computer' : 'Eingang'}` : `Etwa ${(weg.laenge / 100).toLocaleString('de-DE', { maximumFractionDigits: 1 })} m vom ${weg.start?.computer ? 'Computer' : 'Eingang'}`}{weg.seite === -1 ? ', von der Rückseite des Regals aus' : ''}{/if}
        </p>

        {#if modus === 'ansicht'}
          {#if g.artikel?.bild || g.artikel?.bereich || g.artikel?.codes || g.notiz || g.seriennummern?.length}
            <dl class="angaben">
              {#if g.artikel?.bild || g.artikel?.piktogramm || g.artikel?.bereich}
                <dt>Bereich</dt>
                <dd class="mitbild"><ArtikelBild artikel={g.artikel} groesse={g.artikel.bild ? 84 : 32} onclick={() => (fotoGross = true)} />{g.artikel.bereich || '–'}</dd>
              {/if}
              {#if g.notiz}<dt>Notiz</dt><dd>{g.notiz}</dd>{/if}
              {#if g.artikel?.codes}<dt>Teilenr.</dt><dd class="nummern">{g.artikel.codes.split('\n').join(', ')}</dd>{/if}
              {#if g.seriennummern?.length}
                <dt>Seriennr.</dt>
                <dd class="nummern">{g.seriennummern.slice(0, alleSn ? undefined : 4).map((n) => n.seriennummer).join(', ')}
                  {#if g.seriennummern.length > 4 && !alleSn}<button class="mehr" onclick={() => (alleSn = true)}>alle {g.seriennummern.length} zeigen</button>{/if}</dd>
              {/if}
            </dl>
          {/if}

          {#if artikel && artikel.faecher.length > 1}
            <div class="auch">
              <h3>Liegt außerdem in <small>{artikel.bestand} Stück insgesamt</small></h3>
              {#each artikel.faecher.filter((f) => f.geraet_id !== g.id) as f (f.geraet_id)}
                <button onclick={() => { laden(f.geraet_id); modus = 'ansicht'; }}><b>{f.fach}</b><span>{f.anzahl} Stück</span><i>›</i></button>
              {/each}
            </div>
          {/if}
        {/if}

        {#if modus === 'ansicht'}
          <div class="aktionen">
            <button class="knopf gruen gross" onclick={() => zuModus('entnahme')}>Gerät entnehmen</button>
            {#if admin.token}
              <button class="knopf" onclick={() => zuModus('umlagern')}>Umlagern</button>
              <button class="knopf" onclick={() => zuModus('bearbeiten')}>Bearbeiten</button>
              <button class="knopf" onclick={() => window.open(`/druck/geraet/${g.id}?token=${admin.token}`, '_blank')}>Etikett drucken</button>
              <button class="knopf" disabled={!g.artikel?.id} onclick={() => zuModus('artikel')}>Beschreibung und Bild</button>
              <button class="knopf gefahr" onclick={loeschen}>Lagerplatz löschen</button>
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
            <p class="grau">Neuen Platz wählen:</p>
            <FachWahl regale={lager.regale} raum={lager.raum} elemente={lager.elemente} bind:wert={zielFach} aktuell={g.fach.id} />
            <div class="reihe">
              <button class="knopf" onclick={() => (modus = 'ansicht')}>Abbrechen</button>
              <button class="knopf haupt" onclick={umlagern}
                disabled={arbeitet || snOffen || !zielFach || !(menge >= 1 && menge <= g.anzahl)}>
                {zielFach ? `Nach ${zielText}` : 'Platz wählen'}
              </button>
            </div>
          </div>
        {:else if modus === 'artikel'}
          <div class="box">
            <h3>Beschreibung, Teilenummer und Bild</h3>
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
        <Lager3D raum={lager.raum} regale={lager.regale} elemente={lager.elemente} ziel={ziel3d} {weg} fuellen />
      </div>
    </div>
  {:else}
    <p class="laedt">Lade …</p>
  {/if}
</Modal>

{#if fotoGross && g?.artikel?.bild}
  <Modal titel={g.name} breit onschliessen={() => (fotoGross = false)}>
    <img class="gross" src={`/api/bilder/${g.artikel.bild}`} alt={g.name} />
  </Modal>
{/if}

<style>
  .dlogo { width: 52px; height: 32px; object-fit: contain; flex: none; }
  .titel { min-width: 0; flex: 1; }
  .titel h2 { margin: 0; font-size: 17px; font-weight: 600; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .titel p { margin: 1px 0 0; font-size: 13px; color: var(--grau); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .raster { display: grid; grid-template-columns: 380px minmax(0, 1fr); height: 100%; }
  .links { overflow-y: auto; padding: 20px; background: var(--flaeche); border-right: 1px solid var(--linie); display: flex; flex-direction: column; }
  .links > :global(*) { flex-shrink: 0; }
  .rechts { min-width: 0; min-height: 0; }

  /* Regal, Fach, Stück: auf einen Blick, auch aus zwei Metern Entfernung */
  .ort { display: grid; grid-template-columns: 1.35fr 1fr 1fr; border: 1px solid var(--linie-stark); border-radius: var(--r); overflow: hidden; }
  .ort.zwei { grid-template-columns: 1.4fr 1fr; }
  .ort > div { padding: 10px 14px 12px; }
  .ort > div + div { border-left: 1px solid var(--linie); }
  .ort span { display: block; font-size: 12.5px; color: var(--grau); }
  .ort b { display: block; font-size: 32px; line-height: 1.1; font-weight: 600; letter-spacing: -.01em; }
  .ort .regal { background: #c62828; color: #fff; }
  .ort .regal span { color: rgb(255 255 255 / .85); }
  .ortstext { margin: 12px 0 0; color: var(--grau); font-size: 14px; line-height: 1.55; }

  .angaben { display: grid; grid-template-columns: 84px minmax(0, 1fr); gap: 10px 12px; margin: 18px 0 0; padding-top: 18px; border-top: 1px solid var(--linie); font-size: 14.5px; align-items: center; }
  .angaben dt { color: var(--grau); font-size: 13.5px; } .angaben dd { margin: 0; overflow-wrap: anywhere; }
  .mitbild { display: flex; align-items: center; gap: 10px; }
  .nummern { font-family: var(--mono); font-size: 13px; }
  .mehr { border: 0; background: none; padding: 0; margin-left: 4px; font: inherit; font-family: var(--schrift); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }

  .auch { margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--linie); display: flex; flex-direction: column; gap: 6px; }
  .auch h3 { margin: 0 0 4px; font-size: 14.5px; font-weight: 600; display: flex; justify-content: space-between; }
  .auch small { font-weight: 400; font-size: 13px; color: var(--grau); }
  .auch button { display: grid; grid-template-columns: 1fr auto 12px; gap: 10px; text-align: left; border: 1px solid var(--linie); background: var(--flaeche); border-radius: var(--r); padding: 9px 12px; cursor: pointer; }
  .auch button:hover { border-color: var(--text); }
  .auch button b { font-family: var(--mono); font-weight: 600; } .auch button span, .auch button i { color: var(--grau); font-style: normal; }

  /* Knöpfe: ein Raster, alle gleich breit. Bleibt unten in der Spalte stehen. */
  .aktionen { margin-top: auto; padding-top: 24px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .aktionen .knopf { width: 100%; padding: 11px 8px; }
  .aktionen .gruen, .aktionen .gefahr { grid-column: 1 / -1; }
  .aktionen .gruen { padding: 15px; }

  .box { margin-top: 18px; padding-top: 18px; border-top: 1px solid var(--linie); }
  .box h3 { margin: 0 0 12px; font-size: 18px; }
  .alle { margin-left: 10px; vertical-align: middle; }
  .box .feld { margin-top: 16px; }
  .reihe { display: grid; grid-template-columns: 1fr 1.5fr; gap: 8px; margin-top: 16px; }
  .reihe .knopf { padding: 12px 8px; white-space: normal; }
  .box :global(.knoepfe) { display: grid; grid-template-columns: 1fr 1.5fr; gap: 8px; margin-top: 16px; }
  .box :global(.knoepfe > span) { grid-column: 1 / -1; }
  .box :global(.knoepfe .knopf) { padding: 12px 8px; }
  .mengenzeile { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
  .grau { color: var(--grau); }
  .fehler { color: var(--rot-text); padding: 20px; } .laedt { padding: 20px; color: var(--grau); }
  .haken { display: flex; gap: 10px; align-items: flex-start; margin-top: 14px; font-size: 14px; cursor: pointer;
           background: var(--hell); border: 1px solid var(--linie); border-radius: var(--r); padding: 10px 12px; }
  .haken input { width: 22px; height: 22px; flex: none; margin-top: 1px; }
  .gross { max-width: 100%; max-height: 75vh; display: block; margin: 0 auto; border-radius: var(--r); }

  @media (max-width: 1000px) { .raster { grid-template-columns: 320px minmax(0, 1fr); } .links { padding: 16px; } }
  @media (max-width: 760px) { /* hochkant: Angaben oben, Lager darunter */
    .raster { display: block; height: auto; }
    .links { border-right: 0; overflow: visible; }
    .rechts { height: 72vh; border-top: 1px solid var(--linie); }
  }
</style>
