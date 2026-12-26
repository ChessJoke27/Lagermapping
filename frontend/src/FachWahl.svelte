<script>
  import { istStell } from './fachlage.js';
  // Fach auswählen: erst Regal, dann das Fach in einer Vorderansicht des Regals.
  // raum/elemente optional: dann gibt es einen Grundriss zum Anklicken und eine 3D-Vorschau
  let { regale, wert = $bindable(null), aktuell = null, raum = null, elemente = [] } = $props();

  // Grundriss: Regale von oben, so wie im Lagerplan
  function masse(r) {
    const quer = Number(r.drehung) === 90 || Number(r.drehung) === 270;
    return { w: Number(quer ? r.tiefe : r.breite), t: Number(quer ? r.breite : r.tiefe) };
  }
  // Ausschnitt: nur der Bereich mit Regalen (sonst wirken sie im großen Raum winzig)
  let ausschnitt = $derived.by(() => {
    if (!regale.length) return '0 0 100 100';
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const r of regale) { const m = masse(r); x0 = Math.min(x0, +r.x); y0 = Math.min(y0, +r.y); x1 = Math.max(x1, +r.x + m.w); y1 = Math.max(y1, +r.y + m.t); }
    const rand = 40;
    return `${x0 - rand} ${y0 - rand} ${x1 - x0 + 2 * rand} ${y1 - y0 + 2 * rand}`;
  });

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

  let stellplaetze = $derived(regale.filter(istStell));
  // Stellflächen haben nur einen Platz: Antippen wählt ihn direkt aus
  function nehmen(r) {
    regalId = r.id;
    const f = istStell(r) && r.faecherliste[0];
    if (f && f.id !== aktuell) wert = f.id;
  }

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
  {#if raum}
    <div class="plan">
      <svg viewBox={ausschnitt} preserveAspectRatio="xMidYMid meet">
        <rect class="raum" x="0" y="0" width={raum.breite} height={raum.tiefe} />
        {#each regale as r (r.id)}
          {@const m = masse(r)}
          <g class="pregal" class:stell={istStell(r)} class:an={r.id === regalId} role="button" tabindex="0" onclick={() => nehmen(r)}
            onkeydown={(e) => e.key === 'Enter' && nehmen(r)}>
            <rect x={r.x} y={r.y} width={m.w} height={m.t} rx="3" />
            <text x={Number(r.x) + m.w / 2} y={Number(r.y) + m.t / 2} style="font-size: {Math.max(14, Math.min(34, m.w * 0.5, m.t * 0.7))}px">{r.name}</text>
          </g>
        {/each}
      </svg>
      <div class="planfuss">
        <span>Grundriss von oben – Regal{stellplaetze.length ? ' oder Stellfläche (gestrichelt)' : ''} anklicken</span>
      </div>
    </div>
  {/if}

  <div class="wahl regale">
    {#each regale.filter((r) => !istStell(r)) as r (r.id)}
      <button type="button" class:an={r.id === regalId} onclick={() => nehmen(r)}>{r.name}</button>
    {/each}
  </div>
  {#if stellplaetze.length}
    <div class="wahl regale">
      <span class="gruppe">Stellflächen</span>
      {#each stellplaetze as r (r.id)}
        <button type="button" class:an={r.id === regalId} onclick={() => nehmen(r)}>{r.name}</button>
      {/each}
    </div>
  {/if}

  {#if regal}
    {#if regal.beschreibung}<p class="beschr">{regal.beschreibung}</p>{/if}
    {#if istStell(regal)}
      {@const f = regal.faecherliste[0]}
      <button type="button" class="fach stellplatz" class:an={f.id === wert} class:aktuell={f.id === aktuell} disabled={f.id === aktuell} onclick={() => (wert = f.id)}>
        <span class="nr">{f.id === wert ? '✓ ' : ''}Stellfläche {regal.name} · auf dem Boden</span>
        <span class="bel">{f.id === wert ? 'ausgewählt' : f.id === aktuell ? 'steht hier' : f.eintraege ? `${f.stueck} Geräte drauf` : 'leer'}</span>
      </button>
    {:else}
    <div class="regal" style="--spalten: {regal.faecher}">
      {#each zeilen as z (z.ebene)}
        <span class="ebene">F{z.ebene}</span>
        {#each z.faecher as f (f.id)}
          <button type="button" class="fach" class:an={f.id === wert} class:aktuell={f.id === aktuell} class:oben={regal.ebenen > 1 && f.ebene === regal.ebenen}
            disabled={f.id === aktuell} onclick={() => (wert = f.id)}>
            <span class="nr">{f.id === wert ? '✓ ' : ''}Fach {f.ebene}{regal.ebenen > 1 && f.ebene === regal.ebenen ? ' · oben auf dem Regal' : ''}{regal.faecher > 1 ? ` · Abschnitt ${f.spalte}` : ''}</span>
            <span class="bel">
              {#if f.id === wert}ausgewählt
              {:else if f.id === aktuell}liegt hier
              {:else if f.eintraege}{f.stueck} Geräte drin
              {:else}leer{/if}
            </span>
          </button>
        {/each}
        {#if regal.ebenen > 1 && z.ebene === regal.ebenen}
          <span></span><span class="dach" style="grid-column: span {regal.faecher}">▲ oben auf dem Regal · darunter im Regal ▼</span>
        {/if}
      {/each}
      <span></span>
      <span class="boden" style="grid-column: span {regal.faecher}">Boden · Fächer von unten gezählt · Abschnitte von links (von vorne gesehen)</span>
    </div>
    {/if}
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
  .fach.an { border-color: #16a34a; background: color-mix(in srgb, #16a34a 16%, var(--flaeche)); box-shadow: 0 0 0 2px #16a34a inset; }
  .fach.an .bel { color: #16a34a; font-weight: 600; }
  .plan { border: 1px solid var(--linie); border-radius: var(--r); padding: 10px; margin-bottom: 10px; background: var(--hell); }
  .plan svg { width: 100%; height: var(--planhoehe, 360px); display: block; }
  .plan .raum { fill: var(--flaeche); stroke: var(--linie-stark); stroke-width: 3; }
  .pregal { cursor: pointer; }
  .pregal rect { fill: color-mix(in srgb, var(--text) 10%, var(--flaeche)); stroke: var(--grau); stroke-width: 2; }
  .pregal.stell rect { fill: color-mix(in srgb, var(--akzent) 14%, var(--flaeche)); stroke: var(--akzent); stroke-dasharray: 9 6; }
  .gruppe { align-self: center; font-size: 13px; color: var(--grau); margin-right: 4px; }
  .stellplatz { width: 100%; border-style: dashed; }
  .pregal:hover rect { fill: color-mix(in srgb, var(--text) 20%, var(--flaeche)); }
  .pregal.an rect { fill: #16a34a; stroke: #15803d; }
  .pregal text { fill: var(--text); text-anchor: middle; dominant-baseline: central; font-weight: 600; pointer-events: none; }
  .pregal.an text { fill: #fff; }
  .planfuss { display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--grau); margin-top: 6px; }
  .dach { font-size: 11px; color: var(--grau); text-align: center; border-top: 4px solid var(--linie-stark); padding-top: 3px; }
  .fach.oben { border-style: dashed; background: transparent; }
  .fach.oben.an { background: color-mix(in srgb, #16a34a 16%, var(--flaeche)); }
  .fach.aktuell { background: repeating-linear-gradient(45deg, var(--hell), var(--hell) 6px, var(--linie) 6px, var(--linie) 12px); cursor: not-allowed; }
  .nr { font-weight: 600; font-size: 14px; }
  .bel { font-size: 12px; color: var(--grau); }
  .boden { font-size: 11px; color: var(--grau); text-align: center; border-top: 4px solid var(--linie-stark); padding-top: 4px; }
</style>
