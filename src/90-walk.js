// ===========================================================================
// Walking, and the frame loop. The body, the keys, mouse and touch, and the
// controls round the view (Places, Full screen, the hint, the joystick) are
// the shared library wwwad-walk. This file tells it about the Interstice,
// brings a visitor who has climbed a whole tower back to where they began,
// draws each frame, and starts everything.
// ===========================================================================

// --- places -------------------------------------------------------------------------
// Where a visitor can be put: by the Places menu, by a link from another site, and when they first arrive (the first one).
// Each is: name, x, z, heading in degrees (0 = north, 90 = west, 180 = south, 270 = east), how far they look up, and, for a
// place that is not on the top storey, a height just above its floor (without it they would be put on whatever is highest there).
// place.json must list the same spots under the same names: the server lets a visitor jump only to those.
const PLACES = [
  ['Concourse', 0, 7.5, 0, 0],                             // at the mouth of the south bridge, looking across the Concourse to the north gallery
  ['Upper gallery', -15.4, 0, 270, -8, STOREY + 0.4],
  ['Belvedere', 0, -21.6, 0, 0, 0.4],                       // the lower of two floors here: the broken bridge is overhead
  ['Broken bridge', 0, -24.3, 0, -4, STOREY + 0.4],
  ['Palazzo door', -5.2, -16.4, 180, 0, 0.4],              // each of these is just inside a portal, with their back to it, as if having stepped out of it.
  ['Amagasa door', 5.2, -16.4, 180, 0, 0.4],               // The height matters: without it they would arrive in the gallery overhead, beside an arch that leads nowhere.
  ['Hainmoor door', 16.4, -5.2, 90, 0, 0.4],
  ['Nerathis door', 16.4, 5.2, 90, 0, 0.4],
  ['Tallowwick door', 5.2, 16.4, 0, 0, 0.4],
  ['Vaporum door', -10.4, 16.4, 0, 0, 0.4],
];
// A place by a portal is left out of the Places menu, so that portals are found by walking. It is still a place: the site at
// the other end asks for it by name.
const OFF_MENU = PLACES.filter((p) => / door$/.test(p[0])).map((p) => p[0]);

// Places and Full screen are this page's own buttons, written in src/page.html as buttons of words. Beside the sound controls,
// which are round pictures, they are given pictures too (wwwad-core's wwwad-icons.js): the words become each button's name
// for a screen reader. Before the walking library, which works the buttons.
wwwadIcon($('placesBtn'), 'places'); wwwadIcon($('fsBtn'), 'fullscreen');

const walker = wwwadWalk({
  view: canvas, camera, colliders, floors, reduced: REDUCED, test: !!TEST,
  body: { radius: 0.38, step: 0.5, drop: 0.95, eye: EYES }, speed: { walk: 2.7, run: 5.6 },       // run must not be more than max_speed in place.json
  start: { x: PLACES[0][1], z: PLACES[0][2], yaw: PLACES[0][3] * PI / 180 },       // where the body is before anyone has entered: the first place (whose heading is in degrees; this one is in radians)
  ground: (x, z, y) => groundAt(x, z, y),
  places: PLACES, offMenu: OFF_MENU,
  elements: { placesBtn: $('placesBtn'), places: $('places'), fsBtn: $('fsBtn'), hint: $('hint'), fade: $('fade'), joy: $('joy'), knob: $('knob') },
  canChat: () => net.present, openChat: () => net.chat.open(),
  onPlace() { standAside(); net.enter(); },                 // step aside from anyone already there, and tell the server
});
const { P, keys, placeAt, resolve, goTo, closePlaces } = walker;

// The tower repeats every TOWER_H metres, and so a visitor's height is kept within one period: whoever climbs out of the top of
// it is put at the bottom, and the other way about. Nothing is seen to happen, because what is drawn a period up is the same as
// what is drawn here. Nor does the server see a jump: it measures how far a visitor moves along the ground, and this is straight down.
function keepWithinTower() {
  const shift = P.gy >= TOWER_H - 1e-4 ? -TOWER_H : P.gy < -1e-4 ? TOWER_H : 0;
  if (shift) { P.gy += shift; P.y += shift; camera.position.y += shift; LOOSE.climbed -= shift / TOWER_H; }      // and the loose sheet goes with them (src/50-furnish.js)
}
const withinTower = (y) => { const w = ((y % TOWER_H) + TOWER_H) % TOWER_H; return w > TOWER_H - 0.005 ? 0 : w; };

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
  inkUniforms.uTime.value = REDUCED ? 0 : clock;
  for (const fn of animated) fn(clock, dt);
  if (walker.mode !== 'walk') return;
  walker.step(dt);                                         // move the body, and put the camera in its head
  keepWithinTower();
  net.frame(dt);                                           // tell the server where we are; ease the others to where they are; place their names
  portalFrame();
  soundFrame();
}
function draw() {
  chooseTowers();                                          // which copies of the tower can be seen from here
  paintFigures();
  paintKoi();                                              // the koi keep below whoever looks (50-furnish.js)
  renderer.render(scene, camera);
}
function frame(t) {
  const dt = Math.min(0.1, (t - lastT) / 1000 || 0.016); lastT = t;
  update(dt);
  draw();
  requestAnimationFrame(frame);
}

