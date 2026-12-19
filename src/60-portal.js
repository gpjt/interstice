// ===========================================================================
// The portals: arches in the gallery's outer wall that lead to other sites.
// A portal is a link. Walking into it takes the browser to the other site's
// address, as clicking a link would, and the Back button comes back. What
// happens on walking in is wwwad-core's (wwwad-links.js); this file says which
// bay each portal is in, draws what is seen through it, and says when the
// visitor is near one or in one.
//
// TO ADD A DESTINATION: one line in PORTALS, naming a bay that is a 'niche'
// (40-scene.js); a place by it in PLACES (90-walk.js), place.json and
// test/site.cjs, which is where people coming from there arrive; and a picture
// in static/pictures (docs/DESIGN.md says how they are made). Nothing else in
// the scene changes: every niche is a portal waiting to happen. There are
// forty-eight.
//
// What is seen through a portal is the one thing here in colour. It is a
// picture of the place it leads to, a file beside the page, shown as if it
// hung some way behind the arch: it shifts as the visitor moves, as a view
// through a doorway does. Until its picture comes, and if it never does, the
// arch holds a sheet of slowly moving colour.
// ===========================================================================

// Where each portal leads, written here as a link's address is written in a page. A test can name other addresses (portalHref).
const PORTAL_HREF = (TEST && TEST.portalHref) || {};
const PORTALS = [
  // key: this page's name for it. label: what the visitor is told. href: the other site. arrive: the place there to appear at
  // (one of that site's arrival points, by name). back: the place here to come back to when the visitor presses Back.
  // bay: [storey, side, bay], as 40-scene.js numbers them. picture: its file in static/pictures. glow: its two colours without one;
  // the first is also the colour it spills on the floor. number, motto: for the plaque over it (50-furnish.js); the numbers follow no order.
  { key: 'palazzo', label: 'the Palazzo Lariano', href: PORTAL_HREF.palazzo || 'https://palazzo.gpjt.dev/', arrive: 'interstice-door', back: 'Palazzo door', bay: [0, 0, -1], number: 47, motto: 'lacus et sol', picture: 'palazzo.jpg', glow: [0xf2c46a, 0x6fb7e8] },
  { key: 'amagasa', label: 'Amagasa Street', href: PORTAL_HREF.amagasa || 'https://amagasa.gpjt.dev/', arrive: 'interstice-gate', back: 'Amagasa door', bay: [0, 0, 1], number: 12, motto: 'pluvia perpetua', picture: 'amagasa.jpg', glow: [0xff3f9c, 0x35d6ff] },
  { key: 'hainmoor', label: 'Hainmoor', href: PORTAL_HREF.hainmoor || 'https://hainmoor.gpjt.dev/', arrive: 'interstice-gate', back: 'Hainmoor door', bay: [0, 1, -1], number: 3, motto: 'saxa vetera', picture: 'hainmoor.jpg', glow: [0x7f9a55, 0xb9a6c9] },
  { key: 'nerathis', label: 'Nerathis', href: PORTAL_HREF.nerathis || 'https://nerathis.gpjt.dev/', arrive: 'interstice-door', back: 'Nerathis door', bay: [0, 1, 1], number: 709, motto: 'sub aquis', picture: 'nerathis.jpg', glow: [0x19b9a5, 0x1c5fae] },
  { key: 'tallowwick', label: 'Tallowwick', href: PORTAL_HREF.tallowwick || 'https://tallowwick.gpjt.dev/', arrive: 'interstice-door', back: 'Tallowwick door', bay: [0, 2, -1], number: 91, motto: 'forum et fumus', picture: 'tallowwick.jpg', glow: [0xd9682f, 0xe6c65a] },
];
const PORTAL_FADED = 0.17;                                 // how faded what is seen through a portal is: 0 as the picture is, 1 bare paper. The owner found them too bright as they were
const PORTAL_DEPTH = 4;                                    // how far behind the arch the picture seems to hang, in metres
const PORTAL_VIEW = [10, 7.5];                             // and how wide and how high it is there. The pictures are made to fit: 4 by 3, looking level from eye height
const portalViews = [];                                    // one a portal: { portal, material, came }

