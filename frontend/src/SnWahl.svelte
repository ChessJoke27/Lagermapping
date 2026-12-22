<script>
  // Welche Seriennummern sind gemeint? Erscheint nur, wenn es in dem Fach überhaupt welche gibt
  // und nicht ohnehin alle Stück betroffen sind.
  let { nummern = [], gesamt, menge, wahl = $bindable([]), frage = 'Welche Geräte sind es?', offen = $bindable(false) } = $props();

  let ohne = $derived(Math.max(0, gesamt - nummern.length));           // Stück ohne erfasste Seriennummer
  let mindestens = $derived(Math.max(0, menge - ohne));                // so viele müssen gewählt werden
  let zeigen = $derived(nummern.length > 0 && menge > 0 && menge < gesamt);
  $effect(() => { offen = zeigen && wahl.length < mindestens; });
  $effect(() => {
    const gueltig = zeigen ? wahl.filter((id) => nummern.some((n) => n.id === id)).slice(0, menge) : [];
    if (gueltig.length !== wahl.length) wahl = gueltig;
  });

  function klick(id) {
    if (wahl.includes(id)) wahl = wahl.filter((x) => x !== id);
    else wahl = [...wahl, id].slice(-menge);
  }
</script>

{#if zeigen}
  <div class="sn">
    <span class="titel">{frage}</span>
    <div class="wahl">
      {#each nummern as n (n.id)}
        <button type="button" class:an={wahl.includes(n.id)} aria-pressed={wahl.includes(n.id)} onclick={() => klick(n.id)}>
          {wahl.includes(n.id) ? '✓ ' : ''}SN {n.seriennummer}</button>
      {/each}
    </div>
    <small>
      {#if offen}Bitte noch {mindestens - wahl.length} Seriennummer{mindestens - wahl.length === 1 ? '' : 'n'} wählen.
      {:else if ohne}Nichts gewählt = Gerät ohne erfasste Seriennummer.
      {:else}Alles gewählt.{/if}
    </small>
  </div>
{/if}

<style>
  .sn { display: flex; flex-direction: column; gap: 6px; margin: 12px 0 14px; }
  .titel { font-size: 13px; font-weight: 600; color: var(--grau); }
  .wahl button { font-family: var(--mono); font-size: 13.5px; }
  small { color: var(--grau); }
</style>
