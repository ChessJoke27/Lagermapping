<script>
  // Lager neu einräumen: Alle Regale werden leer, dann Platz wählen und eintragen, was dort liegt. Ein Gerät nach dem anderen.
  // Man kann jederzeit aufhören und später (auch zu zweit) weitermachen.
  import { onMount } from 'svelte';
  import FachWahl from './FachWahl.svelte';
  import GeraetForm from './GeraetForm.svelte';
  import ArtikelBild from './ArtikelBild.svelte';
  import Modal from './Modal.svelte';
  import { platzName } from './fachlage.js';
  import { api, aktion, melden, bestaetigen, geaendert, daten, istChef } from './zustand.svelte.js';

  let stand = $state(null);
  let lager = $state(null);
  let fachId = $state(null);
  let inhalt = $state([]);
  let wahl = $state('behalten');
  let arbeitet = $state(false);
  let vorgabe = $state(null);       // aus der Merkliste angeklickt
  let bearbeiten = $state(null);
  let filter = $state('');
  let listeOffen = $state(false);

  async function laden() {
    try { [stand, lager] = await Promise.all([api('/api/admin/einraeumen'), api('/api/regale')]); }
    catch (e) { return melden(e.message, 'fehler'); }
    if (!fachId) fachId = lager.regale[0]?.faecherliste.find((f) => f.ebene === 1)?.id ?? null;
  }
  async function inhaltLaden(id) {
    const neu = id ? await api(`/api/faecher/${id}`).catch(() => []) : [];
    if (id === fachId) inhalt = neu;
  }
  onMount(laden);
  let gesehen = daten.version;
  $effect(() => { if (daten.version !== gesehen) { gesehen = daten.version; laden(); inhaltLaden(fachId); } });
  $effect(() => { inhaltLaden(fachId); });

  let ort = $derived.by(() => {
    for (const r of lager?.regale ?? []) { const f = r.faecherliste.find((x) => x.id === fachId); if (f) return platzName(r, f.ebene, f.spalte); }
    return '';
  });
  let offen = $derived((stand?.offen ?? []).filter((o) => !filter || `${o.name} ${o.konzern}`.toLowerCase().includes(filter.toLowerCase())));

  async function beginnen() {
    const text = `Alle Regale leeren und neu einräumen?\n\n${stand.stueck} Geräte verschwinden aus dem Bestand. Lagerplan, Firmen und Benutzer bleiben.` +
      (wahl === 'leer' ? ' Auch die Liste der bekannten Geräte mit Beschreibungen, Teilenummern und Fotos wird geleert.' : '') +
      '\n\nVorher wird automatisch eine Sicherung angelegt.';
    if (!(await bestaetigen(text, 'Alle Regale leeren'))) return;
    arbeitet = true;
    const r = await aktion('/api/admin/einraeumen/beginnen', { method: 'POST', body: { vorschlaege: wahl } });
    arbeitet = false;
    if (r) { melden('Alle Regale sind leer. Jetzt kann es losgehen.'); geaendert(); }
  }
  async function fertig() {
    const n = stand.offen.length;
    if (!(await bestaetigen(`Einräumen abschließen?\n\n${stand.stueck} Geräte in ${stand.faecher} Fächern sind eingetragen.` +
      (n ? ` ${n} Geräte von der alten Liste wurden nicht wieder eingetragen. Die Merkliste verschwindet danach.` : ''), 'Abschließen', false))) return;
    if (await aktion('/api/admin/einraeumen/fertig', { method: 'POST' })) { melden('Einräumen abgeschlossen.'); geaendert(); }
  }
  async function entfernen(g) {
    if (!(await bestaetigen(`${g.anzahl} × ${g.name} wieder aus ${ort} entfernen?`, 'Entfernen'))) return;
    if (await aktion(`/api/admin/geraete/${g.id}`, { method: 'DELETE' })) { melden('Entfernt.'); geaendert(); }
  }
  const datum = (z) => { const [d, t] = z.split(' '); const [j, m, tag] = d.split('-'); return `${tag}.${m}.${j}, ${t.slice(0, 5)} Uhr`; };
