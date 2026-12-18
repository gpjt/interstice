// ===========================================================================
// What the tower is furnished with: the lettered plaques over its arches, the
// maps, the shelves of books, the doors that nothing leads to, the armillary
// sphere that turns in the eye of the Concourse, and the wash of colour that
// each portal spills on the floor in front of it.
//
// The plaques, maps, shelves and doors are drawings, not shapes: each is drawn
// with ordinary canvas strokes, once, when the page opens, onto one big sheet
// (the "atlas", which seemed the word), and the sheet is pasted about the
// tower on flat panels. So a shelf of sixty books costs two triangles. Nothing
// here is downloaded. The lettering wants an old typeface (IM Fell English,
// from Google Fonts, asked for by src/page.html); the sheet is drawn at once in
// whatever serif the device has, and drawn again when the typeface arrives.
// ===========================================================================

const SHEET = 2048;
const sheet = (() => {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = SHEET;
  const texture = new THREE.CanvasTexture(canvas);
  texture.format = THREE.RedFormat;                        // one number a point is enough: how much paper shows
  texture.anisotropy = 4; texture.generateMipmaps = true; texture.minFilter = THREE.LinearMipmapLinearFilter;
  return { canvas, g: canvas.getContext('2d'), texture, slots: {} };
})();
const FELL = '"IM Fell English", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif';

// A place on the sheet, and what to draw there. draw(g, w, h, r): r is a stream of random numbers that is the same each time.
function sheetSlot(name, x, y, w, h, draw) { sheet.slots[name] = { x, y, w, h, draw }; }
function paintSheet() {
  const g = sheet.g; g.fillStyle = '#fff'; g.fillRect(0, 0, SHEET, SHEET);
  let n = 0;
  for (const s of Object.values(sheet.slots)) {
    g.save(); g.translate(s.x, s.y); g.beginPath(); g.rect(0, 0, s.w, s.h); g.clip();
    g.strokeStyle = g.fillStyle = '#000'; g.lineCap = g.lineJoin = 'round';
    s.draw(g, s.w, s.h, seeded(7001 + 131 * n++)); g.restore();
  }
  sheet.texture.needsUpdate = true;
}

// --- a hand, for the drawings ----------------------------------------------------------------
// A line that was not ruled: from a to b in short lengths, each a little off the true.
function stroke(g, r, x0, y0, x1, y1, weight = 1.4, wander = 1.2) {
  const n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 26));
  g.lineWidth = weight * (0.8 + 0.4 * r()); g.beginPath(); g.moveTo(x0, y0);
  for (let i = 1; i <= n; i++) g.lineTo(lerp(x0, x1, i / n) + (i < n ? (r() - 0.5) * wander : 0), lerp(y0, y1, i / n) + (i < n ? (r() - 0.5) * wander : 0));
  g.stroke();
}
function box(g, r, x, y, w, h, weight, wander) { stroke(g, r, x, y, x + w, y, weight, wander); stroke(g, r, x + w, y, x + w, y + h, weight, wander); stroke(g, r, x + w, y + h, x, y + h, weight, wander); stroke(g, r, x, y + h, x, y, weight, wander); }
// Shading: parallel lines across a rectangle, slanting.
function hatch(g, r, x, y, w, h, gap = 6, slant = 0.7, weight = 0.9) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  for (let d = -h * Math.abs(slant); d < w + h * Math.abs(slant); d += gap * (0.7 + 0.6 * r())) stroke(g, r, x + d, y + h, x + d + h * slant, y, weight, 0.8);
  g.restore();
}
function lettering(g, text, x, y, size, o = {}) {
  g.font = (o.upright ? '' : 'italic ') + size + 'px ' + FELL; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
  if (o.fit && g.measureText(text).width > o.fit) g.font = (o.upright ? '' : 'italic ') + Math.floor(size * o.fit / g.measureText(text).width) + 'px ' + FELL;
  if (o.spaced && 'letterSpacing' in g) g.letterSpacing = o.spaced + 'px';
  g.fillText(text, x, y);
  if ('letterSpacing' in g) g.letterSpacing = '0px';
}

