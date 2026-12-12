<script>
  // Zugriff von Tablets (iPad) im eigenen WLAN ein-/ausschalten, Link + QR-Code anzeigen.
  import { onMount } from 'svelte';
  import { admin, api, aktion, melden, bestaetigen } from './zustand.svelte.js';

  let info = $state(null);
  let wartet = $state(false);

  async function laden() {
    info = await api('/api/admin/netz').catch(() => null);
  }
  onMount(laden);

  async function setzen(modus) {
    if (info?.modus === modus) return;
    const text = modus === 'wlan'
      ? 'Tablets und andere Geräte im selben WLAN dürfen das Lager dann öffnen.\n\n' +
        'Aus dem Internet bleibt es weiterhin unerreichbar. Für Änderungen braucht man auch am Tablet die PIN.\n\n' +
        'Das Programm startet dafür kurz neu (ca. 3 Sekunden). Windows bzw. macOS fragt eventuell einmal, ob Python ' +
        'Verbindungen im privaten Netzwerk erlauben darf – bitte mit „Zulassen“ bestätigen.'
      : 'Nur noch dieser Rechner hat Zugriff. Geöffnete Tablets verlieren die Verbindung.\n\nDas Programm startet dafür kurz neu.';
    if (!(await bestaetigen(text, modus === 'wlan' ? 'Tablets erlauben' : 'Nur dieser Rechner', false))) return;
    if (!(await aktion('/api/admin/netz', { method: 'PUT', body: { modus } }))) return;
    wartet = true;
    // warten, bis der Server wieder da ist
    for (let i = 0; i < 40; i++) {
      await new Promise((r) => setTimeout(r, 400));
      try {
        const neu = await api('/api/admin/netz');
        if (neu.aktiv === modus) { info = neu; break; }
      } catch { /* startet noch */ }
    }
    wartet = false;
    melden(modus === 'wlan' ? 'Tablets im WLAN haben jetzt Zugriff.' : 'Nur noch dieser Rechner hat Zugriff.');
  }

  const qr = (url) => `/api/admin/netz/qr?url=${encodeURIComponent(url)}&token=${encodeURIComponent(admin.token)}`;
  let vomTablet = $derived(!['127.0.0.1', 'localhost'].includes(location.hostname));
</script>

<div class="karten">
  <section class="karte breit">
    <h3>Zugriff vom Tablet (z. B. iPad)</h3>
    <p class="grau">Normalerweise ist das Lager nur an diesem Rechner erreichbar. Auf Wunsch können Tablets im
      <b>selben WLAN</b> mitbenutzt werden – z. B. ein iPad, das man direkt zum Regal mitnimmt. Aus dem Internet ist das
      Programm in keinem Fall erreichbar.</p>
    {#if info}
      <div class="wahl gross">
        <button class:an={info.modus === 'lokal'} disabled={wartet || vomTablet} onclick={() => setzen('lokal')}>
          🖥️ Nur dieser Rechner
        </button>
        <button class:an={info.modus === 'wlan'} disabled={wartet} onclick={() => setzen('wlan')}>
          📱 Auch Tablets im WLAN
        </button>
      </div>
      {#if vomTablet}<p class="hinweis">Du bist gerade selbst per Tablet verbunden – „Nur dieser Rechner“ lässt sich nur am Rechner einstellen.</p>{/if}
      {#if wartet}<p class="hinweis">Programm startet neu …</p>{/if}
    {:else}
      <p class="grau">Lade …</p>
    {/if}
  </section>

  {#if info?.aktiv === 'wlan'}
    <section class="karte breit">
      <h3>So öffnest du das Lager auf dem iPad</h3>
      {#if info.adressen.length === 0}
        <p class="hinweis">Dieser Rechner scheint gerade in keinem Netzwerk zu sein. Bitte WLAN/LAN prüfen.</p>
      {/if}
      <div class="anleitung">
        <div class="codes">
          {#each info.adressen as url}
            <figure>
              <img src={qr(url)} alt="QR-Code für {url}" width="220" height="220" />
              <figcaption>{url}</figcaption>
            </figure>
          {/each}
        </div>
        <ol>
          <li>iPad mit <b>demselben WLAN</b> verbinden wie dieser Rechner.</li>
          <li>Mit der <b>Kamera-App</b> den QR-Code scannen und den Link antippen – oder die Adresse in Safari eintippen.</li>
          <li>Damit es wie eine App startet: in Safari auf <b>Teilen</b> (□↑) → <b>„Zum Home-Bildschirm“</b> tippen.
            Danach öffnet sich das Lager per Symbol im Vollbild.</li>
          <li>Dieser Rechner muss dafür eingeschaltet sein und das Lager-Programm laufen.</li>
        </ol>
      </div>
      <p class="grau klein">Tipp: Damit sich die Adresse nicht ändert, im Router (z. B. FRITZ!Box → Heimnetz → Netzwerk) bei diesem
        Rechner „Diesem Netzwerkgerät immer die gleiche IPv4-Adresse zuweisen“ einschalten.</p>
    </section>
  {/if}
</div>

<style>
  .karten { display: grid; gap: 18px; }
  .karte { background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 18px 20px; display: flex; flex-direction: column; gap: 12px; }
  h3 { margin: 0; }
  .grau { color: var(--grau); margin: 0; }
  .klein { font-size: 14px; }
  .gross button { font-size: 18px; padding: 14px 22px; }
  .hinweis { margin: 0; background: var(--gelb-hell); color: var(--gelb-text); padding: 8px 12px; border-radius: var(--r); font-weight: 600; }
  .anleitung { display: flex; gap: 28px; align-items: flex-start; flex-wrap: wrap; }
  .codes { display: flex; gap: 16px; flex-wrap: wrap; }
  figure { margin: 0; text-align: center; }
  figure img { display: block; background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 8px; }
  figcaption { margin-top: 6px; font-weight: 600; font-size: 16px; user-select: all; }
  ol { margin: 0; padding-left: 22px; font-size: 16px; line-height: 1.6; flex: 1; min-width: 280px; }
</style>
