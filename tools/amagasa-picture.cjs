// Paints the picture that is seen through the portal to Amagasa Street, and writes it to static/pictures/amagasa.jpg.
//
//   node tools/amagasa-picture.cjs            writes the picture
//   node tools/amagasa-picture.cjs out.jpg    writes it somewhere else, to look at
//
// It is this site's own idea of that place and not a picture taken of it (the owner, 19 December 2026): a narrow street
// at night, neon, Japanese signs, purple light, a wet road. There is NO RAIN in it, on purpose: rain in a still picture
// hangs in the air, and the portal is to draw its own, falling. Because it is painted here, the site it is of can change
// without this having to.
//
// It is drawn as the other portal pictures were taken, so that it sits rightly behind its arch (PORTAL_VIEW in
// src/60-portal.js): 896 by 672, looking level from eye height, 86 degrees from top to bottom. Everything in it is put in
// place in metres and brought to the picture by `P`, so the street narrows as a street does; and the road's reflections
// are the same street drawn upside down under the road and smeared, which is what a wet road shows.
//
// The signs' words are written with a font from this machine, in a browser (the tests' Chromium), and are in the picture
// from then on: a visitor's device needs no Japanese font. Run it where one is installed (here, Noto Sans CJK JP), and
// look at the picture afterwards: a sign of empty boxes means there was none.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