// --- the plaques ---------------------------------------------------------------------------------
// What is written over an arch that leads nowhere yet. The Cartographer's hand; he has not been consistent.
const WAITING = ['Reserved', 'Not yet', 'Elsewhere', 'Pending survey', 'Here, formerly', 'Mislaid', 'See overleaf', 'Unverified', 'Withdrawn for correction', 'Thursdays only',
  'No such place', 'As above', 'As below', 'Under revision', 'Terra incognita', 'Awaiting a world', 'Ask the Cartographer', 'Do not ask the Cartographer', 'Vacant', 'Occupied (elsewhere)',
  'This way, provisionally', 'Out of scale', 'Not to be mapped', 'Apocryphal', 'To let', 'Probably nothing', 'Errata'];
// And over the arches of the arcade, where a visitor on the Concourse looks for the way.
const BEARINGS = [['North', 'provisionally'], ['East', 'or thereabouts'], ['South', 'formerly North'], ['West', 'by convention'], ['Upstairs', 'see Downstairs'], ['This floor', 'again'], ['Downstairs', 'see Upstairs'], ['The same floor', 'another one']];
const ROMAN = (n) => [['M', 1000], ['CM', 900], ['D', 500], ['CD', 400], ['C', 100], ['XC', 90], ['L', 50], ['XL', 40], ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]].reduce((s, [l, v]) => { while (n >= v) { s += l; n -= v; } return s; }, '');

function plaque(name, title, under) {
  const n = Object.keys(sheet.slots).length, w = 384, h = 96;
  sheetSlot(name, 8 + (n % 5) * 408, 8 + Math.floor(n / 5) * 104, w, h, (g, W, H, r) => {
    box(g, r, 3, 3, W - 6, H - 6, 3, 1); box(g, r, 9, 9, W - 18, H - 18, 1, 0.8);
    lettering(g, title, W / 2, under ? H * 0.4 : H * 0.52, 38, { fit: W - 56 });
    if (under) lettering(g, under, W / 2, H * 0.76, 17, { fit: W - 70, spaced: 1.5 });
    for (const x of [22, W - 22]) { g.beginPath(); g.moveTo(x, H / 2 - 5); g.lineTo(x + 4, H / 2); g.lineTo(x, H / 2 + 5); g.lineTo(x - 4, H / 2); g.closePath(); g.fill(); }
  });
}

