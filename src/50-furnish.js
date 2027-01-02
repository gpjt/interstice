// ===========================================================================
// What the tower is furnished with: the lettered plaques over its arches, the
// maps, the shelves of books, the doors that nothing leads to, the armillary
// sphere that turns in the eye of the Concourse, the wash of colour that each
// portal spills on the floor in front of it, what the Cartographer has left
// about the place (the notes he pins up, the map he is drawing, a sheet that
// has got away), and two koi under the broken bridge.
//
// The plaques, maps, shelves and doors are drawings, not shapes: each is drawn
// with ordinary canvas strokes, once, when the page opens, onto one big sheet
// (the "atlas", which seemed the word), and the sheet is pasted about the
// tower on flat panels. So a shelf of sixty books costs two triangles. Nothing
// here is downloaded. The lettering wants an old typeface (IM Fell English,
// from Google Fonts, asked for by src/page.html); the sheet is drawn at once in
// whatever serif the device has, and drawn again when the typeface arrives.
// ===========================================================================

const SHEET = 2048, SHEET_H = 3216;      // wide and high: below the shelves it is the Cartographer's papers, and the directory's plan last
const sheet = (() => {
  const canvas = document.createElement('canvas'); canvas.width = SHEET; canvas.height = SHEET_H;
  const texture = new THREE.CanvasTexture(canvas);
  texture.format = THREE.RedFormat;                        // one number a point is enough: how much paper shows
  texture.anisotropy = 4; texture.generateMipmaps = true; texture.minFilter = THREE.LinearMipmapLinearFilter;
  return { canvas, g: canvas.getContext('2d'), texture, slots: {} };
})();
const FELL = '"IM Fell English", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif';

