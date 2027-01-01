// ===========================================================================
// Other visitors. wwwad-core's shared code (wwwad-visitors.js) keeps the list
// of who is here, puts their names over their heads and runs the chat box.
// This file draws them, and tells the shared code about this place. With no
// server answering, none of this shows and the place is walked alone.
//
// A visitor is a robed and cowled figure drawn in ink like everything else: the
// cowl is open at the front on a face that is all shadow, and tips as its
// visitor looks up and down. Every one of them is white: a little paler than the paper, so that they stand out
// from the stone and no more. A visitor's own colour is not on the figure. It
// is on the name over their head, as a spot beside the name and the line
// round it (src/page.html). The figures were washed with it at first, and the
// owner found them too bright for the place (19 December 2026). Bare paper
// and a faint wash of the colour were tried too; he chose the white.
// FIGURE_WASH below brings some colour back. All the figures are one
// instanced mesh.
//
// A bot is drawn as the Cartographer: taller, bearded, hatted, spectacled,
// with an atlas open in his hands, and with no colour at all, since he belongs
// to the place. Any bot the site's owner lets in looks like this; the bot
// itself is a separate program in a repository of its own (docs/DESIGN.md).
// If several are let in at once, they are all the Cartographer, which is as
// he would have it.
//
// Because the tower repeats, so does everyone in it. Each figure is drawn in
// the copies of the tower above and below and in the four beside, and so is
// the visitor themselves, who can therefore be seen, by looking up the well
// or across the chasm, standing exactly where they stand: white like the
// rest, whether or not they have joined in.
// Visitors are not colliders: people walk through each other.
// ===========================================================================