// --- the maps ------------------------------------------------------------------------------------
const MAP_TITLES = [['A TRUE & EXACT MAP', 'of the Interstice, corrected'], ['CHART of PLACES', 'not yet arranged']];
const MAP_NAMES = ['Mare Interstitium', 'Terra Recognita', 'Here be the same dragons', 'You are not here', 'Hic sunt scalae', 'Unmapped, deliberately', 'North', 'Also North', 'The Edge (interior)', 'Isle of Thursday', 'Upstairs', 'Sinus Dubius', 'The Other Shore (this one)'];
function drawMap(g, W, H, r, which) {
  box(g, r, 6, 6, W - 12, H - 12, 4, 1); box(g, r, 22, 22, W - 44, H - 44, 1.2, 0.8);
  for (let x = 22; x < W - 30; x += 28) if ((x / 28 | 0) % 2) { g.fillRect(x, 10, 28, 8); g.fillRect(x, H - 18, 28, 8); }      // the scale round the border
  for (let y = 22; y < H - 30; y += 28) if ((y / 28 | 0) % 2) { g.fillRect(10, y, 8, 28); g.fillRect(W - 18, y, 8, 28); }
  g.save(); g.beginPath(); g.rect(24, 24, W - 48, H - 48); g.clip();
  // Rhumb lines from two roses, as on a sea chart.
  const roses = [[W * (0.2 + 0.2 * r()), H * (0.25 + 0.2 * r())], [W * (0.68 + 0.2 * r()), H * (0.6 + 0.2 * r())]];
  for (const [cx, cy] of roses) for (let k = 0; k < 16; k++) { const a = k * TAU / 16; stroke(g, r, cx, cy, cx + Math.cos(a) * W, cy + Math.sin(a) * W, k % 4 ? 0.45 : 0.8, 0); }
  // Lands: each a wandering coast, with the sea ruled round it in fainter coasts, as engravers did.
  const lands = [];
  for (let n = 0; n < 7; n++) lands.push({ x: W * (0.12 + 0.76 * r()), y: H * (0.16 + 0.68 * r()), R: 34 + 70 * r(), k: [0, 1, 2, 3, 4].map(() => [0.07 + 0.2 * r(), r() * TAU]) });
  const coast = (land, grow) => { g.beginPath(); for (let i = 0; i <= 72; i++) { const a = i * TAU / 72; let rad = land.R + grow; land.k.forEach(([amp, ph], m) => { rad += land.R * amp / (m + 1) * Math.sin((m + 2) * a + ph); }); g[i ? 'lineTo' : 'moveTo'](land.x + Math.cos(a) * rad * 1.25, land.y + Math.sin(a) * rad); } g.closePath(); };
  for (const land of lands) for (const [grow, weight] of [[13, 0.5], [8, 0.6], [4, 0.8]]) { coast(land, grow); g.lineWidth = weight; g.stroke(); }
  for (const land of lands) { coast(land, 0); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 2.2; g.stroke(); g.fillStyle = '#000'; }
  // What is on them: hills, a staircase that goes round, and one island that is this map.
  lands.forEach((land, n) => {
    if (n === 0) { const w = land.R * 0.9, h = w * H / W; box(g, r, land.x - w / 2, land.y - h / 2, w, h, 1.4, 0.6); box(g, r, land.x - w / 2 + 4, land.y - h / 2 + 4, w - 8, h - 8, 0.6, 0.5); for (let m = 0; m < 3; m++) { g.beginPath(); g.arc(land.x + (r() - 0.5) * w * 0.6, land.y + (r() - 0.5) * h * 0.6, 3 + 5 * r(), 0, TAU); g.stroke(); } return; }
    if (n === 1) { let x = land.x, y = land.y, d = 6; for (let m = 0; m < 22; m++) { const a = m * PI / 2, nx = x + Math.cos(a) * d, ny = y + Math.sin(a) * d; stroke(g, r, x, y, nx, ny, 1.1, 0.4); x = nx; y = ny; d += 3.2; } return; }
    for (let m = 0; m < 5; m++) { const x = land.x + (r() - 0.5) * land.R, y = land.y + (r() - 0.5) * land.R * 0.7; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 8, y + 5); g.lineTo(x, y - 6); g.lineTo(x + 8, y + 5); g.stroke(); stroke(g, r, x + 1, y - 3, x + 5, y + 5, 0.6, 0.3); }
  });
  for (const [cx, cy] of roses) {                           // the roses themselves
    for (let k = 0; k < 8; k++) { const a = k * TAU / 8, len = k % 2 ? 20 : 36; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a - 0.2) * len * 0.35, cy + Math.sin(a - 0.2) * len * 0.35); g.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len); g.closePath(); g.fillStyle = k % 2 ? '#fff' : '#000'; g.fill(); g.lineWidth = 0.9; g.stroke(); }
    g.fillStyle = '#000'; g.beginPath(); g.arc(cx, cy, 42, 0, TAU); g.lineWidth = 0.8; g.stroke();
  }
  // A dotted route, which goes round and comes back.
  g.setLineDash([2, 7]); g.lineWidth = 1.6; g.beginPath(); const sx = W * 0.3, sy = H * 0.72; g.moveTo(sx, sy); g.bezierCurveTo(W * 0.5, H * 0.2, W * 0.95, H * 0.5, W * 0.6, H * 0.8); g.bezierCurveTo(W * 0.4, H * 0.95, W * 0.1, H * 0.9, sx, sy); g.stroke(); g.setLineDash([]);
  const names = MAP_NAMES.slice().sort(() => r() - 0.5);
  lands.forEach((land, n) => lettering(g, names[n % names.length], land.x, land.y + land.R * 0.95 + 12, 15 + 4 * r()));
  g.restore();
  // The cartouche.
  const cw = 330, ch = 78, cx = which ? 40 : W - cw - 40, cy = which ? H - ch - 40 : 40;
  g.fillStyle = '#fff'; g.fillRect(cx, cy, cw, ch); g.fillStyle = '#000'; box(g, r, cx, cy, cw, ch, 2.2, 1); box(g, r, cx + 5, cy + 5, cw - 10, ch - 10, 0.8, 0.6);
  lettering(g, MAP_TITLES[which][0], cx + cw / 2, cy + 28, 24, { upright: true, fit: cw - 30, spaced: 2 }); lettering(g, MAP_TITLES[which][1], cx + cw / 2, cy + 56, 19, { fit: cw - 30 });
  lettering(g, which ? 'Scale: variable' : 'Scale 1 : 1 (in places)', which ? W - 130 : 130, which ? 44 : H - 44, 15);
}