// A place on the sheet, and what to draw there. draw(g, w, h, r): r is a stream of random numbers that is the same each time.
function sheetSlot(name, x, y, w, h, draw) { sheet.slots[name] = { x, y, w, h, draw }; }
function paintSheet() {
  const g = sheet.g; g.fillStyle = '#fff'; g.fillRect(0, 0, SHEET, SHEET_H);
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
const WAITING = ['Reserved', 'Not yet', 'Elsewhere', 'Elsewhen', 'Pending survey', 'Here, formerly', 'Mislaid', 'See overleaf', 'Unverified', 'Withdrawn for correction', 'Thursdays only',
  'No such place', 'As above', 'As below', 'Under revision', 'Terra incognita', 'Ask the Cartographer', 'Do not ask the Cartographer', 'Vacant', 'Occupied (elsewhere)',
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

// --- the Cartographer's papers --------------------------------------------------------------------------
// He is not here. What is here is what he has left: slips of paper pinned about the tower, and on his desk in the stacks
// (40-scene.js) a map that he is drawing. Three of them are different every day, by the date at Greenwich, so that
// everybody who comes on one day finds the same: the map has one thing more on it each day for eleven days and on the
// twelfth is a clean sheet again; the erratum on the desk has a number one more than yesterday's; and what he surveyed
// today is on the wall above. To see another day, put #day= and a number after the address (the number of days since
// the first of January 1970; #day=0, 1, 2 ... go through the map from a clean sheet) and reload.
//
// Every word here is the site's own. The owner is to go over the wording (December 2026).
const DAY_ASKED = (() => {
  const asked = new URLSearchParams(location.hash.replace(/^#/, '')).get('day');
  return TEST && typeof TEST.day === 'number' ? TEST.day : asked !== null && /^\d+$/.test(asked) ? +asked : Math.floor(Date.now() / 864e5);
})();
let DAY = DAY_ASKED;
// A stop of a tour may show the papers of a day of its own (`day`, 70-tour.js): they are drawn again for it, and again for
// the day the page opened on at a stop that names none.
function papersOn(day = DAY_ASKED) { if (day !== DAY) { DAY = day; paintSheet(); } }
// The slips that stay. Where each is pinned is in furnish, below, by the same names.
const NOTES = {
  gone: 'Gone to the stacks. Do not wait.',
  ago: 'Back five minutes ago.',
  up: 'You have come up. Kindly go down the same way, which is also up.',
  view: 'The view is correct as of this morning.',
  borrowed: 'Borrowed: one staircase. Will return.',
  back: 'Back in five minutes.',
};
// The erratum of the day: what follows its number.
const ERRATA = ['for ‘up’ read ‘up’.', 'for ‘North’ read ‘North, for now’.', 'for ‘five portals’ read ‘five portals, so far’.', 'for ‘the top floor’ read ‘a floor’.',
  'for ‘here’ read ‘there’, and the other way about.', 'for ‘infinite’ read ‘large’. (Reverted.)', 'for ‘the end of the bridge’ read ‘the bridge, so far’.', 'for ‘a tower’ read ‘the tower’.',
  'for ‘Thursday’ read ‘today’.', 'for ‘the last step’ read ‘the first step’.', 'the plate facing p. 12 is the right way up. Turn the reader.', 'for ‘downstairs’ read ‘upstairs, eventually’.',
  'for ‘one inch to the mile’ read ‘no scale’.', 'for ‘unexplored’ read ‘unexplored by me’.', 'for ‘the window’ read ‘a window’. There are several, all of them this one.', 'for ‘ceiling’ read ‘floor, from below’.',
  'yesterday’s erratum was itself in error. Disregard it, and this.', 'for ‘exit’ read ‘entrance to somewhere else’.', 'for ‘silence’ read ‘eldritch chanting, faintly’.', 'for ‘lost’ read ‘not yet catalogued’.', 'for ‘carp’ read ‘koi’.'];
// And the survey of the day: what was surveyed, and what was found.
const SURVEYS = [['the north gallery', 'where it was.'], ['the stairs', 'one more than yesterday, or one fewer.'], ['the well', 'deep. Further soundings tomorrow.'], ['the broken bridge', 'still broken, to the same length.'],
  ['the tower opposite', 'occupied. He waved when I did.'], ['the ceiling', 'none. Looked twice.'], ['the east gallery', 'west of where it should be.'], ['the armillary', 'turning. Round what, not established.'],
  ['this desk', 'here, and also there.'], ['the shelves', 'one volume missing. It is this one.'], ['the way to the next tower', 'the same length from both ends.'], ['the top storey', 'underneath the bottom one.'],
  ['the window', 'a view of this window.'], ['the portals', 'five. Counted again: five. Suspicious.'], ['the Concourse', 'level, to within a pen’s width.'], ['the singing', 'coming from below. Also from above.'],
  ['the paper', 'yellower.'], ['the south stairs', 'they go up. Came down them to check.'], ['nothing', 'plenty of it.']];
const ERRATUM_0 = 16488;       // so that the erratum of 18 December 2026, the day the desk was built, is number 4,317
// What the papers say on a given day: how far the map has got (0 a clean sheet, 11 all of it), the erratum and the survey.
function papersFor(day) {
  const [what, found] = SURVEYS[day % SURVEYS.length];
  return { map: day % 12, number: 'Nº ' + Math.abs(day - ERRATUM_0).toLocaleString('en-GB'), erratum: ERRATA[day % ERRATA.length], survey: what + '. Found: ' + found };
}

// Words set in lines no wider than `wide`, from `top` down, as large as `size` if that fits in `high`, and smaller if not.
function written(g, text, x, top, wide, high, size, gap = 1.2) {
  for (;; size -= 2) {
    g.font = 'italic ' + size + 'px ' + FELL;
    const rows = ['']; for (const word of text.split(' ')) { const tried = rows[rows.length - 1] ? rows[rows.length - 1] + ' ' + word : word; if (g.measureText(tried).width > wide && rows[rows.length - 1]) rows.push(word); else rows[rows.length - 1] = tried; }
    if ((rows.length * size * gap > high || rows.some((row) => g.measureText(row).width > wide)) && size > 14) continue;
    g.textAlign = 'left'; g.textBaseline = 'top'; rows.forEach((row, n) => g.fillText(row, x, top + n * size * gap));
    return;
  }
}
// A slip of paper with a pin through the top of it: its edge, a corner turned up, what is written, and (unless told not) his initial.
function slip(g, W, H, r, heading, text, signed = true) {
  box(g, r, 2, 2, W - 4, H - 4, 2.2, 0.9); stroke(g, r, 5, H - 2, W - 2, H - 2, 3.2, 0.5); stroke(g, r, W - 2, 5, W - 2, H - 2, 3.2, 0.5);      // heavier below and to the right: it stands off the wall
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(W - 34, H); g.lineTo(W, H); g.lineTo(W, H - 30); g.closePath(); g.fill(); g.fillStyle = '#000';
  stroke(g, r, W - 34, H - 3, W - 3, H - 30, 1.6, 0.6); stroke(g, r, W - 34, H - 3, W - 30, H - 27, 1.2, 0.5); stroke(g, r, W - 30, H - 27, W - 3, H - 30, 1.2, 0.5); hatch(g, r, W - 30, H - 26, 22, 20, 4, 0.9, 0.6);
  g.beginPath(); g.arc(W / 2, 17, 6.5, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(W / 2 - 2, 15, 2, 0, TAU); g.fill(); g.fillStyle = '#000'; stroke(g, r, W / 2 + 5, 22, W / 2 + 13, 31, 1.1, 0.3);
  let y = 38;
  if (heading) {                                           // a heading, and perhaps a number at the other end of its line
    const [name, number] = [].concat(heading);
    lettering(g, name, 24, y + 13, 24, { upright: true, align: 'left', spaced: 2, fit: W - 48 }); if (number) lettering(g, number, W - 24, y + 11, 30, { align: 'right' });
    stroke(g, r, 24, y + 30, W - 24, y + 30, 0.9, 0.6); y += 42;
  }
  written(g, text, 24, y, W - 48, H - y - (signed ? 50 : 22), 44);
  if (signed) lettering(g, 'C.', W - 44, H - 32, 30, { align: 'right' });
}

// The map on the desk: a plan of the tower, as far as he has got with it today, with his pen lying where the line stops
// and his spectacles left on the corner of the sheet.
function drawDeskMap(g, W, H, r) {
  const step = papersFor(DAY).map, m = H / 2, s = 92, px = 150;      // the plan: a square of side 2s about (px, m)
  let pen = [W * 0.42, H * 0.6];                             // where the pen stopped
  box(g, r, 2, 2, W - 4, H - 4, 2.2, 0.9); stroke(g, r, 5, H - 2, W - 2, H - 2, 3, 0.5);
  const done = (n) => step >= n;
  if (!done(1)) lettering(g, 'Begun again.', W - 26, H - 26, 19, { align: 'right' });
  if (done(1)) { box(g, r, 14, 14, W - 28, H - 28, 1.6, 0.7); box(g, r, 19, 19, W - 38, H - 38, 0.6, 0.5); pen = [W - 19, H * 0.3]; }      // the neat line
  if (done(2)) { box(g, r, px - s, m - s, 2 * s, 2 * s, 2.4, 0.8); box(g, r, px - s + 6, m - s + 6, 2 * s - 12, 2 * s - 12, 0.9, 0.6); pen = [px - s, m - s + 30]; }      // the outer wall
  if (done(3)) { for (let k = -2; k <= 3; k++) for (const [a, c] of [[1, 0], [0, 1]]) for (const e of [-1, 1]) { const u = (k - 0.5) * 22, x = px + (a ? u : e * 58), y = m + (c ? u : e * 58); g.fillRect(x - 3, y - 3, 6, 6); } pen = [px + 58, m + 55]; }      // the piers of the arcade
  if (done(4)) { box(g, r, px - 28, m - 28, 56, 56, 1.6, 0.6); g.lineWidth = 1.4; g.beginPath(); g.arc(px, m, 10, 0, TAU); g.stroke(); pen = [px + 10, m]; }      // the Concourse and its eye
  if (done(5)) { for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const e of [-6, 6]) stroke(g, r, px + a * 28 + c * e, m + c * 28 + a * e, px + a * 58 + c * e, m + c * 58 + a * e, 1.3, 0.5); pen = [px + 6, m - 58]; }      // the bridges
  if (done(6)) { g.save(); g.beginPath(); g.rect(px - 55, m - 55, 110, 110); g.rect(px - 28, m - 28, 56, 56); g.clip('evenodd'); hatch(g, r, px - 55, m - 55, 110, 110, 5, 0.8, 0.55); g.restore(); pen = [px + 50, m - 30]; }      // the well, in shadow
  if (done(7)) { for (const e of [-1, 1]) for (let k = 0; k < 9; k++) stroke(g, r, px + e * 40, m - 24 + k * 6, px + e * 48, m - 24 + k * 6, 1, 0.3); pen = [px + 48, m + 24]; }      // the stairs
  if (done(8)) {                                             // which way is north
    const cx = px + s + 114, cy = 84; g.lineWidth = 0.9; g.beginPath(); g.arc(cx, cy, 30, 0, TAU); g.stroke();
    for (let k = 0; k < 8; k++) { const a = k * TAU / 8 - 0.3, len = k % 2 ? 14 : 26; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a - 0.22) * len * 0.35, cy + Math.sin(a - 0.22) * len * 0.35); g.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len); g.closePath(); if (k % 2) g.stroke(); else g.fill(); }
    lettering(g, 'N?', cx + 44, cy - 22, 20); pen = [cx + 30, cy + 4];
  }
  if (done(9)) {                                             // the next tower, as much of it as the sheet has room for, and the bridges that do not meet
    g.save(); g.beginPath(); g.rect(20, 20, W - 40, H - 40); g.clip(); box(g, r, px + s + 228, m - s, 2 * s, 2 * s, 2.4, 0.8); box(g, r, px + s + 234, m - s + 6, 2 * s - 12, 2 * s - 12, 0.9, 0.6); g.restore();
    stroke(g, r, px + s, m - 6, px + s + 70, m - 6, 1.3, 0.5); stroke(g, r, px + s, m + 6, px + s + 62, m + 6, 1.3, 0.5); stroke(g, r, px + s + 228, m - 6, px + s + 160, m - 6, 1.3, 0.5); stroke(g, r, px + s + 228, m + 6, px + s + 152, m + 6, 1.3, 0.5);
    g.setLineDash([2, 6]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(px + s + 74, m); g.lineTo(px + s + 148, m); g.stroke(); g.setLineDash([]); pen = [px + s + 152, m + 6];
  }
  if (done(10)) {                                            // what it is
    const cw = 250, ch = 62, cx = W - cw - 34, cy = H - ch - 34; g.fillStyle = '#fff'; g.fillRect(cx, cy, cw, ch); g.fillStyle = '#000'; box(g, r, cx, cy, cw, ch, 1.8, 0.8);
    lettering(g, 'A PLAN of the INTERSTICE', cx + cw / 2, cy + 22, 16, { upright: true, fit: cw - 70, spaced: 1.5 }); lettering(g, 'as far as it goes', cx + cw / 2, cy + 45, 17, { fit: cw - 22 }); pen = [cx + cw - 30, cy + 48];
  }
  if (done(10)) {                                            // and, on the two days that are left to the sheet, what swims between the bridges' ends (the koi, below): one pale and one dark, head to tail
    const kx = px + s + 111, ky = m, L = 19;
    [0, 1].forEach((i) => {
      const a = 0.5 + i * PI; g.save(); g.translate(kx + Math.cos(a) * 10, ky + Math.sin(a) * 10); g.rotate(a + PI / 2);
      g.beginPath(); g.moveTo(L * 0.5, 0); g.bezierCurveTo(L * 0.3, -L * 0.24, -L * 0.1, -L * 0.17, -L * 0.28, -L * 0.03); g.lineTo(-L * 0.5, -L * 0.17); g.lineTo(-L * 0.4, 0); g.lineTo(-L * 0.5, L * 0.17); g.lineTo(-L * 0.28, L * 0.03); g.bezierCurveTo(-L * 0.1, L * 0.17, L * 0.3, L * 0.24, L * 0.5, 0); g.closePath();
      g.fillStyle = i ? '#000' : '#fff'; g.fill(); g.lineWidth = 1.1; g.stroke();
      g.fillStyle = i ? '#fff' : '#000'; g.beginPath(); g.arc(L * 0.08, 0, L * 0.075, 0, TAU); g.fill(); g.fillStyle = '#000';
      for (const e of [-1, 1]) { g.lineWidth = 0.9; g.beginPath(); g.moveTo(L * 0.22, e * L * 0.15); g.lineTo(L * 0.06, e * L * 0.31); g.stroke(); }
      g.restore();
    });
    lettering(g, 'Koi (two)', kx, ky + 31, 15);
  }
  if (done(11)) {                                            // and where he is in it
    const dx = px + 24, dy = m - s + 13; stroke(g, r, dx - 5, dy - 5, dx + 5, dy + 5, 1.6, 0.2); stroke(g, r, dx - 5, dy + 5, dx + 5, dy - 5, 1.6, 0.2);
    stroke(g, r, dx + 8, dy - 8, px + s + 24, m - s - 14, 0.7, 0.8); lettering(g, 'Self (one of)', px + s + 28, m - s - 16, 17, { align: 'left' }); pen = [px + s + 124, m - s - 12];
  }
  // The pen: a quill, its point where he stopped.
  const [qx, qy] = pen, a = -0.62, ux = Math.cos(a), uy = Math.sin(a), len = 150;
  g.lineWidth = 2; g.beginPath(); g.moveTo(qx, qy); g.lineTo(qx + ux * len, qy + uy * len); g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(qx + ux * 44, qy + uy * 44); g.quadraticCurveTo(qx + ux * 90 - uy * 26, qy + uy * 90 + ux * 26, qx + ux * (len + 8), qy + uy * (len + 8)); g.quadraticCurveTo(qx + ux * 96 + uy * 15, qy + uy * 96 - ux * 15, qx + ux * 44, qy + uy * 44); g.fill(); g.lineWidth = 1.3; g.stroke(); g.fillStyle = '#000';
  for (let k = 0; k < 9; k++) { const t = 52 + k * 10; stroke(g, r, qx + ux * t, qy + uy * t, qx + ux * (t + 9) - uy * (12 - k * 0.6), qy + uy * (t + 9) + ux * (12 - k * 0.6), 0.6, 0.3); }
  // The spectacles.
  const gx = 262, gy = H - 50; g.lineWidth = 2;
  for (const e of [0, 46]) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(gx + e, gy, 17, 13, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#000'; }
  g.beginPath(); g.arc(gx + 23, gy + 3, 7, PI * 1.15, PI * 1.85); g.stroke(); stroke(g, r, gx - 17, gy - 2, gx - 40, gy - 20, 1.6, 0.4); stroke(g, r, gx + 63, gy - 2, gx + 92, gy - 16, 1.6, 0.4);
}

// The time by the clock, in seconds since 1970, which is what places the loose sheet and sets the armillary sphere's
// rings; or the time a test or a picture has asked for, so that it sees the same thing twice ("cfg":{"clock":92}).
//
// #clock= and a number of seconds after the address, and a reload, makes the clock read that as the page opens and run
// on from there, for this visitor only: the sheet, the sphere and which phrase of the chant is sung all go by it. It is
// for seeing what the clock brings round seldom. The song begins again when the clock reads 1 (and every 1440 after),
// so #clock=1410 is half a minute before the sphere's rings all lie flat and the first phrase is sung.
const clockAsked = (hash, now) => { const asked = new URLSearchParams(hash.replace(/^#/, '')).get('clock'); return asked !== null && /^\d+(\.\d+)?$/.test(asked) ? +asked - now : 0; };
let clockShift = clockAsked(location.hash, Date.now() / 1000);      // seconds this visitor's clock is ahead of the true one
const liveClock = () => Date.now() / 1000 + clockShift;
const clockReads = (n) => { clockShift = n - Date.now() / 1000; };      // put this visitor's clock to n, to run on from there: what #clock= does as the page opens. For a stop of a tour (70-tour.js), and the tests
const wallClock = () => (TEST && typeof TEST.clock === 'number' ? TEST.clock : liveClock());

// --- the armillary sphere keeps the song's time -------------------------------------------------------
// Its three outer rings are a cage, fixed to one another. Each of the three inside it swings about a diameter of its
// own, across the cage's horizon ring, at a rate of its own: so many half turns in the time the song takes to come
// round, which is twelve phrases of two minutes (CHANT and PHRASES in src/70-sound.js). A whole number of half turns,
// so that as the song begins again all three lie flat in the horizon ring, one inside another; and the first two have
// a number that twelve goes into, so that those two lie flat as every phrase begins. The third does so at no other
// phrase's beginning than the first. Nothing says any of this to the visitor.
//
// There is no axis through the sphere, and must not be: a ring that swings so passes through the poles at every half
// turn, and when there was a rod there the rings cut through it (the owner saw it, 19 December 2026). Hanging the
// rings on the axis instead was tried and was dull; the owner chose to take the axis away, since the whole thing
// hangs on nothing in any case. Each ring keeps to a shell of its own size, so they touch neither each other, nor the
// cage outside them, nor the world in the middle.
const SPHERE = { turns: [24, -36, 17], pivot: [0, PI / 3, 2 * PI / 3], still: [0.41, 0.9, PI / 2] };      // half turns in a round of the song; where on the horizon each ring's pivot is; how they stand for a visitor who has asked for less motion
// How far each inner ring has swung from flat, in radians, at `wall` (seconds since 1970). A phrase begins a second
// into its two minutes (chantFrame), and the rings are flat then and not at the stroke of the clock.
function sphereAt(wall) {
  const round = CHANT.every * PHRASES.length, into = (((wall - 1) % round) + round) % round;
  return SPHERE.turns.map((n) => PI * n * into / round);
}

// --- a loose sheet, falling ----------------------------------------------------------------------------
// One sheet from an atlas drifts down the north-east corner of the well, swaying and turning over as a leaf does. It
// is the same sheet every time: the tower repeats, so the one that drops out of sight below is the one that appears
// above. Where it is comes from the clock, as the chant's phrase does, so that everybody sees it in the same place.
//
// There is a sheet in every other period of the tower, not in every one (the owner, 19 December 2026: it came by too
// often, and falling more slowly it looked wrong). So it is 48 seconds passing through a period and then 48 seconds
// are empty. The page keeps a visitor's height within one period (keepWithinTower), and when it moves them a period
// the sheets must be moved with them or they would jump: `climbed` counts the periods. Two visitors who have climbed
// a different number, one odd and one even, see the sheet 48 seconds apart, though they are drawn standing together.
//
// That corner of the well is a clear shaft from x = 6 to 9 and z = -12.5 to -6.45: the Concourse on one side, the flight
// from the east bridge on another, a long flight on the third and the arcade on the fourth, and nothing across it at
// any height. The sway keeps the sheet inside it with room to spare (a test says so). It is not solid.
const LOOSE = { x: 7.45, z: -9.5, w: 0.72, h: 0.5, every: 96, apart: 2 * TOWER_H, climbed: 0 };      // the middle of its fall; its size; seconds from one floor to the same floor again; how far one sheet is above the next; the periods this visitor has been moved down by, less those moved up
// The height one of the sheets is drawn at, for a visitor who has climbed so many periods: within one spacing of the floor.
const looseY = (y, climbed) => (((y - climbed * TOWER_H) % LOOSE.apart) + LOOSE.apart) % LOOSE.apart;
// Where it is at a time by the clock (seconds): its middle, and the way it is turned, as three angles (about the
// upright, then about its own length, then a little in its own plane). It lies nearly flat on the air and slides from
// side to side across its length, banking into each slide as a falling leaf does, and all the while it is coming slowly
// over, so that both its faces are seen from any floor.
function looseAt(t) {
  const swing = TAU * (t % 6.4) / 6.4, slow = TAU * (t % 29) / 29, yaw = TAU * (t % 76) / 76 + 0.5 * Math.sin(slow);
  const slide = 0.62 * Math.sin(swing);
  return {
    x: LOOSE.x + slide * Math.sin(yaw) + 0.12 * Math.sin(slow),
    y: LOOSE.apart * (1 - (t % LOOSE.every) / LOOSE.every) - 0.16 * Math.cos(2 * swing),      // quicker through the middle of each slide than at its ends
    z: LOOSE.z + slide * Math.cos(yaw) + 1.15 * Math.sin(slow + 1),
    yaw, tip: -Math.PI / 2 + 0.85 * Math.cos(swing) + TAU * (t % 38) / 38, roll: 0.22 * Math.sin(swing + 0.6),
  };
}
function drawLoose(g, W, H, r) {
  box(g, r, 4, 4, W - 8, H - 8, 7, 0.9); box(g, r, 18, 18, W - 36, H - 36, 1.6, 0.6);      // a heavy edge: it is seen small, and from far off
  g.save(); g.beginPath(); g.rect(19, 19, W - 38, H - 38); g.clip();
  for (let k = 0; k < 12; k++) { const a = k * TAU / 12 + 0.2; stroke(g, r, W * 0.7, H * 0.36, W * 0.7 + Math.cos(a) * W, H * 0.36 + Math.sin(a) * W, k % 3 ? 0.7 : 1.3, 0); }
  const coast = (grow) => { g.beginPath(); for (let i = 0; i <= 60; i++) { const a = i * TAU / 60, rad = 62 + grow + 13 * Math.sin(3 * a + 1) + 8 * Math.sin(5 * a); g[i ? 'lineTo' : 'moveTo'](W * 0.3 + Math.cos(a) * rad * 1.2, H * 0.52 + Math.sin(a) * rad * 0.8); } g.closePath(); };
  for (const [grow, weight] of [[14, 0.9], [8, 1.1], [3, 1.3]]) { coast(grow); g.lineWidth = weight; g.stroke(); }
  coast(0); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 3.4; g.stroke(); g.fillStyle = '#000';
  for (let m = 0; m < 4; m++) { const x = W * 0.2 + m * 22, y = H * 0.5 + (m % 2) * 12; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x - 9, y + 6); g.lineTo(x, y - 7); g.lineTo(x + 9, y + 6); g.stroke(); }
  g.restore();
  lettering(g, 'Sheet XIV', W - 88, H - 58, 24); lettering(g, '(not lost)', W - 88, H - 34, 18);
}
function drawLooseBack(g, W, H, r) { box(g, r, 4, 4, W - 8, H - 8, 7, 0.9); hatch(g, r, 8, 8, W - 16, H - 16, 26, 0.5, 0.7); }      // its other side: bare, and in a little shadow
const LOOSE_VERTEX = /* glsl */`
attribute vec3 aOffset; attribute float aShade;
uniform vec3 uAt; uniform mat3 uTurn;
varying vec3 vPos; varying vec2 vUv; varying float vShade;
void main() { vPos = uTurn * position + uAt + aOffset; vUv = uv; vShade = aShade; gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0); }`;

// --- two koi, under the broken bridge ---------------------------------------------------------------------
// Two koi swim round and round in the chasm north of the tower, between the end of the broken bridge and the end of
// the one that comes to meet it, as if the chasm held water. They are in ink like everything else: one pale with a few
// dark patches, one dark with a pale saddle. Nothing points to them. A visitor who walks to the end of the bridge, where
// there is no balustrade, and looks down, sees them come out from under their feet; they can be seen from the belvedere
// below it too. The owner chose the place (2 January 2027): "something people can find without getting their face
// rubbed in it". A corner of the well was tried first and dropped: a balustrade's coping hides whatever is more than
// about fifty degrees below level, so nothing in the well can be looked down on, only across at, and there the koi
// were small and lost in the hatching.
//
// There is one pair, not a pair to every period of the tower, and they are always the same distance below the eye of
// whoever is looking (the owner, the same day): so each visitor has their own pair, at their own height, and two people
// on different floors do not see them in the same place. Where they are on their round comes from the clock, as the
// loose sheet's place does, so at least they are at the same point of it for everybody.
//
// Their round keeps between the two bridges' ends and their broken stones, which are at z = -26.2 and -29.8, but for the
// tip of a tail, and that only at the height of the stones, where nobody is placed to see it. They are not solid, and
// nothing of this tower's is in their way (a test says so, test/papers.json). If the bridge is changed, look at this again.
const KOI = { x: 0, z: -28, round: 1.65, deep: 5, long: 1.05, lap: 52, beat: 2.1, swing: 0.15, line: 0.016 };      // the middle of their round, and how wide it is; metres below the eye; a fish's length; seconds to go round, and to one stroke of the tail; how far the tail swings, and how thick a fish's outline is, in lengths
// Where each is at a time by the clock (seconds): how far round (radians, from the east by the south), how far from the
// middle, how far above or below the other, and where it is in the stroke of its tail. The second keeps about half a round
// from the first, a little nearer the middle, and neither keeps exactly to anything.
function koiAt(t) {
  const part = (period, shift = 0) => TAU * (t % period) / period + shift;
  return [0, 1].map((i) => ({
    a: part(KOI.lap) + i * (PI + 0.35 * Math.sin(part(67))),
    r: KOI.round + (i ? -0.16 : 0.1) + 0.1 * Math.sin(part(37, i * 2)),
    y: (i ? -0.14 : 0.1) + 0.06 * Math.sin(part(23, i)),
    beat: part(KOI.beat, i * 1.3),
  }));
}
let paintKoi = () => {};                                   // set by furnish; puts them where they are for this frame (90-walk.js calls it)
// A koi is built straight, nose at z = 0.5 and the root of its tail at -0.42, in lengths; this bends it along its round
// and sends the stroke of its tail down it, and then it is inked like anything else (the fragment shader is the ink's own).
const KOI_VERTEX = /* glsl */`
attribute vec4 aEdge; attribute vec4 aParam;
uniform vec4 uFish;            // how far round its middle is; how far from the middle of the round; its height; where its tail is in its stroke
uniform vec4 uPond;            // the middle of the round (x, z); how long a fish is; how far its tail swings
uniform float uHull;           // more than nothing for the fish's outline: the same shape a little swollen, seen from within, and all ink
varying vec3 vPos; varying vec3 vN; varying vec2 vUv; varying vec4 vEdge; varying vec4 vParam; varying vec3 vTint;
void main() {
  vTint = vec3(-1.0);
  float size = uPond.z, back = clamp((0.3 - position.z) / 1.1, 0.0, 1.0);      // the head is nearly still, and the tail swings most
  float amp = uPond.w * back * back, ph = uFish.w + position.z * 5.5;
  float side = amp * sin(ph), slope = amp * 5.5 * cos(ph) - 2.0 * uPond.w * back / 1.1 * sin(ph);
  float bend = atan(slope), cb = cos(bend), sb = sin(bend);
  vec3 n = vec3(normal.x * cb + normal.z * sb, normal.y, normal.z * cb - normal.x * sb);
  float a = uFish.x + position.z * size / uFish.y;
  vec3 away = vec3(cos(a), 0.0, sin(a)), on = vec3(-away.z, 0.0, away.x);      // from the middle of the round, and the way it swims
  vec3 p = vec3(uPond.x, uFish.z + position.y * size, uPond.y) + away * (uFish.y + (position.x + side) * size);
  vN = n.x * away + vec3(0.0, n.y, 0.0) + n.z * on;
  p += normalize(vN) * uHull * size; vPos = p;
  vUv = uv * size; vEdge = uHull > 0.0 ? vec4(1000.0) : aEdge * size; vParam = uHull > 0.0 ? vec4(0.0, 3.0, 0.0, 0.0) : aParam;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
// One koi's shape. `dark` says which parts of its back are dark: (how far along, from 1 at the nose to 9 at the tail; how
// far round, 0 to 4 across the back from its right side to its left).
function koiShape(dark) {
  const b = makeBuilder(2), SIDES = 10, pale = -0.3, deep = 0.72;
  // Rings from the nose back: [how far along, half its width, half its height, the height of its middle].
  const rings = [[0.5, 0.012, 0.012, 0], [0.46, 0.05, 0.04, 0], [0.38, 0.085, 0.07, 0.005], [0.26, 0.115, 0.1, 0.01], [0.1, 0.13, 0.125, 0.015], [-0.06, 0.12, 0.12, 0.012], [-0.2, 0.09, 0.1, 0.008], [-0.32, 0.055, 0.075, 0.004], [-0.42, 0.028, 0.055, 0], [-0.44, 0.004, 0.03, 0]];
  const ringAt = ([z, rx, ry, cy], t) => [rx * Math.cos(t), cy + ry * Math.sin(t), z];
  rings.forEach((B, m) => {
    if (!m) return;
    const A = rings[m - 1], rm = (A[1] + A[2] + B[1] + B[2]) / 4;
    const n = (t) => {                                     // which way the skin faces: square to the ring and to the line from ring to ring, and outward (as for the cowl, 80-visitors.js)
      const a = ringAt(A, t), c = ringAt(B, t), u = ringAt(A, t + 0.01), v = ringAt(A, t - 0.01), ring = [u[0] - v[0], u[1] - v[1], u[2] - v[2]], along = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const x = [ring[1] * along[2] - ring[2] * along[1], ring[2] * along[0] - ring[0] * along[2], ring[0] * along[1] - ring[1] * along[0]], way = x[0] * Math.cos(t) + x[1] * Math.sin(t) >= 0 ? 1 : -1;
      return [x[0] * way, x[1] * way, x[2] * way];
    };
    for (let i = 0; i < SIDES; i++) {
      const t0 = i * TAU / SIDES, t1 = t0 + TAU / SIDES;
      b.quad(ringAt(A, t0), ringAt(A, t1), ringAt(B, t1), ringAt(B, t0), { face: n((t0 + t1) / 2), normals: [n(t0), n(t1), n(t1), n(t0)], round: 1, ink: [0, 0, 0, 0],
        uv: [[t0 * rm, A[0]], [t1 * rm, A[0]], [t1 * rm, B[0]], [t0 * rm, B[0]]], shade: i < 5 && dark(m, i) ? deep : pale });
    }
  });
  // Fins. The two by the head, swept back, are what says "koi" from above; two smaller further back; a line of fin along
  // the back; and a long tail that lies over a little, as a koi's does, so that it is seen from above as well as from beside.
  const fin = (p, face, ink) => b.quad(...p, { face, ink, shade: pale });
  for (const e of [-1, 1]) {
    fin([[e * 0.1, -0.02, 0.31], [e * 0.24, -0.04, 0.26], [e * 0.31, -0.05, 0.17], [e * 0.105, -0.02, 0.26]], [0, 1, 0], [1, 1, 0, 0]);      // by the head: rounded, in two pieces
    fin([[e * 0.105, -0.02, 0.26], [e * 0.31, -0.05, 0.17], [e * 0.27, -0.05, 0.09], [e * 0.11, -0.02, 0.21]], [0, 1, 0], [0, 1, 1, 0]);
    fin([[e * 0.09, -0.06, -0.01], [e * 0.08, -0.06, -0.09], [e * 0.19, -0.09, -0.17], [e * 0.17, -0.08, -0.06]], [0, 1, 0], [0, 1, 1, 1]);
    fin([[0, 0.12, 0.14], [0, 0.185, 0.04], [0, 0.16, -0.18], [0, 0.1, -0.24]], [e, 0, 0], [1, 1, 1, 0]);
    fin([[0, 0.03, -0.4], [e * 0.1, 0.04, -0.56], [e * 0.17, 0.05, -0.74], [0, 0.02, -0.6]], [0, 1, 0], [1, 1, 1, 0]);       // the tail: two lobes, spread
  }
  return b.geometry(true);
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

// --- the directory ------------------------------------------------------------------------------------
// A plan of the lowest storey, on the stand on the Concourse (STAND in 40-scene.js), that says which arch leads where.
// It is the Cartographer's, and is not to be relied on except about the portals: those are put on it from PORTALS,
// each at its own arch, so a destination added there is on the plan without anybody remembering to draw it. It lies
// the way the place does: its north is north for whoever reads it from the south, which is where the stand is read from.
// It is of one storey, and says so; beside it is the tower from the side, a storey to a row, saying what is on each
// and how many portals, which is also counted from PORTALS. Nothing on it says that the tower comes round again.
// It is all ink. A wash of each portal's colour over its arch was tried, and the owner had it taken off (19 December
// 2026): colour here is what comes from other worlds, and the place loses something each time more is added.
const PLAN = { w: 960, h: 640, cx: 290, cy: 335, s: 10, wide: 1.2 };      // the drawing's size on the sheet; where the middle of the tower is on it; how many of its points to a metre of tower; how wide it is on the stand, in metres
const planAt = (x, z) => [PLAN.cx + x * PLAN.s, PLAN.cy + z * PLAN.s];    // where a spot in the tower is on the drawing
const COUNT = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
// What the plan says of each portal. One list, made from PORTALS, for the drawing, for the colours, and for the test
// that the plan tells the truth (__dbg.directory). x, z: the middle of its arch at the wall's inner face.
function directoryEntries() {
  return PORTALS.map((p) => {
    const at = bayPlace(...p.bay);
    return { key: p.key, bay: p.bay, name: p.label.replace(/^the /, '') + ['', ', one up', ', two up'][p.bay[0]], number: 'Nº ' + ROMAN(p.number), x: at.x, z: at.z, nx: at.nx, nz: at.nz };
  });
}
function drawDirectory(g, W, H, r) {
  const S = PLAN.s, at = planAt, cx = PLAN.cx, cy = PLAN.cy;
  const span = ([a, c], [e, f]) => [Math.min(a, e), Math.min(c, f), Math.abs(e - a), Math.abs(f - c)];      // a rectangle of the drawing, from two of its corners
  const rect = (xa, za, xb, zb) => span(at(xa, za), at(xb, zb));                                              // and from two corners in the tower
  const white = (q) => { g.fillStyle = '#fff'; g.fillRect(...q); g.fillStyle = '#000'; };
  const turned = (text, x, y, size, o) => { g.save(); g.translate(x, y); g.rotate(-PI / 2); g.font = 'italic ' + size + 'px ' + FELL; const w = g.measureText(text).width; if (o && o.patch) white([-w / 2 - 4, -size * 0.62, w + 8, size * 1.24]); lettering(g, text, 0, 0, size); g.restore(); };
  box(g, r, 3, 3, W - 6, H - 6, 2.4, 0.9); box(g, r, 11, 11, W - 22, H - 22, 0.8, 0.6);

  // The well, in shadow: all that is inside the arcade but the Concourse, the bridges and the flights from them.
  const bridges = [[-BRIDGE, -ARC0, BRIDGE, -CON], [-BRIDGE, CON, BRIDGE, ARC0], [-ARC0, -BRIDGE, -CON, BRIDGE], [CON, -BRIDGE, ARC0, BRIDGE]];
  const flights = [[STAIR0, BRIDGE, STAIR1, ARC0, 'Up'], [STAIR0, -ARC0, STAIR1, -BRIDGE, 'Down (see Up)'], [-STAIR1, -ARC0, -STAIR0, -BRIDGE, 'Up'], [-STAIR1, BRIDGE, -STAIR0, ARC0, 'Down (see Up)']];
  g.save(); g.beginPath(); for (const q of [[-ARC0, -ARC0, ARC0, ARC0], [-CON, -CON, CON, CON], ...bridges, ...flights]) g.rect(...rect(...q)); g.clip('evenodd');
  hatch(g, r, ...rect(-ARC0, -ARC0, ARC0, ARC0), 5, 0.8, 0.5); g.restore();

  // The outer wall; the arcade, with its piers; the Concourse and its eye, with the sphere in it; the bridges; the flights.
  box(g, r, ...rect(-WALL1, -WALL1, WALL1, WALL1), 2.6, 0.8); box(g, r, ...rect(-WALL0, -WALL0, WALL0, WALL0), 1.2, 0.6);
  box(g, r, ...rect(-ARC0, -ARC0, ARC0, ARC0), 1, 0.5);
  for (let side = 0; side < 4; side++) {
    for (let n = -2; n < 2; n++) { const a = (n + 0.5) * BAY; g.fillRect(...span(at(...quarter(side, a - 0.68, -ARC1)), at(...quarter(side, a + 0.68, -ARC0)))); }
    g.fillRect(...span(at(...quarter(side, -ARC1, -ARC1)), at(...quarter(side, -ARC0 + 0.2, -ARC0 + 0.2))));
  }
  box(g, r, ...rect(-CON, -CON, CON, CON), 1.8, 0.6); box(g, r, ...rect(-OCU, -OCU, OCU, OCU), 1.4, 0.5);
  g.lineWidth = 1.1; g.beginPath(); g.arc(cx, cy, 1.45 * S, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(cx, cy, 1.45 * S, 0.5 * S, 0.5, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(cx, cy, 1.45 * S, 0.45 * S, -0.9, 0, TAU); g.stroke();
  for (const [xa, za, xb, zb] of bridges) { if (xb - xa < zb - za) for (const x of [xa, xb]) stroke(g, r, ...at(x, za), ...at(x, zb), 1.3, 0.4); else for (const z of [za, zb]) stroke(g, r, ...at(xa, z), ...at(xb, z), 1.3, 0.4); }
  for (const [xa, za, xb, zb, says] of flights) {
    white(rect(xa, za, xb, zb)); box(g, r, ...rect(xa, za, xb, zb), 1.1, 0.4);
    for (let z = za + 1; z < zb - 0.5; z++) stroke(g, r, ...at(xa, z), ...at(xb, z), 0.7, 0.3);
    turned(says, ...at(xa > 0 ? xa - 1.4 : xb + 1.4, (za + zb) / 2), 15, { patch: true });
  }

  // The arches of the outer wall: every bay is a recess, the middle one of each side a way out to a balcony, and a
  // portal has heavy jambs and a bar across its back, which is what is seen through.
  const entries = directoryEntries();
  for (let side = 0; side < 4; side++) for (let bay = -2; bay <= 2; bay++) {
    const p = bayPlace(0, side, bay), corner = (a, d) => at(p.x - p.nz * a + p.nx * d, p.z + p.nx * a + p.nz * d);      // so far across the arch, and so far into the wall
    const line = (a0, d0, a1, d1, weight) => stroke(g, r, ...corner(a0, d0), ...corner(a1, d1), weight, 0.3);
    if (bay === 0) {
      white(span(corner(-1.5, -0.2), corner(1.5, 1.2))); for (const a of [-1.5, 1.5]) line(a, 0, a, 1, 1.6);
      line(-2.6, 1, -2.6, 3.6, 1.1); line(-2.6, 3.6, 2.6, 3.6, 1.1); line(2.6, 3.6, 2.6, 1, 1.1); continue;
    }
    const portal = entries.find((e) => e.bay[1] === side && e.bay[2] === bay);
    white(span(corner(-1.4, -0.2), corner(1.4, 0.8)));
    for (const a of [-1.4, 1.4]) line(a, 0, a, 0.9, portal ? 2.8 : 0.9);
    if (portal) g.fillRect(...span(corner(-1.4, 0.62), corner(1.4, 1)));
  }
  // Each portal's name, beyond the wall by its arch, and its number in the catalogue, as on the plaque over it.
  for (const e of entries) {
    const [px, py] = at(e.x + e.nx, e.z + e.nz);            // its arch, on the wall's outer face
    if (e.nz) {                                            // in the north wall or the south: the name runs away from the middle
      // A name by an arch at the end of the wall is set further out only if the arch next to it on its way to the middle is a
      // portal too, whose name would run into it. Under the south wall there is no room for that second row: it would be off
      // the sheet (docs/DESIGN.md, "Known shortcomings").
      const beside = entries.some((o) => o.nz === e.nz && Math.abs(o.x - e.x * 0.5) < 0.1);
      const out = e.nz < 0 ? -1 : 1, far = Math.abs(Math.round(e.x / BAY)) > 1 && beside ? 50 : 0, y = py + out * (out < 0 ? 62 + far : 36 + far), o = { align: e.x < 0 ? 'right' : 'left' }, x = px + (e.x < 0 ? 12 : -12);
      lettering(g, e.name, x, y, 30, { ...o, fit: 236 }); lettering(g, e.number, x, y + 24, 16, { ...o, upright: true, spaced: 1 });
      stroke(g, r, px, py + out * 3, px, py + out * 22, 1, 0.3);
    } else {
      const out = e.nx > 0 ? 1 : -1, o = { align: out > 0 ? 'left' : 'right' }, x = px + out * 16;
      lettering(g, e.name, x, py - 10, 30, { ...o, fit: out > 0 ? 196 : 70 }); lettering(g, e.number, x, py + 14, 16, { ...o, upright: true, spaced: 1 });
      stroke(g, r, px + out * 3, py, px + out * 12, py, 1, 0.3);
    }
  }

  // Where the reader is: at the stand. And, the tower being what it is, elsewhere.
  const [hx, hy] = at((STAND.x0 + STAND.x1) / 2, (STAND.back + STAND.front) / 2 + 0.4);
  g.beginPath(); g.moveTo(hx, hy - 6); g.lineTo(hx + 5, hy + 3); g.lineTo(hx - 5, hy + 3); g.closePath(); g.fill();
  // It is written under the plan's south-west corner, unless a portal's name is there (the last arch of the south wall on
  // that side), and then under the south-east one.
  const taken = entries.some((e) => e.nz > 0 && e.x < -1.5 * BAY), hereX = taken ? 524 : 34;
  g.setLineDash([3, 5]); g.lineWidth = 1.1; g.beginPath(); g.moveTo(hx + (taken ? 5 : -5), hy + 7); g.lineTo(taken ? 548 : 152, 562); g.stroke(); g.setLineDash([]);
  lettering(g, 'You are here.', hereX, 578, 26, { align: 'left' }); lettering(g, '(Also there.)', hereX, 606, 19, { align: 'left' });
  turned('More of the same', 40, cy, 17);

  // Down the right-hand side: what it is, which way is north, its scale, the other floors, what the marks mean, and his word for it.
  const mx = 830, entriesOn = (storey) => COUNT[entries.filter((e) => e.bay[0] === storey).length] || 'many';
  box(g, r, 722, 26, 216, 104, 1.8, 0.8); box(g, r, 728, 32, 204, 92, 0.7, 0.5);
  lettering(g, 'A TRUE PLAN', mx, 54, 22, { upright: true, spaced: 2, fit: 176 }); lettering(g, 'of the INTERSTICE', mx, 80, 17, { upright: true, spaced: 1.5, fit: 180 }); lettering(g, 'this floor only, corrected', mx, 105, 18, { fit: 190 });
  const ry = 176; g.lineWidth = 0.9; g.beginPath(); g.arc(mx, ry, 27, 0, TAU); g.stroke();
  for (let k = 0; k < 8; k++) { const a = k * TAU / 8 - PI / 2, len = k % 2 ? 13 : 24; g.beginPath(); g.moveTo(mx, ry); g.lineTo(mx + Math.cos(a - 0.22) * len * 0.35, ry + Math.sin(a - 0.22) * len * 0.35); g.lineTo(mx + Math.cos(a) * len, ry + Math.sin(a) * len); g.closePath(); if (k % 2) g.stroke(); else g.fill(); }
  lettering(g, 'North, provisionally', mx, ry + 43, 16, { fit: 200 });
  stroke(g, r, 740, 250, 920, 250, 1.6, 0.4); for (let k = 0; k <= 4; k++) stroke(g, r, 740 + k * 45, 244, 740 + k * 45, 256, 1.1, 0.2);
  lettering(g, 'Scale: 1 to 1, elsewhere', mx, 270, 15, { fit: 200 });
  // The other floors: the tower from the side, a storey to a row. What is above the top one and below this one is the
  // same three again, and the plan does NOT say so: the owner wants a visitor to find that out by climbing (19 December
  // 2026). It says only that they are unknown, in Latin: an unknown storey, an unknown land.
  const rows = [[null, 'Tabulatum incognitum'], [2, 'The stacks. A desk.'], [1, 'A gallery. Half a bridge.'], [0, 'THIS FLOOR'], [null, 'Terra incognita']];
  let ty = 296;
  for (const [storey, says] of rows) {
    const tall = storey === null ? 22 : 42, x0 = 734, x1 = 790;
    if (storey === null) { g.setLineDash([3, 4]); g.lineWidth = 1; g.strokeRect(x0, ty, x1 - x0, tall); g.setLineDash([]); lettering(g, says, x1 + 10, ty + tall / 2, 13, { align: 'left', fit: 136 }); }
    else {
      box(g, r, x0, ty, x1 - x0, tall, storey === 0 ? 2.4 : 1.2, 0.4); for (const x of [x0 + 12, x1 - 12]) stroke(g, r, x, ty, x, ty + tall, 0.7, 0.3);      // the wall each side, and the arcade within it
      if (storey === 0) { hatch(g, r, x0 + 13, ty + 1, x1 - x0 - 26, tall - 2, 5, 0.8, 0.5); const cxh = (x0 + x1) / 2, cyh = ty + tall / 2; white([cxh - 8, cyh - 9, 16, 16]); g.beginPath(); g.moveTo(cxh, cyh - 6); g.lineTo(cxh + 5, cyh + 3); g.lineTo(cxh - 5, cyh + 3); g.closePath(); g.fill(); }
      lettering(g, says, x1 + 10, ty + 13, storey === 0 ? 14 : 15, { align: 'left', fit: 136, upright: storey === 0, spaced: storey === 0 ? 1.5 : 0 });
      lettering(g, 'Portals: ' + entriesOn(storey) + '.', x1 + 10, ty + 30, 14, { align: 'left', fit: 136 });
    }
    ty += tall;
  }
  for (const [y, heavy, says] of [[486, true, 'a portal'], [510, false, 'an arch that leads nowhere, yet']]) {
    for (const x of [738, 764]) stroke(g, r, x, y - 7, x, y + 7, heavy ? 2.8 : 0.9, 0.2); if (heavy) g.fillRect(738, y - 8, 26, 5); else stroke(g, r, 738, y - 7, 764, y - 7, 0.9, 0.2);
    lettering(g, says, 776, y, 16, { align: 'left', fit: 160 });
  }
  lettering(g, 'All portals verified.', mx - 14, 550, 20, { fit: 180 }); lettering(g, 'Nothing else is.', mx - 14, 575, 20, { fit: 180 }); lettering(g, 'C.', 918, 600, 30, { align: 'right' });
}

// --- the panels the drawings are pasted on --------------------------------------------------------
const decals = { pos: [], uv: [], shade: [], idx: [], n: 0 };
// One panel: on side `side` of the tower (as 40-scene.js turns it), centred at (x, y, z) of the unturned tower, w wide and h
// high, facing `face` ('S' south, into the tower from its north wall, or 'N' north, out from it). turn: quarter turns of
// the drawing itself, for a door hung on its side. shade: how far in shadow it is.
function decal(name, side, x, y, z, w, h, face = 'S', turn = 0, shade = 0) {
  const s = sheet.slots[name], dir = face === 'S' ? 1 : -1;
  const u0 = s.x / SHEET, u1 = (s.x + s.w) / SHEET, v0 = 1 - (s.y + s.h) / SHEET_H, v1 = 1 - s.y / SHEET_H;
  let uv = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; for (let t = 0; t < turn; t++) uv = [uv[3], uv[0], uv[1], uv[2]];
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, c], k) => {
    const [px, pz] = quarter(side, x + a * dir * w / 2, z);
    decals.pos.push(px, y + c * h / 2, pz); decals.uv.push(uv[k][0], uv[k][1]); decals.shade.push(shade);
  });
  decals.idx.push(decals.n, decals.n + 1, decals.n + 2, decals.n, decals.n + 2, decals.n + 3); decals.n += 4;
}

// A panel that is anywhere: its middle, the direction that is to the right for whoever reads it, the direction up its
// page, its size, and how far it is turned in its own plane (radians, anticlockwise to the reader).
function panel(name, [x, y, z], right, up, w, h, tilt = 0, shade = 0) {
  const s = sheet.slots[name], cs = Math.cos(tilt), sn = Math.sin(tilt);
  const u0 = s.x / SHEET, u1 = (s.x + s.w) / SHEET, v0 = 1 - (s.y + s.h) / SHEET_H, v1 = 1 - s.y / SHEET_H;
  [[-1, -1, u0, v0], [1, -1, u1, v0], [1, 1, u1, v1], [-1, 1, u0, v1]].forEach(([a, c, u, v]) => {
    const e = (a * w * cs - c * h * sn) / 2, f = (a * w * sn + c * h * cs) / 2;
    decals.pos.push(x + right[0] * e + up[0] * f, y + right[1] * e + up[1] * f, z + right[2] * e + up[2] * f); decals.uv.push(u, v); decals.shade.push(shade);
  });
  decals.idx.push(decals.n, decals.n + 1, decals.n + 2, decals.n, decals.n + 2, decals.n + 3); decals.n += 4;
}
// One pinned to an upright wall that faces (nx, nz).
function pinned(name, at, [nx, nz], w, tilt = 0, shade = 0) { const s = sheet.slots[name]; panel(name, at, [nz, 0, -nx], [0, 1, 0], w, w * s.h / s.w, tilt, shade); }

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
uniform float uFog, uTime; uniform vec3 uWash;
varying vec3 vPos; varying vec3 vTint; varying vec2 vAt;
void main() {
  // vAt: across the arch, -1 to 1, and out from the wall, 0 to 1. Strongest at the threshold, gone at the edges.
  float reach = max(0.0, 1.0 - length(vec2(vAt.x * (0.55 + 0.45 * vAt.y), vAt.y)));
  float amount = pow(reach, 1.5) * (0.92 + 0.08 * sin(uTime * 0.9 + vAt.y * 5.0)) * (1.0 - smoothstep(0.2, 0.8, length(vPos - cameraPosition) / uFog));
  amount *= mix(1.0, uWash.z, smoothstep(uWash.x, uWash.y, length(vPos - cameraPosition)));      // paler from far off, as the portal is (PORTAL_WASH, 60-portal.js)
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
  // The Cartographer's papers, in the lowest part of the sheet: six slips that stay, two that are the day's, and the map.
  Object.entries(NOTES).forEach(([name, text], n) => sheetSlot('note-' + name, 8 + n * 336, 2040, 320, 224, (g, W, H, r) => slip(g, W, H, r, null, text)));
  sheetSlot('note-erratum', 8, 2272, 320, 224, (g, W, H, r) => slip(g, W, H, r, ['ERRATUM', papersFor(DAY).number], papersFor(DAY).erratum, false));
  sheetSlot('note-survey', 344, 2272, 320, 224, (g, W, H, r) => slip(g, W, H, r, 'SURVEYED TODAY', papersFor(DAY).survey, false));
  sheetSlot('desk-map', 1016, 2272, 640, 280, drawDeskMap);
  sheetSlot('loose', 680, 2272, 320, 224, drawLoose);
  sheetSlot('loose-back', 1664, 2272, 320, 224, drawLooseBack);
  sheetSlot('directory', 8, 2568, PLAN.w, PLAN.h, drawDirectory);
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
      // The arches that lead nowhere take the words of WAITING in turn. A portal put in an arch whose plaque people have
      // read takes that plaque's turn with it (`was` in its line of PORTALS), so that every other arch keeps its words.
      if (portal && portal.was) { if (WAITING[waiting % WAITING.length] !== portal.was) throw new Error('the plaque over the arch of ' + portal.key + ' was not "' + portal.was + '"'); waiting++; }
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
  // What the Cartographer has left. Each is somewhere a visitor passes, and together they lead up to the desk.
  const top = 2 * STOREY, wallN = -WALL0 + 0.03;
  // On the post at the corner of the balustrade round the eye of the Concourse, to the right of whoever arrives, under its cap.
  pinned('note-gone', [OCU + 0.13, 1.045, OCU + 0.13 + 0.15 + 0.012], [0, 1], 0.26, -0.03, 0.02);
  pinned('note-ago', [2.05, STOREY + 1.52, wallN], [0, 1], 0.36, -0.05, 0.02);                    // beside the arch that the broken bridge leaves by
  pinned('note-up', [ARC0 - 0.03, top + 1.6, -2.7], [-1, 0], 0.4, 0.04, 0.02);                   // on the pier beside the arch that a long flight comes up to, facing whoever climbs it
  pinned('note-view', [-1.78, top + 1.6, wallN], [0, 1], 0.36, 0.06, 0.02);                      // beside the window in the stacks
  pinned('note-borrowed', [5.85, top + 1.5, -WALL1 + 0.17], [0, 1], 0.36, -0.07, 0.02);          // on the shelves next to the desk
  // About the desk: two on the wall above it, and on its slope the map and the erratum.
  pinned('note-back', [DESK.x0 + 0.33, top + 1.74, wallN], [0, 1], 0.36, 0.05, 0.02);
  pinned('note-survey', [DESK.x1 - 0.3, top + 1.7, wallN], [0, 1], 0.36, -0.04, 0.02);
  {
    const run = DESK.front + 0.04 - DESK.ledge, rise = DESK.high - DESK.low, long = Math.hypot(run, rise), up = [0, rise / long, -run / long];      // up the slope, away from whoever stands at the desk
    const on = (x, along) => [x, top + DESK.low + rise * along + 0.006 * run / long, DESK.front + 0.04 - run * along + 0.006 * rise / long];      // a point on the slope, lifted a hair off it
    panel('desk-map', on(DESK.x0 + 0.5, 0.52), [1, 0, 0], up, 0.92, 0.92 * 280 / 640, 0.02);
    panel('note-erratum', on(DESK.x1 - 0.2, 0.5), [1, 0, 0], up, 0.3, 0.21, -0.09);
  }

  // The directory's plan, on the slope of its stand, lifted a hair off it.
  {
    const run = STAND.front - STAND.back, rise = STAND.high - STAND.low, long = Math.hypot(run, rise), lift = 0.006;
    panel('directory', [(STAND.x0 + STAND.x1) / 2, (STAND.low + STAND.high) / 2 + lift * run / long, (STAND.front + STAND.back) / 2 + lift * rise / long], [1, 0, 0], [0, rise / long, -run / long], PLAN.wide, PLAN.wide * PLAN.h / PLAN.w);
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
  const home = cells.filter((v, n) => { const c = n - n % 3; return cells[c] === 0 && cells[c + 2] === 0; });      // the home tower and its copies above and below, which are the ones with portals in
  const sg = lay(home);
  sg.setAttribute('position', new THREE.Float32BufferAttribute(sp.pos, 3)); sg.setAttribute('aTint', new THREE.Float32BufferAttribute(sp.tint, 3)); sg.setAttribute('aAt', new THREE.Float32BufferAttribute(sp.at, 2)); sg.setIndex(sp.idx);
  const sm = new THREE.Mesh(sg, new THREE.ShaderMaterial({ vertexShader: SPILL_VERTEX, fragmentShader: SPILL_FRAGMENT, uniforms: { uFog: inkUniforms.uFog, uTime: inkUniforms.uTime, uWash: { value: new THREE.Vector3(PORTAL_WASH.near, PORTAL_WASH.far, (1 - PORTAL_WASH.most) / (1 - PORTAL_FADED)) } },
    transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor }));
  sm.frustumCulled = false; sm.renderOrder = 6; scene.add(sm);

  // ----- the armillary sphere: rings within rings, turning in the eye of the Concourse on nothing at all. A cage of three
  // rings with the world in it, and three rings inside that, each a mesh of its own since each swings by itself.
  const ring = (b, R, wide, thick, tiltX, tiltZ) => {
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
  const cage = makeBuilder(2);
  ring(cage, 1.45, 0.2, 0.05, 0, 0); ring(cage, 1.45, 0.12, 0.05, PI / 2, 0); ring(cage, 1.45, 0.12, 0.05, PI / 2, PI / 2);      // horizon, and two meridians
  lathe(cage, 0, 0, [[0, -0.34], [0.2, -0.27], [0.32, -0.1], [0.34, 0.05], [0.26, 0.22], [0.12, 0.32], [0, 0.34]], 12, { rings: false });      // the world in the middle, whichever it is
  // The ecliptic, and two that nobody can account for: each made lying flat, and of a size to lie inside the last.
  const inner = [[1.2, 0.22, 0.04], [1.02, 0.1, 0.04], [0.85, 0.09, 0.04]].map(([R, wide, thick]) => { const b = makeBuilder(2); ring(b, R, wide, thick, 0, 0); return b; });
  const copies = [...Array(2 * Math.min(Q.up, 4) + 1).keys()].map((n) => n - Math.min(Q.up, 4));
  const parts = [cage, ...inner].map((b) => { const mesh = new THREE.InstancedMesh(b.geometry(true), inkMaterial, copies.length); mesh.frustumCulled = false; mesh.renderOrder = 4; scene.add(mesh); return mesh; });
  armillary = parts[0];
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), tilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.38, 0, 0.12)), spin = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), at = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  const pivots = SPHERE.pivot.map((a) => new THREE.Vector3(Math.cos(a), 0, Math.sin(a))), swing = new THREE.Quaternion(), turned = new THREE.Quaternion();
  const turnIt = (t) => {
    spin.setFromAxisAngle(UP, t * 0.11); q.copy(spin).multiply(tilt);
    const swung = REDUCED ? SPHERE.still : sphereAt(wallClock()), y = 2.05 + 0.06 * Math.sin(t * 0.5);
    parts.forEach((mesh, i) => {
      turned.copy(q); if (i) turned.multiply(swing.setFromAxisAngle(pivots[i - 1], swung[i - 1]));
      copies.forEach((k, n) => mesh.setMatrixAt(n, M.compose(at.set(0, y + k * TOWER_H, 0), turned, one)));
      mesh.instanceMatrix.needsUpdate = true;
    });
  };
  turnIt(0); if (!REDUCED) animated.push(turnIt);

  // ----- the loose sheet. It is bent a little across its width, as paper is, and has two sides. Left out for a visitor
  // who has asked for less motion: a sheet hanging still in the air would be stranger than none.
  if (!REDUCED) {
    const pos = [], uv = [], shade = [], idx = [], strips = 4, bend = 0.05;
    for (const [name, side] of [['loose', 1], ['loose-back', -1]]) {
      const sl = sheet.slots[name], u0 = sl.x / SHEET, u1 = (sl.x + sl.w) / SHEET, v0 = 1 - (sl.y + sl.h) / SHEET_H, v1 = 1 - sl.y / SHEET_H;
      for (let k = 0; k < strips; k++) {
        const n = pos.length / 3;
        for (const [f, c] of [[k / strips, -1], [(k + 1) / strips, -1], [(k + 1) / strips, 1], [k / strips, 1]]) {
          const a = f * 2 - 1;                             // across the sheet, from -1 to 1; its back is the same shape seen from behind, so its drawing runs the other way
          pos.push(a * LOOSE.w / 2, c * LOOSE.h / 2, bend * (a * a - 0.4)); uv.push(side > 0 ? lerp(u0, u1, f) : lerp(u1, u0, f), c < 0 ? v0 : v1); shade.push(side > 0 ? 0 : 0.06);
        }
        idx.push(...(side > 0 ? [n, n + 1, n + 2, n, n + 2, n + 3] : [n, n + 2, n + 1, n, n + 3, n + 2]));
      }
    }
    const cellList = []; for (let k = -2; k <= 2; k++) cellList.push(0, k * LOOSE.apart, 0);
    const lg = lay(cellList);
    lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); lg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); lg.setAttribute('aShade', new THREE.Float32BufferAttribute(shade, 1)); lg.setIndex(idx);
    const at = new THREE.Vector3(), turn = new THREE.Matrix3(), m4 = new THREE.Matrix4(), euler = new THREE.Euler(0, 0, 0, 'YXZ');
    const lm = new THREE.Mesh(lg, new THREE.ShaderMaterial({ vertexShader: LOOSE_VERTEX, fragmentShader: DECAL_FRAGMENT, uniforms: { uPaper: inkUniforms.uPaper, uInk: inkUniforms.uInk, uNoise: inkUniforms.uNoise, uFog: inkUniforms.uFog, uSheet: { value: sheet.texture }, uAt: { value: at }, uTurn: { value: turn } } }));
    lm.frustumCulled = false; lm.renderOrder = 4; scene.add(lm);
    const fall = () => {
      const p = looseAt(wallClock());
      at.set(p.x, looseY(p.y, LOOSE.climbed), p.z); turn.setFromMatrix4(m4.makeRotationFromEuler(euler.set(p.tip, p.yaw, p.roll)));
    };
    fall(); animated.push(fall);
  }

  // ----- the koi: two meshes, since each is patched in its own way and is in its own place. For a visitor who has asked
  // for less motion they hang where they are, as fish do.
  {
    const shapes = [koiShape((m, i) => (m === 3 && (i === 1 || i === 2)) || (m === 5 && i >= 2) || (m === 6 && i >= 1 && i <= 3) || (m === 8 && i >= 1 && i <= 3)), koiShape((m, i) => m >= 2 && !(m === 4 && i >= 1 && i <= 3) && !(m === 7 && i === 2))];
    const uPond = { value: new THREE.Vector4(KOI.x, KOI.z, KOI.long, KOI.swing) };
    const fish = shapes.map((geometry) => {
      const uFish = { value: new THREE.Vector4() };
      // Drawn twice: itself, and its outline, which the ink's own way of finding a round thing's edge makes too thin to
      // pick a fish out from what is behind it (seen in pictures, 2 January 2027).
      for (const hull of [0, KOI.line]) {
        const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({ vertexShader: KOI_VERTEX, fragmentShader: INK_FRAGMENT, side: hull ? THREE.BackSide : THREE.FrontSide, uniforms: { ...inkUniforms, uFish, uPond, uHull: { value: hull } } }));
        mesh.frustumCulled = false; mesh.renderOrder = 4; scene.add(mesh);
      }
      return uFish.value;
    });
    paintKoi = () => koiAt(REDUCED ? 20 : wallClock()).forEach((k, i) => fish[i].set(k.a, k.r, camera.position.y - KOI.deep + k.y, k.beat));
  }
}
