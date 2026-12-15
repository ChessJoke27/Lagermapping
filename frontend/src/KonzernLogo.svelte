<script>
  // Logo eines Konzerns setzen: Bild-Datei wählen, hineinziehen oder Internetadresse einfügen.
  // Das Bild wird im Browser auf ein PNG (max. 480 px) gebracht und im Lager-Ordner gespeichert.
  import { admin, api, melden, bestaetigen } from './zustand.svelte.js';

  let { konzern, geaendert } = $props();
  let offen = $state(false);
  let adresse = $state('');
  let arbeitet = $state(false);
  let ziehen = $state(false);
  let dateiFeld;

  function alsPng(blob) {
    return new Promise((ok, fehler) => {
      const url = URL.createObjectURL(blob);
      const bild = new Image();
      bild.onload = () => {
        let b = bild.naturalWidth || 480, h = bild.naturalHeight || 240;
        const f = Math.min(1, 480 / Math.max(b, h));
        b = Math.max(1, Math.round(b * f)); h = Math.max(1, Math.round(h * f));
        const c = document.createElement('canvas');
        c.width = b; c.height = h;
        c.getContext('2d').drawImage(bild, 0, 0, b, h);
        URL.revokeObjectURL(url);
        ok(c.toDataURL('image/png'));
      };
      bild.onerror = () => { URL.revokeObjectURL(url); fehler(new Error('Diese Datei ist kein lesbares Bild.')); };
      bild.src = url;
    });
  }

  async function speichern(blob) {
    arbeitet = true;
    try {
      const daten = await alsPng(blob);
      await api(`/api/admin/konzerne/${konzern.id}/logo`, { method: 'POST', body: { daten } });
      melden(`Logo für ${konzern.name} gespeichert.`);
      offen = false; adresse = '';
      geaendert?.();
    } catch (e) {
      melden(e.message, 'fehler');
    } finally {
      arbeitet = false;
    }
  }

  async function vonAdresse() {
    arbeitet = true;
    try {
      const r = await fetch(`/api/admin/logo-holen?url=${encodeURIComponent(adresse.trim())}`, { headers: { 'X-Token': admin.token } });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).fehler || 'Das Bild konnte nicht geladen werden.');
      await speichern(await r.blob());
    } catch (e) {
      melden(e.message, 'fehler');
      arbeitet = false;
    }
  }

  async function entfernen() {
    if (!(await bestaetigen(`Logo von ${konzern.name} entfernen? Dann wird wieder nur der Name angezeigt.`, 'Entfernen'))) return;
    try {
      await api(`/api/admin/konzerne/${konzern.id}/logo`, { method: 'DELETE' });
      melden('Logo entfernt.'); geaendert?.();
    } catch (e) { melden(e.message, 'fehler'); }
  }

  function fallen(e) {
    e.preventDefault(); ziehen = false;
    const datei = e.dataTransfer?.files?.[0];
    if (datei) return speichern(datei);
    const text = e.dataTransfer?.getData('text/uri-list') || e.dataTransfer?.getData('text/plain');
    if (text?.startsWith('http')) { adresse = text.trim(); vonAdresse(); }
  }
</script>

<div class="logo">
  <button class="vorschau" class:leer={!konzern.logo} class:ziehen title="Logo ändern (Bild hierher ziehen oder klicken)"
    onclick={() => (offen = !offen)}
    ondragover={(e) => { e.preventDefault(); ziehen = true; }} ondragleave={() => (ziehen = false)} ondrop={fallen}>
    {#if konzern.logo}<img src={konzern.logo} alt="Logo {konzern.name}" />{:else}Logo{/if}
  </button>

  {#if offen}
    <div class="feld">
      <p class="grau">Logo für <b>{konzern.name}</b>: Bild-Datei wählen oder hierher ziehen – oder im Internet beim Logo
        Rechtsklick → „Bildadresse kopieren“ und unten einfügen.</p>
      <div class="zeile">
        <button class="knopf klein" disabled={arbeitet} onclick={() => dateiFeld.click()}>Bild-Datei wählen …</button>
        <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif" hidden bind:this={dateiFeld}
          onchange={(e) => { const d = e.currentTarget.files[0]; e.currentTarget.value = ''; if (d) speichern(d); }} />
        {#if konzern.logo}<button class="knopf klein gefahr" disabled={arbeitet} onclick={entfernen}>Logo entfernen</button>{/if}
      </div>
      <form class="zeile" onsubmit={(e) => { e.preventDefault(); vonAdresse(); }}>
        <input class="txt" bind:value={adresse} placeholder="https://… Bildadresse einfügen" />
        <button class="knopf klein haupt" disabled={arbeitet || !adresse.trim().startsWith('http')}>{arbeitet ? 'Lädt …' : 'Übernehmen'}</button>
      </form>
    </div>
  {/if}
</div>

<style>
  .logo { position: relative; }
  .vorschau {
    width: 64px; height: 40px; padding: 4px; border-radius: var(--r); cursor: pointer; overflow: hidden;
    background: transparent; border: 1px solid transparent; display: flex; align-items: center; justify-content: center;
    color: var(--grau); font-size: 12px;
  }
  .vorschau:hover { border-color: var(--linie); }
  .vorschau.leer { border: 1px dashed var(--linie); }
  .vorschau.ziehen { outline: 2px solid var(--akzent); }
  .vorschau img { width: 100%; height: 100%; object-fit: contain; }
  .feld {
    position: absolute; z-index: 20; top: 50px; left: 0; width: 380px; padding: 12px;
    background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); box-shadow: var(--schatten, 0 8px 24px rgba(0,0,0,.15));
    display: flex; flex-direction: column; gap: 8px;
  }
  .feld p { margin: 0; font-size: 13px; }
  .zeile { display: flex; gap: 8px; }
  .zeile .txt { flex: 1; min-width: 0; }
</style>
