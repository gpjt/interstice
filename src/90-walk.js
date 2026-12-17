// ===========================================================================
// Walking, and the frame loop. The body, the keys, mouse and touch, and the
// controls round the view (Places, Full screen, the hint, the joystick) are
// the shared library wwwad-walk. This file tells it about the courtyard,
// draws each frame, and starts everything.
// ===========================================================================

// --- places -------------------------------------------------------------------------
// Where a visitor can be put: by the Places menu, by a link from another site, and when they first arrive (the first one).
// Each is: name, x, z, heading in degrees (0 = north, 90 = west, 180 = south, 270 = east), and how far they look up.
// place.json must list the same spots under the same names: the server lets a visitor jump only to those.
const PLACES = [
  ['Courtyard', 0, 6, 0, 0],
  ['Terrace', 0, -7.5, 180, -8],
  ['Far corner', -7, 7, 315, 0],
  ['Amagasa door', 8, 0, 90, 0],                           // just inside the portal, with their back to it, as if having stepped out of it
];
// A place by a portal is left out of the Places menu, so that portals are found by walking. It is still a place: the site at
// the other end asks for it by name.
const OFF_MENU = ['Amagasa door'];

const walker = wwwadWalk({
  view: canvas, camera, colliders, floors, reduced: REDUCED, test: !!TEST,
  body: { radius: 0.38, step: 0.5, drop: 0.95, eye: 1.68 }, speed: { walk: 2.7, run: 5.6 },       // run must not be more than max_speed in place.json
  start: { x: PLACES[0][1], z: PLACES[0][2], yaw: PLACES[0][3] * PI / 180 },       // where the body is before anyone has entered: the first place (whose heading is in degrees; this one is in radians)
  ground: (x, z, y) => groundAt(x, z, y),
  places: PLACES, offMenu: OFF_MENU,
  elements: { placesBtn: $('placesBtn'), places: $('places'), fsBtn: $('fsBtn'), hint: $('hint'), fade: $('fade'), joy: $('joy'), knob: $('knob') },
  canChat: () => net.present, openChat: () => net.chat.open(),
  onPlace() { standAside(); net.enter(); },                 // step aside from anyone already there, and tell the server
});
const { P, keys, placeAt, resolve, goTo, closePlaces } = walker;

// --- frame loop ------------------------------------------------------------------------
let lastT = 0, clock = 0;
function resize() {
  const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = camera.aspect >= 1.2 ? 62 : clamp(2 * Math.atan(Math.tan(27.5 * PI / 180) / camera.aspect) * 180 / PI, 60, 84);       // keep the width of view on a tall phone
  camera.updateProjectionMatrix();
}
function update(dt) {
  clock += dt;
  for (const fn of animated) fn(clock, dt);
  if (walker.mode !== 'walk') return;
  walker.step(dt);                                         // move the body, and put the camera in its head
  net.frame(dt);                                           // tell the server where we are; ease the others to where they are; place their names
  portalFrame();
}
function frame(t) {
  const dt = Math.min(0.1, (t - lastT) / 1000 || 0.016); lastT = t;
  update(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

// --- starting ------------------------------------------------------------------------------
async function main() {
  window.__boot('three.js loaded, WebGL context ok');
  if (TEST) $('boot').style.transition = 'none';             // so that a test's picture, taken at once, does not catch the log fading out
  const pause = () => new Promise((r) => (TEST ? r() : requestAnimationFrame(() => setTimeout(r, 0))));       // let the log on the black screen be seen between steps
  const stage = async (label, fn) => { window.__boot(label + ' ...'); await pause(); fn(); };
  resize();
  await stage('laying the floors and raising the walls', () => buildScene());
  await stage('lighting the portal', () => buildPortal());
  await stage('making room for visitors', () => buildVisitors());
  scene.updateMatrixWorld(true);
  walker.bind(); net.bind();
  addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  const arrival = wwwadArrival();                           // did the link that brought them here say where to appear, or who they are?
  walker.startPlace = Math.max(0, PLACES.findIndex((p) => wwwadSlug(p[0]) === arrival.arrive));
  net.arrive(arrival);
  window.__boot('ready'); document.body.dataset.ready = '1';
  walker.land(walker.startPlace); canvas.focus({ preventScroll: true });       // straight in: there is no title card and nothing to press
  if (net.returning) { const [x, y, z, yaw] = net.returning; placeAt(x, z, yaw * 180 / PI, 0, y + 1); }       // back from signing in: put them where they stood

  if (TEST) installDebug();
  if (!TEST || !TEST.manual) requestAnimationFrame((t) => { lastT = t; frame(t); });
  window.__ready = true;
}

// Hooks for the tests (node_modules/wwwad-core/docs/TESTING.md and node_modules/wwwad-walk/docs/TESTING.md say what they must be).
// Never set on the published page.
function installDebug() {
  window.__dbg = {
    // Put the camera somewhere and draw one frame: { place: i }, { walk: [x, z], yaw, pitch, under }, or { pos: [x, y, z], look: [x, y, z] }.
    view(s) {
      if (s.ui !== undefined) document.body.dataset.ui = s.ui ? '1' : '0';
      if (s.place !== undefined) { const p = PLACES[s.place]; placeAt(p[1], p[2], s.yaw ?? p[3], s.pitch ?? p[4]); walker.setMode('walk'); update(0.016); }
      else if (s.walk) { placeAt(s.walk[0], s.walk[1], s.yaw || 0, s.pitch || 0, s.under); walker.setMode('walk'); update(0.016); }
      else { walker.mode = 'free'; camera.position.fromArray(s.pos); camera.lookAt(new THREE.Vector3().fromArray(s.look)); if (s.t !== undefined) clock = s.t; for (const fn of animated) fn(clock, 0); }
      if (s.fov) { camera.fov = s.fov; camera.updateProjectionMatrix(); } else resize();
      renderer.render(scene, camera);
      const r = renderer.info.render; return { calls: r.calls, tris: r.triangles, cam: camera.position.toArray().map((v) => +v.toFixed(1)) };
    },
    walk: (from, to, speed, under) => walker.walkLine(from, to, speed, under),       // drive the real body in a straight line and report where it ends up
    P, PLACES, THREE, scene, camera, renderer, net, keys, floorAt: groundAt, portalLeaving: () => portalWays.leaving,
    visitors: () => [...net.visitors.values()].map((v) => ({ id: v.id, name: v.name, colour: v.colour, at: [+v.x.toFixed(2), +v.y.toFixed(2), +v.z.toFixed(2)], target: v.person.p, shown: v.el.style.display !== 'none' })),
    drawVisitors: (list) => drawVisitors(list),              // for a picture with figures in it and no server
    // The files that arrive after the page (00-setup.js): settled when every one has come or been given up. The tools that
    // take pictures wait for this, so that a picture shows the same thing each time. It gives which came, in the order they
    // were asked for: [true] here, [false] if the one picture did not come.
    loaded: () => Promise.all(arriving),
    portalHasPicture: () => !!portalView,
  };
}

main().catch((err) => { console.error(err); window.__fail(err && err.message ? err.message : 'WebGL error'); });
