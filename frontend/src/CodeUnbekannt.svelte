<script>
  // Gescannter Code ist noch keinem Gerät zugeordnet. Angemeldete können ihn hier zuordnen.
  import Modal from './Modal.svelte';
  import ArtikelBild from './ArtikelBild.svelte';
  import { admin, api, aktion, melden, geaendert } from './zustand.svelte.js';

  let { code, onschliessen, onzugeordnet } = $props();

  let suche = $state('');
  let liste = $state([]);
  let timer;

  async function suchen() {
    if (!admin.token || suche.trim().length < 2) { liste = []; return; }
    liste = await api(`/api/admin/artikel?q=${encodeURIComponent(suche)}&grenze=30`).catch(() => []);
  }

  async function zuordnen(a) {
    if (await aktion(`/api/admin/artikel/${a.id}/code`, { method: 'POST', body: { code } })) {
      melden(`Teilenummer ${code} gehört jetzt zu „${a.name}“. Beim nächsten Scan wird sie sofort gefunden.`);
      geaendert();
      onzugeordnet?.(a);
    }
  }
</script>

<Modal titel="Unbekannte Nummer" {onschliessen}>
  <p class="code">{code}</p>
  {#if !admin.token}
    <p>Diese Nummer ist noch keinem Gerät zugeordnet. Bitte über die Suche nach dem Gerätenamen suchen
      oder jemanden mit PIN bitten, sie zuzuordnen.</p>
  {:else}
    <p>Ist das eine <b>Teilenummer</b>, also auf jedem Gerät dieser Sorte gleich? Dann hier das Gerät wählen, und das Programm findet es beim nächsten Scan sofort.</p>
    <p class="sn">Eine <b>Seriennummer</b> bitte nicht hier zuordnen, sondern beim Gerät unter „Bearbeiten“ oder in der Inventur eintragen.</p>
    <!-- svelte-ignore a11y_autofocus -->
    <input class="suche" bind:value={suche} autofocus placeholder="Gerät suchen, z. B. TM-T88 oder Scanner"
      oninput={() => { clearTimeout(timer); timer = setTimeout(suchen, 200); }} />
    <div class="liste">
      {#each liste as a (a.id)}
        <button class="zeile" onclick={() => zuordnen(a)}>
          <ArtikelBild artikel={a} groesse={36} />
          <span class="text"><b>{a.name}</b><small>{a.konzern.name} · {a.bestand} im Lager{a.codes ? ' · hat schon eine Teilenummer' : ''}</small></span>
          <span class="los">zuordnen</span>
        </button>
      {/each}
    </div>
  {/if}
</Modal>

<style>
  .code { font-family: ui-monospace, monospace; font-size: 22px; font-weight: 600; background: var(--hell); padding: 10px 14px; border-radius: var(--r); margin-top: 0; word-break: break-all; }
  .sn { color: var(--grau); }
  .suche { width: 100%; padding: 10px 12px; border: 1px solid var(--linie); border-radius: var(--r); font-size: 16px; }
  .liste { display: flex; flex-direction: column; gap: 6px; margin-top: 10px; max-height: 50vh; overflow: auto; }
  .zeile { display: flex; gap: 10px; align-items: center; text-align: left; padding: 8px 10px; border: 1px solid var(--linie); border-radius: var(--r); background: var(--flaeche); cursor: pointer; font: inherit; }
  .zeile:hover { border-color: var(--grau); }
  .text { flex: 1; display: flex; flex-direction: column; min-width: 0; }
  .text small { color: var(--grau); }
  .los { font-weight: 600; color: var(--blau); }
</style>
