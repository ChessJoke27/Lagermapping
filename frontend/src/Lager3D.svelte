<script>
  // 3D-Ansicht des Lagerraums.
  // - Das gesuchte Fach ist rot umrahmt, das Schild nennt Regal und Fach. Regale davor werden durchsichtig.
  // - Kartons zeigen ungefähr, wie voll ein Fach ist (Etikett = Firmenfarbe). Klick auf ein Regal zeigt den Inhalt.
  // - Wände: „Automatisch“ blendet die Wand aus, durch die man schaut; alternativ durchsichtig oder niedrig.
  // - Optional ein Weg vom Eingang zum Fach: laufende Pfeile, Fußspuren oder eine Person, die das Paket holt.
  // Maße kommen in cm aus der Datenbank, intern wird in Metern gerechnet.
  import { onMount, onDestroy } from 'svelte';
  import * as THREE from 'three';
  import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
  import * as T3 from './oberflaechen.js';
  import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
  import { ui, api } from './zustand.svelte.js';
  import { obenDrauf, innenFaecher, istStell, platzName } from './fachlage.js';
  import { TYPEN, istWand, wandPunkt, wandLaenge, scharnierAmAnfang, schwenkRichtung } from './elementtypen.js';

  let {
    raum,              // { breite, tiefe } in cm
    regale,            // Liste der Regale
    elemente = [],     // Türen, Fenster, Hindernisse
    ziel = null,       // { regal_id, ebene, spalte } – das rot markierte Fach
    markiert = null,   // regal_id oder Liste von regal_ids – hervorheben (Lagerplan)
    weg = null,        // Ergebnis von wegPlanen() – Weg vom Eingang zum Fach
    hoehe = 420,
    fuellen = false,   // füllt den umgebenden Kasten ganz aus
  } = $props();

  // Ansichts-Einstellungen (merkt sich der Browser)
  function gemerkt(schluessel, standard) {
    try { return localStorage.getItem(schluessel) ?? standard; } catch { return standard; }
  }
  function merken(schluessel, wert) {
    try { localStorage.setItem(schluessel, wert); } catch { /* egal */ }
  }
  let wandModus = $state(gemerkt('lager3d-waende', 'auto'));   // auto | durchsichtig | niedrig
  let wegModus = $state(gemerkt('lager3d-weg', 'person'));     // person | pfeile | spuren | aus

  let box;
  let renderer, scene, kamera, steuerung, beobachter, frame, uhr;
  let zielObjekte = [];
  let waende = [];        // { gruppe, materialien, normale, punkt }
  let animationen = [];   // Funktionen (t) => void
  let sichtbar = true;
  let startZeit = 0;
  let vollbild = $state(false);
  let umgebung = null;
  let regalObjekte = [];  // { r, gruppe, kasten, mats, deckung, ziel }
  let schilder = [];      // { s, rang }
  let auswahl = $state(null);   // angeklicktes Regal
  let inhalt = $state([]);
  let auswahlRahmen = null;
  let fensterLinks = $state(false);
  let hilfe = $state(false);
  let blickModus = $state('oben');  // oben | augen (vom Computer aus, auf Augenhöhe) | bildschirm (nah am Computer)
  let leuchten = null;
  let figurVorn = null;             // laufende Person – direkt vor der Kamera ausblenden

  const CM = 0.01;
  const ROT = 0xdc2626;
  const WEG = 0xf2bd2c;     // Pfeile und Fußspuren: gelb
  const STELL = 0x121317;   // Markierung der Stellflächen: schwarz wie die Regalstangen

  let markierteIds = $derived(new Set(Array.isArray(markiert) ? markiert : markiert != null ? [markiert] : []));
  let raumHoehe = $derived(Math.max(2.6, ...regale.map((r) => Number(r.hoehe) * CM + 0.3)));

  function grundmasse(r) {
    const quer = Number(r.drehung) === 90 || Number(r.drehung) === 270;
    return { bw: Number(quer ? r.tiefe : r.breite), bt: Number(quer ? r.breite : r.tiefe) };
  }

  function mitte(r) {
    const { bw, bt } = grundmasse(r);
    return new THREE.Vector3((Number(r.x) + bw / 2) * CM, 0, (Number(r.y) + bt / 2) * CM);
  }

  function vorderseite(r) {
    const a = (Number(r.drehung) * Math.PI) / 180;
    return new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
  }

  function schild(text, { farbe = '#ffffff', schrift = '#3f3f46', groesse = 0.3, rang = 1 } = {}) {
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    const f = '600 84px "IBM Plex Sans", system-ui, sans-serif';
    ctx.font = f;
    const b = Math.ceil(ctx.measureText(text).width) + 56;
    c.width = b; c.height = 128;
    ctx.font = f;
    ctx.fillStyle = farbe;
    ctx.beginPath(); ctx.roundRect(3, 3, b - 6, 122, 16); ctx.fill();
    if (farbe === '#ffffff' || farbe === '#26262b') { ctx.strokeStyle = ui.dunkel ? '#4a4a52' : '#c4c4cb'; ctx.lineWidth = 4; ctx.stroke(); }
    ctx.fillStyle = schrift; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, b / 2, 68);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ toneMapped: false, map: tex, depthTest: false, transparent: true }));
    s.scale.set(groesse * (b / 128), groesse, 1);
    s.renderOrder = 10 + rang;
    schilder.push({ s, rang, gross: s.scale.clone() });
    return s;
  }

  /** Schilder, die sich im Bild überdecken: das wichtigere (Ziel, sonst das nähere) bleibt stehen. */
  function schilderOrdnen() {
    const h = Math.tan((kamera.fov * Math.PI) / 360);
    const px = 2 / (box.clientHeight || hoehe);
    const liste = schilder.map(({ s, rang, gross }) => {
      const d = s.position.distanceTo(kamera.position);
      s.scale.copy(gross).multiplyScalar(Math.min(1, d / (rang > 5 ? 7.5 : 6))); // aus der Nähe nicht riesig werden
      const p = s.position.clone().project(kamera);
      const hh = s.scale.y / 2 / (d * h), hb = (s.scale.x / 2 / (d * h)) / kamera.aspect;
      return { s, rang, d, x: p.x, y: p.y, hb, hh };
    }).sort((a, b) => b.rang - a.rang || a.d - b.d);
    const da = [];
    for (const l of liste) {
      const unterLeiste = l.rang < 5 && (l.y < -1 + 56 * px || (l.y > 1 - 56 * px && l.x > 0));
      const frei = !unterLeiste && !(blickModus === 'bildschirm' && l.rang < 5) && da.every((o) => Math.abs(o.x - l.x) > o.hb + l.hb || Math.abs(o.y - l.y) > (o.hh + l.hh) * 1.02);
      l.s.visible = frei;
      if (frei) da.push(l);
    }
  }

  // ------------------------------------------------------------ Kartons: zeigen, wie voll ein Fach ungefähr ist

  function zufall(saat) { let x = saat * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); }

  function kartonsBauen(r, g, w, t, h, innen, mats, istZiel) {
    const liste = [];
    for (const f of r.faecherliste ?? []) {
      if (!f.stueck) continue;
      const oben = obenDrauf(r, f.ebene);
      const fw = w / r.faecher, fh = h / innen;
      const y0 = oben ? h + 0.013 : (f.ebene === 1 ? 0.073 : fh * (f.ebene - 1) + 0.013);
      const platz = oben ? 0.36 : fh - (f.ebene === 1 ? 0.1 : 0.05);
      const fuell = Math.min(1, 0.22 + 0.78 * (Math.log2(f.stueck + 1) / 6));
      const rnd = zufall(f.id);
      const x0 = -w / 2 + fw * (f.spalte - 1) + 0.05, breite = (fw - 0.1) * fuell;
      const summe = f.firmen?.reduce((a, [, n]) => a + n, 0) || 1;
      let x = 0;
      while (x < breite - 0.06) {
        const b = Math.min(0.15 + rnd() * 0.17, breite - x);
        // Firmenfarbe nach Anteil am Fach
        let q = ((x + b / 2) / breite) * summe, farbe = '#a1a1aa';
        for (const [c, n] of f.firmen ?? []) { farbe = c; if ((q -= n) <= 0) break; }
        let y = 0; const stapel = fuell > 0.6 && rnd() > 0.35 ? 2 : 1;
        for (let i = 0; i < stapel; i++) {
          const hh = Math.min(platz * 0.94 - y, (platz / stapel) * (0.55 + rnd() * 0.38));
          if (hh < 0.05) break;
          liste.push({ dreh: (rnd() - 0.5) * 0.07, x: x0 + x + b / 2, y: y0 + y + hh / 2, z: 0.01, b: b * 0.95, h: hh, t: t * (0.74 + rnd() * 0.14), farbe, ton: rnd(),
            ziel: istZiel && ziel && f.ebene === ziel.ebene && f.spalte === ziel.spalte });
          y += hh + 0.003;
        }
        x += b + 0.012;
      }
    }
    kartonsZeichnen(g, liste, r.zugang === 'beidseitig', mats);
  }

  /** Gemischt wie im echten Lager: Kartons, graue Kunststoffkisten und Klarsichtboxen. */
  function kartonsZeichnen(g, liste, beidseitig, mats) {
    for (const k of liste) k.sorte = k.gross || k.ton < 0.56 ? 'karton' : k.ton < 0.8 ? 'kiste' : 'klar';
    for (const sorte of ['karton', 'kiste', 'klar']) sorteZeichnen(g, liste.filter((k) => k.sorte === sorte), sorte, beidseitig, mats);
  }

  function sorteZeichnen(g, liste, sorte, beidseitig, mats) {
    if (!liste.length) return;
    const grund = { color: 0xffffff, roughness: sorte === 'karton' ? .92 : sorte === 'kiste' ? .55 : .25, metalness: 0 };
    const seite = new THREE.MeshStandardMaterial({ ...grund, map: { karton: T3.kartonSeite, kiste: T3.kisteSeite, klar: T3.klarSeite }[sorte]() });
    const deckel = new THREE.MeshStandardMaterial({ ...grund, map: sorte === 'karton' ? T3.kartonDeckel() : T3.kisteDeckel() });
    const matE = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .7 });
    const matB = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .6, map: T3.aufkleber() });
    mats.push(seite, deckel, matE, matB);
    const kiste = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), [seite, seite, deckel, deckel, seite, seite], liste.length);
    const seiten = beidseitig ? [1, -1] : [1];
    const streifen = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), matE, liste.length * seiten.length);
    const etikett = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), matB, liste.length * seiten.length);
    const o = new THREE.Object3D(), c = new THREE.Color(), v = new THREE.Vector3(), oben = new THREE.Vector3(0, 1, 0);
    liste.forEach((k, i) => {
      o.rotation.set(0, k.dreh, 0); o.position.set(k.x, k.y, k.z); o.scale.set(k.b, k.h, k.t); o.updateMatrix();
      kiste.setMatrixAt(i, o.matrix);
      kiste.setColorAt(i, k.ziel ? c.set(0xe04347) : sorte === 'kiste' ? c.setHSL(0.3, 0.03, ui.dunkel ? 0.44 : 0.62) : sorte === 'klar' ? c.setHSL(0.55, 0.05, ui.dunkel ? 0.6 : 0.85) : c.setHSL(0.083 + k.ton * 0.012, 0.36, (ui.dunkel ? 0.46 : 0.56) + k.ton * 0.12));
      const eb = Math.min(k.gross ? 0.24 : 0.13, k.b * 0.62), eh = Math.min(k.gross ? 0.16 : 0.085, k.h * 0.42), sh = eh * 0.34;
      seiten.forEach((sz, j) => {
        const n = i * seiten.length + j;
        const setzen = (mesh, dy, hh, vor) => {
          v.set(k.b * 0.12 * sz, dy, sz * (k.t / 2 + vor)).applyAxisAngle(oben, k.dreh);
          o.rotation.set(0, k.dreh + (sz > 0 ? 0 : Math.PI), 0); o.position.set(k.x + v.x, k.y + v.y, k.z + v.z); o.scale.set(eb, hh, 1); o.updateMatrix();
          mesh.setMatrixAt(n, o.matrix);
        };
        setzen(etikett, -k.h * 0.1, eh, 0.0015);
        setzen(streifen, -k.h * 0.1 + eh / 2 - sh / 2, sh, 0.0025);
        etikett.setColorAt(n, c.set(0xffffff));
        streifen.setColorAt(n, k.ziel ? c.set(0xb91c1c) : c.set(k.farbe));
      });
    });
    kiste.castShadow = kiste.receiveShadow = true;
    g.add(kiste, etikett, streifen);
  }

  // ------------------------------------------------------------ Regale

  /** Weicher Schatten direkt unter Möbeln – lässt sie auf dem Boden stehen statt schweben. */
  function kontakt(gruppe, w, t) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.36, t + 0.36),
      new THREE.MeshBasicMaterial({ map: T3.kontaktschatten(), color: 0x000000, transparent: true, opacity: ui.dunkel ? .75 : .5, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.004; m.renderOrder = 1; m.userData.ohneSchatten = true;
    gruppe.add(m);
  }

  // ------------------------------------------------------------ Stellflächen: Markierung auf dem Boden, darauf große Pakete

  const stellBelegt = (r) => r.faecherliste?.reduce((n, f) => n + f.stueck, 0) ?? 0;
  const PAKET = 0.62; // Höhe eines großen Pakets in m
  /** Wie hoch ist das, was hier steht? (Regal: Regalhöhe, Stellfläche: Paketstapel) */
  function bauhoehe(r) {
    if (!istStell(r)) return r.hoehe * CM;
    const n = stellBelegt(r);
    return !n ? 0.12 : n > stellRaster(r, n).length ? PAKET * 1.75 : PAKET;
  }
  /** Greifhöhe des Ziels über dem Boden */
  function zielHoehe(r, ebene) {
    const h = bauhoehe(r);
    if (istStell(r)) return h / 2;
    return obenDrauf(r, ebene) ? h + 0.2 : (h / innenFaecher(r)) * (ebene - 0.5);
  }
  /** Stellplätze auf der Fläche: so wenige wie nötig, damit einzelne Pakete groß wirken */
  function stellRaster(r, n) {
    const w = r.breite * CM - 0.1, t = r.tiefe * CM - 0.1;
    const maxA = Math.max(1, Math.floor(w / 0.45)), maxB = Math.max(1, Math.floor(t / 0.45));
    let a = 1, b = 1;
    while (a * b < n && (a < maxA || b < maxB)) { if (b >= maxB || (a < maxA && w / a >= t / b)) a++; else b++; }
    const plaetze = [];
    for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) plaetze.push({ x: -w / 2 + (w / a) * (i + 0.5), z: t / 2 - (t / b) * (j + 0.5), b: Math.min(1, w / a), t: Math.min(0.9, t / b) });
    return plaetze;
  }

  function stellflaecheBauen(r, istZiel, istMarkiert) {
    const g = new THREE.Group();
    const w = r.breite * CM, t = r.tiefe * CM, h = bauhoehe(r);
    // Nur das Ziel leuchtet. Andere Stellflächen: schwarze Linie, damit man sie nicht für den Abholort oder den Weg hält.
    const farbe = istZiel ? ROT : istMarkiert ? 0xb08d57 : STELL;
    // Klebeband-Rahmen und leichte Tönung
    const band = new THREE.MeshStandardMaterial({ color: farbe, roughness: .95, emissive: istZiel ? farbe : 0x000000, emissiveIntensity: istZiel ? .5 : 0 });
    const d = 0.05;
    for (const sz of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.006, d), band); m.position.set(0, 0.007, sz * (t / 2 - d / 2)); m.receiveShadow = true; g.add(m); }
    for (const sx of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(d, 0.006, t - 2 * d), band); m.position.set(sx * (w / 2 - d / 2), 0.007, 0); m.receiveShadow = true; g.add(m); }
    if (istZiel || istMarkiert) {
    const ton = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * d, t - 2 * d), new THREE.MeshBasicMaterial({ color: farbe, toneMapped: false, transparent: true, opacity: .22, depthWrite: false }));
    ton.rotation.x = -Math.PI / 2; ton.position.y = 0.008; g.add(ton);
    }

    const mats = [], liste = [], n = stellBelegt(r);
    const f = r.faecherliste?.[0];
    if (n && f) {
      const plaetze = stellRaster(r, n), rnd = zufall(f.id * 3 + 7);
      const farbeVon = (i) => { let q = (i + 0.5) / Math.min(n, plaetze.length * 2) * n, c = '#a1a1aa'; for (const [fc, m] of f.firmen ?? []) { c = fc; if ((q -= m) <= 0) break; } return c; };
      for (let i = 0; i < Math.min(n, plaetze.length * 2); i++) {
        const p = plaetze[i % plaetze.length], oben = i >= plaetze.length;
        const hh = oben ? PAKET * (0.5 + rnd() * 0.2) : PAKET * (0.86 + rnd() * 0.14);
        const k = oben ? 0.7 : 0.84;
        const unten = oben ? liste[i - plaetze.length].h : 0;
        liste.push({ gross: true, dreh: (rnd() - 0.5) * 0.12, x: p.x, z: p.z, y: 0.01 + unten + hh / 2, b: p.b * k, t: p.t * k, h: hh, farbe: farbeVon(i), ton: rnd(), ziel: istZiel });
      }
      kartonsZeichnen(g, liste, true, mats);
      kontakt(g, w - 0.1, t - 0.1);
    }
    if (istZiel) {
      const hoch = Math.max(h + 0.06, 0.4);
      const fach = new THREE.Mesh(new THREE.BoxGeometry(w, hoch, t), new THREE.MeshBasicMaterial({ toneMapped: false, color: ROT, transparent: true, opacity: .16, depthWrite: false }));
      fach.position.y = hoch / 2; fach.renderOrder = 6; g.add(fach);
      zielObjekte.push({ art: 'fach', obj: fach });
      const schein = new THREE.PointLight(0xff4a3d, ui.dunkel ? 1.6 : .5, 1.8, 2);
      schein.position.set(0, hoch + 0.25, t / 2 + 0.2); g.add(schein);
    }
    g.position.copy(mitte(r));
    g.rotation.y = (-Number(r.drehung) * Math.PI) / 180;
    scene.add(g);
    const name = istZiel ? schild(platzName(r), { farbe: '#dc2626', schrift: '#ffffff', groesse: 0.36, rang: 9 })
      : schild(r.name, ui.dunkel ? { farbe: '#26262b', schrift: '#d4d4d8', groesse: 0.24 } : { groesse: 0.24 });
    name.position.set(g.position.x, h + (istZiel ? 0.45 : 0.22), g.position.z);
    scene.add(name);
    const { bw, bt } = grundmasse(r);
    const kasten = new THREE.Box3(new THREE.Vector3(Number(r.x) * CM, 0, Number(r.y) * CM), new THREE.Vector3((Number(r.x) + bw) * CM, h, (Number(r.y) + bt) * CM));
    regalObjekte.push({ r, gruppe: g, kasten, mats, deckung: 1, istZiel });
  }

  function regalBauen(r, istZiel, istMarkiert) {
    if (istStell(r)) return stellflaecheBauen(r, istZiel, istMarkiert);
    const g = new THREE.Group();
    const w = r.breite * CM, t = r.tiefe * CM, h = r.hoehe * CM;
    const matPfosten = new THREE.MeshStandardMaterial({ color: istMarkiert ? 0xb08d57 : ui.dunkel ? 0x3a3d43 : 0x34373c, roughness: .5, metalness: .4 });
    const matLoch = new THREE.MeshStandardMaterial({ color: istMarkiert ? 0xb08d57 : ui.dunkel ? 0x3a3d43 : 0x34373c, roughness: .5, metalness: .4, map: T3.lochwinkel() });
    const matBrett = new THREE.MeshStandardMaterial({ color: istMarkiert ? 0xb08d57 : ui.dunkel ? 0x55585e : 0x7b7e84, roughness: .5, metalness: .35, map: T3.blech() });
    const mats = [matPfosten, matBrett, matLoch];
    // Teile sammeln und je Material gebündelt zeichnen (viel schneller auf iPad und älteren Rechnern)
    const teile = new Map([[matPfosten, []], [matBrett, []], [matLoch, []]]);
    const teil = (b, hh, tt, mat, x, y, z, dreh = 0) => teile.get(mat).push([b, hh, tt, x, y, z, dreh]);
    const p = 0.035;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) teil(p, h, p, matLoch, sx * (w / 2 - p / 2), h / 2, sz * (t / 2 - p / 2));
    // Fächer 1 … n-1 im Regal, Fach n oben auf dem Regal (oberstes Brett = Dach)
    const innen = innenFaecher(r);
    for (let e = 0; e <= innen; e++) {
      const y = e === 0 ? 0.06 : (h / innen) * e;
      teil(w, 0.022, t, matBrett, 0, y, 0);
      for (const sz of [-1, 1]) teil(w, 0.045, 0.012, matPfosten, 0, y - 0.012, sz * (t / 2)); // Traverse
    }
    for (let s = 1; s < r.faecher; s++) teil(0.015, h, t * 0.95, matBrett, -w / 2 + (w / r.faecher) * s, h / 2, 0);
    if (r.zugang !== 'beidseitig') { // Kreuzstrebe statt Rückwand
      const lang = Math.hypot(w, h * 0.9), wi = Math.atan2(h * 0.9, w);
      for (const v of [-1, 1]) teil(lang, 0.02, 0.006, matPfosten, 0, h / 2, -t / 2, v * wi);
    }
    const hilf = new THREE.Object3D();
    for (const [mat, liste] of teile) {
      if (!liste.length) continue;
      const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, liste.length);
      liste.forEach(([b, hh, tt, x, y, z, dreh], i) => {
        hilf.position.set(x, y, z); hilf.rotation.set(0, 0, dreh); hilf.scale.set(b, hh, tt); hilf.updateMatrix(); m.setMatrixAt(i, hilf.matrix);
      });
      m.castShadow = m.receiveShadow = true;
      g.add(m);
    }
    kartonsBauen(r, g, w, t, h, innen, mats, istZiel);
    kontakt(g, w, t);

    if (istZiel && ziel) {
      const fw = w / r.faecher, fh = h / innen;
      const oben = obenDrauf(r, ziel.ebene);
      const hoch = oben ? 0.42 : fh * 0.96;
      const fach = new THREE.Mesh(new THREE.BoxGeometry(fw * 1.02, hoch, t * 1.06),
        new THREE.MeshBasicMaterial({ toneMapped: false, color: ROT, transparent: true, opacity: .2, depthWrite: false }));
      fach.position.set(-w / 2 + fw * (ziel.spalte - 0.5), oben ? h + hoch / 2 + 0.01 : fh * (ziel.ebene - 1) + fh / 2 + 0.01, 0);
      fach.renderOrder = 6;
      g.add(fach);
      // kräftiger Rahmen um das Fach (Linien sind im Browser immer nur 1 px breit, daher Balken)
      const mr = new THREE.MeshBasicMaterial({ toneMapped: false, color: ROT }), d = 0.022, B = fw * 1.02, T = t * 1.06;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(d, hoch, d), mr); m.position.set(fach.position.x + sx * B / 2, fach.position.y, sz * T / 2); g.add(m); }
      for (const sy of [-1, 1]) for (const sz of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(B + d, d, d), mr); m.position.set(fach.position.x, fach.position.y + sy * hoch / 2, sz * T / 2); g.add(m); }
      for (const sy of [-1, 1]) for (const sx of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(d, d, T), mr); m.position.set(fach.position.x + sx * B / 2, fach.position.y + sy * hoch / 2, 0); g.add(m); }
      zielObjekte.push({ art: 'fach', obj: fach });
      const schein = new THREE.PointLight(0xff4a3d, ui.dunkel ? 1.6 : .5, 1.8, 2); // roter Schein auf die Umgebung
      schein.position.set(fach.position.x, fach.position.y, t / 2 + 0.3);
      g.add(schein);
    }

    g.position.copy(mitte(r));
    g.rotation.y = (-Number(r.drehung) * Math.PI) / 180;
    scene.add(g);

    const top = r.faecherliste?.some((f) => f.stueck && obenDrauf(r, f.ebene)) ? 0.42 : 0;
    const name = istZiel ? schild(`${r.name} · Fach ${ziel.ebene}`, { farbe: '#dc2626', schrift: '#ffffff', groesse: 0.36, rang: 9 })
      : schild(r.name, ui.dunkel ? { farbe: '#26262b', schrift: '#d4d4d8', groesse: 0.24 } : { groesse: 0.24 });
    name.position.set(g.position.x, h + top + (istZiel ? 0.42 : 0.2), g.position.z);
    scene.add(name);

    const { bw, bt } = grundmasse(r);
    const kasten = new THREE.Box3(new THREE.Vector3(Number(r.x) * CM, 0, Number(r.y) * CM), new THREE.Vector3((Number(r.x) + bw) * CM, h + top, (Number(r.y) + bt) * CM));
    regalObjekte.push({ r, gruppe: g, kasten, mats, deckung: 1, istZiel });
  }

  // ------------------------------------------------------------ Raum & Wände

  function raumBauen() {
    const bw = raum.breite * CM, bt = raum.tiefe * CM;
    const boden = new THREE.Mesh(new THREE.PlaneGeometry(bw, bt),
      new THREE.MeshStandardMaterial({ color: ui.dunkel ? 0x8f7f6a : 0xa99a85, roughness: ui.dunkel ? .62 : .8, metalness: 0, map: T3.beton(bw / 2.5, bt / 2.5) }));
    boden.receiveShadow = true;
    boden.rotation.x = -Math.PI / 2;
    boden.position.set(bw / 2, 0, bt / 2);
    scene.add(boden);
    // Umgebung außerhalb des Raums: weicher Schatten, damit das Lager nicht in der Luft hängt
    const draussen = new THREE.Mesh(new THREE.PlaneGeometry(bw + 4, bt + 4),
      new THREE.MeshBasicMaterial({ map: T3.kontaktschatten(), color: 0x000000, transparent: true, opacity: ui.dunkel ? .6 : .22, depthWrite: false }));
    draussen.rotation.x = -Math.PI / 2; draussen.position.set(bw / 2, -0.02, bt / 2);
    scene.add(draussen);

    const decke = new THREE.Mesh(new THREE.PlaneGeometry(bw, bt), new THREE.MeshStandardMaterial({ color: ui.dunkel ? 0x85827c : 0xe6e2da, emissive: ui.dunkel ? 0x2e2a25 : 0x000000, roughness: 1, map: T3.putz() }));
    decke.rotation.x = Math.PI / 2; decke.position.set(bw / 2, raumHoehe, bt / 2);
    scene.add(decke);
    leuchten = new THREE.Group();
    const nl = Math.max(1, Math.min(4, Math.round(bt / 3)));
    const roehre = new THREE.MeshBasicMaterial({ color: 0xfff4e0, toneMapped: false });
    for (let i = 0; i < nl; i++) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 1.2), roehre);
      l.position.set(bw / 2, raumHoehe - 0.05, (bt / nl) * (i + 0.5)); leuchten.add(l);
    }
    leuchten.visible = blickModus === 'augen';
    scene.add(leuchten);

    waende = [];
    const wh = wandModus === 'niedrig' ? 0.5 : raumHoehe;
    const dicke = 0.1;
    const lagen = {
      hinten: { normale: new THREE.Vector3(0, 0, -1), punkt: new THREE.Vector3(bw / 2, 0, 0) },
      vorne: { normale: new THREE.Vector3(0, 0, 1), punkt: new THREE.Vector3(bw / 2, 0, bt) },
      links: { normale: new THREE.Vector3(-1, 0, 0), punkt: new THREE.Vector3(0, 0, bt / 2) },
      rechts: { normale: new THREE.Vector3(1, 0, 0), punkt: new THREE.Vector3(bw, 0, bt / 2) },
    };
    for (const wand of ['hinten', 'vorne', 'links', 'rechts']) {
      const laenge = wandLaenge(wand, raum) * CM;
      const quer = wand === 'links' || wand === 'rechts';
      // Öffnungen (Türen bis 2 m, Fenster mit 90 cm Brüstung)
      const oeffnungen = elemente.filter((e) => istWand(e) && e.wand === wand)
        .map((e) => {
          const a = Number(e.pos) * CM, b = a + Number(e.breite) * CM;
          return e.typ === 'tuer'
            ? { a, b, unten: 0, oben: Math.min(wh, (Number(e.hoehe) || 200) * CM) }
            : { a, b, unten: Math.min(wh, 0.9), oben: Math.min(wh, 0.9 + (Number(e.hoehe) || 120) * CM) };
        })
        .sort((x, y) => x.a - y.a);
      const stuecke = []; // [u1, u2, y1, y2]
      let u = 0;
      for (const o of oeffnungen) {
        if (o.a > u) stuecke.push([u, o.a, 0, wh]);
        if (o.unten > 0) stuecke.push([o.a, o.b, 0, o.unten]);
        if (o.oben < wh) stuecke.push([o.a, o.b, o.oben, wh]);
        u = Math.max(u, o.b);
      }
      if (u < laenge) stuecke.push([u, laenge, 0, wh]);

      const mat = new THREE.MeshStandardMaterial({
        color: wandModus === 'niedrig' ? 0x7c7d85 : (ui.dunkel ? 0x65656c : 0xebe9e5), roughness: .95, transparent: true, map: T3.putz(),
        opacity: wandModus === 'niedrig' ? .35 : wandModus === 'durchsichtig' ? .18 : 1,
        depthWrite: wandModus === 'auto', side: THREE.DoubleSide,
      });
      const leiste = new THREE.MeshStandardMaterial({ color: 0x5d5f66, roughness: .8 });
      const kantenMat = new THREE.LineBasicMaterial({ color: ui.dunkel ? 0x5a5b63 : 0xb9b7b1, transparent: true, opacity: wandModus === 'auto' ? .8 : .5 });
      const gruppe = new THREE.Group();
      for (const [u1, u2, y1, y2] of stuecke) {
        if (u2 - u1 < 0.005 || y2 - y1 < 0.005) continue;
        const [x, z] = wandPunkt(wand, (u1 + u2) / 2, -dicke / 2, bw, bt);
        const geo = new THREE.BoxGeometry(quer ? dicke : u2 - u1, y2 - y1, quer ? u2 - u1 : dicke);
        const m = new THREE.Mesh(geo, mat);
        m.position.set(x, (y1 + y2) / 2, z);
        m.receiveShadow = true;
        gruppe.add(m);
        if (y1 === 0 && wandModus !== 'niedrig') { // Sockelleiste
          const [lx, lz] = wandPunkt(wand, (u1 + u2) / 2, 0.008, bw, bt);
          const l = new THREE.Mesh(new THREE.BoxGeometry(quer ? 0.016 : u2 - u1, 0.09, quer ? u2 - u1 : 0.016), leiste);
          l.position.set(lx, 0.045, lz);
          gruppe.add(l);
        }
        const k = new THREE.LineSegments(new THREE.EdgesGeometry(geo), kantenMat);
        k.position.copy(m.position);
        gruppe.add(k);
      }
      scene.add(gruppe);
      waende.push({ gruppe, mat, kantenMat, ...lagen[wand] });
    }

    if (!elemente.some((e) => e.typ === 'tuer')) {
      const vorne = schild('vorne', { groesse: .24 });
      vorne.position.set(bw / 2, 0.15, bt + 0.4);
      scene.add(vorne);
    }
  }

  /** „Automatisch“: Wand zwischen Kamera und Raum ausblenden, schräg davor liegende durchsichtig. */
  function waendeAnpassen() {
    if (wandModus !== 'auto' || !waende.length) return;
    const abstaende = waende.map((w) => kamera.position.clone().sub(w.punkt).dot(w.normale));
    const max = Math.max(...abstaende);
    waende.forEach((w, i) => {
      const d = abstaende[i];
      const ganzWeg = d > 0 && d === max;
      w.gruppe.visible = !ganzWeg;
      const durch = d > 0 && !ganzWeg && d > max * 0.35;
      w.mat.opacity = durch ? .22 : 1;
      w.mat.depthWrite = !durch;
    });
  }

  // ------------------------------------------------------------ Türen, Fenster, Hindernisse

  // Auf dem Bildschirm läuft die 3D-Ansicht selbst – darin steht wieder der Computer, darauf wieder die Ansicht …
  // Dafür wird die Szene klein in ein Bild gezeichnet, während auf dem Bildschirm noch das vorige Bild zu sehen ist.
  let bildschirm = null;      // { mesh, breite, leer }
  let spiegel = null;         // zwei Bilder im Wechsel; false = kann die Grafikkarte nicht
  let spiegelKamera = null, spiegelZaehler = 0;
  function spiegelBereit() {
    if (spiegel === null) {
      const fein = renderer.capabilities.isWebGL2 && (renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float'));
      try {
        spiegel = [0, 1].map(() => new THREE.WebGLRenderTarget(768, 420, { type: fein ? THREE.HalfFloatType : THREE.UnsignedByteType, samples: renderer.capabilities.isWebGL2 ? 4 : 0 }));
      } catch { spiegel = false; }
    }
    return !!spiegel;
  }

  /** Obere Leiste des Programms auf dem Bildschirm. */
  function kopfleiste() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 37;
    const x = c.getContext('2d');
    x.fillStyle = '#26262b'; x.fillRect(0, 0, 1024, 37);
    x.fillStyle = '#ffffff'; x.font = '600 21px "IBM Plex Sans", system-ui, sans-serif'; x.textBaseline = 'middle'; x.fillText('mITs Lager', 18, 20);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  }

  /** Bild auf dem Computer erneuern – nur, wenn man ihn gerade sieht, und nicht bei jedem Einzelbild. */
  const bsMitte = new THREE.Vector3(), bsVorn = new THREE.Vector3();
  function spiegelZeichnen() {
    if (!bildschirm || !spiegel) return;
    const takt = [2, 6, 45][stufe]; // langsame Rechner: seltener
    if (++spiegelZaehler % takt && !bildschirm.leer) return;
    const { mesh, breite } = bildschirm;
    mesh.getWorldPosition(bsMitte); mesh.getWorldDirection(bsVorn);
    const abstand = bsMitte.distanceTo(kamera.position);
    const px = (breite / (2 * abstand * Math.tan((kamera.fov * Math.PI) / 360))) * (box.clientHeight || hoehe);
    if (bsVorn.dot(kamera.position.clone().sub(bsMitte)) <= 0 || px < 14) return; // von hinten oder winzig
    const p = bsMitte.clone().project(kamera);
    if (abstand > 1 && (Math.abs(p.x) > 1.15 || Math.abs(p.y) > 1.15 || p.z > 1)) return; // nicht im Bild
    spiegelKamera ??= new THREE.PerspectiveCamera();
    spiegelKamera.copy(kamera, false);
    spiegelKamera.aspect = 768 / 420; spiegelKamera.updateProjectionMatrix();
    const schatten = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(spiegel[1]);
    renderer.render(scene, spiegelKamera);
    renderer.setRenderTarget(null);
    renderer.shadowMap.autoUpdate = schatten;
    spiegel.reverse();
    mesh.material.map = spiegel[0].texture;
    bildschirm.leer = false;
  }

  // Klick auf den Bildschirm: nah heran, sodass man hineinschauen kann. Noch ein Klick: wieder zurück.
  let fahrt = null;
  function zumBildschirm() {
    if (blickModus === 'bildschirm') { blickSetzen('oben'); return; }
    if (!bildschirm) return;
    blickModus = 'bildschirm';
    kamera.fov = 45; kamera.updateProjectionMatrix();
    if (leuchten) leuchten.visible = false;
    renderer.toneMappingExposure = 1;
    bildschirm.mesh.getWorldPosition(bsMitte); bildschirm.mesh.getWorldDirection(bsVorn);
    const quer = new THREE.Vector3(bsVorn.z, 0, -bsVorn.x);
    const d = bildschirm.breite * 1.3 * Math.max(1, 1.5 / kamera.aspect);
    Object.assign(steuerung, { minDistance: 0.25, maxDistance: 40, enableZoom: true, enablePan: true, rotateSpeed: 1, maxPolarAngle: Math.PI / 2 - 0.05 });
    fahrt = {
      ab: performance.now(), pos0: kamera.position.clone(), ziel0: steuerung.target.clone(), ziel1: bsMitte.clone(),
      pos1: bsMitte.clone().addScaledVector(bsVorn, d).addScaledVector(quer, d * 0.1).setY(bsMitte.y + d * 0.12),
    };
    zeigeRegal(null);
  }
  function fahren() {
    if (!fahrt) return;
    const k = Math.min(1, (performance.now() - fahrt.ab) / 1100), w = k * k * (3 - 2 * k);
    kamera.position.lerpVectors(fahrt.pos0, fahrt.pos1, w);
    steuerung.target.lerpVectors(fahrt.ziel0, fahrt.ziel1, w);
    if (k === 1) fahrt = null;
  }

  /** Computer zum Nachschauen: Bildschirm und Tastatur, auf eigenem Tischchen oder auf der Werkbank darunter. */
  function computerBauen(e, g, w, t, h) {
    const { bw, bt } = grundmasse(e);
    const mx = Number(e.x) + bw / 2, my = Number(e.y) + bt / 2;
    const unter = elemente.find((o) => ['werkbank', 'tisch'].includes(o.typ) && (() => { const m = grundmasse(o); return mx > o.x && mx < Number(o.x) + m.bw && my > o.y && my < Number(o.y) + m.bt; })());
    const y = unter ? unter.hoehe * CM : h;
    const weiss = new THREE.MeshStandardMaterial({ color: ui.dunkel ? 0xb9b9bb : 0xf4f4f2, roughness: .6 });
    const alu = new THREE.MeshStandardMaterial({ color: 0xc9ccd0, roughness: .35, metalness: .6 });
    const dunkel = new THREE.MeshStandardMaterial({ color: 0x24262a, roughness: .5, metalness: .4 });
    const teil = (b, hh, tt, m, x, yy, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(b, hh, tt), m); o.position.set(x, yy, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    if (!unter) {
      teil(w, 0.03, t, weiss, 0, y - 0.015, 0);
      teil(0.06, y - 0.03, 0.06, dunkel, 0, (y - 0.03) / 2, 0);
      teil(w * 0.75, 0.04, 0.06, dunkel, 0, 0.02, -t * 0.25); teil(w * 0.75, 0.04, 0.06, dunkel, 0, 0.02, t * 0.25); teil(0.06, 0.04, t * 0.6, dunkel, 0, 0.03, 0);
      kontakt(g, w, t);
    }
    const bb = Math.min(0.56, w * 0.86), hint = -t / 2 + 0.14;
    teil(0.2, 0.012, 0.17, alu, 0, y + 0.006, hint); teil(0.13, 0.17, 0.02, alu, 0, y + 0.09, hint - 0.03);
    teil(bb, bb * 0.66, 0.025, dunkel, 0, y + 0.15 + bb * 0.33, hint);
    teil(bb, bb * 0.1, 0.027, alu, 0, y + 0.15 + bb * 0.05, hint + 0.001);
    const bild = new THREE.Mesh(new THREE.PlaneGeometry(bb * 0.95, bb * 0.52), new THREE.MeshBasicMaterial({ color: 0x3f7fd6, toneMapped: false }));
    bild.position.set(0, y + 0.15 + bb * 0.375, hint + 0.0145); g.add(bild);
    if (spiegelBereit()) {
      bild.material.dispose();
      bild.material = new THREE.MeshBasicMaterial({ map: spiegel[0].texture });
      const leiste = new THREE.Mesh(new THREE.PlaneGeometry(bb * 0.95, bb * 0.034), new THREE.MeshBasicMaterial({ map: kopfleiste(), toneMapped: false }));
      leiste.position.set(0, bild.position.y + bb * 0.243, hint + 0.0152); g.add(leiste);
      bildschirm = { mesh: bild, breite: bb * 0.95, leer: true };
    }
    teil(bb * 0.72, 0.012, 0.11, weiss, -0.03, y + 0.007, hint + 0.24); teil(0.05, 0.02, 0.08, dunkel, bb * 0.42, y + 0.01, hint + 0.24);
    g.position.set(mx * CM, 0, my * CM);
    g.rotation.y = (-Number(e.drehung) * Math.PI) / 180;
    scene.add(g);
    if (bildschirm) { g.updateMatrixWorld(true); bildschirm.kasten = new THREE.Box3().setFromObject(bildschirm.mesh).expandByScalar(0.05); }
  }

  function elementBauen(e) {
    const typ = TYPEN[e.typ] ?? TYPEN.sonstiges;
    const farbe = new THREE.Color(typ.farbe);
    const bw = raum.breite * CM, bt = raum.tiefe * CM;
    const quer = e.wand === 'links' || e.wand === 'rechts';
    const p = (u, v) => wandPunkt(e.wand, u, v, bw, bt);

    if (istWand(e)) {
      const a = e.pos * CM, b = e.breite * CM;
      const [mx, mz] = p(a + b / 2, 0);
      if (e.typ === 'tuer') {
        const th = (e.hoehe || 200) * CM;
        const mat = new THREE.MeshStandardMaterial({ color: 0x6b7078, roughness: .7 });
        for (const u of [a, a + b]) {
          const [x, z] = p(u, -0.05);
          const pf = new THREE.Mesh(new THREE.BoxGeometry(quer ? 0.12 : 0.06, th, quer ? 0.06 : 0.12), mat);
          pf.position.set(x, th / 2, z);
          scene.add(pf);
        }
        const [sx, sz] = p(a + b / 2, -0.05);
        const sturz = new THREE.Mesh(new THREE.BoxGeometry(quer ? 0.12 : b + 0.06, 0.06, quer ? b + 0.06 : 0.12), mat);
        sturz.position.set(sx, th, sz);
        scene.add(sturz);
        // Türblatt – geöffnet (ca. 80°), am Scharnier, nach innen oder außen geschwenkt
        const uS = scharnierAmAnfang(e) ? a : a + b;
        const uF = scharnierAmAnfang(e) ? a + b : a;
        const richtung = schwenkRichtung(e);
        const winkel = (80 * Math.PI) / 180;
        const [hx, hz] = p(uS, 0);
        const [ex, ez] = p(uS + (uF - uS) * Math.cos(winkel), richtung * b * Math.sin(winkel));
        const blattLaenge = Math.hypot(ex - hx, ez - hz);
        const blatt = new THREE.Mesh(new THREE.BoxGeometry(blattLaenge, th * 0.97, 0.035),
          new THREE.MeshStandardMaterial({ color: 0xa9adb3, roughness: .5, metalness: .25, transparent: true, opacity: .82 }));
        blatt.castShadow = true;
        blatt.position.set((hx + ex) / 2, th * 0.97 / 2, (hz + ez) / 2);
        blatt.rotation.y = -Math.atan2(ez - hz, ex - hx);
        scene.add(blatt);
        const blattKante = new THREE.LineSegments(new THREE.EdgesGeometry(blatt.geometry), new THREE.LineBasicMaterial({ color: 0x6b7078 }));
        blattKante.position.copy(blatt.position);
        blattKante.rotation.copy(blatt.rotation);
        scene.add(blattKante);
        // Schwenkbogen auf dem Boden
        const bogenPunkte = [];
        for (let i = 0; i <= 24; i++) {
          const w = (Math.PI / 2) * (i / 24);
          const [bx, bz] = p(uS + (uF - uS) * Math.cos(w), richtung * b * Math.sin(w));
          bogenPunkte.push(new THREE.Vector3(bx, 0.006, bz));
        }
        scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(bogenPunkte), new THREE.LineBasicMaterial({ color: 0xb4b5bc })));
        // Fußmatte innen und „Eingang“ an der Tür, an der der Weg beginnt
        if (weg?.start?.tuer?.id === e.id) {
          const [fx, fz] = p(a + b / 2, 0.34);
          const matte = new THREE.Mesh(new THREE.BoxGeometry(quer ? 0.5 : b * 0.82, 0.012, quer ? b * 0.82 : 0.5),
            new THREE.MeshStandardMaterial({ color: 0x3a3632, roughness: 1 }));
          matte.position.set(fx, 0.006, fz); matte.receiveShadow = true;
          scene.add(matte);
          const ein = schild('Eingang', { ...(ui.dunkel ? { farbe: '#26262b', schrift: '#c9a46b' } : { schrift: '#8a6a35' }), groesse: 0.24, rang: 2 });
          ein.position.set(sx, th + 0.25, sz);
          scene.add(ein);
        }
      } else {
        const unten = 0.9, h = (e.hoehe || 120) * CM;
        const [gx, gz] = p(a + b / 2, -0.05);
        const glas = new THREE.Mesh(new THREE.BoxGeometry(quer ? 0.02 : b, h, quer ? b : 0.02),
          new THREE.MeshStandardMaterial({ color: ui.dunkel ? 0x1b2a44 : 0xcfe4f2, emissive: ui.dunkel ? 0x14233f : 0xbfdcf0, emissiveIntensity: ui.dunkel ? .5 : .55, roughness: .08, metalness: .1, transparent: true, opacity: ui.dunkel ? .8 : .7 }));
        glas.position.set(gx, unten + h / 2, gz);
        scene.add(glas);
        const rahmen = new THREE.LineSegments(new THREE.EdgesGeometry(glas.geometry), new THREE.LineBasicMaterial({ color: farbe }));
        rahmen.position.copy(glas.position);
        scene.add(rahmen);
      }
      return;
    }

    const w = e.breite * CM, t = e.tiefe * CM, h = e.hoehe * CM;
    const g = new THREE.Group();
    if (e.typ === 'computer') return computerBauen(e, g, w, t, h);
    const holz = e.typ === 'werkbank' || e.typ === 'tisch';
    const mat = new THREE.MeshStandardMaterial({ color: { werkbank: ui.dunkel ? 0x9a7850 : 0xc9a573, tisch: ui.dunkel ? 0x9a7850 : 0xc9a573, saeule: ui.dunkel ? 0x7a7a80 : 0xcfccc6, schrank: 0x8f959d, regal_eigen: 0x7d848d }[e.typ] ?? 0x9d9b97,
      roughness: holz ? .55 : .85, metalness: e.typ === 'schrank' ? .3 : 0, map: holz ? T3.holz() : T3.putz() });
    const matBein = new THREE.MeshStandardMaterial({ color: 0x4a4e55, roughness: .45, metalness: .5 });
    if (e.typ === 'werkbank' || e.typ === 'tisch') {
      const platte = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, t), mat);
      platte.position.y = h - 0.025;
      g.add(platte);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const bein = new THREE.Mesh(new THREE.BoxGeometry(0.05, h - 0.05, 0.05), matBein);
        bein.position.set(sx * (w / 2 - 0.05), (h - 0.05) / 2, sz * (t / 2 - 0.05));
        g.add(bein);
      }
    } else if (e.typ === 'regal_eigen') {
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const pf = new THREE.Mesh(new THREE.BoxGeometry(0.04, h, 0.04), mat);
        pf.position.set(sx * (w / 2 - 0.02), h / 2, sz * (t / 2 - 0.02));
        g.add(pf);
      }
      const boeden = Math.max(2, Math.round(h / 0.45));
      for (let i = 0; i <= boeden; i++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, t), mat);
        b.position.y = i === 0 ? 0.05 : (h / boeden) * i;
        g.add(b);
      }
    } else {
      const block = new THREE.Mesh(new THREE.BoxGeometry(w, h, t),
        mat);
      block.position.y = h / 2;
      g.add(block);
      const kanten = new THREE.LineSegments(new THREE.EdgesGeometry(block.geometry), new THREE.LineBasicMaterial({ color: 0x77787e, transparent: true, opacity: .45 }));
      kanten.position.copy(block.position);
      g.add(kanten);
    }
    g.position.copy(mitte(e));
    g.rotation.y = (-Number(e.drehung) * Math.PI) / 180;
    g.traverse((m) => { if (m.isMesh) m.castShadow = m.receiveShadow = true; });
    kontakt(g, w, t);
    scene.add(g);
  }

  // ------------------------------------------------------------ Weg

  /** Polylinie (m) mit Längen; liefert Punkt + Richtung an Position s. */
  function pfad(punkteCm) {
    const p = punkteCm.map(([x, y]) => new THREE.Vector3(x * CM, 0, y * CM));
    const laengen = [0];
    for (let i = 1; i < p.length; i++) laengen.push(laengen[i - 1] + p[i].distanceTo(p[i - 1]));
    const gesamt = laengen.at(-1);
    function an(s) {
      s = Math.max(0, Math.min(gesamt, s));
      let i = 1;
      while (i < p.length - 1 && laengen[i] < s) i++;
      const a = p[i - 1], b = p[i];
      const seg = laengen[i] - laengen[i - 1] || 1;
      const t = (s - laengen[i - 1]) / seg;
      const pos = a.clone().lerp(b, t);
      const richtung = b.clone().sub(a).normalize();
      return { pos, winkel: Math.atan2(richtung.x, richtung.z) };
    }
    return { gesamt, an, punkte: p };
  }

  function pfeilForm() {
    const s = new THREE.Shape();
    s.moveTo(0, 0.13); s.lineTo(0.11, -0.02); s.lineTo(0.06, -0.02); s.lineTo(0, 0.06);
    s.lineTo(-0.06, -0.02); s.lineTo(-0.11, -0.02); s.closePath();
    const geo = new THREE.ShapeGeometry(s);
    geo.rotateX(-Math.PI / 2); // flach auf den Boden (Spitze zeigt jetzt nach −z) …
    geo.rotateY(Math.PI);      // … umdrehen, damit sie in Laufrichtung (+z) zeigt
    return geo;
  }

  function pfeileBauen(bahn, deckkraft = 0.95, bewegt = true) {
    const abstand = 0.32;
    const anzahl = Math.floor(bahn.gesamt / abstand) + 1;
    const mat = new THREE.MeshBasicMaterial({ toneMapped: false, color: WEG, transparent: true, opacity: deckkraft, depthWrite: false });
    const pfeile = new THREE.InstancedMesh(pfeilForm(), mat, anzahl);
    pfeile.renderOrder = 3;
    scene.add(pfeile);
    const hilf = new THREE.Object3D();
    animationen.push((t) => {
      const versatz = bewegt ? (t * 0.7) % abstand : 0;
      for (let i = 0; i < anzahl; i++) {
        const s = versatz + i * abstand;
        if (s > bahn.gesamt) { hilf.scale.set(0, 0, 0); } else {
          const { pos, winkel } = bahn.an(s);
          hilf.position.set(pos.x, 0.018, pos.z);
          hilf.rotation.set(0, winkel, 0);
          hilf.scale.setScalar(1);
        }
        hilf.updateMatrix();
        pfeile.setMatrixAt(i, hilf.matrix);
      }
      pfeile.instanceMatrix.needsUpdate = true;
    });
  }

  function spurenBauen(bahn) {
    const schritt = 0.55;
    const anzahl = Math.floor(bahn.gesamt / schritt);
    const sohle = new THREE.CircleGeometry(1, 20);
    const fuesse = [];
    for (let i = 1; i <= anzahl; i++) {
      const { pos, winkel } = bahn.an(i * schritt);
      const seite = i % 2 ? 1 : -1;
      const fuss = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ toneMapped: false, color: WEG, transparent: true, opacity: 0, depthWrite: false });
      const ballen = new THREE.Mesh(sohle, mat);
      ballen.scale.set(0.045, 0.075, 1);
      ballen.position.set(0, 0, 0.04);
      const ferse = new THREE.Mesh(sohle, mat);
      ferse.scale.set(0.035, 0.04, 1);
      ferse.position.set(0, 0, -0.07);
      for (const m of [ballen, ferse]) { m.rotation.x = -Math.PI / 2; fuss.add(m); }
      fuss.position.set(pos.x + Math.cos(winkel) * 0.09 * seite, 0.011, pos.z - Math.sin(winkel) * 0.09 * seite);
      fuss.rotation.y = winkel;
      scene.add(fuss);
      fuesse.push(mat);
    }
    const tempo = 0.32; // Sekunden pro Schritt
    const zyklus = fuesse.length * tempo + 2.5;
    animationen.push((t) => {
      const z = t % zyklus;
      fuesse.forEach((mat, i) => {
        const alter = z - i * tempo;
        mat.opacity = alter < 0 ? 0 : Math.max(0.25, 0.85 - alter * 0.06);
      });
    });
  }

  function personBauen() {
    const p = new THREE.Group();
    const haut = new THREE.MeshStandardMaterial({ color: 0xd9a77e, roughness: .85 });
    const hemd = new THREE.MeshStandardMaterial({ color: 0x3d5a80, roughness: .9 });
    const hose = new THREE.MeshStandardMaterial({ color: 0x33363d, roughness: .9 });
    const glied = (radius, laenge, mat) => {
      const pivot = new THREE.Group();
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(radius, laenge - 2 * radius, 6, 14), mat);
      m.position.y = -laenge / 2; m.castShadow = true;
      pivot.add(m);
      return pivot;
    };
    const beinL = glied(0.072, 0.88, hose), beinR = glied(0.072, 0.88, hose);
    beinL.position.set(-0.09, 0.9, 0); beinR.position.set(0.09, 0.9, 0);
    const rumpf = new THREE.Mesh(new THREE.CapsuleGeometry(0.155, 0.32, 8, 20), hemd);
    rumpf.position.y = 1.17; rumpf.scale.set(1.18, 1, .78); rumpf.castShadow = true;
    const weste = new THREE.Mesh(new THREE.CapsuleGeometry(0.162, 0.26, 8, 20), new THREE.MeshStandardMaterial({ color: 0xf0b323, roughness: .8, emissive: 0xf0b323, emissiveIntensity: .12 }));
    weste.position.y = 1.18; weste.scale.set(1.18, 1, .8); weste.castShadow = true;
    const reflex = new THREE.MeshStandardMaterial({ color: 0xe8eaed, roughness: .3, metalness: .4, emissive: 0xffffff, emissiveIntensity: .15 });
    for (const y of [1.08, 1.2]) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.1645, 0.1645, 0.03, 24, 1, true), reflex);
      band.position.y = y; band.scale.set(1.18, 1, .8); p.add(band);
    }
    p.add(weste);
    const kopf = new THREE.Mesh(new THREE.SphereGeometry(0.115, 24, 18), haut);
    kopf.position.y = 1.62; kopf.scale.set(.92, 1.1, 1); kopf.castShadow = true;
    const haar = new THREE.Mesh(new THREE.SphereGeometry(0.121, 24, 12, 0, Math.PI * 2, 0, Math.PI * .52), new THREE.MeshStandardMaterial({ color: 0x4a3f38, roughness: 1 }));
    haar.position.set(0, 1.63, -0.012); haar.scale.set(.95, 1.08, 1);
    const armL = glied(0.05, 0.62, hemd), armR = glied(0.05, 0.62, hemd);
    armL.position.set(-0.235, 1.42, 0); armR.position.set(0.235, 1.42, 0);
    p.add(beinL, beinR, rumpf, kopf, haar, armL, armR);
    const paket = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.24),
      new THREE.MeshStandardMaterial({ color: 0xe5484d, roughness: .9 }));
    paket.visible = false; paket.castShadow = true;
    scene.add(p, paket);
    return { p, beinL, beinR, armL, armR, paket };
  }

  function wegBauen() {
    if (!weg || !weg.punkte?.length || wegModus === 'aus') return;
    const bahn = pfad(weg.punkte);
    // Ziel-Markierung am Standpunkt
    const ende = bahn.punkte.at(-1);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.3, 40),
      new THREE.MeshBasicMaterial({ toneMapped: false, color: ROT, transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(ende.x, 0.013, ende.z);
    scene.add(ring);
    animationen.push((t) => { const s = 1 + 0.25 * Math.sin(t * 4); ring.scale.set(s, s, s); });

    if (wegModus === 'pfeile') pfeileBauen(bahn);
    if (wegModus === 'spuren') spurenBauen(bahn);
    if (wegModus !== 'person') return;

    pfeileBauen(bahn, 0.9, false);
    const figur = personBauen();
    figurVorn = figur.p; figurVorn.userData.paket = figur.paket;
    const tempo = 1.1; // m/s
    const gehzeit = bahn.gesamt / tempo;
    const blick = Math.atan2(weg.blick[0], weg.blick[1]);
    const regal = regale.find((r) => r.id === ziel?.regal_id);
    const fachPos = new THREE.Vector3(weg.fach[0] * CM, weg.griffHoehe * CM, weg.fach[1] * CM);
    const griff = Math.max(0.3, weg.griffHoehe * CM);
    // Armwinkel: 0 = hängt, π = nach oben. Grob passend zur Fachhöhe.
    const armZiel = Math.min(Math.PI * 0.95, Math.max(0.5, Math.acos(Math.max(-1, Math.min(1, (1.45 - griff) / 0.75)))));
    const zyklus = gehzeit + 0.5 + 0.8 + 0.8 + 2.2;
    const glatt = (x) => x * x * (3 - 2 * x);
    animationen.push((t) => {
      const z = t % zyklus;
      const { p, beinL, beinR, armL, armR, paket } = figur;
      if (z < gehzeit) {
        const { pos, winkel } = bahn.an(z * tempo);
        p.position.set(pos.x, 0, pos.z);
        p.rotation.y = winkel;
        const schwung = Math.sin(z * tempo * 6.5) * 0.5;
        beinL.rotation.x = schwung; beinR.rotation.x = -schwung;
        armL.rotation.x = -schwung * 0.7; armR.rotation.x = schwung * 0.7;
        paket.visible = false;
        return;
      }
      beinL.rotation.x = beinR.rotation.x = 0;
      armL.rotation.x = 0;
      const ende = bahn.an(bahn.gesamt);
      p.position.set(ende.pos.x, 0, ende.pos.z);
      const z2 = z - gehzeit;
      if (z2 < 0.5) { // zum Regal drehen
        let d = blick - ende.winkel;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        p.rotation.y = ende.winkel + d * glatt(z2 / 0.5);
        armR.rotation.x = 0;
        paket.visible = false;
        return;
      }
      p.rotation.y = blick;
      const hand = new THREE.Vector3(0.25, 1.45, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), blick).add(p.position);
      if (z2 < 1.3) { // Arm zum Fach heben
        armR.rotation.x = -armZiel * glatt((z2 - 0.5) / 0.8);
        paket.visible = false;
        return;
      }
      armR.rotation.x = -armZiel;
      paket.visible = true;
      const handVorne = new THREE.Vector3(0.25, 1.45 - Math.cos(armZiel) * 0.62, Math.sin(armZiel) * 0.62)
        .applyAxisAngle(new THREE.Vector3(0, 1, 0), blick).add(p.position);
      if (z2 < 2.1) { // Paket aus dem Fach zur Hand
        paket.position.copy(fachPos).lerp(handVorne, glatt((z2 - 1.3) / 0.8));
        paket.rotation.y = blick;
        return;
      }
      // Paket zum Körper holen und halten
      const k = glatt(Math.min(1, (z2 - 2.1) / 0.6));
      armR.rotation.x = -armZiel * (1 - k) - 0.9 * k;
      const vorBauch = new THREE.Vector3(0, 1.1, 0.3).applyAxisAngle(new THREE.Vector3(0, 1, 0), blick).add(p.position);
      paket.position.copy(handVorne).lerp(vorBauch, k);
      void hand; void regal;
    });
  }

  // ------------------------------------------------------------ Kamera

  const strahl = new THREE.Ray(), treffer = new THREE.Vector3();
  function strahlTrifft(von, nach, kasten) {
    strahl.origin.copy(von); strahl.direction.copy(nach).sub(von);
    const lang = strahl.direction.length(); strahl.direction.normalize();
    return !!strahl.intersectBox(kasten, treffer) && treffer.distanceTo(von) < lang - 0.05;
  }

  /** Kamera so weit weg, dass alle Punkte in den Bereich zwischen den Knopfleisten passen. */
  function einpassen(richtung, punkte) {
    const hoehePx = box?.clientHeight || hoehe;
    const oben = 1 - (2 * 58) / hoehePx, unten = -1 + (2 * 92) / hoehePx, rand = Math.max(.6, 1 - 130 / (box?.clientWidth || 900)); // Platz für das Schild am Rand
    const k = kamera.clone();
    const ziel = new THREE.Box3().setFromPoints(punkte).getCenter(new THREE.Vector3());
    let abstand = 5;
    for (let i = 0; i < 14; i++) {
      k.position.copy(ziel).addScaledVector(richtung, abstand); k.lookAt(ziel); k.updateMatrixWorld();
      let x1 = 9, x2 = -9, y1 = 9, y2 = -9;
      for (const q of punkte) { const p = q.clone().project(k); x1 = Math.min(x1, p.x); x2 = Math.max(x2, p.x); y1 = Math.min(y1, p.y); y2 = Math.max(y2, p.y); }
      const f = Math.max((x2 - x1) / (2 * rand), (y2 - y1) / (oben - unten));
      const hh = Math.tan((k.fov * Math.PI) / 360) * abstand;
      const rechts = new THREE.Vector3().setFromMatrixColumn(k.matrixWorld, 0), hoch = new THREE.Vector3().setFromMatrixColumn(k.matrixWorld, 1);
      ziel.addScaledVector(rechts, ((x1 + x2) / 2) * hh * k.aspect).addScaledVector(hoch, ((y1 + y2) / 2 - (oben + unten) / 2) * hh);
      abstand = Math.max(2.2, abstand * (0.4 + 0.6 * f));
    }
    return { pos: ziel.clone().addScaledVector(richtung, abstand), ziel, abstand };
  }

  /** Regale, die zwischen Kamera und Ziel stehen, werden durchsichtig. */
  function deckungAnpassen(sofort) {
    const zr = regalObjekte.find((o) => o.istZiel);
    const punkte = [];
    if (zr && ziel) {
      punkte.push(mitte(zr.r).setY(zielHoehe(zr.r, ziel.ebene)));
      if (weg?.punkte?.length && wegModus !== 'aus') { const e = weg.punkte.at(-1); for (const y of [0.02, 1.3]) punkte.push(new THREE.Vector3(e[0] * CM, y, e[1] * CM)); }
    }
    for (const o of regalObjekte) {
      const soll = o.istZiel || !punkte.some((q) => strahlTrifft(kamera.position, q, o.kasten)) ? 1 : 0.13;
      o.deckung += sofort ? soll - o.deckung : (soll - o.deckung) * 0.15;
      const durch = o.deckung < 0.98;
      for (const m of o.mats) { if (m.transparent !== durch) { m.transparent = durch; m.needsUpdate = true; } m.opacity = durch ? o.deckung : 1; m.depthWrite = !durch; }
    }
  }

  // ------------------------------------------------------------ Regal anklicken: Was liegt drin?

  let gedrueckt = null;
  function runter(e) { fahrt = null; gedrueckt = [e.clientX, e.clientY]; }
  function hoch(e) {
    if (!gedrueckt || Math.hypot(e.clientX - gedrueckt[0], e.clientY - gedrueckt[1]) > 6) return;
    const b = renderer.domElement.getBoundingClientRect();
    const rc = new THREE.Raycaster();
    rc.setFromCamera(new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1), kamera);
    let nah = null;
    for (const o of regalObjekte) {
      if (o.deckung < 0.5) continue;
      const p = rc.ray.intersectBox(o.kasten, new THREE.Vector3());
      const d = p?.distanceTo(kamera.position);
      if (p && (!nah || d < nah.d)) nah = { o, d };
    }
    if (bildschirm) {
      const t = rc.ray.intersectBox(bildschirm.kasten, new THREE.Vector3())?.distanceTo(kamera.position);
      if (t != null && (!nah || t < nah.d)) { zumBildschirm(); return; }
    }
    zeigeRegal(nah?.o ?? null);
  }
  async function zeigeRegal(o) {
    if (auswahlRahmen) { scene.remove(auswahlRahmen); auswahlRahmen = null; }
    auswahl = o?.r ?? null; inhalt = [];
    if (!o) return;
    const wichtig = regalObjekte.find((x) => x.istZiel) ?? o; // Fenster auf die andere Seite als das Ziel
    fensterLinks = wichtig.kasten.getCenter(new THREE.Vector3()).project(kamera).x > 0.1;
    auswahlRahmen = new THREE.Box3Helper(o.kasten.clone().expandByScalar(0.03), 0xb08d57);
    scene.add(auswahlRahmen);
    const faecher = [...(o.r.faecherliste ?? [])].sort((a, b) => b.ebene - a.ebene || a.spalte - b.spalte);
    const neu = await Promise.all(faecher.map(async (f) => ({ f, geraete: f.eintraege ? await api(`/api/faecher/${f.id}`).catch(() => []) : [] })));
    if (auswahl?.id === o.r.id) inhalt = neu;
  }

  function blickSetzen(m) { blickModus = m; kameraSetzen(); }

  function kameraSetzen() {
    fahrt = null;
    if (blickModus === 'bildschirm') blickModus = 'oben';
    const bw = raum.breite * CM, bt = raum.tiefe * CM;
    const zielRegal = regale.find((r) => r.id === (ziel?.regal_id ?? (markierteIds.size === 1 ? [...markierteIds][0] : null)));
    const augen = blickModus === 'augen' && weg?.start && zielRegal;
    kamera.fov = augen ? 64 : 45; kamera.updateProjectionMatrix();
    Object.assign(steuerung, augen
      ? { minDistance: 0.05, maxDistance: 0.05, enableZoom: false, enablePan: false, rotateSpeed: -0.45, maxPolarAngle: Math.PI * 0.92 }
      : { minDistance: 1, maxDistance: 40, enableZoom: true, enablePan: true, rotateSpeed: 1, maxPolarAngle: Math.PI / 2 - 0.05 });
    if (leuchten) leuchten.visible = !!augen;
    renderer.toneMappingExposure = augen && ui.dunkel ? 1.5 : 1;
    if (augen) { // so, wie man es am Computer stehend sieht: Blick zum Ziel
      const s0 = weg.start.computer ? weg.punkte[0] : weg.start.punkt;
      const auge = new THREE.Vector3(s0[0] * CM, 1.62, s0[1] * CM);
      const hin = mitte(zielRegal).setY(Math.min(1.5, zielHoehe(zielRegal, ziel?.ebene ?? 1) * 0.6 + 0.6)).sub(auge).normalize();
      steuerung.target.copy(auge).addScaledVector(hin, 0.05);
      kamera.position.copy(auge);
    } else if (zielRegal) {
      const v = vorderseite(zielRegal);
      const m = mitte(zielRegal);
      const h = bauhoehe(zielRegal);
      const fachHoehe = ziel ? zielHoehe(zielRegal, ziel.ebene) : h * 0.6;
      // Diese Punkte müssen im Bild sein: Regal mit Schild und (falls gezeigt) der ganze Weg
      const kasten = regalObjekte.find((o) => o.r.id === zielRegal.id).kasten;
      const muss = [];
      for (const x of [kasten.min.x, kasten.max.x]) for (const z of [kasten.min.z, kasten.max.z]) for (const y of [0, h + 0.85]) muss.push(new THREE.Vector3(x, y, z));
      const bahn = weg?.punkte?.length && wegModus !== 'aus' ? weg.punkte.map(([x, y]) => new THREE.Vector3(x * CM, 0, y * CM)) : [];
      for (const q of bahn) muss.push(q, q.clone().setY(1.7));
      const seite = weg?.blick ? new THREE.Vector3(-weg.blick[0], 0, -weg.blick[1]) : v;
      const sicht = [m.clone().add(seite.clone().multiplyScalar(zielRegal.tiefe * CM / 2)).setY(fachHoehe)];
      if (bahn.length) sicht.push(bahn.at(-1).clone().setY(1.2), bahn[Math.floor(bahn.length / 2)].clone().setY(0.8));
      const sichtSperren = [...regalObjekte.filter((o) => !o.istZiel).map((o) => o.kasten),
        ...elemente.filter((e) => !istWand(e) && Number(e.hoehe) > 120).flatMap((e) => { // Pfeiler werden nicht durchsichtig: zählen doppelt
          const { bw, bt } = grundmasse(e);
          const k = new THREE.Box3(new THREE.Vector3(e.x * CM, 0, e.y * CM), new THREE.Vector3((Number(e.x) + bw) * CM, e.hoehe * CM, (Number(e.y) + bt) * CM));
          return [k, k];
        })];
      let winkel0 = Math.atan2(seite.x, seite.z);
      if (istStell(zielRegal)) { // auf die lange Seite schauen, von der Raummitte aus
        const { bw: sb, bt: st } = grundmasse(zielRegal);
        winkel0 = sb >= st ? (m.z < bt / 2 ? 0 : Math.PI) : (m.x < bw / 2 ? Math.PI / 2 : -Math.PI / 2);
      }
      let beste = null;
      for (const hoehenwinkel of [38, 48, 58, 68]) for (const dreh of [0, 15, -15, 30, -30, 45, -45, 60, -60, ...(istStell(zielRegal) ? [90, -90, 120, -120, 150, -150, 180] : [])]) {
        const a = winkel0 + (dreh * Math.PI) / 180, e = (hoehenwinkel * Math.PI) / 180;
        const richtung = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
        const lage = einpassen(richtung, muss);
        const verdeckt = sicht.reduce((n, q, i) => n + sichtSperren.filter((k) => strahlTrifft(lage.pos, q, k)).length * (i ? 2 : 3), 0);
        const wert = verdeckt * 1.2 + Math.abs(dreh) / (istStell(zielRegal) ? 160 : 40) + Math.abs(hoehenwinkel - 45) / 14 + lage.abstand * 0.12 + (istStell(zielRegal) ? lage.pos.distanceTo(sicht[0]) * 0.3 : 0);
        if (!beste || wert < beste.wert) beste = { ...lage, wert };
      }
      kamera.position.copy(beste.pos);
      steuerung.target.copy(beste.ziel);
    } else {
      kamera.position.set(bw / 2, Math.max(bw, bt) * 0.9, bt + Math.max(bw, bt) * 0.55);
      steuerung.target.set(bw / 2, 0, bt / 2);
    }
    steuerung.update();
    kamera.updateMatrixWorld();
    deckungAnpassen(true);
  }

  // ------------------------------------------------------------ Aufbau & Schleife

  function aufbauen(kameraNeu = true) {
    zielObjekte = [];
    animationen = [];
    regalObjekte = []; schilder = []; auswahlRahmen = null; auswahl = null; figurVorn = null; bildschirm = null;
    scene = new THREE.Scene();
    scene.background = new THREE.Color(ui.dunkel ? 0x101013 : 0xe9e9ec);
    scene.environment = umgebung;
    const rb = raum.breite * CM, rt = raum.tiefe * CM, um = Math.hypot(rb, rt) / 2 + 0.5;
    // Hell: Tageslicht. Dunkel: Abend im Lager – kühles Restlicht, dazu warme Deckenlampen.
    scene.add(ui.dunkel ? new THREE.HemisphereLight(0xaab4cc, 0x35333a, .8) : new THREE.HemisphereLight(0xffffff, 0xc4bfb6, 1.4));
    const sonne = new THREE.DirectionalLight(ui.dunkel ? 0xffeedd : 0xfff6ea, ui.dunkel ? .7 : 2.0);
    sonne.position.set(rb / 2 + (ui.dunkel ? 1.6 : 3.2), 12, rt / 2 + (ui.dunkel ? 2.2 : 4.2)); sonne.target.position.set(rb / 2, 0, rt / 2);
    sonne.castShadow = true;
    sonne.shadow.mapSize.set(2048, 2048); sonne.shadow.radius = 6; sonne.shadow.bias = -0.0004; sonne.shadow.normalBias = 0.02;
    Object.assign(sonne.shadow.camera, { left: -um, right: um, top: um, bottom: -um, near: 1, far: 26 });
    scene.add(sonne, sonne.target);
    if (ui.dunkel) {
      const n = Math.max(1, Math.min(4, Math.round(rt / 3)));
      for (let i = 0; i < n; i++) {
        const lampe = new THREE.PointLight(0xffe3c2, 3.6, 7, 1.5);
        lampe.position.set(rb / 2, raumHoehe + 0.25, (rt / n) * (i + 0.5));
        scene.add(lampe);
      }
    }
    raumBauen();
    for (const r of regale) regalBauen(r, ziel?.regal_id === r.id, markierteIds.has(r.id));
    for (const e of elemente) elementBauen(e);
    wegBauen();
    scene.traverse((o) => { for (const m of [o.material].flat()) if (m?.isMeshStandardMaterial) m.envMapIntensity = ui.dunkel ? .16 : .42; });
    renderer.shadowMap.needsUpdate = true;
    if (kameraNeu) kameraSetzen();
    startZeit = uhr.getElapsedTime();
    renderer.shadowMap.autoUpdate = stufe === 0 && !!weg?.punkte?.length && wegModus === 'person';
    if (stufe > 1) einfacher();
  }

  function aufraeumen() {
    if (bildschirm) bildschirm.mesh.material.map = null; // das Bild selbst wird weiterverwendet
    scene?.traverse((o) => {
      o.geometry?.dispose();
      if (o.isInstancedMesh || o.isLight) o.dispose?.();
      for (const m of [o.material].flat()) { if (!m) continue; m.map?.dispose(); m.dispose(); }
    });
  }

  // Läuft es zu langsam (älteres iPad, alter iMac), wird die Darstellung in zwei Stufen einfacher
  let stufe = 0, bilder = 0, messAb = 0;
  function tempoPruefen() {
    const jetzt = performance.now();
    if (gemerkt('lager3d-qualitaet', '') === 'hoch' || stufe > 1 || document.hidden) return;
    if (!messAb || jetzt - letztesBild > 1000) { messAb = jetzt; bilder = -3; } // Aufbau und Pausen nicht mitzählen
    letztesBild = jetzt;
    if (++bilder === 0) messAb = jetzt;
    if (bilder < 1 || (bilder < 40 && jetzt - messAb < 2500)) return;
    const ms = (jetzt - messAb) / bilder;
    bilder = 0; messAb = jetzt;
    if (ms < 42) return;
    stufe++;
    if (stufe === 1) { renderer.setPixelRatio(1); groesse(); }
    renderer.shadowMap.autoUpdate = false; // Stufe 1: Schatten nur noch von den Möbeln
    if (stufe === 2) { renderer.setPixelRatio(.75); groesse(); einfacher(); }
  }
  function einfacher() { // ohne Schatten und Spiegelungen
    scene.environment = null;
    scene.traverse((o) => { if (o.isDirectionalLight) o.castShadow = false; });
  }
  let letztesBild = 0;

  function zeichnen() {
    frame = requestAnimationFrame(zeichnen);
    if (!sichtbar) return;
    tempoPruefen();
    const s = uhr.getElapsedTime();
    for (const z of zielObjekte) {
      if (z.art === 'fach') z.obj.material.emissiveIntensity = 0.35 + 0.35 * (0.5 + 0.5 * Math.sin(s * 4));
      if (z.art === 'pfeil') z.obj.position.y = z.basis + 0.12 * Math.sin(s * 3);
    }
    const t = s - startZeit;
    for (const a of animationen) a(t);
    fahren();
    steuerung.update();
    if (figurVorn) figurVorn.visible = blickModus === 'oben' || Math.hypot(figurVorn.position.x - kamera.position.x, figurVorn.position.z - kamera.position.z) > 1.1;
    if (figurVorn && !figurVorn.visible) figurVorn.userData.paket.visible = false;
    waendeAnpassen();
    deckungAnpassen(false);
    schilderOrdnen();
    spiegelZeichnen();
    renderer.render(scene, kamera);
  }

  function groesse() {
    const b = box.clientWidth;
    const h = vollbild || fuellen ? box.clientHeight || window.innerHeight : hoehe;
    if (!b || !h) return;
    // false: Größe nur intern setzen – per CSS füllt die Zeichenfläche immer genau den Kasten.
    // Sonst bleibt sie nach dem Vollbild breit und schiebt das Fenster zur Seite.
    renderer.setSize(b, h, false);
    kamera.aspect = b / h;
    kamera.updateProjectionMatrix();
  }

  // ---------------- Vollbild (echtes Vollbild, wo möglich – sonst über die ganze Seite)
  export async function vollbildAn() {
    vollbild = true;
    try {
      if (box.requestFullscreen) await box.requestFullscreen();
      else if (box.webkitRequestFullscreen) box.webkitRequestFullscreen();
    } catch { /* dann eben nur seitenfüllend */ }
    requestAnimationFrame(groesse);
  }

  async function vollbildAus() {
    vollbild = false;
    const aktiv = document.fullscreenElement || document.webkitFullscreenElement;
    if (aktiv) {
      try { await (document.exitFullscreen?.() ?? document.webkitExitFullscreen?.()); } catch { /* egal */ }
    }
    requestAnimationFrame(groesse);
  }

  function vollbildGeaendert() {
    // Esc im echten Vollbild beendet es – unseren Zustand mitziehen
    if (!(document.fullscreenElement || document.webkitFullscreenElement) && vollbild) {
      vollbild = false;
      requestAnimationFrame(groesse);
    }
  }

  function tasteVollbild(e) {
    if (vollbild && e.key === 'Escape') {
      e.stopImmediatePropagation(); // nicht gleichzeitig das Dialogfenster schließen
      vollbildAus();
    }
  }

  export function neuAusrichten() {
    kameraSetzen();
  }

  function nochmal() {
    startZeit = uhr.getElapsedTime();
  }

  function wandSetzen(m) {
    wandModus = m;
    merken('lager3d-waende', m);
  }
  function wegSetzen(m) {
    wegModus = m;
    merken('lager3d-weg', m);
  }

  let kein3d = $state(false);
  let wechselt = $state(false);

  onMount(() => {
    uhr = new THREE.Clock();
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      kein3d = true; // z. B. ältere Macs: Programmfenster ohne WebGL
      // Im eigenen Programmfenster: automatisch in Chrome/Edge bzw. den Browser wechseln (dort läuft 3D)
      const wechseln = () => window.pywebview?.api?.ohne_3d?.().then(() => (wechselt = true)).catch(() => {});
      if (window.pywebview?.api) wechseln();
      else window.addEventListener('pywebviewready', wechseln, { once: true });
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.NeutralToneMapping ?? THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    try { // Spiegelungen auf Metall und Glas; ältere Grafikkarten können das nicht – dann eben ohne
      const p = new THREE.PMREMGenerator(renderer);
      umgebung = p.fromScene(new RoomEnvironment(renderer), 0.04).texture;
      p.dispose();
    } catch { umgebung = null; }
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    box.appendChild(renderer.domElement);
    renderer.domElement.addEventListener('pointerdown', runter);
    renderer.domElement.addEventListener('pointerup', hoch);
    kamera = new THREE.PerspectiveCamera(45, 1, 0.05, 200);
    steuerung = new OrbitControls(kamera, renderer.domElement);
    steuerung.enableDamping = true;
    steuerung.maxPolarAngle = Math.PI / 2 - 0.05;
    steuerung.minDistance = 1;
    steuerung.maxDistance = 40;
    groesse();
    aufbauen();
    beobachter = new ResizeObserver(groesse);
    beobachter.observe(box);
    const io = new IntersectionObserver(([e]) => (sichtbar = e.isIntersecting));
    io.observe(box);
    frame = requestAnimationFrame(zeichnen);
    document.addEventListener('fullscreenchange', vollbildGeaendert);
    document.addEventListener('webkitfullscreenchange', vollbildGeaendert);
    window.addEventListener('keydown', tasteVollbild, true);
    window.addEventListener('resize', groesse);
    return () => {
      io.disconnect();
      document.removeEventListener('fullscreenchange', vollbildGeaendert);
      document.removeEventListener('webkitfullscreenchange', vollbildGeaendert);
      window.removeEventListener('keydown', tasteVollbild, true);
      window.removeEventListener('resize', groesse);
    };
  });

  // Bei geänderten Daten Szene neu aufbauen (kurz gebündelt, z. B. beim Ziehen im Lagerplan)
  let erstes = true;
  let neuTimer;
  let letzteKamera = '';
  $effect(() => {
    const schluessel = JSON.stringify([raum, regale, elemente, ziel, [...markierteIds], weg, wandModus, wegModus, ui.dunkel]);
    const kameraSchluessel = JSON.stringify([ziel, [...markierteIds], weg?.punkte?.length, wegModus]);
    if (erstes) { erstes = false; letzteKamera = kameraSchluessel; return; }
    if (!renderer) return;
    void schluessel;
    clearTimeout(neuTimer);
    neuTimer = setTimeout(() => {
      aufraeumen();
      const kameraNeu = kameraSchluessel !== letzteKamera;
      letzteKamera = kameraSchluessel;
      aufbauen(kameraNeu);
    }, 120);
  });

  onDestroy(() => {
    cancelAnimationFrame(frame);
    clearTimeout(neuTimer);
    beobachter?.disconnect();
    steuerung?.dispose();
    aufraeumen();
    if (spiegel) for (const b of spiegel) b.dispose();
    renderer?.dispose();
  });