// --- shelves, doors and windows -------------------------------------------------------------------
function drawShelves(g, W, H, r) {
  const rows = 4, rh = H / rows;
  g.fillStyle = '#000';
  for (let row = 0; row < rows; row++) {
    const y1 = (row + 1) * rh - 7;                         // the board the books stand on
    hatch(g, r, 0, row * rh, W, rh - 7, 5, 0.5, 0.7); hatch(g, r, 0, row * rh, W, rh - 7, 6, -0.8, 0.6);      // the dark behind them
    stroke(g, r, 0, y1, W, y1, 2.4, 1); stroke(g, r, 0, y1 + 6, W, y1 + 6, 1.4, 1);
    let x = 5;
    while (x < W - 14) {
      if (r() < 0.07) {                                    // a gap, with rolled maps lying in it
        for (let m = 0; m < 3; m++) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 12 + m * 5, y1 - 9 - m * 13, 8, 0, TAU); g.fill(); g.lineWidth = 1.4; g.stroke(); g.beginPath(); g.arc(x + 12 + m * 5, y1 - 9 - m * 13, 3, 0, TAU); g.stroke(); }
        g.fillStyle = '#000'; x += 34; continue;
      }
      const w = 11 + 20 * r(), h = (rh - 14) * (0.62 + 0.36 * r()), lean = r() < 0.08 ? (r() - 0.5) * 0.5 : 0;
      g.save(); g.translate(x + w / 2, y1); g.rotate(lean);
      g.fillStyle = '#fff'; g.fillRect(-w / 2, -h, w, h); g.fillStyle = '#000'; box(g, r, -w / 2, -h, w, h, 1.3, 0.7);
      const kind = r();
      if (kind < 0.35) hatch(g, r, -w / 2, -h, w, h, 3.5, 0.15, 0.7); else if (kind < 0.5) hatch(g, r, -w / 2, -h, w, h, 4, 2.5, 0.7);
      for (const band of [0.14, 0.2, 0.82]) if (r() < 0.75) stroke(g, r, -w / 2, -h * band, w / 2, -h * band, 1, 0.3);
      g.restore(); x += w + (lean ? 7 : 1);
    }
  }
}
function drawDoor(g, W, H, r) {
  const arch = (inset) => { g.beginPath(); g.moveTo(inset, H - 4); g.lineTo(inset, W / 2); g.arc(W / 2, W / 2, W / 2 - inset, PI, 0); g.lineTo(W - inset, H - 4); };
  arch(6); g.lineWidth = 4; g.stroke(); arch(20); g.lineWidth = 1.6; g.stroke();
  g.save(); arch(20); g.clip(); hatch(g, r, 0, 0, W, H, 9, 0.12, 0.6); g.restore();
  stroke(g, r, W / 2, 26, W / 2, H - 4, 1.8, 0.8);
  for (const [x, w] of [[34, W / 2 - 46], [W / 2 + 12, W / 2 - 46]]) for (const [y, h] of [[W / 2 + 14, H * 0.3], [W / 2 + 30 + H * 0.3, H * 0.34]]) { g.fillStyle = '#fff'; g.fillRect(x, y, w, h); g.fillStyle = '#000'; box(g, r, x, y, w, h, 1.5, 0.8); box(g, r, x + 7, y + 7, w - 14, h - 14, 0.8, 0.6); }
  g.lineWidth = 2; g.beginPath(); g.arc(W / 2 + 22, H * 0.56, 8, 0, TAU); g.stroke();
  for (const y of [W / 2 + 30, H - 70]) { g.fillRect(20, y, 26, 7); }
}
function drawWindow(g, W, H, r) {
  const arch = (inset) => { g.beginPath(); g.moveTo(inset, H - 26); g.lineTo(inset, W / 2); g.arc(W / 2, W / 2, W / 2 - inset, PI, 0); g.lineTo(W - inset, H - 26); g.closePath(); };
  arch(8); g.lineWidth = 4; g.stroke();
  g.save(); arch(22); g.clip(); hatch(g, r, 0, 0, W, H, 5, 0.6, 0.9); hatch(g, r, 0, 0, W, H, 5.5, -0.7, 0.9); hatch(g, r, 0, 0, W, H, 7, 0.02, 0.7); g.restore();
  arch(22); g.lineWidth = 1.8; g.stroke();
  stroke(g, r, W / 2, 24, W / 2, H - 26, 3, 0.6); for (const y of [W / 2, H * 0.52, H * 0.76]) stroke(g, r, 22, y, W - 22, y, 2.2, 0.6);
  g.fillStyle = '#fff'; g.fillRect(0, H - 26, W, 22); g.fillStyle = '#000'; box(g, r, 2, H - 26, W - 4, 20, 2, 0.8);
}