const VISITOR_MAX = 32;                                    // how many visitors are drawn at once
// Where a figure sees from, in metres above its feet at its middle size: the middle of its cowl's opening, below. The view is
// put there (90-walk.js, and `worn` at the foot of this file), so that two people who face each other each see the other
// looking at them. Change it if the figure changes.
const EYES = 1.62;
// A figure's head tips as its visitor looks up and down. NECK is how high it tips from, in metres above the figure's feet,
// and NECK_MOST the most it tips, in radians (34 degrees). A visitor may look 77 degrees up or down; past NECK_MOST the
// head stays where it is. test/gaze.cjs has both numbers too.
const NECK = 1.42, NECK_MOST = 0.6;
const FIGURE_BODY = '#f5f0e4';                             // what every figure is washed with: the white among the colours a visitor can choose. null for bare paper
const FIGURE_WASH = 0;                                     // how much of a visitor's own colour is laid in its place: 0 is none, 1 is all of it (which is strong)
// Where else each figure is drawn: [east, up, south] in towers. The first is the tower the visitor is in.
const FIGURE_COPIES = [[0, 0, 0], [0, 1, 0], [0, -1, 0], [0, 2, 0], [0, -2, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
let others = [];                                           // the people here, as the shared code last gave them
let paintFigures = () => 0;                                // set by buildVisitors; draws them all and says how many people

function buildVisitors() {
  // A figure stands on y = 0 and faces +Z. A visitor's heading is the way their camera looks, which is -Z: hence the half turn below.
  const b = makeBuilder(2);
  lathe(b, 0, 0, [[0.31, 0], [0.27, 0.5], [0.2, 1.12], [0.23, 1.3], [0.12, 1.42]], 9);                       // the robe, and the shoulders
  const figures = new THREE.InstancedMesh(b.geometry(true), inkMaterial, (VISITOR_MAX + 1) * FIGURE_COPIES.length);
  // The head is a cowl, and a mesh of its own, so that it can tip (headAt, below). A cowl has a front and a back, so the way
  // it is turned and tipped shows from every side; the round head there was before showed it only from in front (the owner
  // chose this one, 1 January 2027). It is made of rings that stand upright, from the rim of the opening back to the point
  // that hangs behind: each is [how far forward, half its width, half its height, the height of its middle, how far its
  // top leans forward].
  const h = makeBuilder(2);
  const SIDES = 12, ringAt = ([z, rx, ry, cy, rake], t) => [rx * Math.cos(t), cy + ry * Math.sin(t), z + (rake || 0) * Math.sin(t)];
  const band = (A, B, inward, o) => {                     // the cloth between two rings, seen from outside, or from within
    const way = inward ? -1 : 1, rm = (A[1] + A[2] + B[1] + B[2]) / 4;
    // Which way the cloth faces at a corner: square to the ring there and to the line from ring to ring. Worked out from
    // where the corners are and not from the rings' sizes alone, since a ring's middle may be higher than the last one's:
    // a wrong guess here is seen at once, as a patch taken for the figure's edge and filled with ink.
    const n = (t) => {
      const a = ringAt(A, t), b = ringAt(B, t), u = ringAt(A, t + 0.01), v = ringAt(A, t - 0.01), ring = [u[0] - v[0], u[1] - v[1], u[2] - v[2]], along = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const c = [ring[1] * along[2] - ring[2] * along[1], ring[2] * along[0] - ring[0] * along[2], ring[0] * along[1] - ring[1] * along[0]];
      const out = (c[0] * Math.cos(t) + c[1] * Math.sin(t) >= 0 ? 1 : -1) * way;       // outward is away from the ring's middle
      return [c[0] * out, c[1] * out, c[2] * out];
    };
    for (let i = 0; i < SIDES; i++) {
      const t0 = i * TAU / SIDES, t1 = t0 + TAU / SIDES;
      h.quad(ringAt(A, t0), ringAt(A, t1), ringAt(B, t1), ringAt(B, t0), { face: n((t0 + t1) / 2), normals: [n(t0), n(t1), n(t1), n(t0)], round: inward ? 0 : 1,
        uv: [[t0 * rm, A[0]], [t1 * rm, A[0]], [t1 * rm, B[0]], [t0 * rm, B[0]]], ink: [0, 0, 0, 0], ...o });
    }
  };
  const RIM = [0.175, 0.1, 0.135, 1.615, 0.03];
  const shell = [RIM, [0.1, 0.15, 0.17, 1.62, 0.02], [0, 0.17, 0.185, 1.625], [-0.1, 0.145, 0.175, 1.645], [-0.18, 0.07, 0.085, 1.7], [-0.23, 0.035, 0.04, 1.685], [-0.28, 0.001, 0.001, 1.64]];
  shell.forEach((ring, m) => { if (m) band(shell[m - 1], ring, false, m === 1 ? { ink: [1, 0, 0, 0] } : {}); });      // the line round the opening is the first band's
  // Within the opening: a hand's width of the hood's own cloth, in light shadow, then deeper, then nothing to be seen at all.
  const LINING = [0.12, 0.088, 0.12, 1.612, 0.015], DEPTH = [0.05, 0.07, 0.1, 1.61];
  band(RIM, LINING, true, { shade: 0.2 }); band(LINING, DEPTH, true, { shade: 0.85 });
  h.quad([-0.075, 1.505, DEPTH[0] + 0.004], [0.075, 1.505, DEPTH[0] + 0.004], [0.075, 1.715, DEPTH[0] + 0.004], [-0.075, 1.715, DEPTH[0] + 0.004], { face: [0, 0, 1], style: 3, ink: [0, 0, 0, 0] });      // the face: all shadow
  lathe(h, 0, 0, [[0.1, 1.3], [0.105, 1.52]], 8, { rings: false });       // the neck of the cowl, down into the shoulders, so that no gap opens as the head tips
  const heads = new THREE.InstancedMesh(h.geometry(true), inkMaterial, (VISITOR_MAX + 1) * FIGURE_COPIES.length);
  figures.name = 'visitor bodies'; heads.name = 'visitor heads';       // for the test (test/gaze.cjs)
  // The Cartographer.
  const c = makeBuilder(2);
  lathe(c, 0, 0, [[0.4, 0], [0.33, 0.6], [0.23, 1.22], [0.27, 1.4], [0.13, 1.53]], 10);                          // a long robe
  lathe(c, 0, 0, [[0.09, 1.5], [0.155, 1.6], [0.17, 1.72], [0.14, 1.83]], 8, { rings: false });                 // the head
  lathe(c, 0, 0, [[0.34, 1.83], [0.16, 1.86], [0.15, 1.98], [0.05, 2.08], [0, 2.09]], 10, { rings: true });      // a broad hat
  lathe(c, 0, 0.12, [[0, 1.16], [0.07, 1.34], [0.11, 1.56], [0.1, 1.6]], 6, { rings: false, shade: -0.2 });      // a beard, white
  for (const x of [-0.065, 0.065]) c.quad([x - 0.04, 1.685, 0.175], [x + 0.04, 1.685, 0.175], [x + 0.04, 1.745, 0.172], [x - 0.04, 1.745, 0.172], { face: [0, 0, 1], shade: -0.3 });      // spectacles
  c.hexa([[-0.36, 1.06, 0.26], [0, 1.0, 0.3], [0, 1.04, 0.3], [-0.36, 1.1, 0.26], [-0.36, 1.2, 0.62], [0, 1.14, 0.66], [0, 1.18, 0.66], [-0.36, 1.24, 0.62]]);      // the atlas, open: its two leaves
  c.hexa([[0, 1.0, 0.3], [0.36, 1.06, 0.26], [0.36, 1.1, 0.26], [0, 1.04, 0.3], [0, 1.14, 0.66], [0.36, 1.2, 0.62], [0.36, 1.24, 0.62], [0, 1.18, 0.66]]);
  for (const x of [-0.24, 0.24]) c.hexa([[x - 0.05, 1.3, 0.08], [x + 0.05, 1.3, 0.08], [x + 0.05, 1.38, 0.1], [x - 0.05, 1.38, 0.1], [x - 0.05, 1.06, 0.36], [x + 0.05, 1.06, 0.36], [x + 0.05, 1.14, 0.38], [x - 0.05, 1.14, 0.38]]);      // and the arms that hold it
  const scholars = new THREE.InstancedMesh(c.geometry(true), inkMaterial, 8 * FIGURE_COPIES.length);
  scholars.count = 0; scholars.frustumCulled = false; scholars.renderOrder = 4; scene.add(scholars);
  const M4 = new THREE.Matrix4(), turn = new THREE.Quaternion(), size = new THREE.Vector3(), at = new THREE.Vector3(), colour = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0);
  const blank = new THREE.Color().setRGB((PAPER >> 16 & 255) / 255, (PAPER >> 8 & 255) / 255, (PAPER & 255) / 255);      // the paper's own colour, as a screen shows it: no wash at all
  for (const mesh of [figures, heads]) { mesh.setColorAt(0, blank); mesh.count = 0; mesh.frustumCulled = false; mesh.renderOrder = 4; scene.add(mesh); }      // the colour, so that each mesh has one for each figure from the start
  // Where a head is drawn: where its body is, tipped as far as its visitor looks up (`pitch`, radians up from level), within
  // what a neck does. The figure faces +z, so looking up is a turn the other way about x. It turns about the neck, which
  // stays where it is, and not about the feet.
  const TIP = new THREE.Matrix4(), HEAD = new THREE.Matrix4();
  const headAt = (body, pitch) => {
    const tip = -clamp(pitch || 0, -NECK_MOST, NECK_MOST);
    TIP.makeRotationX(tip).setPosition(0, NECK * (1 - Math.cos(tip)), -NECK * Math.sin(tip));
    return HEAD.multiplyMatrices(body, TIP);
  };
  paintFigures = () => {
    let n = 0, m = 0;
    const body = FIGURE_BODY ? new THREE.Color(FIGURE_BODY).convertLinearToSRGB() : blank;      // the shader wants a colour as a screen shows it
    const wash = (hex) => (FIGURE_WASH > 0 ? colour.set(hex).convertLinearToSRGB().lerp(body, 1 - FIGURE_WASH) : body);
    const put = (x, y, z, yaw, s, tall, tint, from, pitch) => {
      for (let c = from; c < FIGURE_COPIES.length; c++) {
        const [i, k, j] = FIGURE_COPIES[c];
        M4.compose(at.set(x + i * PITCH, y + k * TOWER_H, z + j * PITCH), turn.setFromAxisAngle(UP, yaw + PI), size.set(s, s * tall, s));
        if (tint) { figures.setMatrixAt(n, M4); figures.setColorAt(n, tint); heads.setMatrixAt(n, headAt(M4, pitch)); heads.setColorAt(n, tint); n++; } else if (m < scholars.instanceMatrix.count) scholars.setMatrixAt(m++, M4);
      }
    };
    const count = Math.min(others.length, VISITOR_MAX);
    for (let i = 0; i < count; i++) {
      const v = others[i];                                 // v.colour has been through wwwadCleanColour: it is a plain #rrggbb and nothing else
      if (v.bot) put(v.x, v.y, v.z, v.yaw, 1.06, 1, null, 0);       // the Cartographer does not bob, and is the same size wherever he is
      else put(v.x, v.y + v.bob, v.z, v.yaw, v.s, v.tall, wash(v.colour), 0, v.pitch);
    }
    const mine = net.present && net.drawnAs ? net.drawnAs : { s: 1, tall: 1 };       // the size the others see this visitor at, once they have joined in
    if (walker.mode === 'walk') put(P.x, P.gy, P.z, P.yaw, mine.s, mine.tall, net.present && net.colour ? wash(net.colour) : body, 1, P.pitch);      // the visitor themselves, everywhere but where they are
    for (const mesh of [figures, heads]) { mesh.count = n; mesh.instanceMatrix.needsUpdate = true; if (n) mesh.instanceColor.needsUpdate = true; }
    scholars.count = m; scholars.instanceMatrix.needsUpdate = true;
    return count;
  };
}

// Who is here, their names and what they say, the panel that asks for a name, and the chat: the shared code.
const net = wwwadVisitors({
  url: tour ? null : TEST && TEST.server !== undefined ? TEST.server || null : wwwadServerUrl(),       // a tour is walked alone (70-tour.js); a test can name a server, or say there is none
  camera, view: canvas, headHeight: 1.98,                  // names go this far above a figure's feet
  me: () => [P.x, P.gy, P.z, P.yaw, P.pitch],              // where this visitor is: their feet, and the way they face
  draw: (list) => { others = list; return Math.min(list.length, VISITOR_MAX); },       // kept, and drawn with everything else (90-walk.js)
  // The view is from the eyes of the figure the others see this visitor as: each visitor's is drawn a little larger or
  // smaller than the next one's (v.s and v.tall, in paintFigures above), and `drawn` is how theirs is. The shared code calls
  // this each time they come in. (`figure` is a figure of their own from a file, which this place does not take: never given.)
  worn: (figure, drawn) => walker.setBody(figure ? { eye: figure.eyes, fore: figure.fore, aft: figure.aft } : { eye: EYES * drawn.s * drawn.tall }),
  privacy: 'https://wwwad.gpjt.dev/privacy.html',         // the owner's privacy page, for all his sites: a "Privacy" link ends the row of buttons at the foot of the page
  labels: $('labels'), who: $('who'), nameBox: $('name'), swatchRow: $('swatches'), chat: $('chat'),       // the page's elements
  chatOptions: { buttonClass: 'chip',
    onOpen() { keys.clear(); closePlaces(); },      // stop walking while typing
    onClose(byUser) { if (byUser) canvas.focus({ preventScroll: true }); } },                                      // and hand the keys back to walking afterwards
  onJoin() { standAside(); },
  onStatus() { walker.refreshHint(); },                    // while there is a server, the hint says how to chat
});

// Do not put an arrival on top of someone: if anyone is within a metre, step up to a metre aside, onto floor that can be stood on.
function standAside() {
  if (!net.joined || (net.state !== 'open' && !net.present)) return;       // a watcher has no body to be in anyone's way
  if (![...net.visitors.values()].some((v) => Math.hypot(v.person.p[0] - P.x, v.person.p[2] - P.z) < 1 && Math.abs(v.person.p[1] - P.gy) < 2)) return;
  for (let tries = 0; tries < 10; tries++) {
    const a = Math.random() * TAU, r = 0.4 + Math.random() * 0.6, [x, z] = resolve(P.x + Math.cos(a) * r, P.z + Math.sin(a) * r, P.gy), g = groundAt(x, z, P.gy);
    if (Math.abs(g - P.gy) < 0.3 && Math.hypot(x - P.x, z - P.z) < 1.2) { P.x = x; P.z = z; P.gy = P.y = g; return; }
  }
}
