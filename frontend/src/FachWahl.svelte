<script>
  // Fach auswählen: erst Regal, dann das Fach in einer Vorderansicht des Regals.
  let { regale, wert = $bindable(null), aktuell = null } = $props();

  let regalId = $state(null);

  // Vorauswahl: Regal des gewählten oder aktuellen Fachs
  $effect(() => {
    if (regalId !== null) return;
    const fid = wert ?? aktuell;
    const r = regale.find((r) => r.faecherliste.some((f) => f.id === fid));
    regalId = r ? r.id : regale[0]?.id ?? null;
  });

  // Wird das Fach von außen gesetzt (z. B. Platzvorschlag), das passende Regal zeigen
  let letzterWert = wert;
  $effect(() => {
    if (wert === letzterWert) return;
    letzterWert = wert;
    const r = regale.find((r) => r.faecherliste.some((f) => f.id === wert));
    if (r && r.id !== regalId) regalId = r.id;
  });

  let regal = $derived(regale.find((r) => r.id === regalId));
  let zeilen = $derived.by(() => {
    if (!regal) return [];
    const z = [];
    for (let e = regal.ebenen; e >= 1; e--) {
      z.push({ ebene: e, faecher: regal.faecherliste.filter((f) => f.ebene === e).sort((a, b) => a.spalte - b.spalte) });
    }
    return z;
  });
</script>

{#if regale.length === 0}
  <p class="hinweis">Noch keine Regale angelegt. Bitte zuerst unter Verwaltung → Lagerplan Regale anlegen.</p>
{:else}
  <div class="wahl regale">
    {#each regale as r (r.id)}
      <button type="button" class:an={r.id === regalId} onclick={() => (regalId = r.id)}>{r.name}</button>
    {/each}
  </div>

  {#if regal}
    {#if regal.beschreibung}<p class="beschr">{regal.beschreibung}</p>{/if}
    <div class="regal" style="--spalten: {regal.faecher}">
      {#each zeilen as z (z.ebene)}
        <span class="ebene">F{z.ebene}</span>
        {#each z.faecher as f (f.id)}
          <button type="button" class="fach" class:an={f.id === wert} class:aktuell={f.id === aktuell}
            disabled={f.id === aktuell} onclick={() => (wert = f.id)}>
            <span class="nr">Fach {f.ebene}{regal.faecher > 1 ? ` · Abschnitt ${f.spalte}` : ''}</span>
            <span class="bel">
              {#if f.id === aktuell}liegt hier
              {:else if f.eintraege}{f.stueck} Geräte drin
              {:else}leer{/if}
            </span>
          </button>
        {/each}
      {/each}
      <span></span>
      <span class="boden" style="grid-column: span {regal.faecher}">Boden · Fächer von unten gezählt · Abschnitte von links (von vorne gesehen)</span>
    </div>
  {/if}
{/if}

<style>
  .hinweis { color: var(--rot-text); }
  .regale { margin-bottom: 10px; }
  .beschr { margin: 0 0 8px; color: var(--grau); font-size: 14px; }
  .regal {
    display: grid; grid-template-columns: 36px repeat(var(--spalten), 1fr); gap: 6px;
    background: var(--hell); padding: 10px; border-radius: var(--r);
  }
  .ebene { align-self: center; font-weight: 600; color: var(--grau); font-size: 13px; }
  .fach {
    min-height: 56px; border: 1px solid var(--linie); background: var(--flaeche); border-radius: var(--r); cursor: pointer;
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; padding: 6px;
  }
  .fach:hover:not(:disabled) { border-color: var(--grau); }
  .fach.an { border-color: #dc2626; background: var(--rot-hell); box-shadow: 0 0 0 2px #dc2626 inset; }
  .fach.aktuell { background: repeating-linear-gradient(45deg, var(--hell), var(--hell) 6px, var(--linie) 6px, var(--linie) 12px); cursor: not-allowed; }
  .nr { font-weight: 600; font-size: 14px; }
  .bel { font-size: 12px; color: var(--grau); }
  .boden { font-size: 11px; color: var(--grau); text-align: center; border-top: 4px solid var(--linie-stark); padding-top: 4px; }
</style>