// --- starting ------------------------------------------------------------------------------
async function main() {
  window.__boot('three.js loaded, WebGL context ok');
  if (TEST) $('boot').style.transition = 'none';             // so that a test's picture, taken at once, does not catch the log fading out
  const pause = () => new Promise((r) => (TEST ? r() : requestAnimationFrame(() => setTimeout(r, 0))));       // let the log on the black screen be seen between steps
  const stage = async (label, fn) => { window.__boot(label + ' ...'); await pause(); fn(); };
  resize();
  await stage('ruling the galleries, and ruling them again', () => raiseTowers());
  await stage('lettering the plaques and hanging the maps', () => furnish());
  await stage('opening the portals', () => buildPortals());
  await stage('making room for visitors', () => buildVisitors());
  scene.updateMatrixWorld(true);
  walker.bind(); net.bind(); bindSound();
  addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  const arrival = wwwadArrival();                           // did the link that brought them here say where to appear, or who they are?
  walker.startPlace = Math.max(0, PLACES.findIndex((p) => wwwadSlug(p[0]) === arrival.arrive));
  net.arrive(arrival);
  window.__boot('ready'); document.body.dataset.ready = '1';
  walker.land(walker.startPlace); canvas.focus({ preventScroll: true });       // straight in: there is no title card and nothing to press
  if (net.returning) { const [x, y, z, yaw] = net.returning; placeAt(x, z, yaw * 180 / PI, 0, y + 1); }       // back from signing in: put them where they stood
  if (tour) tourBegin();                                    // the address asked for a tour: its bar, and its first view (70-tour.js)

  if (TEST) installDebug();
  if (!TEST || !TEST.manual) requestAnimationFrame((t) => { lastT = t; frame(t); });
  window.__ready = true;
}

