<script>
  // Suchzeile mit Autovervollständigung (nur Geräte, die gerade im Lager liegen).
  let { wert = '', onsuche } = $props();

  let eingabe = $state('');
  let vorschlaege = $state([]);
  let aktiv = $state(-1);
  let offen = $state(false);
  let feld;
  let timer;
  let anfrage = 0;

  // Von außen gesetzter Suchbegriff (z. B. Klick auf Konzern) übernehmen
  $effect(() => { eingabe = wert; });

  function tippen() {
    clearTimeout(timer);
    timer = setTimeout(laden, 120);
  }

  async function laden() {
    const q = eingabe.trim();
    const nr = ++anfrage;
    if (!q) { vorschlaege = []; offen = false; return; }
    const r = await fetch(`/api/vorschlaege?q=${encodeURIComponent(q)}`);
    if (nr !== anfrage) return; // veraltete Antwort ignorieren
    vorschlaege = await r.json();
    aktiv = -1;
    offen = vorschlaege.length > 0;
  }

  function absenden(text = eingabe) {
    eingabe = text;
    offen = false;
    clearTimeout(timer);
    onsuche(text);
    feld?.blur();
  }

  function taste(e) {
    if (e.key === 'ArrowDown' && offen) {
      e.preventDefault(); aktiv = (aktiv + 1) % vorschlaege.length;
    } else if (e.key === 'ArrowUp' && offen) {
      e.preventDefault(); aktiv = aktiv <= 0 ? vorschlaege.length - 1 : aktiv - 1;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      absenden(aktiv >= 0 && offen ? vorschlaege[aktiv].text : eingabe);
    } else if (e.key === 'Escape') {
      offen = false;
    }
  }

  // Getippten Teil im Vorschlag fett hervorheben
  function markieren(text) {
    const q = eingabe.trim();
    const i = text.toLowerCase().indexOf(q.toLowerCase());
    if (!q || i < 0) return [{ t: text, fett: false }];
    return [
      { t: text.slice(0, i), fett: false },
      { t: text.slice(i, i + q.length), fett: true },
      { t: text.slice(i + q.length), fett: false },
    ];
  }
</script>

<div class="such">
  <form onsubmit={(e) => { e.preventDefault(); absenden(); }}>
    <span class="lupe" aria-hidden="true">⌕</span>
    <input
      bind:this={feld}
      bind:value={eingabe}
      oninput={tippen}
      onkeydown={taste}
      onfocus={() => (offen = vorschlaege.length > 0 && !!eingabe)}
      onblur={() => setTimeout(() => (offen = false), 150)}
      placeholder="Gerät suchen – oder Barcode scannen …"
      autocomplete="off"
      spellcheck="false"
      aria-label="Suche"
    />
    {#if eingabe}
      <button type="button" class="x" aria-label="Eingabe löschen"
        onclick={() => { eingabe = ''; vorschlaege = []; onsuche(''); feld.focus(); }}>✕</button>
    {/if}
    <button type="submit" class="los">Suchen</button>
  </form>

  {#if offen}
    <ul class="vorschlaege" role="listbox">
      {#each vorschlaege as v, i (v.typ + v.text)}
        <li role="option" aria-selected={i === aktiv}>
          <button type="button" class:aktiv={i === aktiv}
            onmousedown={(e) => e.preventDefault()}
            onclick={() => absenden(v.text)}
            onmouseenter={() => (aktiv = i)}>
            <span class="art">{v.typ === 'konzern' ? 'Konzern' : 'Gerät'}</span>
            <span class="text">
              {#each markieren(v.text) as teil}{#if teil.fett}<b>{teil.t}</b>{:else}{teil.t}{/if}{/each}
            </span>
            <span class="menge">{v.stueck} Stk.</span>
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .such { position: relative; }
  form {
    display: flex; align-items: center; gap: 8px; background: #fff;
    border: 3px solid var(--linie); border-radius: 16px; padding: 8px 8px 8px 18px;
    transition: border-color .15s;
  }
  form:focus-within { border-color: var(--dunkel); }
  .lupe { font-size: 30px; color: var(--grau); line-height: 1; }
  input { flex: 1; border: 0; outline: 0; font-size: 24px; padding: 10px 4px; background: transparent; min-width: 0; }
  .x { border: 0; background: var(--hell); border-radius: 50%; width: 36px; height: 36px; font-size: 16px; cursor: pointer; color: var(--grau); }
  .los {
    border: 0; border-radius: 10px; background: var(--dunkel); color: #fff;
    font-size: 18px; font-weight: 700; padding: 14px 26px; cursor: pointer;
  }
  .los:hover { background: #000; }

  .vorschlaege {
    position: absolute; z-index: 10; left: 0; right: 0; top: calc(100% + 6px);
    list-style: none; margin: 0; padding: 6px; background: #fff;
    border: 2px solid var(--linie); border-radius: 14px; box-shadow: 0 12px 30px rgb(0 0 0 / .12);
  }
  .vorschlaege button {
    width: 100%; display: flex; align-items: center; gap: 12px; text-align: left;
    padding: 12px 14px; border: 0; background: none; border-radius: 10px; cursor: pointer; font-size: 18px;
  }
  .vorschlaege button.aktiv { background: var(--hell); }
  .art {
    font-size: 11px; text-transform: uppercase; letter-spacing: .06em; font-weight: 700;
    color: var(--grau); background: var(--hell); border-radius: 6px; padding: 3px 7px; min-width: 62px; text-align: center;
  }
  .aktiv .art { background: #fff; }
  .text { flex: 1; }
  .menge { color: var(--grau); font-size: 15px; }
</style>