</script>

{#if !stand || !lager}
  <p class="grau">Lade …</p>
{:else if !stand.laeuft}
  <section class="karte start">
    <h2>Lager neu einräumen</h2>
    <p>Alle Regale und Stellflächen werden im Programm leer. Danach trägst du Fach für Fach ein, was wirklich wo liegt, mit Stückzahl, Teilenummer, Seriennummern und allen anderen Angaben.</p>
    <p class="grau">Lagerplan, Firmen, Logos und Benutzer bleiben. Vorher wird automatisch gesichert, damit sich alles zurückholen lässt. Man kann jederzeit unterbrechen und später weitermachen.</p>
    {#if istChef()}
      <div class="auswahl" role="radiogroup" aria-label="Bekannte Geräte">
        <button type="button" role="radio" aria-checked={wahl === 'behalten'} class:an={wahl === 'behalten'} onclick={() => (wahl = 'behalten')}>
          <b>{wahl === 'behalten' ? '✓ ' : ''}Bekannte Geräte als Vorschlag behalten</b>
          <span>Beim Tippen schlägt das Programm die Namen vor und füllt Beschreibung und Bild aus. Eine Merkliste zeigt, was noch nicht wieder eingetragen ist.</span>
        </button>
        <button type="button" role="radio" aria-checked={wahl === 'leer'} class:an={wahl === 'leer'} onclick={() => (wahl = 'leer')}>
          <b>{wahl === 'leer' ? '✓ ' : ''}Ganz leer anfangen</b>
          <span>Auch die Liste der bekannten Geräte wird geleert. Jedes Gerät wird komplett von Hand eingetragen.</span>
        </button>
      </div>
      <button class="knopf haupt gross" disabled={arbeitet} onclick={beginnen}>Alle Regale leeren und beginnen</button>
    {:else}
      <p><b>Starten kann das nur der Chef.</b> Sobald es läuft, können alle Angemeldeten mit eintragen.</p>
    {/if}
  </section>
{:else}
  <section class="karte kopf">
    <div>
      <h2>Lager neu einräumen</h2>
      <p class="grau">Begonnen am {datum(stand.beginn)}{stand.person ? ` von ${stand.person}` : ''}. Alles wird sofort gespeichert.</p>
    </div>
    <div class="zahlen">
      <span><b>{stand.stueck}</b> Geräte</span><span><b>{stand.faecher}</b> von {stand.faecher_gesamt} Fächern gefüllt</span>
      {#if istChef()}<button class="knopf" onclick={fertig}>Einräumen abschließen</button>{/if}
    </div>
  </section>

  <div class="spalten">
    <section class="karte">
      <h3>1. Platz wählen</h3>
      <FachWahl regale={lager.regale} raum={lager.raum} elemente={lager.elemente} bind:wert={fachId} />
    </section>

    <div class="rechts">
      <section class="karte">
        <h3>2. Was liegt in <mark>{ort}</mark>?</h3>
        {#if inhalt.length}
          <ul class="inhalt">
            {#each inhalt as g (g.id)}
              <li>
                <ArtikelBild artikel={g.artikel} groesse={34} />
                <span class="text"><b>{g.anzahl} × {g.name}</b>
                  <small>{g.konzern.name}{g.artikel.codes ? ` · Teilenr. ${g.artikel.codes.split('\n').join(', ')}` : ''}{g.seriennummern.length ? ` · ${g.seriennummern.length} Seriennummer${g.seriennummern.length === 1 ? '' : 'n'}` : ''}</small></span>
                <button class="knopf klein" onclick={() => (bearbeiten = g)}>Bearbeiten</button>
                <button class="knopf klein gefahr" onclick={() => entfernen(g)}>Entfernen</button>
              </li>
            {/each}
          </ul>
        {:else}<p class="grau">Noch leer. Unten das erste Gerät eintragen.</p>{/if}
      </section>
      <section class="karte">
        <h3>Gerät eintragen in {ort}</h3>
        <GeraetForm startFach={fachId} platzFest alleInfos {vorgabe} />
      </section>
      {#if stand.alt}
        <section class="karte">
          <button class="klapp" aria-expanded={listeOffen} onclick={() => (listeOffen = !listeOffen)}>
            <b>{listeOffen ? '▾' : '▸'} Merkliste: {stand.offen.length} von {stand.alt} Geräten noch nicht eingetragen</b></button>
          {#if listeOffen}
            <p class="grau">Das stand vorher im Programm. Anklicken übernimmt Firma und Name ins Formular.</p>
            <input class="txt filter" bind:value={filter} placeholder="Liste filtern …" />
            <div class="merk">
              {#each offen as o (o.konzern_id + o.name)}
                <button type="button" onclick={() => (vorgabe = { ...o })}><span>{o.name}</span><small>{o.konzern} · früher {o.anzahl} Stück</small></button>
              {:else}<p class="grau">Nichts mehr offen.</p>{/each}
            </div>
          {/if}
        </section>
      {/if}
    </div>
  </div>
{/if}

{#if bearbeiten}
  <Modal titel="{bearbeiten.name} · {ort}" breit onschliessen={() => (bearbeiten = null)}>
    <GeraetForm geraet={bearbeiten} onfertig={() => (bearbeiten = null)} onabbrechen={() => (bearbeiten = null)} />
  </Modal>
{/if}

<style>
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 18px 20px; margin-bottom: 14px; }
  h2 { margin: 0 0 6px; font-size: 21px; } h3 { margin: 0 0 12px; font-size: 16px; }
  .grau { color: var(--grau); }
  .start { max-width: 820px; }
  .auswahl { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 18px 0; }
  .auswahl button { text-align: left; padding: 14px 16px; border: 1px solid var(--linie-stark); border-radius: var(--r); background: var(--flaeche); color: inherit; font: inherit; cursor: pointer; display: flex; flex-direction: column; gap: 6px; }
  .auswahl button:hover { background: var(--hell); }
  .auswahl button.an { border-color: var(--dunkel); box-shadow: 0 0 0 1px var(--dunkel) inset; }
  .auswahl span { color: var(--grau); font-size: 14.5px; }
  .kopf { display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; }
  .kopf p { margin: 0; }
  .zahlen { display: flex; gap: 18px; align-items: center; flex-wrap: wrap; }
  .zahlen b { font-size: 19px; }
  .spalten { display: grid; grid-template-columns: minmax(330px, 5fr) minmax(0, 7fr); gap: 14px; align-items: start; }
  .spalten > .karte { --planhoehe: 240px; position: sticky; top: 72px; max-height: calc(100vh - 86px); overflow-y: auto; box-sizing: border-box; }
  @media (max-width: 1000px) { .spalten { grid-template-columns: 1fr; } .spalten > .karte { position: static; max-height: none; } .auswahl { grid-template-columns: 1fr; } }
  mark { background: color-mix(in srgb, #16a34a 18%, var(--flaeche)); color: inherit; padding: 1px 8px; border-radius: var(--r-klein); }
  .inhalt { list-style: none; margin: 0; padding: 0; }
  .inhalt li { display: flex; align-items: center; gap: 10px; padding: 8px 0; border-top: 1px solid var(--linie); }
  .inhalt li:first-child { border-top: 0; }
  .text { flex: 1; min-width: 0; display: flex; flex-direction: column; overflow-wrap: anywhere; }
  small { color: var(--grau); }
  .klapp { border: 0; background: none; padding: 0; font: inherit; color: inherit; cursor: pointer; text-align: left; }
  .filter { width: 100%; box-sizing: border-box; margin-bottom: 8px; }
  .merk { display: flex; flex-direction: column; max-height: 340px; overflow-y: auto; }
  .merk button { display: flex; justify-content: space-between; gap: 14px; text-align: left; border: 0; border-top: 1px solid var(--linie); background: none; color: inherit; font: inherit; font-size: 14.5px; padding: 8px 6px; cursor: pointer; }
  .merk button:hover { background: var(--hell); }
  .merk small { white-space: nowrap; }
</style>