// --- the panels the drawings are pasted on --------------------------------------------------------
const decals = { pos: [], uv: [], shade: [], idx: [], n: 0 };
// One panel: on side `side` of the tower (as 40-scene.js turns it), centred at (x, y, z) of the unturned tower, w wide and h
// high, facing `face` ('S' south, into the tower from its north wall, or 'N' north, out from it). turn: quarter turns of
// the drawing itself, for a door hung on its side. shade: how far in shadow it is.
function decal(name, side, x, y, z, w, h, face = 'S', turn = 0, shade = 0) {
  const s = sheet.slots[name], dir = face === 'S' ? 1 : -1;
  const u0 = s.x / SHEET, u1 = (s.x + s.w) / SHEET, v0 = 1 - (s.y + s.h) / SHEET, v1 = 1 - s.y / SHEET;
  let uv = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; for (let t = 0; t < turn; t++) uv = [uv[3], uv[0], uv[1], uv[2]];
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, c], k) => {
    const [px, pz] = quarter(side, x + a * dir * w / 2, z);
    decals.pos.push(px, y + c * h / 2, pz); decals.uv.push(uv[k][0], uv[k][1]); decals.shade.push(shade);
  });
  decals.idx.push(decals.n, decals.n + 1, decals.n + 2, decals.n, decals.n + 2, decals.n + 3); decals.n += 4;
}

const DECAL_VERTEX = /* glsl */`
attribute vec3 aOffset; attribute float aShade;
varying vec3 vPos; varying vec2 vUv; varying float vShade;
void main() { vPos = position + aOffset; vUv = uv; vShade = aShade; gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0); }`;
const DECAL_FRAGMENT = /* glsl */`
precision highp float;
uniform vec3 uPaper, uInk; uniform sampler2D uSheet, uNoise; uniform float uFog;
varying vec3 vPos; varying vec2 vUv; varying float vShade;
void main() {
  float fade = pow(clamp(1.0 - length(vPos - cameraPosition) / uFog, 0.0, 1.0), 1.25);
  float paperShows = texture2D(uSheet, vUv).r;
  vec3 paper = uPaper * (1.0 - vShade * fade) * (1.0 - 0.05 * (texture2D(uNoise, vUv * 9.0).r - 0.5));
  gl_FragColor = vec4(mix(paper, uInk, (1.0 - paperShows) * 0.93 * pow(fade, 0.7)), 1.0);
}`;