const PORTAL_VERTEX = /* glsl */`
attribute vec3 aOffset;
varying vec3 vPos; varying vec2 vAt;
uniform vec3 uCentre, uAcross;
void main() {
  vAt = vec2(dot(position - uCentre, uAcross), position.y - uCentre.y);      // metres from the middle of the arch, and above its floor
  vPos = position + aOffset;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}`;
const PORTAL_FRAGMENT = /* glsl */`
precision highp float;
uniform sampler2D uMap; uniform float uCame, uTime, uFog, uDepth, uFaded;
uniform vec3 uA, uB, uPaper, uInto, uAcross; uniform vec2 uView;
varying vec3 vPos; varying vec2 vAt;
void main() {
  vec3 ray = vPos - cameraPosition;
  float dist = length(ray);
  // Where the line of sight meets a plane uDepth behind the arch: that part of the picture is what is seen.
  vec2 at = vAt + vec2(dot(ray, uAcross), ray.y) / max(dot(ray, uInto), 0.05) * uDepth;
  // Seen steeply, the line of sight leaves the picture, and its edge would be drawn out into streaks. Upward and downward the
  // outer part of the picture gives way instead: the further out the line of sight goes, the less it moves across the picture,
  // and it never reaches the edge. Sideways there is more of the world to be seen, so the picture is met again, turned over,
  // as in a mirror set at its edge: more street beside the street.
  vec2 q = vec2(at.x / uView.x + 0.5, (at.y - 1.68) / uView.y * 2.0);
  float up = max(abs(q.y) - 0.55, 0.0);
  q.y = sign(q.y) * (min(abs(q.y), 0.55) + 0.44 * tanh(up / 0.44));
  vec2 uv = vec2(1.0 - abs(1.0 - mod(q.x, 2.0)), q.y * 0.5 + 0.5);
  vec3 seen = texture2D(uMap, uv).rgb;
  float wave = 0.5 + 0.5 * sin(uTime * 1.3 + vAt.y * 1.7 + sin(vAt.x * 2.3 + uTime * 0.7));
  vec3 colour = mix(mix(uA, uB, wave), seen, uCame);
  // A little faded, like a coloured plate in an old book: some of the colour gone, and the paper showing through the darks.
  colour = mix(colour, vec3(dot(colour, vec3(0.3, 0.59, 0.11))), uFaded * 0.8);
  colour = mix(colour, uPaper, uFaded);
  float fade = 1.0 - smoothstep(0.3, 1.0, dist / uFog);            // colour carries further than ink, but the paper has it in the end
  gl_FragColor = vec4(mix(uPaper, colour, fade), 1.0);
  #include <colorspace_fragment>
}`;

