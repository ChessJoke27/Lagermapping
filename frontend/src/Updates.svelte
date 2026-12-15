<script>
  // Updates wie bei einem Spiele-Launcher: nachsehen, Änderungen lesen, „Aktualisieren“.
  import { api, aktion, melden, bestaetigen } from './zustand.svelte.js';

  let info = $state(null);
  let sucht = $state(false);
  let timer;

  async function laden(erzwingen = false) {
    sucht = erzwingen;
    try {
      info = erzwingen ? await api('/api/admin/update/pruefen', { method: 'POST' }) : await api('/api/admin/update');
    } catch (e) { melden(e.message, 'fehler'); }
    sucht = false;
  }
  $effect(() => { laden(); return () => clearInterval(timer); });

  async function aktualisieren() {
    if (!(await bestaetigen(
      `Auf Version ${info.neu} aktualisieren?\n\nDas Lager (Regale, Bestand, Artikel, Fotos, Benutzer, Verlauf) bleibt unverändert. ` +
      'Vorher wird automatisch gesichert. Das Programm startet danach kurz neu (ca. eine halbe Minute).',
      'Jetzt aktualisieren', false))) return;
    if (!(await aktion('/api/admin/update/installieren', { method: 'POST' }))) return;
    info = { ...info, installation: { laeuft: true, schritt: 'Startet …' } };
    timer = setInterval(async () => {
      try {
        const n = await api('/api/admin/update');
        info = n;
        if (!n.installation.laeuft) {
          clearInterval(timer);
          if (n.installation.fehler) melden(n.installation.fehler, 'fehler');
        }
      } catch {
        // Server startet gerade neu – gleich lädt die Seite mit der neuen Version
        clearInterval(timer);
        info = { ...info, installation: { laeuft: true, schritt: 'Programm startet neu …' } };
        setTimeout(() => location.reload(), 15000);
      }
    }, 1500);
  }

  // Änderungsnotizen (Markdown, sehr einfach) in Abschnitte und Punkte zerlegen
  let notizen = $derived((info?.notizen || '').split(/^## /m).filter(Boolean).map((block) => {
    const [kopf, ...rest] = block.split('\n');
    return { titel: kopf.trim(), punkte: rest.map((z) => z.replace(/^\s*[-*]\s*/, '').trim()).filter(Boolean) };
  }));
</script>

<div class="karte">
  {#if !info}
    <p>Lade …</p>
  {:else}
    <div class="kopf">
      <div>
        <div class="label">Installiert</div>
        <div class="version">Version {info.aktuell}</div>
      </div>
      {#if info.verfuegbar}
        <div class="neu">
          <div class="label">Verfügbar</div>
          <div class="version">Version {info.neu}</div>
        </div>
      {/if}
      <div class="rechts">
        {#if info.installation?.laeuft}
          <div class="laeuft"><span class="kreis"></span>{info.installation.schritt}</div>
        {:else if info.verfuegbar}
          <button class="knopf haupt gross" onclick={aktualisieren}>Aktualisieren</button>
        {:else}
          <button class="knopf" disabled={sucht} onclick={() => laden(true)}>{sucht ? 'Suche …' : 'Nach Updates suchen'}</button>
        {/if}
      </div>
    </div>

    {#if info.fehler}
      <p class="hinweis">{info.fehler} Das Lager funktioniert trotzdem ganz normal.</p>
    {:else if !info.verfuegbar && !info.installation?.laeuft}
      <p class="ok">Das Programm ist auf dem neuesten Stand.</p>
    {/if}

    {#if info.verfuegbar && notizen.length}
      <h3>Was ist neu?</h3>
      {#each notizen as n}
        <h4>{n.titel}</h4>
        <ul>{#each n.punkte as p}<li>{p}</li>{/each}</ul>
      {/each}
    {/if}

    <p class="grau klein">Zuletzt nachgesehen: {info.geprueft || 'noch nie'} · Das Programm schaut einmal am Tag selbst nach
      (nur lesend bei GitHub). Installiert wird erst nach Klick auf „Aktualisieren“; das Lager bleibt dabei unverändert,
      die vorherige Programmversion wird in <code>daten/update</code> aufgehoben.</p>
  {/if}
</div>

<style>
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 20px 22px; }
  .kopf { display: flex; gap: 36px; align-items: center; flex-wrap: wrap; }
  .label { font-size: 11.5px; text-transform: uppercase; letter-spacing: .08em; color: var(--grau); font-weight: 600; }
  .version { font-size: 22px; font-weight: 650; }
  .neu .version { color: var(--gruen); }
  .rechts { margin-left: auto; }
  .laeuft { display: flex; gap: 10px; align-items: center; font-weight: 550; }
  .kreis { width: 16px; height: 16px; border: 2px solid var(--linie); border-top-color: var(--dunkel); border-radius: 50%; animation: dreh 0.8s linear infinite; }
  @keyframes dreh { to { transform: rotate(360deg); } }
  .ok { color: var(--gruen); font-weight: 550; margin: 16px 0 0; }
  .hinweis { background: var(--gelb-hell); border: 1px solid var(--gelb-linie); color: var(--gelb-text); padding: 10px 12px; border-radius: var(--r); margin: 16px 0 0; }
  h3 { margin: 22px 0 4px; font-size: 15px; }
  h4 { margin: 12px 0 4px; font-size: 13.5px; color: var(--grau); }
  ul { margin: 0; padding-left: 20px; }
  li { margin: 3px 0; }
  .grau { color: var(--grau); } .klein { font-size: 12.5px; margin-top: 22px; }
</style>
