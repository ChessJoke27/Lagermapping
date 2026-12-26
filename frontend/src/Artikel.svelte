<script>
  // Alle Artikel (auch ohne Bestand): Beschreibung, Bereich, Teilenummer, Mindest-/Sollbestand, Bild.
  import { onMount } from 'svelte';
  import Modal from './Modal.svelte';
  import ArtikelBild from './ArtikelBild.svelte';
  import ArtikelForm from './ArtikelForm.svelte';
  import { api, aktion, melden, bestaetigen, geaendert, daten } from './zustand.svelte.js';

  let liste = $state([]);
  let konzerne = $state([]);
  let suche = $state('');
  let konzernId = $state(null);
  let nurBestand = $state(false);
  let bearbeiten = $state(null);
  let timer;

  async function laden() {
    const q = new URLSearchParams({ q: suche, grenze: '2000' });
    if (konzernId) q.set('konzern_id', konzernId);
    liste = await api(`/api/admin/artikel?${q}`).catch(() => []);
  }
  onMount(async () => { konzerne = await api('/api/konzerne'); });
  $effect(() => { daten.version; konzernId; laden(); });

  let sichtbar = $derived(nurBestand ? liste.filter((a) => a.bestand > 0) : liste);

  async function piktosAuto() {
    const r = await aktion('/api/admin/piktogramme/automatisch', { method: 'POST' });
    if (r) { melden(`${r.vergeben} Artikel haben ein Piktogramm bekommen.`); geaendert(); }
  }
  async function piktosWeg() {
    if (!(await bestaetigen('Bei allen Artikeln das Piktogramm entfernen? Fotos bleiben erhalten.', 'Alle entfernen'))) return;
    const r = await aktion('/api/admin/piktogramme/entfernen', { method: 'POST' });
    if (r) { melden(`${r.entfernt} Piktogramme entfernt.`); geaendert(); }
  }
</script>

<div class="karte">
  <div class="filter">
    <input class="txt" bind:value={suche} placeholder="Suchen: Name, „Was ist das?“, Bereich oder Code"
      oninput={() => { clearTimeout(timer); timer = setTimeout(laden, 200); }} />
    <label class="haken"><input type="checkbox" bind:checked={nurBestand} /> nur mit Bestand</label>
  </div>
  <div class="wahl">
    <button class:an={!konzernId} onclick={() => (konzernId = null)}>Alle Firmen</button>
    {#each konzerne as k (k.id)}
      <button class:an={konzernId === k.id} onclick={() => (konzernId = k.id)}><i style="background:{k.farbe}"></i>{k.name}</button>
    {/each}
  </div>
  <div class="werkzeug">
    <span class="grau">{sichtbar.length} Artikel</span>
    <button class="knopf klein" onclick={piktosAuto} title="Nur Artikel ohne Piktogramm bekommen eins – passend zum Bereich bzw. Namen">Piktogramme automatisch vergeben</button>
    <button class="knopf klein" onclick={piktosWeg}>Alle Piktogramme entfernen</button>
  </div>

  <table>
    <thead><tr><th></th><th>Artikel</th><th>Bereich</th><th class="zahl">Bestand</th><th>Min / Soll</th><th>Teilenummer</th><th></th></tr></thead>
    <tbody>
      {#each sichtbar.slice(0, 400) as a (a.id)}
        <tr class:leer={!a.bestand}>
          <td class="bild"><ArtikelBild artikel={a} groesse={34} /></td>
          <td><b>{a.name}</b>{#if a.beschreibung}<div class="grau klein">{a.beschreibung}</div>{/if}
            <div class="konz"><i style="background:{a.konzern.farbe}"></i>{a.konzern.name}</div></td>
          <td class="klein">{a.bereich}</td>
          <td class="zahl">{a.bestand}</td>
          <td class="klein">{a.mindestbestand ?? '–'} / {a.sollbestand ?? '–'}</td>
          <td class="klein code">{a.codes.split('\n').filter(Boolean).join(', ')}</td>
          <td class="rechts"><button class="knopf klein" onclick={() => (bearbeiten = a.id)}>Bearbeiten</button></td>
        </tr>
      {/each}
    </tbody>
  </table>
  {#if sichtbar.length > 400}<p class="grau">… und {sichtbar.length - 400} weitere – bitte die Suche eingrenzen.</p>{/if}
</div>

{#if bearbeiten}
  <Modal titel="Artikel bearbeiten" breit onschliessen={() => (bearbeiten = null)}>
    <ArtikelForm artikelId={bearbeiten} onfertig={() => (bearbeiten = null)} onabbrechen={() => (bearbeiten = null)} />
  </Modal>
{/if}

<style>
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 16px 18px; }
  .filter { display: flex; gap: 14px; align-items: center; margin-bottom: 10px; }
  .txt { flex: 1; padding: 9px 12px; border: 1px solid var(--linie); border-radius: var(--r); font-size: 16px; }
  .haken { display: flex; gap: 6px; align-items: center; white-space: nowrap; cursor: pointer; }
  .wahl i, .konz i { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
  .werkzeug { display: flex; gap: 8px; align-items: center; margin: 10px 0; flex-wrap: wrap; }
  .werkzeug .grau { margin-right: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  th { text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: .05em; color: var(--grau); padding: 6px; border-bottom: 1px solid var(--linie); }
  td { padding: 6px; border-bottom: 1px solid var(--linie); vertical-align: top; }
  tr.leer td { opacity: .6; }
  .bild { width: 42px; }
  .grau { color: var(--grau); }
  .klein { font-size: 12.5px; }
  .konz { display: flex; gap: 5px; align-items: center; font-size: 12px; color: var(--grau); margin-top: 2px; }
  .zahl { text-align: right; font-weight: 600; }
  .code { font-family: ui-monospace, monospace; word-break: break-all; max-width: 180px; }
  .rechts { text-align: right; }
  /* iPad: Bereich und Codes stehen auch unter „Bearbeiten“ */
  @media (max-width: 1100px) { th:nth-child(3), td:nth-child(3), th:nth-child(6), td:nth-child(6) { display: none; } }
</style>