function buildPortals() {
  // The portals are drawn in the home tower and in its copies above and below, which a visitor climbs into, and in no other
  // tower: there the same arches are blind. A portal seen across the chasm would be a door that nobody could reach, and the
  // same door as the one behind them. (The owner asked for them to be hidden, December 2026.) The tower repeats only every
  // three storeys so that the copies above and below are out of sight of each other.
  const cells = [];
  for (let k = -Q.up; k <= Q.up; k++) cells.push(0, k * TOWER_H, 0);
  for (const portal of PORTALS) {
    const at = bayPlace(...portal.bay), back = 0.86;       // the picture goes just in front of the back of the recess
    const [ax, az] = [-at.nz, at.nx];                      // across the arch, left to right as the visitor faces it
    const shape = new THREE.Shape();
    shape.moveTo(-PORTAL_HALF, 0); shape.lineTo(PORTAL_HALF, 0); shape.lineTo(PORTAL_HALF, PORTAL_SPRING); shape.absarc(0, PORTAL_SPRING, PORTAL_HALF, 0, PI, false); shape.lineTo(-PORTAL_HALF, 0);
    const flat = new THREE.ShapeGeometry(shape, 16), p = flat.getAttribute('position'), pos = new Float32Array(p.count * 3);
    for (let n = 0; n < p.count; n++) { pos[n * 3] = at.x + at.nx * back + ax * p.getX(n); pos[n * 3 + 1] = at.y + p.getY(n); pos[n * 3 + 2] = at.z + at.nz * back + az * p.getX(n); }
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geometry.setIndex(flat.getIndex());
    geometry.setAttribute('aOffset', new THREE.InstancedBufferAttribute(new Float32Array(cells), 3));
    const material = new THREE.ShaderMaterial({ vertexShader: PORTAL_VERTEX, fragmentShader: PORTAL_FRAGMENT, side: THREE.DoubleSide, uniforms: {
      uMap: { value: null }, uCame: { value: 0 }, uTime: inkUniforms.uTime, uFog: { value: Q.fog * 1.3 }, uDepth: { value: PORTAL_DEPTH }, uFaded: { value: PORTAL_FADED }, uView: { value: new THREE.Vector2(...PORTAL_VIEW) },
      uA: { value: new THREE.Color(portal.glow[0]) }, uB: { value: new THREE.Color(portal.glow[1]) }, uPaper: { value: new THREE.Color(PAPER) },
      uCentre: { value: new THREE.Vector3(at.x + at.nx * back, at.y, at.z + at.nz * back) }, uInto: { value: new THREE.Vector3(at.nx, 0, at.nz) }, uAcross: { value: new THREE.Vector3(ax, 0, az) },
    } });
    const mesh = new THREE.Mesh(geometry, material); mesh.frustumCulled = false; mesh.renderOrder = 3; scene.add(mesh);
    const view = { portal, material, at, came: false };
    portalViews.push(view);
    picture(portal.picture).then((texture) => { material.uniforms.uMap.value = texture; material.uniforms.uCame.value = 1; view.came = true; }, () => {});
  }
}

// Called every frame while walking: say where a portal leads as the visitor comes up to it, and take them there when they walk in.
function portalFrame() {
  if (portalWays.leaving) return;
  let near = null, through = null;
  const lookX = -Math.sin(P.yaw), lookZ = -Math.cos(P.yaw);
  for (const { portal, at } of portalViews) {
    if (Math.abs(P.gy - at.y) > 0.5) continue;             // on its storey
    const dx = P.x - at.x, dz = P.z - at.z;
    const out = -(dx * at.nx + dz * at.nz);                // how far in front of the wall they are. Less than nothing is in the recess.
    const aside = Math.abs(dz * at.nx - dx * at.nz);       // and how far to one side of the middle of the arch
    // Behind the picture there is the wall and then the chasm, and nobody can stand in either. Even so, say where "in it" ends: a
    // test that only asked "have they come this close?" would take whoever stood behind it, if anything were ever built there.
    if (out < -1 || out > 6.5) continue;
    if (out < -0.2 && aside < PORTAL_HALF) through = portal;
    else if (aside < 1.5 + out * 0.5 && lookX * at.nx + lookZ * at.nz > 0.2) near = near || portal;       // coming up to it, and facing it. Someone who has just arrived through it has their back to it, and is not told about it.
  }
  portalWays.frame(near, through);
}

// What wwwad-core needs from this site to work its portals.
const portalWays = wwwadPortals({
  sign: $('door'),
  identity: () => net.identity(),                          // who the visitor is, to hand on to the next site
  onStep(portal, url) { if (TEST) window.__dbg.portalTaken = url.href; return !(TEST && !TEST.portals); },       // under test, only leave when the test asks for it
  onLeave() { $('fade').classList.add('on'); if (document.pointerLockElement) document.exitPointerLock(); net.leave(); },
  onReturn(portal) { $('fade').classList.remove('on'); goTo(PLACES.findIndex((p) => p[0] === portal.back)); },      // they pressed Back at the other site
});