</script>

{#if kein3d}
  <div class="kein3d">
    {#if wechselt}<b>Das Lager wird jetzt im Browser geöffnet – dort funktioniert die 3D-Ansicht.</b>{:else}
    <b>Die 3D-Ansicht ist in diesem Fenster nicht verfügbar.</b>{/if}
    <span>Dieses Gerät unterstützt hier kein WebGL. In Chrome, Edge oder Firefox funktioniert sie.</span>
    <a class="knopf klein" href={location.href} target="_blank" rel="noopener">Im Browser öffnen</a>
  </div>
{/if}
<div class="drei" class:vollbild class:fuellen class:aus={kein3d} bind:this={box} style:height={vollbild || fuellen ? null : hoehe + 'px'}>
  <div class="leiste oben">
    {#if weg}
      <div class="gruppe links" role="group" aria-label="Blick">
        <span>Blick</span>
        <button class:an={blickModus === 'oben'} onclick={() => blickSetzen('oben')}>Von oben</button>
        <button class:an={blickModus === 'augen'} onclick={() => blickSetzen('augen')}>Vom {weg.start?.computer ? 'Computer' : 'Eingang'}</button>
        {#if weg.start?.computer}<button class:an={blickModus === 'bildschirm'} onclick={() => blickModus !== 'bildschirm' && zumBildschirm()}>Bildschirm</button>{/if}
      </div>
    {/if}
    <button class="einzeln" onclick={() => (hilfe = !hilfe)} class:an={hilfe} aria-pressed={hilfe}>Bedienung</button>
    <button class="einzeln" onclick={neuAusrichten}>Ansicht zurücksetzen</button>
    <button class="einzeln" class:an={vollbild} onclick={() => (vollbild ? vollbildAus() : vollbildAn())}>{vollbild ? 'Vollbild beenden' : 'Vollbild'}</button>
  </div>
  {#if hilfe}
    <div class="hilfe">
      {#if blickModus === 'augen'}<span><b>Ziehen</b> umsehen</span><span>Regale vor dem Ziel sind durchsichtig</span>{:else}
      <span><b>Ziehen</b> drehen</span><span><b>Mausrad</b> oder zwei Finger: näher und weiter</span>
      <span><b>Rechte Maustaste</b> oder zwei Finger schieben: verschieben</span>{/if}<span><b>Regal anklicken</b> zeigt den Inhalt</span>
      {#if elemente.some((e) => e.typ === 'computer')}<span><b>Bildschirm am Computer anklicken</b>: hineinschauen, noch einmal: zurück</span>{/if}
    </div>
  {/if}
  <div class="leiste unten">
    {#if weg}
      <div class="gruppe" role="group" aria-label="Weg zum Fach">
        <span>Weg</span>
        {#each [['person', 'Person'], ['pfeile', 'Pfeile'], ['spuren', 'Fußspuren'], ['aus', 'Aus']] as [m, text]}
          <button class:an={wegModus === m} onclick={() => wegSetzen(m)}>{text}</button>
        {/each}
        {#if wegModus !== 'aus'}<button class="trenn" onclick={nochmal}>Nochmal</button>{/if}
      </div>
      {#if !weg.ok}<span class="hinweis">Kein freier Weg gefunden – Gang zu eng?</span>{/if}
    {/if}
    <div class="gruppe rechts" role="group" aria-label="Wände">
      <span>Wände</span>
      {#each [['auto', 'Automatisch'], ['durchsichtig', 'Durchsichtig'], ['niedrig', 'Niedrig']] as [m, text]}
        <button class:an={wandModus === m} onclick={() => wandSetzen(m)}>{text}</button>
      {/each}
    </div>
  </div>
  {#if auswahl}
    <aside class="inhalt" class:links={fensterLinks}>
      <header><b>{istStell(auswahl) ? `Stellfläche ${auswahl.name}` : auswahl.name}</b><span>{(auswahl.faecherliste ?? []).reduce((n, f) => n + f.stueck, 0)} Stück</span>
        <button onclick={() => zeigeRegal(null)} aria-label="Schließen">✕</button></header>
      {#each inhalt as { f, geraete } (f.id)}
        <section class:ziel={ziel && auswahl.id === ziel.regal_id && f.ebene === ziel.ebene && f.spalte === ziel.spalte}>
          <h5>{#if istStell(auswahl)}Auf dem Boden{:else}Fach {f.ebene}{/if}{auswahl.ebenen > 1 && f.ebene === auswahl.ebenen ? ' · oben drauf' : ''}<span>{f.stueck || 'leer'}</span></h5>
          {#each geraete.slice(0, 4) as g (g.id)}<p><i style="background:{g.konzern.farbe}"></i><span>{g.name}</span><em>{g.anzahl}</em></p>{/each}
          {#if geraete.length > 4}<details><summary>+ {geraete.length - 4} weitere</summary>{#each geraete.slice(4) as g (g.id)}<p><i style="background:{g.konzern.farbe}"></i><span>{g.name}</span><em>{g.anzahl}</em></p>{/each}</details>{/if}
        </section>
      {/each}
    </aside>
  {/if}
</div>

<style>
  .inhalt { position: absolute; top: 54px; right: 10px; bottom: 58px; width: 290px; max-width: 62%; overflow: auto; background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); font-size: 12.5px; z-index: 2; }
  .inhalt.links { right: auto; left: 10px; }
  .inhalt header { position: sticky; top: 0; display: flex; align-items: baseline; gap: 8px; padding: 10px 12px; background: var(--flaeche); border-bottom: 1px solid var(--linie); }
  .inhalt header b { font-size: 16px; } .inhalt header span { color: var(--grau); }
  .inhalt header button { margin-left: auto; border: 1px solid var(--linie); background: none; border-radius: var(--r-klein); padding: 2px 7px; cursor: pointer; }
  .inhalt section { padding: 8px 12px; border-bottom: 1px solid var(--linie); }
  .inhalt section.ziel { box-shadow: inset 3px 0 0 var(--rot); }
  .inhalt h5 { margin: 0 0 3px; font-size: 12px; color: var(--grau); font-weight: 600; display: flex; justify-content: space-between; }
  .inhalt p { margin: 2px 0; display: flex; gap: 7px; align-items: baseline; }
  .inhalt p i { width: 7px; height: 7px; border-radius: 50%; flex: none; }
  .inhalt p span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .inhalt p em { font-style: normal; font-weight: 600; }
  .inhalt summary { cursor: pointer; color: var(--grau); }
  .drei { position: relative; border-radius: var(--r); overflow: hidden; background: var(--hell); border: 1px solid var(--linie); }
  .drei { min-width: 0; width: 100%; }
  .drei :global(canvas) { display: block; touch-action: none; width: 100% !important; height: 100% !important; }
  .drei.vollbild { position: fixed; inset: 0; z-index: 500; border-radius: 0; border: 0; width: 100vw; height: 100vh !important; height: 100dvh !important; }
  .drei:fullscreen { width: 100vw; height: 100vh !important; border-radius: 0; }
  .vollbild .gruppe button, .vollbild .einzeln { font-size: 16px; padding: 10px 14px; }
  .leiste { position: absolute; left: 10px; right: 10px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap; pointer-events: none; }
  .leiste > * { pointer-events: auto; }
  .oben { top: 10px; justify-content: flex-end; }
  .unten { bottom: 10px; }
  .gruppe.rechts { margin-left: auto; }
  .gruppe.links { margin-right: auto; }
  .gruppe {
    display: inline-flex; align-items: center; gap: 2px; background: color-mix(in srgb, var(--flaeche) 92%, transparent);
    border: 1px solid var(--linie); border-radius: var(--r); padding: 3px;
  }
  .gruppe span { font-size: 12px; font-weight: 600; color: var(--grau); padding: 0 6px 0 6px; text-transform: uppercase; letter-spacing: .05em; }
  .gruppe button, .einzeln {
    border: 0; background: none; padding: 6px 10px; border-radius: var(--r-klein); font-size: 13px; font-weight: 600; cursor: pointer;
  }
  .gruppe button:hover { background: var(--hell); }
  .gruppe button.an { background: var(--dunkel); color: var(--auf-dunkel); }
  .gruppe button.trenn { border-left: 1px solid var(--linie); border-radius: 0; margin-left: 3px; }
  .einzeln { background: color-mix(in srgb, var(--flaeche) 92%, transparent); border: 1px solid var(--linie); padding: 8px 12px; }
  .einzeln:hover { border-color: var(--grau); }
  .einzeln.an { background: var(--dunkel); color: var(--auf-dunkel); border-color: var(--dunkel); }
  .drei.fuellen { height: 100%; border: 0; border-radius: 0; }
  .hinweis { background: var(--gelb-hell); color: var(--gelb-text); font-size: 13px; font-weight: 600; padding: 6px 10px; border-radius: var(--r); }
  .hilfe {
    position: absolute; right: 10px; top: 54px; z-index: 3; display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--grau);
    background: var(--flaeche); border: 1px solid var(--linie); border-radius: var(--r); padding: 10px 14px;
  }
  .hilfe b { color: var(--text); font-weight: 600; }
  .aus { display: none; }
  .kein3d { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 18px; border: 1px dashed var(--linie); border-radius: var(--r); color: var(--grau); }
  .kein3d b { color: var(--text); }
</style>