function paint() {
  const W = 896, H = 672, canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
  const CX = W / 2, CY = H / 2, F = CY / Math.tan(43 * Math.PI / 180), EYE = 1.7, HALF = 3.3, TAU = Math.PI * 2;
  let seed = 20261219; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = (list) => list[Math.floor(rnd() * list.length)];
  const FONT = '"Noto Sans CJK JP", "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif';
  const NEON = ['#ff3fa4', '#35e0ff', '#b06bff', '#ff5fd2', '#ffb347', '#ff4a4a', '#4dffa6', '#f4f0ff', '#7a8cff'];
  // What the signs say: umbrellas (the street's name means one), noodles, a bar, a chemist, karaoke, a coffee shop,
  // computers, repairs, a hotel, mah-jong, grilled chicken, a bar, open all night, a tavern, a bath-house, books.
  const WORDS = ['雨傘', 'ラーメン', '酒場', '薬', 'カラオケ', '喫茶', '電脳', '修理', 'ホテル', '麻雀', '焼鳥', 'バー', '24時間', '居酒屋', '銭湯', '古本'];
  const mixHex = (a, b, t) => { const n = (h, i) => parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16); return 'rgb(' + [0, 1, 2].map((i) => Math.round(n(a, i) + (n(b, i) - n(a, i)) * t)).join(',') + ')'; };
  const HAZE = '#6a2f8f';                                   // what distance turns everything towards
  const far = (z) => Math.min(1, Math.max(0, (z - 6) / 70)) ** 0.8;

  // The street, laid out once and drawn twice (the right way up, and upside down for the road to reflect).
  const buildings = [], signs = [];
  for (const side of [-1, 1]) {
    for (let z = 1.2; z < 95;) {
      const length = 4.5 + rnd() * 5, storeys = 4 + Math.floor(rnd() * 8), tone = 0.5 + rnd() * 0.5, b = { side, z0: z, z1: z + length, storeys, tone, windows: [], shop: null };
      for (let s = 1; s <= storeys; s++) for (let n = 0, count = Math.floor(length / 1.5); n < count; n++) if (rnd() < 0.34) b.windows.push({ s, n, count, colour: pick(['#ffd27a', '#ffd27a', '#8fd8ff', '#ff8fd0', '#c9a6ff', '#fff2d0']), lit: 0.35 + rnd() * 0.65 });
      b.shop = { kind: pick(['window', 'window', 'shutter', 'vending', 'noren', 'window', 'shutter', 'noren']), colour: pick(['#bfeaff', '#ff8fcf', '#ffc060', '#a98cff', '#7dffcf']), bars: 2 + Math.floor(rnd() * 4), seed: 1 + Math.floor(rnd() * 1e6), pipe: rnd() };
      buildings.push(b); z += length + (rnd() < 0.2 ? 0.9 : 0.05);                        // now and then an alley between two
    }
    for (let z = 3.2 + rnd() * 2, k = side < 0 ? 0 : 7; z < 70; z += 2.2 + rnd() * 3.4, k++) {
      const tall = 1.6 + rnd() * 3.2, y0 = 3.1 + rnd() * 4.2;
      signs.push({ side, z, y0, y1: y0 + tall, wide: 0.75 + rnd() * 0.4, colour: NEON[(k * 3 + (side < 0 ? 0 : 4)) % NEON.length], word: WORDS[k % WORDS.length], panel: rnd() < 0.38 && NEON[(k * 3 + (side < 0 ? 0 : 4)) % NEON.length] !== '#f4f0ff' });      // a white one is a line of light and never a whole lit panel, which would outshine the street
    }
  }
  signs.sort((a, b) => b.z - a.z);
  const lanterns = []; for (let z = 5.5; z < 22; z += 1.5) lanterns.push(z);
  const ARCH = { z: 15, y0: 4.7, y1: 5.9, half: 3.0, word: '雨傘通り' };                     // over the street: "Umbrella Street", which is what Amagasa-dori means
  const walkers = [{ x: -0.85, z: 7.2, tall: 1.7, rim: '#35e0ff' }, { x: 1.2, z: 19, tall: 1.62, rim: '#ff5fd2' }];
  // One sign stutters in the portal (`where` in src/60-portal.js): the nearest that says this. Where it comes out in the
  // picture is handed back with it, so that the portal can be told.
  const STUTTERS = 'ホテル'; let stutter = null;

  // One way up or the other, onto `g`. Upside down, the signs have no words: they are going to be smeared in any case.
  function street(g, flip, part) {
    const P = (x, y, z) => [CX + F * x / z, CY - F * ((flip ? -y : y) - EYE) / z];
    const quad = (pts, fill) => { g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); g.fillStyle = fill; g.fill(); };
    const onWall = (side, z0, z1, y0, y1) => [P(side * HALF, y0, z0), P(side * HALF, y0, z1), P(side * HALF, y1, z1), P(side * HALF, y1, z0)];
    const glow = (x, y, r, colour, strength) => { const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, colour); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = strength; g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); };

    if (part === 'back') {
    // The sky, what there is of it between the roofs, and the towers at the street's end.
    const sky = g.createLinearGradient(0, 0, 0, CY); sky.addColorStop(0, '#120726'); sky.addColorStop(0.7, '#3a1560'); sky.addColorStop(1, '#8a3d9c');
    g.fillStyle = flip ? '#07050f' : sky; g.fillRect(0, 0, W, H);
    if (!flip) g.fillStyle = sky, g.fillRect(0, 0, W, CY);
    const keep = seed; seed = 4242;
    for (let n = 0; n < 9; n++) {
      const x = (rnd() - 0.5) * 60, wide = 5 + rnd() * 9, tall = 30 + rnd() * 75, z = 130 + rnd() * 60;
      quad([P(x, 0, z), P(x + wide, 0, z), P(x + wide, tall, z), P(x, tall, z)], mixHex('#1c0d38', HAZE, 0.55));
      for (let w = 0; w < 26; w++) { const [px, py] = P(x + rnd() * wide, rnd() * tall, z); g.fillStyle = pick(['#ffd9a0', '#ffb0e0', '#a8e6ff']); g.globalAlpha = 0.5; g.fillRect(px, py, 1.3, 1.3); g.globalAlpha = 1; }
    }
    seed = keep;

    // The two walls, a building at a time from the far end, each with its windows and what is on its ground floor.
    for (const b of [...buildings].sort((a, c) => c.z0 - a.z0)) {
      const top = 3.4 + b.storeys * 3.1, mid = (b.z0 + b.z1) / 2, base = mixHex(mixHex('#0d0a1c', '#241640', b.tone), HAZE, far(mid) * 0.8);
      quad(onWall(b.side, b.z0, b.z1, -0.05, top), base);
      quad([P(b.side * HALF, top, b.z0), P(b.side * HALF, top, b.z1), P(b.side * (HALF + 8), top, b.z1), P(b.side * (HALF + 8), top, b.z0)], mixHex('#06040d', HAZE, far(mid) * 0.7));      // its roof, where that is seen
      g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = Math.max(0.5, 3 / b.z0); g.beginPath(); g.moveTo(...P(b.side * HALF, 0, b.z0)); g.lineTo(...P(b.side * HALF, top, b.z0)); g.stroke();
      for (const w of b.windows) {
        const z0 = b.z0 + (w.n + 0.2) * (b.z1 - b.z0) / w.count, z1 = z0 + 0.6 * (b.z1 - b.z0) / w.count, y0 = 3.4 + (w.s - 1) * 3.1 + 0.9;
        g.globalAlpha = w.lit * (1 - far(mid) * 0.6); quad(onWall(b.side, z0, z1, y0, y0 + 1.5), w.colour); g.globalAlpha = 1;
      }
      // The ground floor: a lit shop window with things on its shelves, a shutter pulled down, a row of drinks machines,
      // or a doorway with a cloth hung across the top of it. Each has its own little run of chances, so that the street
      // is the same both ways up.
      const sh = b.shop, z0 = b.z0 + 0.4, z1 = b.z1 - 0.4, dim = 1 - far(mid) * 0.55, keepB = seed; seed = sh.seed;
      const line = (za, ya, zb, yb, colour, wide) => { g.strokeStyle = colour; g.lineWidth = wide; g.beginPath(); g.moveTo(...P(b.side * HALF, ya, za)); g.lineTo(...P(b.side * HALF, yb, zb)); g.stroke(); };
      g.globalAlpha = dim;
      if (sh.kind === 'window') {
        const pts = onWall(b.side, z0, z1, 0.7, 2.6), lit = g.createLinearGradient(...P(b.side * HALF, 2.6, z0), ...P(b.side * HALF, 0.7, z0)); lit.addColorStop(0, mixHex(sh.colour, '#1a0c30', 0.25)); lit.addColorStop(1, mixHex(sh.colour, '#1a0c30', 0.7));
        quad(pts, lit);
        for (const y of [0.85, 1.4, 1.95]) for (let z = z0 + 0.15; z < z1 - 0.3; z += 0.34) if (rnd() < 0.8) { const tall = 0.18 + rnd() * 0.26; g.globalAlpha = dim * 0.85; quad(onWall(b.side, z, z + 0.24, y, y + tall), pick(NEON)); }
        g.globalAlpha = dim;
        for (const y of [0.85, 1.4, 1.95]) line(z0, y, z1, y, 'rgba(10,6,20,0.7)', Math.max(0.5, 3 / mid));
        for (let n = 0; n <= sh.bars; n++) { const z = z0 + n * (z1 - z0) / sh.bars; line(z, 0.7, z, 2.6, 'rgba(10,6,20,0.9)', Math.max(0.6, 7 / z)); }
        const [mx, my] = P(b.side * HALF, 1.6, mid); glow(mx, my, 700 / mid + 24, sh.colour, 0.14);
      } else if (sh.kind === 'shutter') {
        quad(onWall(b.side, z0, z1, 0.05, 2.7), mixHex('#2a2140', HAZE, far(mid) * 0.7));
        for (let y = 0.2; y < 2.7; y += 0.17) line(z0, y, z1, y, 'rgba(0,0,0,0.3)', Math.max(0.4, 2.4 / mid));
        if (rnd() < 0.7) { const z = z0 + rnd() * (z1 - z0 - 0.8); quad(onWall(b.side, z, z + 0.55, 1.1, 1.9), mixHex(pick(NEON), '#2a2140', 0.45)); }      // a bill stuck on it
      } else if (sh.kind === 'vending') {
        for (let z = z0 + 0.2; z < z1 - 1.0 && z < z0 + 4; z += 1.08) {
          const body = pick(['#e6f2ff', '#ff5d5d', '#62c8ff', '#f4f0ff']);
          quad(onWall(b.side, z, z + 0.95, 0.08, 1.92), body); quad(onWall(b.side, z + 0.08, z + 0.87, 0.95, 1.8), '#fdfdff');
          for (const y of [1.05, 1.3, 1.55]) for (let k = 0; k < 6; k++) quad(onWall(b.side, z + 0.13 + k * 0.125, z + 0.21 + k * 0.125, y, y + 0.17), pick(['#ff4a6a', '#2f7bff', '#27c08a', '#ffb347', '#8a4dff']));
          const [mx, my] = P(b.side * HALF, 1.2, z + 0.5); glow(mx, my, 520 / z + 20, '#cfe8ff', 0.2);
        }
      } else {
        const zc = mid, door = onWall(b.side, zc - 0.85, zc + 0.85, 0, 2.2), warm = g.createLinearGradient(...P(b.side * HALF, 2.2, zc), ...P(b.side * HALF, 0, zc)); warm.addColorStop(0, '#ffcf8a'); warm.addColorStop(1, '#c8642a');
        quad(door, warm);
        for (let k = 0; k < 4; k++) quad(onWall(b.side, zc - 0.85 + k * 0.43, zc - 0.85 + k * 0.43 + 0.4, 1.55, 2.2), '#1d1b52');      // the cloth, in four pieces
        const [mx, my] = P(b.side * HALF, 1.0, zc); glow(mx, my, 620 / zc + 20, '#ffa64a', 0.22);
      }
      quad(onWall(b.side, z0 - 0.1, z1 + 0.1, 2.75, 3.25), mixHex('#140c26', HAZE, far(mid) * 0.7));      // the board over it, and a strip of light along its foot
      g.save(); g.shadowColor = sh.colour; g.shadowBlur = Math.max(2, 40 / mid); line(z0 - 0.1, 2.76, z1 + 0.1, 2.76, sh.colour, Math.max(0.7, 9 / mid)); g.restore();
      line(b.z0 + sh.pipe * (b.z1 - b.z0), 3.3, b.z0 + sh.pipe * (b.z1 - b.z0), top, 'rgba(4,3,10,0.6)', Math.max(0.5, 5 / mid));      // a pipe up the wall
      g.globalAlpha = 1; seed = keepB;
    }

    // The light that hangs in the wet air at the far end.
    const air = g.createRadialGradient(CX, CY - 10, 0, CX, CY - 10, 300); air.addColorStop(0, 'rgba(255,150,235,0.6)'); air.addColorStop(0.35, 'rgba(170,80,220,0.3)'); air.addColorStop(1, 'rgba(90,40,160,0)');
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = air; g.fillRect(0, 0, W, H); g.restore();
    return; }

    // The arch over the street, the lanterns, and the signs that stand out from the walls, far ones first.
    const things = [...signs.map((s) => ({ z: s.z, sign: s })), { z: ARCH.z, arch: true }, ...lanterns.map((z) => ({ z, lantern: true })), ...walkers.map((w) => ({ z: w.z, walker: w }))].sort((a, b) => b.z - a.z);
    for (const t of things) {
      if (t.arch) {
        const [x0, y0] = P(-ARCH.half, ARCH.y1, ARCH.z), [x1, y1] = P(ARCH.half, ARCH.y0, ARCH.z), top = Math.min(y0, y1), tall = Math.abs(y1 - y0);
        for (const sx of [-1, 1]) quad([P(sx * ARCH.half, 0, ARCH.z), P(sx * (ARCH.half - 0.18), 0, ARCH.z), P(sx * (ARCH.half - 0.18), ARCH.y1, ARCH.z), P(sx * ARCH.half, ARCH.y1, ARCH.z)], '#0c0818');
        g.fillStyle = '#100a20'; g.fillRect(x0, top, x1 - x0, tall);
        g.save(); g.shadowColor = '#ff3fa4'; g.shadowBlur = 14; g.strokeStyle = '#ff7cc4'; g.lineWidth = 2.2; g.strokeRect(x0 + 3, top + 3, x1 - x0 - 6, tall - 6);
        if (!flip) { g.fillStyle = '#ffe3f4'; g.font = `700 ${Math.round(tall * 0.62)}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ARCH.word, (x0 + x1) / 2, top + tall / 2 + 1); g.fillText(ARCH.word, (x0 + x1) / 2, top + tall / 2 + 1); }
        g.restore(); glow((x0 + x1) / 2, top + tall / 2, 150, '#ff3fa4', 0.3);
      } else if (t.lantern) {
        const [x, y] = P(HALF - 0.42, 2.55, t.z), r = F * 0.24 / t.z;
        glow(x, y, r * 5, '#ff5a3a', 0.4); g.fillStyle = '#ff6a4a'; g.beginPath(); g.ellipse(x, y, r, r * 1.12, 0, 0, TAU); g.fill();
        g.fillStyle = '#ffd0a0'; g.beginPath(); g.ellipse(x, y, r * 0.5, r * 0.7, 0, 0, TAU); g.fill(); g.fillStyle = '#1a0c10'; g.fillRect(x - r * 0.5, y - r * 1.25, r, r * 0.22); g.fillRect(x - r * 0.5, y + r * 1.03, r, r * 0.22);
      } else if (t.walker) {
        // Somebody under a clear umbrella, dark against the light.
        const w = t.walker, at = (dx, y) => P(w.x + dx, y, w.z), [hx, hy] = at(0, w.tall - 0.12), r = F * 0.11 / w.z;
        g.fillStyle = '#07050d'; g.beginPath(); g.moveTo(...at(-0.2, 0)); g.lineTo(...at(-0.25, w.tall * 0.55)); g.lineTo(...at(-0.17, w.tall - 0.3)); g.lineTo(...at(0.17, w.tall - 0.3)); g.lineTo(...at(0.25, w.tall * 0.55)); g.lineTo(...at(0.2, 0)); g.closePath(); g.fill();
        g.beginPath(); g.arc(hx, hy, r, 0, TAU); g.fill();
        g.strokeStyle = 'rgba(255,170,235,0.55)'; g.lineWidth = Math.max(0.8, F * 0.012 / w.z); g.beginPath(); g.moveTo(...at(0.2, 0)); g.lineTo(...at(0.25, w.tall * 0.55)); g.lineTo(...at(0.17, w.tall - 0.3)); g.stroke();      // the light from up the street, down one side
        const [ux, uy] = at(0.1, w.tall + 0.22), ur = F * 0.62 / w.z, up = flip ? 1 : -1;
        g.strokeStyle = '#07050d'; g.lineWidth = Math.max(1, F * 0.02 / w.z); g.beginPath(); g.moveTo(ux, uy); g.lineTo(...at(0.1, w.tall * 0.62)); g.stroke();
        g.beginPath(); g.ellipse(ux, uy, ur, ur * 0.5, 0, up < 0 ? Math.PI : 0, up < 0 ? TAU : Math.PI); g.closePath(); g.fillStyle = 'rgba(190,225,255,0.3)'; g.fill();
        g.save(); g.shadowColor = w.rim; g.shadowBlur = 8; g.strokeStyle = w.rim; g.lineWidth = Math.max(1.2, F * 0.03 / w.z); g.beginPath(); g.ellipse(ux, uy, ur, ur * 0.5, 0, up < 0 ? Math.PI : 0, up < 0 ? TAU : Math.PI); g.stroke(); g.restore();
      } else {
        const s = t.sign, [xa, ya] = P(s.side * HALF, s.y1, s.z), [xb, yb] = P(s.side * (HALF - s.wide), s.y0, s.z);
        const x = Math.min(xa, xb), y = Math.min(ya, yb), w = Math.abs(xb - xa), h = Math.abs(yb - ya), dim = 1 - far(s.z) * 0.55;
        if (!flip && s.word === STUTTERS) stutter = [x / W, 1 - (y + h) / H, (x + w) / W, 1 - y / H].map((v) => +v.toFixed(3));      // far ones first, so the last is the nearest. As left, bottom, right, top, each from 0 to 1
        g.globalAlpha = dim;
        glow(x + w / 2, y + h / 2, Math.max(w, h) * 1.3 + 12, s.colour, 0.3);
        g.fillStyle = s.panel ? s.colour : '#0d0919'; g.fillRect(x, y, w, h);
        g.save(); g.shadowColor = s.colour; g.shadowBlur = Math.max(3, w * 0.3); g.strokeStyle = s.panel ? '#fff' : s.colour; g.lineWidth = Math.max(1, w * 0.06); g.strokeRect(x + w * 0.08, y + w * 0.08, w - w * 0.16, h - w * 0.16);
        if (!flip && w > 7) {
          const letters = [...s.word], size = Math.min(w * 0.7, (h - w * 0.3) / letters.length * 0.92), step = (h - w * 0.3) / letters.length;
          g.font = `700 ${size.toFixed(1)}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = s.panel ? '#120a22' : mixHex(s.colour, '#ffffff', 0.45); if (s.panel) g.shadowBlur = 0;
          letters.forEach((ch, i) => { const cy = y + w * 0.15 + step * (i + 0.5); if (ch === 'ー') { g.save(); g.translate(x + w / 2, cy); g.rotate(Math.PI / 2); g.fillText(ch, 0, 0); g.restore(); } else g.fillText(ch, x + w / 2, cy); });      // a long-vowel bar stands upright in writing that runs downward
        }
        g.restore(); g.globalAlpha = 1;
      }
    }

    // Wires from one side to the other, sagging.
    if (!flip) { const keep2 = seed; seed = 99; g.strokeStyle = 'rgba(6,4,12,0.8)';
      for (let n = 0; n < 9; n++) { const z = 4 + rnd() * 30, ya = 6 + rnd() * 6, yb = 6 + rnd() * 6, [x0, y0] = P(-HALF, ya, z), [x1, y1] = P(HALF, yb, z + rnd() * 4); g.lineWidth = Math.max(0.6, 4 / z); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 60 / z, x1, y1); g.stroke(); }
      seed = keep2; }
  }

  const g = canvas.getContext('2d'), under = document.createElement('canvas'); under.width = W; under.height = H;
  const before = seed, ug = under.getContext('2d'); street(ug, true, 'back'); street(ug, true, 'front'); seed = before; street(g, false, 'back');

  // The road: the street upside down, drawn long and smeared downward, in the shape of the road and nowhere else.
  const road = (ctx) => { ctx.beginPath(); ctx.moveTo(CX, CY); for (const x of [-HALF, HALF]) for (const z of (x < 0 ? [200, 1.2] : [1.2, 200])) ctx.lineTo(CX + F * x / z, CY + F * EYE / z); ctx.closePath(); };
  g.save(); road(g); g.clip(); g.fillStyle = '#06040c'; g.fillRect(0, CY, W, CY);
  g.globalCompositeOperation = 'lighter';
  for (let n = 0; n < 30; n++) { g.globalAlpha = 0.036; g.drawImage(under, 0, CY, W, CY, 0, CY + n * 2.2 - 6, W, CY * (1 + n * 0.014)); }
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  const wet = g.createLinearGradient(0, CY, 0, H); wet.addColorStop(0, 'rgba(60,24,90,0.25)'); wet.addColorStop(0.25, 'rgba(8,5,16,0.2)'); wet.addColorStop(1, 'rgba(4,3,10,0.5)'); g.fillStyle = wet; g.fillRect(0, CY, W, CY);
  // The road's own marks: a line down each side, and the broken ones the wet makes of them.
  for (const x of [-2.55, 2.55]) { g.fillStyle = 'rgba(225,215,245,0.5)'; g.beginPath(); for (const [dx, z] of [[-0.07, 1.2], [0.07, 1.2], [0.07, 70], [-0.07, 70]]) g.lineTo(CX + F * (x + dx) / z, CY + F * EYE / z); g.closePath(); g.fill(); }
  for (let n = 0; n < 150; n++) { const z = 1.9 + rnd() * rnd() * 34, x = (rnd() - 0.5) * 2 * HALF, sx = CX + F * x / z, sy = CY + F * EYE / z, len = (8 + rnd() * 50) / z * 6; g.fillStyle = `rgba(210,190,255,${(0.03 + rnd() * 0.06).toFixed(3)})`; g.fillRect(sx - len / 2, sy, len, Math.max(0.6, 2.4 / z)); }
  g.restore();
  street(g, false, 'front');                               // what stands on the road, or hangs over it, goes on after the road

  // Dark corners, as a lens gives.
  const corner = g.createRadialGradient(CX, CY, H * 0.45, CX, CY, H * 0.95); corner.addColorStop(0, 'rgba(0,0,0,0)'); corner.addColorStop(1, 'rgba(4,2,10,0.55)'); g.fillStyle = corner; g.fillRect(0, 0, W, H);
  return { url: canvas.toDataURL('image/jpeg', 0.86), stutter };
}

(async () => {
  const out = path.resolve(process.argv[2] || path.join(__dirname, '..', 'static', 'pictures', 'amagasa.jpg'));
  const browser = await chromium.launch(), page = await browser.newPage();
  await page.setContent('<!doctype html><meta charset="utf-8"><body style="font-family:\'Noto Sans CJK JP\'">雨傘通り</body>');
  await page.evaluate(() => document.fonts.ready);
  const { url, stutter } = await page.evaluate(`(${paint.toString()})()`);
  await browser.close();
  const bytes = Buffer.from(url.split(',')[1], 'base64'); fs.writeFileSync(out, bytes);
  console.log('wrote ' + out + ', ' + bytes.length + ' bytes');
  console.log('the sign that stutters is at ' + JSON.stringify(stutter) + ': that is `where` in the line for Amagasa Street in src/60-portal.js');
})();
