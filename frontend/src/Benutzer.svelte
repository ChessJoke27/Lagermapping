<script>
  // Benutzer mit eigener PIN (nur für Chefs). Die PIN zeigt dem Programm, wer etwas gemacht hat.
  import { api, aktion, melden, bestaetigen, admin } from './zustand.svelte.js';

  let liste = $state([]);
  let neu = $state({ name: '', rolle: 'mitarbeiter', pin: '' });
  let pinFuer = $state(null);
  let neuePin = $state('');

  const ichBin = (b) => b.id === admin.id;
  async function laden() { liste = (await api('/api/admin/benutzer')).map((b) => ({ ...b, _name: b.name })); }
  $effect(() => { laden(); });

  async function anlegen() {
    if (await aktion('/api/admin/benutzer', { method: 'POST', body: neu })) {
      melden(`${neu.name} angelegt. Bitte die Start-PIN weitersagen – beim ersten Anmelden wird sie geändert.`);
      neu = { name: '', rolle: 'mitarbeiter', pin: '' };
      laden();
    }
  }
  async function speichern(b, aenderung = {}) {
    const body = { name: b._name, rolle: b.rolle, aktiv: b.aktiv, ...aenderung };
    if (await aktion(`/api/admin/benutzer/${b.id}`, { method: 'PUT', body })) { melden('Gespeichert.'); laden(); }
    else laden();
  }
  async function pinSetzen(b) {
    if (await aktion(`/api/admin/benutzer/${b.id}`, { method: 'PUT', body: { name: b.name, rolle: b.rolle, aktiv: b.aktiv, pin: neuePin } })) {
      melden(ichBin(b) ? 'Neue PIN gespeichert.' : `Neue Start-PIN für ${b.name} gespeichert.`); laden(); pinFuer = null; neuePin = '';
    }
  }
  async function loeschen(b) {
    if (!(await bestaetigen(`Benutzer ${b.name} wirklich löschen?\n\nSeine Einträge im Verlauf bleiben erhalten.`, 'Löschen'))) return;
    if (await aktion(`/api/admin/benutzer/${b.id}`, { method: 'DELETE' })) { melden(`${b.name} gelöscht.`); laden(); }
  }
</script>

<div class="karte">
  <p class="grau">Jede Person meldet sich mit ihrem Namen und der eigenen PIN an. Im Verlauf steht dann, wer etwas eingelagert, umgelagert oder geändert hat.
    <b>Chef</b> darf alles. <b>Mitarbeiter</b> darf Geräte einlagern, umlagern, bearbeiten, Inventur machen und drucken – aber nicht den Lagerplan,
    Firmen, Benutzer und Sicherungen ändern. Kunden brauchen keine PIN: Suchen, Entnehmen und Zurückbringen geht ohne.</p>
  <p class="hinweis"><b>So bleibt die PIN geheim:</b> Hier wird nur eine Start-PIN vergeben. Beim ersten Anmelden legt die Person selbst eine eigene PIN fest, die sonst niemand kennt.</p>
  <table>
    <thead><tr><th>Name</th><th>Rolle</th><th>Status</th><th></th></tr></thead>
    <tbody>
      {#each liste as b (b.id)}
        <tr class:gesperrt={!b.aktiv}>
          <td><input class="txt" bind:value={b._name} maxlength="40" onchange={() => speichern(b)} />
            {#if ichBin(b)}<small class="grau">(du)</small>{/if}
            {#if b.start_pin}<small class="start">noch Start-PIN</small>{/if}</td>
          <td>
            <div class="wahl">
              <button class:an={b.rolle === 'chef'} onclick={() => speichern(b, { rolle: 'chef' })}>Chef</button>
              <button class:an={b.rolle === 'mitarbeiter'} onclick={() => speichern(b, { rolle: 'mitarbeiter' })}>Mitarbeiter</button>
            </div>
          </td>
          <td>
            <div class="wahl">
              <button class:an={b.aktiv} onclick={() => speichern(b, { aktiv: true })}>Aktiv</button>
              <button class:an={!b.aktiv} onclick={async () => { if (await bestaetigen(`${b.name} sperren? Die PIN funktioniert dann nicht mehr.`, 'Sperren')) speichern(b, { aktiv: false }); }}>Gesperrt</button>
            </div>
          </td>
          <td class="rechts">
            {#if pinFuer === b.id}
              <input class="pin" type="password" inputmode="numeric" maxlength="8" bind:value={neuePin} placeholder={ichBin(b) ? 'neue PIN' : 'Start-PIN'} aria-label="Neue PIN, 4 bis 8 Ziffern" />
              <button class="knopf klein haupt" disabled={!/^\d{4,8}$/.test(neuePin)} onclick={() => pinSetzen(b)}>OK</button>
              <button class="knopf klein" onclick={() => { pinFuer = null; neuePin = ''; }}>Abbrechen</button>
            {:else}
              <button class="knopf klein" onclick={() => { pinFuer = b.id; neuePin = ''; }}>PIN neu vergeben</button>
              <button class="knopf klein gefahr" onclick={() => loeschen(b)}>Löschen</button>
            {/if}
          </td>
        </tr>
      {/each}
    </tbody>
  </table>

  <form class="neu" onsubmit={(e) => { e.preventDefault(); anlegen(); }}>
    <h3>Neue Person</h3>
    <div class="zeile">
      <label class="feld"><span>Name</span><input bind:value={neu.name} maxlength="40" placeholder="z. B. Thomas" /></label>
      <div class="feld"><span>Rolle</span>
        <div class="wahl">
          <button type="button" class:an={neu.rolle === 'mitarbeiter'} onclick={() => (neu.rolle = 'mitarbeiter')}>Mitarbeiter</button>
          <button type="button" class:an={neu.rolle === 'chef'} onclick={() => (neu.rolle = 'chef')}>Chef</button>
        </div>
      </div>
      <label class="feld"><span>Start-PIN (4 bis 8 Ziffern)</span><input type="password" inputmode="numeric" maxlength="8" bind:value={neu.pin} /></label>
      <button class="knopf haupt" disabled={!neu.name.trim() || !/^\d{4,8}$/.test(neu.pin)}>+ Anlegen</button>
    </div>
  </form>
</div>

<style>
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 16px 18px; }
  .grau { color: var(--grau); }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th { text-align: left; font-size: 12px; text-transform: uppercase; color: var(--grau); padding: 8px; border-bottom: 1px solid var(--linie); }
  td { padding: 8px; border-bottom: 1px solid var(--linie); vertical-align: middle; }
  tr.gesperrt td { opacity: .6; }
  .txt { padding: 8px 10px; border: 1px solid var(--linie); border-radius: var(--r); font-size: 15px; width: 180px; }
  .pin { padding: 7px 10px; border: 1px solid var(--linie); border-radius: var(--r); width: 110px; }
  .start { display: inline-block; font-size: 12.5px; font-weight: 600; padding: 2px 8px; border-radius: 99px; background: var(--hell); border: 1px solid var(--linie); }
  .hinweis { background: var(--hell); padding: 10px 14px; border-radius: var(--r); font-size: 14.5px; }
  .rechts { text-align: right; white-space: nowrap; }
  .neu { margin-top: 18px; border-top: 1px solid var(--linie); padding-top: 8px; }
  .zeile { display: flex; gap: 14px; align-items: flex-end; flex-wrap: wrap; }
  .zeile .feld { margin: 0; }
  @media (max-width: 1100px) { .txt { width: 120px; } td { padding: 8px 5px; } td .wahl { flex-direction: column; align-items: stretch; width: max-content; } }
</style>