// --- colour spilled on the floor ---------------------------------------------------------------------
const SPILL_VERTEX = /* glsl */`
attribute vec3 aOffset; attribute vec3 aTint; attribute vec2 aAt;
varying vec3 vPos; varying vec3 vTint; varying vec2 vAt;
void main() { vPos = position + aOffset; vTint = aTint; vAt = aAt; gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0); }`;
const SPILL_FRAGMENT = /* glsl */`
precision highp float;
uniform float uFog, uTime;
varying vec3 vPos; varying vec3 vTint; varying vec2 vAt;
void main() {
  // vAt: across the arch, -1 to 1, and out from the wall, 0 to 1. Strongest at the threshold, gone at the edges.
  float reach = max(0.0, 1.0 - length(vec2(vAt.x * (0.55 + 0.45 * vAt.y), vAt.y)));
  float amount = pow(reach, 1.5) * (0.92 + 0.08 * sin(uTime * 0.9 + vAt.y * 5.0)) * (1.0 - smoothstep(0.2, 0.8, length(vPos - cameraPosition) / uFog));
  gl_FragColor = vec4(mix(vec3(1.0), vTint, 0.42 * amount), 1.0);      // multiplied into what is already drawn: a wash over the print
}`;

let armillary = null;

function furnish() {
  // ----- what is drawn on the sheet
  PORTALS.forEach((p) => plaque('to-' + p.key, p.label.replace(/^the /, ''), 'Nº ' + ROMAN(p.number) + '  ·  ' + p.motto));
  WAITING.forEach((text, n) => plaque('waiting-' + n, text));
  BEARINGS.forEach(([a, c], n) => plaque('bearing-' + n, a, c));
  sheetSlot('map-0', 0, 848, 1024, 720, (g, W, H, r) => drawMap(g, W, H, r, 0));
  sheetSlot('map-1', 1024, 848, 1024, 720, (g, W, H, r) => drawMap(g, W, H, r, 1));
  sheetSlot('shelves', 0, 1576, 640, 376, drawShelves);
  sheetSlot('shelves-2', 648, 1576, 640, 376, drawShelves);
  sheetSlot('door', 1296, 1576, 224, 448, drawDoor);
  sheetSlot('window', 1528, 1576, 224, 448, drawWindow);
  paintSheet();
  // Drawn again when the lettering's typeface has come, if it comes. Nothing waits for it but the tests' pictures.
  const link = $('fell');
  if (link && document.fonts && document.fonts.load) {
    const listed = new Promise((done) => { if (link.sheet) done(); else { link.addEventListener('load', done); link.addEventListener('error', done); } });      // the typeface cannot be asked for until the list that names it has come
    const fell = listed.then(() => Promise.all([document.fonts.load('italic 38px "IM Fell English"'), document.fonts.load('24px "IM Fell English"')])).then((got) => { if (got.some((faces) => faces.length)) paintSheet(); }, () => {});
    settling.push(Promise.race([fell, new Promise((r) => setTimeout(r, 4000))]));
  }

  // ----- where the drawings go
  const taken = new Map(PORTALS.map((p) => [p.bay.join(), p]));
  let waiting = 0;
  const r = seeded(4242);
  for (let storey = 0; storey < STOREYS; storey++) for (let side = 0; side < 4; side++) {
    const y = storey * STOREY;
    for (let bay = -2; bay <= 2; bay++) {
      const at = bay * BAY, portal = taken.get([storey, side, bay].join());
      // Outside, between the pilasters: doors and windows where no floor is, some of them not the usual way up.
      if (bay !== 0) {
        const pick = r();
        if (pick < 0.3) decal('door', side, at, y + 1.2 + 3.4 * r(), -WALL1 - 0.03, 1.15, 2.3, 'N', r() < 0.4 ? 1 + Math.floor(r() * 3) : 0);
        else if (pick < 0.75) decal('window', side, at + (r() - 0.5), y + 2.4 + 1.6 * r(), -WALL1 - 0.03, 1.3, 2.6, 'N', r() < 0.12 ? 2 : 0);
      }
      // On the edge of the floor above, over the arch on the axis, which way this is. The top storey has the lowest one's four again, each a
      // quarter turn out: what is North down there is East up here.
      if (bay === 0) { decal('bearing-' + (storey < 2 ? storey * 4 + side : (side + 1) % 4), side, 0, y + STOREY - SLAB / 2, -ARC0 + 0.03, 2.2, 0.55); continue; }
      // Over each arch of the wall, its plaque; and in each arch that is not a portal, shelves, a map, or the dark.
      decal(portal ? 'to-' + portal.key : 'waiting-' + (waiting++ % WAITING.length), side, at, y + 5.3, -WALL0 + 0.03, 2.3, 0.575, 'S', 0, 0.1);
      if (portal) continue;
      const back = -WALL1 + 0.15, what = storey === 2 ? ((side * 3 + bay + 8) % 5 === 0 ? 1 : (side + bay + 8) % 7 === 0 ? 2 : 0) : (storey * 3 + side * 5 + bay + 9) % 3;      // the top storey is the stacks: nearly all shelves
      if (what === 0) { decal('shelves', side, at, y + 0.83, back, 2.8, 1.65, 'S', 0, 0.2); decal('shelves-2', side, at, y + 2.48, back, 2.8, 1.65, 'S', 0, 0.25); }
      else if (what === 1) decal('map-' + ((side + storey) % 2), side, at, y + 2.1, back, 2.56, 1.8, 'S', 0, 0.12);
    }
    // The long plain walls at the corners of the gallery: a great map on one, shelves on the other.
    decal('map-' + ((side + storey + 1) % 2), side, -16.1, y + 3.1, -WALL0 + 0.03, 4.84, 3.4, 'S', 0, 0.06);
    for (let n = 0; n < 2; n++) { decal(n ? 'shelves' : 'shelves-2', side, 14.7 + n * 2.8, y + 0.83, -WALL0 + 0.03, 2.8, 1.65, 'S', 0, 0.12); decal(n ? 'shelves-2' : 'shelves', side, 14.7 + n * 2.8, y + 2.48, -WALL0 + 0.03, 2.8, 1.65, 'S', 0, 0.14); }
    decal('door', side, 12.9, y + 4.3, -ARC0 + 0.13, 0.82, 1.64, 'S', 0, 0.05);       // a door in the corner pier, where there is nothing to stand on
  }
  // Every copy of the home tower near enough to be read, and the towers next to it, have them.
  const cells = [];
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -2; k <= 2; k++) if ((i === 0 && j === 0) || (Math.abs(k) <= 1 && Q.out > 0)) cells.push(i * PITCH, k * TOWER_H, j * PITCH);
  const lay = (cellList) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('aOffset', new THREE.InstancedBufferAttribute(new Float32Array(cellList), 3)); return g; };
  const dg = lay(cells);
  dg.setAttribute('position', new THREE.Float32BufferAttribute(decals.pos, 3)); dg.setAttribute('uv', new THREE.Float32BufferAttribute(decals.uv, 2)); dg.setAttribute('aShade', new THREE.Float32BufferAttribute(decals.shade, 1)); dg.setIndex(decals.idx);
  const dm = new THREE.Mesh(dg, new THREE.ShaderMaterial({ vertexShader: DECAL_VERTEX, fragmentShader: DECAL_FRAGMENT, uniforms: { uPaper: inkUniforms.uPaper, uInk: inkUniforms.uInk, uNoise: inkUniforms.uNoise, uFog: inkUniforms.uFog, uSheet: { value: sheet.texture } } }));
  dm.frustumCulled = false; dm.renderOrder = 3; scene.add(dm);

  // ----- colour on the floor before each portal
  const sp = { pos: [], tint: [], at: [], idx: [] };
  PORTALS.forEach((portal, n) => {
    const at = bayPlace(...portal.bay), tint = rgb(portal.glow[0]), across = [-at.nz, at.nx], reach = 5.2, half = 3.4;
    [[-1, -0.17], [1, -0.17], [1, 1], [-1, 1]].forEach(([a, o]) => {
      sp.pos.push(at.x + across[0] * a * half - at.nx * o * reach, at.y + 0.012, at.z + across[1] * a * half - at.nz * o * reach); sp.tint.push(tint.x, tint.y, tint.z); sp.at.push(a, Math.max(o, 0));
    });
    sp.idx.push(n * 4, n * 4 + 1, n * 4 + 2, n * 4, n * 4 + 2, n * 4 + 3);
  });
  const sg = lay(cells.filter((v, n) => { const c = n - n % 3; return cells[c] === 0 && cells[c + 2] === 0; }));
  sg.setAttribute('position', new THREE.Float32BufferAttribute(sp.pos, 3)); sg.setAttribute('aTint', new THREE.Float32BufferAttribute(sp.tint, 3)); sg.setAttribute('aAt', new THREE.Float32BufferAttribute(sp.at, 2)); sg.setIndex(sp.idx);
  const sm = new THREE.Mesh(sg, new THREE.ShaderMaterial({ vertexShader: SPILL_VERTEX, fragmentShader: SPILL_FRAGMENT, uniforms: { uFog: inkUniforms.uFog, uTime: inkUniforms.uTime },
    transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor }));
  sm.frustumCulled = false; sm.renderOrder = 6; scene.add(sm);

  // ----- the armillary sphere: rings within rings, turning in the eye of the Concourse on nothing at all
  const b = makeBuilder(2);
  const ring = (R, wide, thick, tiltX, tiltZ) => {
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tiltX, 0, tiltZ)), v = new THREE.Vector3(), put = (x, y, z) => v.set(x, y, z).applyMatrix4(m).toArray(), n = 28;
    for (let i = 0; i < n; i++) {
      const a0 = i * TAU / n, a1 = (i + 1) * TAU / n, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1), Ro = R + thick, h = wide / 2;
      const face = (pa, pb, pc, pd, out) => b.quad(put(...pa), put(...pb), put(...pc), put(...pd), { face: put(...out), ink: [1, 0, 1, 0], round: 0 });
      face([Ro * c0, -h, Ro * s0], [Ro * c1, -h, Ro * s1], [Ro * c1, h, Ro * s1], [Ro * c0, h, Ro * s0], [c0 + c1, 0, s0 + s1]);      // outside
      face([R * c0, -h, R * s0], [R * c1, -h, R * s1], [R * c1, h, R * s1], [R * c0, h, R * s0], [-c0 - c1, 0, -s0 - s1]);            // inside
      face([R * c0, h, R * s0], [R * c1, h, R * s1], [Ro * c1, h, Ro * s1], [Ro * c0, h, Ro * s0], [0, 1, 0]);                        // the two edges
      face([R * c0, -h, R * s0], [R * c1, -h, R * s1], [Ro * c1, -h, Ro * s1], [Ro * c0, -h, Ro * s0], [0, -1, 0]);
    }
  };
  ring(1.45, 0.2, 0.05, 0, 0); ring(1.45, 0.12, 0.05, PI / 2, 0); ring(1.45, 0.12, 0.05, PI / 2, PI / 2);      // horizon, and two meridians
  ring(1.2, 0.22, 0.04, 0.41, 0); ring(1.2, 0.1, 0.04, 0, 0.9); ring(0.85, 0.09, 0.04, PI / 2, 0.3);           // the ecliptic, and two that nobody can account for
  lathe(b, 0, 0, [[0, -0.34], [0.2, -0.27], [0.32, -0.1], [0.34, 0.05], [0.26, 0.22], [0.12, 0.32], [0, 0.34]], 12, { rings: false });      // the world in the middle, whichever it is
  b.box(-0.025, 0.025, -1.6, 1.6, -0.025, 0.025);                                                              // and the axis through it
  const copies = [...Array(2 * Math.min(Q.up, 4) + 1).keys()].map((n) => n - Math.min(Q.up, 4));
  armillary = new THREE.InstancedMesh(b.geometry(true), inkMaterial, copies.length); armillary.frustumCulled = false; armillary.renderOrder = 4; scene.add(armillary);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), tilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.38, 0, 0.12)), spin = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), at = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  const turnIt = (t) => {
    spin.setFromAxisAngle(UP, t * 0.11); q.copy(spin).multiply(tilt);
    copies.forEach((k, n) => armillary.setMatrixAt(n, M.compose(at.set(0, 2.05 + k * TOWER_H + 0.06 * Math.sin(t * 0.5), 0), q, one)));
    armillary.instanceMatrix.needsUpdate = true;
  };
  turnIt(0); if (!REDUCED) animated.push(turnIt);
}
