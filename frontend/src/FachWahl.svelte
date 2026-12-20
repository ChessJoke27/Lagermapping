<script>
  // Fach auswählen: erst Regal, dann das Fach in einer Vorderansicht des Regals.
  import Lager3D from './Lager3D.svelte';
  // raum/elemente optional: dann gibt es einen Grundriss zum Anklicken und eine 3D-Vorschau
  let { regale, wert = $bindable(null), aktuell = null, raum = null, elemente = [] } = $props();
  let zeige3d = $state(true);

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
  let gewaehltesFach = $derived.by(() => {
    for (const r of regale) { const f = r.faecherliste.find((x) => x.id === wert); if (f) return { regal_id: r.id, ebene: f.ebene, spalte: f.spalte }; }
    return null;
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
          <g class="pregal" class:an={r.id === regalId} role="button" tabindex="0" onclick={() => (regalId = r.id)}
            onkeydown={(e) => e.key === 'Enter' && (regalId = r.id)}>
            <rect x={r.x} y={r.y} width={m.w} height={m.t} rx="3" />
            <text x={Number(r.x) + m.w / 2} y={Number(r.y) + m.t / 2} style="font-size: {Math.max(14, Math.min(34, m.w * 0.5, m.t * 0.7))}px">{r.name}</text>
          </g>
        {/each}
      </svg>
      <div class="planfuss">
        <span>Grundriss von oben – Regal anklicken</span>
        <button type="button" class="knopf klein" onclick={() => (zeige3d = !zeige3d)}>{zeige3d ? '3D ausblenden' : '3D-Ansicht zeigen'}</button>
      </div>
      {#if zeige3d}
        <div class="drei"><Lager3D {raum} {regale} {elemente} ziel={gewaehltesFach} markiert={regalId} hoehe={300} /></div>
      {/if}
    </div>
  {/if}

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
            <span class="nr">{f.id === wert ? '✓ ' : ''}Fach {f.ebene}{regal.faecher > 1 ? ` · Abschnitt ${f.spalte}` : ''}</span>
            <span class="bel">
              {#if f.id === wert}ausgewählt
              {:else if f.id === aktuell}liegt hier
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
  .fach.an { border-color: #16a34a; background: color-mix(in srgb, #16a34a 16%, var(--flaeche)); box-shadow: 0 0 0 2px #16a34a inset; }
  .fach.an .bel { color: #16a34a; font-weight: 600; }
  .plan { border: 1px solid var(--linie); border-radius: var(--r); padding: 10px; margin-bottom: 10px; background: var(--hell); }
  .plan svg { width: 100%; height: 360px; display: block; }
  .plan .raum { fill: var(--flaeche); stroke: var(--linie-stark); stroke-width: 3; }
  .pregal { cursor: pointer; }
  .pregal rect { fill: color-mix(in srgb, var(--text) 10%, var(--flaeche)); stroke: var(--grau); stroke-width: 2; }
  .pregal:hover rect { fill: color-mix(in srgb, var(--text) 20%, var(--flaeche)); }
  .pregal.an rect { fill: #16a34a; stroke: #15803d; }
  .pregal text { fill: var(--text); text-anchor: middle; dominant-baseline: central; font-weight: 600; pointer-events: none; }
  .pregal.an text { fill: #fff; }
  .planfuss { display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--grau); margin-top: 6px; }
  .drei { margin-top: 8px; border-radius: var(--r); overflow: hidden; }
  .fach.aktuell { background: repeating-linear-gradient(45deg, var(--hell), var(--hell) 6px, var(--linie) 6px, var(--linie) 12px); cursor: not-allowed; }
  .nr { font-weight: 600; font-size: 14px; }
  .bel { font-size: 12px; color: var(--grau); }
  .boden { font-size: 11px; color: var(--grau); text-align: center; border-top: 4px solid var(--linie-stark); padding-top: 4px; }
</style>
