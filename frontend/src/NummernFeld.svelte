<script>
  // Mehrere Nummern (Seriennummern oder Teilenummern) scannen oder eintippen. Enter, Komma oder Verlassen des
  // Felds übernimmt die Nummer; aus einer Liste einfügen geht auch. Der Scanner schickt nach jeder Nummer selbst Enter.
  import { melden } from './zustand.svelte.js';
  let { werte = $bindable([]), platzhalter = 'scannen oder eintippen', name = 'Nummer', verboten = [], verbotenText = '',
    ongeaendert = null, onleer = null, onneu = null, el = $bindable(), sichtbar = 12 } = $props();

  let text = $state('');
  let alle = $state(false);
  let gezeigt = $derived(alle || werte.length <= sichtbar ? werte : werte.slice(-sichtbar));
  const gleich = (a, b) => a.replace(/\s+/g, '').toLowerCase() === b.replace(/\s+/g, '').toLowerCase();

  function uebernehmen(roh) {
    const neu = [];
    for (const t of roh.split(/[\n\r\t;,]+/)) {
      const n = t.trim().replace(/\s+/g, ' ');
      if (!n) continue;
      if (verboten.some((v) => gleich(v, n))) { melden(`${n} ${verbotenText}`, 'fehler'); continue; }
      if ([...werte, ...neu].some((v) => gleich(v, n))) { melden(`${name} ${n} ist schon eingetragen.`, 'fehler'); continue; }
      neu.push(n);
    }
    text = '';
    if (!neu.length) return false;
    werte = [...werte, ...neu];
    ongeaendert?.(werte);
    return true;
  }
  function taste(e) {
    if (e.key === 'Enter') {
      e.preventDefault(); // nicht das ganze Formular abschicken
      if (text.trim()) { if (uebernehmen(text)) onneu?.(); }
      else onleer?.();
    } else if (e.key === ',' || e.key === ';') { e.preventDefault(); uebernehmen(text); }
  }
  function einfuegen(e) {
    const t = e.clipboardData?.getData('text') ?? '';
    if (/[\n\t;,]/.test(t.trim())) { e.preventDefault(); uebernehmen(t); }
  }
  function weg(n) { werte = werte.filter((x) => x !== n); ongeaendert?.(werte); }
</script>

<div class="nummern" data-scan-ziel>
  {#if gezeigt.length < werte.length}
    <button type="button" class="mehr" onclick={() => (alle = true)}>+ {werte.length - gezeigt.length} weitere zeigen</button>
  {/if}
  {#each gezeigt as n (n)}
    <span class="nr">{n}<button type="button" onclick={() => weg(n)} aria-label="{name} {n} entfernen" title="Entfernen">×</button></span>
  {/each}
  <input bind:this={el} bind:value={text} placeholder={werte.length ? 'nächste …' : platzhalter} aria-label="{name} hinzufügen"
    autocomplete="off" autocapitalize="off" spellcheck="false" onkeydown={taste} onpaste={einfuegen}
    onblur={() => text.trim() && uebernehmen(text)} />
</div>

<style>
  .nummern {
    display: flex; flex-wrap: wrap; gap: 5px; align-items: center; padding: 5px; min-height: 42px; box-sizing: border-box;
    border: 1px solid var(--linie); border-radius: var(--r); background: var(--flaeche);
  }
  .nummern:focus-within { border-color: var(--linie-stark); box-shadow: 0 0 0 3px color-mix(in srgb, var(--akzent) 22%, transparent); }
  .nr {
    display: inline-flex; align-items: center; font-family: var(--mono); font-size: 13.5px; background: var(--hell); max-width: 100%;
    border: 1px solid var(--linie); border-radius: var(--r-klein); padding-left: 8px; overflow-wrap: anywhere;
  }
  .nr button { border: 0; background: none; color: var(--grau); font-size: 17px; line-height: 1; padding: 5px 8px; cursor: pointer; }
  .nr button:hover { color: var(--rot-text); }
  .mehr { border: 0; background: none; color: var(--grau); text-decoration: underline; cursor: pointer; font-size: 13px; }
  .nummern input {
    flex: 1 1 130px; min-width: 110px; border: 0; padding: 5px 6px; font-family: var(--mono); font-size: 14px; background: none; box-shadow: none; outline: 0;
  }
  .nummern input::placeholder { font-family: var(--schrift); }
</style>