// Hooks for the tests (node_modules/wwwad-core/docs/TESTING.md and node_modules/wwwad-walk/docs/TESTING.md say what they must be).
// Never set on the published page.
function installDebug() {
  window.__dbg = {
    // Put the camera somewhere and draw one frame: { place: i }, { walk: [x, z], yaw, pitch, under }, { pos: [x, y, z], look: [x, y, z] },
    // or { tour: 'tower.gallery' } for a stop of a tour (70-tour.js), which is then the view the owner is shown by that name.
    // With any of them, t: seconds puts the page's clock there first, for a picture of something that moves at a moment of it,
    // and zoom: times brings the view nearer. With a stop that has a time of its own, after: seconds is that much later than it:
    // the start, the middle and the end of something are then three shots of one stop, and its time is written down once.
    // (The time of day is another clock: "cfg":{"clock":N} in a spec holds it still, and a stop may set it, with `clock`.)
    view(s) {
      if (s.ui !== undefined) document.body.dataset.ui = s.ui ? '1' : '0';
      if (s.tour) { const stop = tourShot(s.tour); if (!stop) throw new Error('no such stop of a tour: ' + s.tour); if (stop.clock !== undefined) clockReads(stop.clock); delete stop.clock; papersOn(stop.day); s = Object.assign(stop, s); }
      if (s.after) s.t = (s.t || 0) + s.after;
      const step = 0.016;                                  // a walking view moves the body on by one frame, and the clock with it
      if (s.t !== undefined) clock = s.place !== undefined || s.walk ? s.t - step : s.t;
      camera.zoom = s.zoom || 1;                            // a view that asks for none is at 1, whatever the one before was. Before the towers are chosen and the view is sized, which both read it (draw, and resize or the line below)
      if (s.place !== undefined) { const p = PLACES[s.place]; placeAt(p[1], p[2], s.yaw ?? p[3], s.pitch ?? p[4], p[5]); walker.setMode('walk'); update(step); }
      else if (s.walk) { placeAt(s.walk[0], s.walk[1], s.yaw || 0, s.pitch || 0, s.under); walker.setMode('walk'); update(step); }
      else { walker.mode = 'free'; camera.position.fromArray(s.pos); camera.lookAt(new THREE.Vector3().fromArray(s.look)); inkUniforms.uTime.value = clock; for (const fn of animated) fn(clock, 0); }
      if (s.fov) { camera.fov = s.fov; camera.updateProjectionMatrix(); } else resize();
      draw();
      const r = renderer.info.render; return { calls: r.calls, tris: r.triangles, copies: drawnCopies, cam: camera.position.toArray().map((v) => +v.toFixed(1)) };
    },
    // Drive the real body in a straight line and report where it ends up. The height is given within the tower's one period, as it is everywhere else.
    walk: (from, to, speed, under) => { const r = walker.walkLine(from, to, speed, under); r.y = +withinTower(r.y).toFixed(2); keepWithinTower(); return r; },
    P, PLACES, THREE, scene, camera, renderer, net, keys, floorAt: groundAt, portalLeaving: () => portalWays.leaving,
    get clock() { return clock; },                          // the page's own clock, in seconds: what a stop of a tour, or a shot's t, sets
    get zoom() { return camera.zoom; },                     // how near the view is brought: 1 unless a stop or a shot says otherwise
    timeOfDay: () => liveClock(), TOURS,                    // the other clock, which a stop's `clock` and #clock= set (50-furnish.js); and the tours' lists, so that a test can give a stop a time of day and take it away again
    visitors: () => [...net.visitors.values()].map((v) => ({ id: v.id, name: v.name, colour: v.colour, at: [+v.x.toFixed(2), +v.y.toFixed(2), +v.z.toFixed(2)], target: v.person.p, shown: v.el.style.display !== 'none' })),
    drawVisitors: (list) => { others = list; return paintFigures(); },      // for a picture with figures in it and no server
    // The files that arrive after the page (00-setup.js): settled when every one has come or been given up. The tools that
    // take pictures wait for this, so that a picture shows the same thing each time. It gives which came, in the order they
    // were asked for (the order of PORTALS).
    loaded: () => Promise.all(settling).then(() => Promise.all(arriving)),
    portalPictures: () => portalViews.filter((v) => v.came).map((v) => v.portal.key),
    // The portals whose pictures move: each is drawn twice from in front of it, two seconds apart by the page's clock, and
    // the middle of the two frames compared, which is all picture from there. (Without their pictures they all move.)
    portalMoves() {
      const gl = renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, side = Math.floor(Math.min(w, h) * 0.4), was = clock;
      const middle = (view, t) => { const { at } = view, px = new Uint8Array(side * side * 4);
        window.__dbg.view({ pos: [at.x - at.nx * 2.2, at.y + 1.7, at.z - at.nz * 2.2], look: [at.x + at.nx, at.y + 1.7, at.z + at.nz], t });
        gl.readPixels((w - side) >> 1, (h - side) >> 1, side, side, gl.RGBA, gl.UNSIGNED_BYTE, px); return px; };
      const moved = portalViews.filter((view) => { const a = middle(view, 40), b = middle(view, 42); let n = 0; for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 6) n++; return n > 24; }).map((view) => view.portal.key);
      clock = was; return moved;
    },
    // Make every sound once, whether or not the browser will play it, and say what state the sound is in: a test that nothing in it falls over.
    soundCheck() { soundAsked(); if (!sound.ctx) return 'no sound here'; for (const k of Object.keys(sound.next)) sound.next[k] = 0; sound.since = 99; P.vx = 2; soundFrame(true); P.vx = 0; if (sound.chant) sound.next.chant = chantEpisode(sound.ctx.currentTime + 0.1, 7); for (const p of sound.portals) if (p.bubbles) gloop(sound.ctx.currentTime + 0.1, p.into); return sound.ctx.state + ', ' + sound.portals.length + ' portals with a sound of their own, ' + sound.choir.length + ' voices'; },
    // What is sounding, measured, since nobody here can listen: see soundListen in 70-sound.js.
    papers: (day = DAY) => ({ day, ...papersFor(day) }),      // what the Cartographer's papers say on a day: today, if none is given
    // The armillary sphere: how far each of its three inner rings is from lying flat in the horizon ring, in degrees, at a
    // time by the clock (seconds since 1970).
    sphereOff: (wall) => sphereAt(wall).map((a) => { const d = ((a % PI) + PI) % PI; return +(Math.min(d, PI - d) * 180 / PI).toFixed(1); }),
    looseAt,
    // The koi: how far below the eye each is now; the furthest any part of either goes each way (x least and most, z least
    // and most), and what there is to walk on or bump into in that at any height, which should be nothing; and how many
    // seconds they take to go round.
    koiSwim() {
      paintKoi(); const reach = KOI.round + 0.3 + (0.15 + KOI.swing) * KOI.long, far = [KOI.x - reach, KOI.x + reach, KOI.z - reach, KOI.z + reach];
      const inIt = (c) => (c.r ? c.cx + c.r > far[0] && c.cx - c.r < far[1] && c.cz + c.r > far[2] && c.cz - c.r < far[3] : c.x1 > far[0] && c.x0 < far[1] && c.z1 > far[2] && c.z0 < far[3]);
      const period = (y) => typeof y !== 'number' || (y >= 0 && y < TOWER_H);
      const below = scene.children.filter((m) => m.material && m.material.uniforms && m.material.uniforms.uHull && !m.material.uniforms.uHull.value).map((m) => +(camera.position.y - m.material.uniforms.uFish.value.z).toFixed(2));
      return { below, within: far.map((v) => +v.toFixed(2)), floors: floors.filter((f) => period(f.y) && inIt(f)).length, solids: colliders.filter((c) => period(c.y0) && inIt(c)).length, lap: KOI.lap };
    },
    // The directory's plan: what it says of each portal (its name and number, which storey it is on, and where in the tower it
    // puts the arch), and how far that is from the place people arrive at when they come through that portal, which is just inside it.
    directory: () => directoryEntries().map((e) => { const door = PLACES.find((p) => p[0].toLowerCase() === e.key + ' door'); return { key: e.key, name: e.name, number: e.number, storey: e.bay[0], x: +e.x.toFixed(1), z: +e.z.toFixed(1), door: door ? +Math.hypot(door[1] - e.x, door[2] - e.z).toFixed(1) : null }; }),
    // The loose sheet: the furthest any part of it goes each way (x least and most, z least and most), and what there is
    // to walk on or bump into anywhere in that, at any height. There should be nothing: it falls through all of them.
    // And how many seconds it takes to fall a storey, measured over ten of its slides; how far it is drawn below where it
    // was for a visitor who has climbed one period, and two (a period, and nothing); and the periods this visitor has climbed.
    looseFalls() {
      let far = [99, -99, 99, -99]; const reach = Math.hypot(LOOSE.w, LOOSE.h) / 2;
      for (let t = 0; t < 4000; t += 0.05) { const p = looseAt(t); far = [Math.min(far[0], p.x - reach), Math.max(far[1], p.x + reach), Math.min(far[2], p.z - reach), Math.max(far[3], p.z + reach)]; }
      const inIt = (c) => (c.r ? c.cx + c.r > far[0] && c.cx - c.r < far[1] && c.cz + c.r > far[2] && c.cz - c.r < far[3] : c.x1 > far[0] && c.x0 < far[1] && c.z1 > far[2] && c.z0 < far[3]);
      const period = (y) => typeof y !== 'number' || (y >= 0 && y < TOWER_H);      // each is listed for the periods above and below as well: count it once
      return { within: far.map((v) => +v.toFixed(2)), floors: floors.filter((f) => period(f.y) && inIt(f)).length, solids: colliders.filter((c) => period(c.y0) && inIt(c)).length, storeyTakes: +(32 * STOREY / (looseAt(100).y - looseAt(132).y)).toFixed(3), climbedOne: +(looseY(30, 0) - looseY(30, 1)).toFixed(3), climbedTwo: +(looseY(30, 0) - looseY(30, 2)).toFixed(3), climbed: LOOSE.climbed };
    },
    clockAsked, clockReads, soundListen, musicHeard, chantHeard, chantWhen, chantEpisode, gloop, ownSound: sound, soundStart: soundAsked, soundPlaying, soundFrame: () => soundFrame(true), tread,
    // Voice chat and the sound controls (85-voice.js), for the shared voice test, which looks for them under these names: read
    // when asked for, since they are made after these hooks could be. The tower's own sound is `ownSound`, above.
    get voice() { return voice; }, get sound() { return soundControls; },
    towers: () => lattice.map((part) => ({ tris: part.tris, cut: part.cut, copies: part.mesh.geometry.instanceCount })),
  };
}

main().catch((err) => { console.error(err); window.__fail(err && err.message ? err.message : 'WebGL error'); });
