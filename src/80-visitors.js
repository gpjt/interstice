// ===========================================================================
// Other visitors. wwwad-core's shared code (wwwad-visitors.js) keeps the list
// of who is here, puts their names over their heads and runs the chat box.
// This file draws them, and tells the shared code about this place. With no
// server answering, none of this shows and the place is walked alone.
//
// A visitor is a robed figure drawn in ink like everything else, and every one
// of them is white: a little paler than the paper, so that they stand out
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
// Where a figure sees from, in metres above its feet at its middle size: the eyes in its shadowed face, below. The view is
// put there (90-walk.js, and `worn` at the foot of this file), so that two people who face each other each see the other
// looking at them. Change it if the figure changes.
const EYES = 1.62;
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
  lathe(b, 0, 0, [[0.09, 1.4], [0.155, 1.5], [0.17, 1.62], [0.13, 1.74], [0.0, 1.79]], 8, { rings: false });      // the head
  b.quad([-0.075, 1.52, 0.166], [0.075, 1.52, 0.166], [0.06, 1.68, 0.16], [-0.06, 1.68, 0.16], { face: [0, 0, 1], shade: 0.9 });      // a face in shadow, to show which way they look
  const figures = new THREE.InstancedMesh(b.geometry(true), inkMaterial, (VISITOR_MAX + 1) * FIGURE_COPIES.length);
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
  figures.setColorAt(0, blank);                            // so that the mesh has a colour for each figure from the start
  figures.count = 0; figures.frustumCulled = false; figures.renderOrder = 4; scene.add(figures);
  paintFigures = () => {
    let n = 0, m = 0;
    const body = FIGURE_BODY ? new THREE.Color(FIGURE_BODY).convertLinearToSRGB() : blank;      // the shader wants a colour as a screen shows it
    const wash = (hex) => (FIGURE_WASH > 0 ? colour.set(hex).convertLinearToSRGB().lerp(body, 1 - FIGURE_WASH) : body);
    const put = (x, y, z, yaw, s, tall, tint, from) => {
      for (let c = from; c < FIGURE_COPIES.length; c++) {
        const [i, k, j] = FIGURE_COPIES[c];
        M4.compose(at.set(x + i * PITCH, y + k * TOWER_H, z + j * PITCH), turn.setFromAxisAngle(UP, yaw + PI), size.set(s, s * tall, s));
        if (tint) { figures.setMatrixAt(n, M4); figures.setColorAt(n, tint); n++; } else if (m < scholars.instanceMatrix.count) scholars.setMatrixAt(m++, M4);
      }
    };
    const count = Math.min(others.length, VISITOR_MAX);
    for (let i = 0; i < count; i++) {
      const v = others[i];                                 // v.colour has been through wwwadCleanColour: it is a plain #rrggbb and nothing else
      if (v.bot) put(v.x, v.y, v.z, v.yaw, 1.06, 1, null, 0);       // the Cartographer does not bob, and is the same size wherever he is
      else put(v.x, v.y + v.bob, v.z, v.yaw, v.s, v.tall, wash(v.colour), 0);
    }
    const mine = net.present && net.drawnAs ? net.drawnAs : { s: 1, tall: 1 };       // the size the others see this visitor at, once they have joined in
    if (walker.mode === 'walk') put(P.x, P.gy, P.z, P.yaw, mine.s, mine.tall, net.present && net.colour ? wash(net.colour) : body, 1);      // the visitor themselves, everywhere but where they are
    figures.count = n; figures.instanceMatrix.needsUpdate = true; if (n) figures.instanceColor.needsUpdate = true;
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
