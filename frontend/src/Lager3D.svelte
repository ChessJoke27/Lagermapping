<script>
  // 3D-Ansicht des Lagerraums.
  // - Das gesuchte Fach leuchtet rot, über dem Regal schwebt ein Pfeil.
  // - Wände: „Automatisch“ blendet die Wand aus, durch die man schaut; alternativ durchsichtig oder niedrig.
  // - Optional ein Weg vom Eingang zum Fach: laufende Pfeile, Fußspuren oder eine Person, die das Paket holt.
  // Maße kommen in cm aus der Datenbank, intern wird in Metern gerechnet.
  import { onMount, onDestroy } from 'svelte';
  import * as THREE from 'three';
  import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
  import { ui } from './zustand.svelte.js';
  import { obenDrauf, innenFaecher } from './fachlage.js';
  import { TYPEN, istWand, wandPunkt, wandLaenge, scharnierAmAnfang, schwenkRichtung } from './elementtypen.js';

  let {
    raum,              // { breite, tiefe } in cm
    regale,            // Liste der Regale
    elemente = [],     // Türen, Fenster, Hindernisse
    ziel = null,       // { regal_id, ebene, spalte } – das rot markierte Fach
    markiert = null,   // regal_id oder Liste von regal_ids – hervorheben (Lagerplan)
    weg = null,        // Ergebnis von wegPlanen() – Weg vom Eingang zum Fach
    hoehe = 420,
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

  const CM = 0.01;
  const FARBE_REGAL = 0x9a9aa3;
  const FARBE_BRETT = 0xcfcfd4;
  const FARBE_MARKIERT = 0x3f3f46;
  const ROT = 0xdc2626;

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

  function schild(text, farbe = '#1e293b', groesse = 0.5) {
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    ctx.font = 'bold 96px system-ui, sans-serif';
    const b = Math.ceil(ctx.measureText(text).width) + 60;
    c.width = b; c.height = 140;
    ctx.font = 'bold 96px system-ui, sans-serif';
    ctx.fillStyle = farbe;
    ctx.beginPath(); ctx.roundRect(0, 0, b, 140, 28); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, b / 2, 74);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
    s.scale.set(groesse * (b / 140), groesse, 1);
    s.renderOrder = 10;
    return s;
  }

  // ------------------------------------------------------------ Regale

  function regalBauen(r, istZiel, istMarkiert) {
    const g = new THREE.Group();
    const w = r.breite * CM, t = r.tiefe * CM, h = r.hoehe * CM;
    const hervor = istZiel || istMarkiert;
    const matPfosten = new THREE.MeshStandardMaterial({ color: hervor ? FARBE_MARKIERT : FARBE_REGAL, roughness: .7 });
    const matBrett = new THREE.MeshStandardMaterial({
      color: hervor ? 0x64748b : FARBE_BRETT, roughness: .8,
      transparent: !!ziel && !istZiel, opacity: ziel && !istZiel ? .55 : 1,
    });
    const p = 0.04;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(p, h, p), matPfosten);
      m.position.set(sx * (w / 2 - p / 2), h / 2, sz * (t / 2 - p / 2));
      g.add(m);
    }
    // Fächer 1 … n-1 im Regal, Fach n oben auf dem Regal (oberstes Brett = Dach)
    const innen = innenFaecher(r);
    for (let e = 0; e <= innen; e++) {
      const y = e === 0 ? 0.06 : (h / innen) * e;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.025, t), matBrett);
      m.position.set(0, y, 0);
      g.add(m);
    }
    for (let s = 1; s < r.faecher; s++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.015, h, t * 0.95), matBrett);
      m.position.set(-w / 2 + (w / r.faecher) * s, h / 2, 0);
      g.add(m);
    }
    // Rückwand nur bei Regalen, die von einer Seite bestückt werden
    if (r.zugang !== 'beidseitig') {
      const rueck = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.01),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, transparent: true, opacity: ziel && !istZiel ? .3 : .7 }));
      rueck.position.set(0, h / 2, -t / 2);
      g.add(rueck);
    }

    if (istZiel && ziel) {
      const fw = w / r.faecher, fh = h / innen;
      const oben = obenDrauf(r, ziel.ebene);
      const hoch = oben ? Math.min(0.45, fh * 0.8) : fh * 0.82;
      const fach = new THREE.Mesh(
        new THREE.BoxGeometry(fw * 0.9, hoch, t * 0.9),
        new THREE.MeshStandardMaterial({ color: ROT, emissive: ROT, emissiveIntensity: .5, transparent: true, opacity: .85 }),
      );
      fach.position.set(-w / 2 + fw * (ziel.spalte - 0.5), oben ? h + hoch / 2 + 0.02 : fh * (ziel.ebene - 1) + fh / 2 + 0.02, 0.02);
      g.add(fach);
      const kante = new THREE.LineSegments(new THREE.EdgesGeometry(fach.geometry), new THREE.LineBasicMaterial({ color: 0x7f1d1d }));
      kante.position.copy(fach.position);
      g.add(kante);
      zielObjekte.push({ art: 'fach', obj: fach });
    }

    g.position.copy(mitte(r));
    g.rotation.y = (-Number(r.drehung) * Math.PI) / 180;

    const name = schild(r.name, istZiel ? '#dc2626' : hervor ? '#1e293b' : '#64748b', istZiel ? 0.45 : 0.32);
    name.position.set(g.position.x, h + (istZiel ? 0.95 : 0.3), g.position.z);
    scene.add(name);

    if (istZiel) {
      const pfeil = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.38, 24),
        new THREE.MeshStandardMaterial({ color: ROT, emissive: ROT, emissiveIntensity: .4 }));
      pfeil.rotation.x = Math.PI;
      pfeil.position.set(g.position.x, h + 0.45, g.position.z);
      scene.add(pfeil);
      zielObjekte.push({ art: 'pfeil', obj: pfeil, basis: h + 0.45 });
    }
    scene.add(g);
  }

  // ------------------------------------------------------------ Raum & Wände

  function raumBauen() {
    const bw = raum.breite * CM, bt = raum.tiefe * CM;
    const boden = new THREE.Mesh(new THREE.PlaneGeometry(bw, bt), new THREE.MeshStandardMaterial({ color: ui.dunkel ? 0x1d1d22 : 0xf8f8f9, roughness: 1 }));
    boden.rotation.x = -Math.PI / 2;
    boden.position.set(bw / 2, 0, bt / 2);
    scene.add(boden);
    const punkte = [];
    for (let x = 1; x < bw; x++) punkte.push(x, 0.002, 0, x, 0.002, bt);
    for (let z = 1; z < bt; z++) punkte.push(0, 0.002, z, bw, 0.002, z);
    const rasterGeo = new THREE.BufferGeometry();
    rasterGeo.setAttribute('position', new THREE.Float32BufferAttribute(punkte, 3));
    scene.add(new THREE.LineSegments(rasterGeo, new THREE.LineBasicMaterial({ color: ui.dunkel ? 0x2c2c33 : 0xe6e6ea })));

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
        color: wandModus === 'niedrig' ? 0x52525b : (ui.dunkel ? 0x34343c : 0xe2e2e6), roughness: .95, transparent: true,
        opacity: wandModus === 'niedrig' ? .35 : wandModus === 'durchsichtig' ? .18 : 1,
        depthWrite: wandModus === 'auto', side: THREE.DoubleSide,
      });
      const kantenMat = new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: wandModus === 'auto' ? 1 : .5 });
      const gruppe = new THREE.Group();
      for (const [u1, u2, y1, y2] of stuecke) {
        if (u2 - u1 < 0.005 || y2 - y1 < 0.005) continue;
        const [x, z] = wandPunkt(wand, (u1 + u2) / 2, -dicke / 2, bw, bt);
        const geo = new THREE.BoxGeometry(quer ? dicke : u2 - u1, y2 - y1, quer ? u2 - u1 : dicke);
        const m = new THREE.Mesh(geo, mat);
        m.position.set(x, (y1 + y2) / 2, z);
        gruppe.add(m);
        const k = new THREE.LineSegments(new THREE.EdgesGeometry(geo), kantenMat);
        k.position.copy(m.position);
        gruppe.add(k);
      }
      scene.add(gruppe);
      waende.push({ gruppe, mat, kantenMat, ...lagen[wand] });
    }

    if (!elemente.some((e) => e.typ === 'tuer')) {
      const vorne = schild('vorne', '#94a3b8', 0.28);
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
        const mat = new THREE.MeshStandardMaterial({ color: farbe });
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
          new THREE.MeshStandardMaterial({ color: 0x5eead4, transparent: true, opacity: .55 }));
        blatt.position.set((hx + ex) / 2, th * 0.97 / 2, (hz + ez) / 2);
        blatt.rotation.y = -Math.atan2(ez - hz, ex - hx);
        scene.add(blatt);
        const blattKante = new THREE.LineSegments(new THREE.EdgesGeometry(blatt.geometry), new THREE.LineBasicMaterial({ color: farbe }));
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
        scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(bogenPunkte), new THREE.LineBasicMaterial({ color: farbe })));
        const [fx, fz] = p(a + b / 2, Math.min(b, 1) / 2);
        const flaeche = new THREE.Mesh(new THREE.PlaneGeometry(quer ? Math.min(b, 1) : b, quer ? b : Math.min(b, 1)),
          new THREE.MeshStandardMaterial({ color: 0x99f6e4, transparent: true, opacity: .55 }));
        flaeche.rotation.x = -Math.PI / 2;
        flaeche.position.set(fx, 0.004, fz);
        scene.add(flaeche);
      } else {
        const unten = 0.9, h = (e.hoehe || 120) * CM;
        const [gx, gz] = p(a + b / 2, -0.05);
        const glas = new THREE.Mesh(new THREE.BoxGeometry(quer ? 0.02 : b, h, quer ? b : 0.02),
          new THREE.MeshStandardMaterial({ color: 0x7dd3fc, transparent: true, opacity: .45 }));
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
    const mat = new THREE.MeshStandardMaterial({ color: farbe, roughness: .8, transparent: true, opacity: .8 });
    if (e.typ === 'werkbank' || e.typ === 'tisch') {
      const platte = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, t), mat);
      platte.position.y = h - 0.025;
      g.add(platte);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const bein = new THREE.Mesh(new THREE.BoxGeometry(0.05, h - 0.05, 0.05), mat);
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
        e.typ === 'saeule' ? new THREE.MeshStandardMaterial({ color: farbe, roughness: .9 }) : mat);
      block.position.y = h / 2;
      g.add(block);
      const kanten = new THREE.LineSegments(new THREE.EdgesGeometry(block.geometry), new THREE.LineBasicMaterial({ color: 0x1e293b }));
      kanten.position.copy(block.position);
      g.add(kanten);
    }
    g.position.copy(mitte(e));
    g.rotation.y = (-Number(e.drehung) * Math.PI) / 180;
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
    const mat = new THREE.MeshBasicMaterial({ color: 0xea580c, transparent: true, opacity: deckkraft, depthWrite: false });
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
          hilf.position.set(pos.x, 0.012, pos.z);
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
      const mat = new THREE.MeshBasicMaterial({ color: 0x1e293b, transparent: true, opacity: 0, depthWrite: false });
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
    const haut = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: .8 });
    const hemd = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: .7 });
    const hose = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: .8 });
    const glied = (breite, laenge, mat) => {
      const pivot = new THREE.Group();
      const m = new THREE.Mesh(new THREE.BoxGeometry(breite, laenge, breite), mat);
      m.position.y = -laenge / 2;
      pivot.add(m);
      return pivot;
    };
    const beinL = glied(0.13, 0.85, hose), beinR = glied(0.13, 0.85, hose);
    beinL.position.set(-0.09, 0.88, 0); beinR.position.set(0.09, 0.88, 0);
    const rumpf = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.6, 0.22), hemd);
    rumpf.position.y = 1.18;
    const kopf = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 16), haut);
    kopf.position.y = 1.62;
    const armL = glied(0.09, 0.62, hemd), armR = glied(0.09, 0.62, hemd);
    armL.position.set(-0.25, 1.45, 0); armR.position.set(0.25, 1.45, 0);
    p.add(beinL, beinR, rumpf, kopf, armL, armR);
    const paket = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.22),
      new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: .9 }));
    paket.visible = false;
    scene.add(p, paket);
    return { p, beinL, beinR, armL, armR, paket };
  }

  function wegBauen() {
    if (!weg || !weg.punkte?.length || wegModus === 'aus') return;
    const bahn = pfad(weg.punkte);
    // Ziel-Markierung am Standpunkt
    const ende = bahn.punkte.at(-1);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.3, 40),
      new THREE.MeshBasicMaterial({ color: ROT, transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(ende.x, 0.013, ende.z);
    scene.add(ring);
    animationen.push((t) => { const s = 1 + 0.25 * Math.sin(t * 4); ring.scale.set(s, s, s); });

    if (wegModus === 'pfeile') pfeileBauen(bahn);
    if (wegModus === 'spuren') spurenBauen(bahn);
    if (wegModus !== 'person') return;

    pfeileBauen(bahn, 0.35, false);
    const figur = personBauen();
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

  function kameraSetzen() {
    const bw = raum.breite * CM, bt = raum.tiefe * CM;
    const zielRegal = regale.find((r) => r.id === (ziel?.regal_id ?? (markierteIds.size === 1 ? [...markierteIds][0] : null)));
    if (zielRegal && weg?.punkte?.length && wegModus !== 'aus') {
      // Ganzen Weg und Regal ins Bild holen – von hinter dem Standpunkt aus
      const pts = weg.punkte.map(([x, y]) => new THREE.Vector3(x * CM, 0, y * CM));
      const kasten = new THREE.Box3().setFromPoints([...pts, mitte(zielRegal)]);
      const c = kasten.getCenter(new THREE.Vector3());
      const groesse = kasten.getSize(new THREE.Vector3());
      const s = Math.max(groesse.x, groesse.z, 3);
      const v = new THREE.Vector3(-weg.blick[0], 0, -weg.blick[1]);
      kamera.position.set(c.x + v.x * s * 0.95, s * 0.95 + 2.4, c.z + v.z * s * 0.95);
      steuerung.target.set(c.x, 0.4, c.z);
    } else if (zielRegal) {
      const m = mitte(zielRegal);
      const v = vorderseite(zielRegal);
      const abstand = Math.max(4, zielRegal.breite * CM * 2);
      const blick = new THREE.Vector3(m.x, zielRegal.hoehe * CM * 0.6, m.z);
      kamera.position.set(m.x + v.x * abstand + v.z * 1.4, zielRegal.hoehe * CM + 2.2, m.z + v.z * abstand - v.x * 1.4);
      steuerung.target.copy(blick);
    } else {
      kamera.position.set(bw / 2, Math.max(bw, bt) * 0.9, bt + Math.max(bw, bt) * 0.55);
      steuerung.target.set(bw / 2, 0, bt / 2);
    }
    steuerung.update();
  }

  // ------------------------------------------------------------ Aufbau & Schleife

  function aufbauen(kameraNeu = true) {
    zielObjekte = [];
    animationen = [];
    scene = new THREE.Scene();
    scene.background = new THREE.Color(ui.dunkel ? 0x121215 : 0xefeff1);
    scene.add(new THREE.HemisphereLight(0xffffff, ui.dunkel ? 0x3f3f46 : 0x9ca3af, ui.dunkel ? 1.25 : 1.6));
    const sonne = new THREE.DirectionalLight(0xffffff, 1.4);
    sonne.position.set(3, 8, 6);
    scene.add(sonne);
    raumBauen();
    for (const r of regale) regalBauen(r, ziel?.regal_id === r.id, markierteIds.has(r.id));
    for (const e of elemente) elementBauen(e);
    wegBauen();
    if (kameraNeu) kameraSetzen();
    startZeit = uhr.getElapsedTime();
  }

  function aufraeumen() {
    scene?.traverse((o) => {
      o.geometry?.dispose();
      if (o.material) {
        o.material.map?.dispose();
        o.material.dispose();
      }
    });
  }

  function zeichnen() {
    frame = requestAnimationFrame(zeichnen);
    if (!sichtbar) return;
    const s = uhr.getElapsedTime();
    for (const z of zielObjekte) {
      if (z.art === 'fach') z.obj.material.emissiveIntensity = 0.35 + 0.35 * (0.5 + 0.5 * Math.sin(s * 4));
      if (z.art === 'pfeil') z.obj.position.y = z.basis + 0.12 * Math.sin(s * 3);
    }
    const t = s - startZeit;
    for (const a of animationen) a(t);
    steuerung.update();
    waendeAnpassen();
    renderer.render(scene, kamera);
  }

  function groesse() {
    const b = box.clientWidth;
    const h = vollbild ? box.clientHeight || window.innerHeight : hoehe;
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
    box.appendChild(renderer.domElement);
    kamera = new THREE.PerspectiveCamera(45, 1, 0.05, 200);
    steuerung = new OrbitControls(kamera, renderer.domElement);
    steuerung.enableDamping = true;
    steuerung.maxPolarAngle = Math.PI / 2 - 0.05;
    steuerung.minDistance = 1;
    steuerung.maxDistance = 40;
    aufbauen();
    groesse();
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
<div class="drei" class:vollbild class:aus={kein3d} bind:this={box} style="height: {vollbild ? '100%' : hoehe + 'px'}">
  <div class="leiste oben">
    <div class="gruppe" role="group" aria-label="Wände">
      <span>Wände</span>
      {#each [['auto', 'Automatisch'], ['durchsichtig', 'Durchsichtig'], ['niedrig', 'Niedrig']] as [m, text]}
        <button class:an={wandModus === m} onclick={() => wandSetzen(m)}>{text}</button>
      {/each}
    </div>
    <div class="rechts">
      <button class="einzeln" onclick={neuAusrichten}>Ansicht zurücksetzen</button>
      {#if vollbild}
        <button class="einzeln stark" onclick={vollbildAus}>✕ Vollbild beenden</button>
      {:else}
        <button class="einzeln stark" onclick={vollbildAn}>⛶ Vollbild</button>
      {/if}
    </div>
  </div>
  {#if weg}
    <div class="leiste unten">
      <div class="gruppe" role="group" aria-label="Weg zum Fach">
        <span>Weg</span>
        {#each [['person', 'Person'], ['pfeile', 'Pfeile'], ['spuren', 'Fußspuren'], ['aus', 'Aus']] as [m, text]}
          <button class:an={wegModus === m} onclick={() => wegSetzen(m)}>{text}</button>
        {/each}
      </div>
      {#if wegModus !== 'aus'}<button class="einzeln" onclick={nochmal}>↻ Nochmal</button>{/if}
      {#if !weg.ok}<span class="hinweis">Kein freier Weg gefunden – Gang zu eng?</span>{/if}
    </div>
  {/if}
  <div class="hilfe">Ziehen = drehen · Mausrad / zwei Finger = zoomen · Rechte Maustaste / zwei Finger schieben = verschieben</div>
</div>

<style>
  .drei { position: relative; border-radius: var(--r); overflow: hidden; background: var(--hell); border: 1px solid var(--linie); }
  .drei { min-width: 0; width: 100%; }
  .drei :global(canvas) { display: block; touch-action: none; width: 100% !important; height: 100% !important; }
  .drei.vollbild { position: fixed; inset: 0; z-index: 500; border-radius: 0; border: 0; width: 100vw; height: 100vh !important; height: 100dvh !important; }
  .drei:fullscreen { width: 100vw; height: 100vh !important; border-radius: 0; }
  .vollbild .gruppe button, .vollbild .einzeln { font-size: 16px; padding: 10px 14px; }
  .rechts { display: flex; gap: 8px; }
  .einzeln.stark { background: var(--dunkel); color: var(--auf-dunkel); border-color: var(--dunkel); }
  .einzeln.stark:hover { background: var(--dunkel-hover); }
  .leiste { position: absolute; left: 10px; right: 10px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap; pointer-events: none; }
  .leiste > * { pointer-events: auto; }
  .oben { top: 10px; justify-content: space-between; }
  .unten { bottom: 34px; }
  .gruppe {
    display: inline-flex; align-items: center; gap: 2px; background: color-mix(in srgb, var(--flaeche) 92%, transparent);
    border: 1px solid var(--linie); border-radius: var(--r); padding: 3px; box-shadow: 0 2px 8px rgb(0 0 0 / .06);
  }
  .gruppe span { font-size: 12px; font-weight: 600; color: var(--grau); padding: 0 6px 0 6px; text-transform: uppercase; letter-spacing: .05em; }
  .gruppe button, .einzeln {
    border: 0; background: none; padding: 6px 10px; border-radius: var(--r-klein); font-size: 13px; font-weight: 600; cursor: pointer;
  }
  .gruppe button:hover { background: var(--hell); }
  .gruppe button.an { background: var(--dunkel); color: var(--auf-dunkel); }
  .einzeln { background: color-mix(in srgb, var(--flaeche) 92%, transparent); border: 1px solid var(--linie); padding: 8px 12px; box-shadow: 0 2px 8px rgb(0 0 0 / .06); }
  .einzeln:hover { border-color: var(--grau); }
  .hinweis { background: var(--gelb-hell); color: var(--gelb-text); font-size: 13px; font-weight: 600; padding: 6px 10px; border-radius: var(--r); }
  .hilfe {
    position: absolute; left: 10px; bottom: 8px; font-size: 12px; color: var(--grau);
    background: color-mix(in srgb, var(--flaeche) 92%, transparent); padding: 3px 8px; border-radius: var(--r-klein); pointer-events: none;
  }
  .aus { display: none; }
  .kein3d { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 18px; border: 1px dashed var(--linie); border-radius: var(--r); color: var(--grau); }
  .kein3d b { color: var(--text); }
</style>
