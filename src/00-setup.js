import * as THREE from 'three';

// ---------------------------------------------------------------------------
// The Interstice: the space between worlds, drawn as an old engraving that can
// be walked in. Ink on yellowed paper, and nothing in colour but the worlds
// seen through its portals. Everything is made by this page when it opens.
// Units are metres. +Y is up; north is -Z, east is +X.
//
// The place is a tower of galleries round a well, and it repeats: the same
// tower stands above itself and below itself for ever (every TOWER_H metres),
// and beside itself in every direction (every PITCH metres). Up and down the
// repeat is real: a visitor who climbs one whole turn of the stairs is where
// they began. docs/DESIGN.md says how and why.
//
// This file: the things every other file uses. The files are joined end to
// end by build.mjs, in the order of their names, so they share one scope.
// ---------------------------------------------------------------------------

const TEST = window.__SITE_TEST__ || null;           // set only by the tests (test/site.cjs names this flag); a published page never has it
const canvas = document.getElementById('view');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches || !!(TEST && TEST.reduced);      // a test can ask for it too
const $ = (id) => document.getElementById(id);
const PI = Math.PI, TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;

// --- how much to draw ----------------------------------------------------------
// The tower is drawn many times over: a few whole copies above and below the visitor, and plainer ones further off and
// to every side, out to where the paper swallows them. A phone draws fewer. A test can ask for fewer still (TEST.q).
//   whole   how far above and below the visitor, in metres, the home tower is drawn with everything in it
//   up      how many copies of the tower are drawn above and below (each way)
//   out     how many towers are drawn to each side
//   fog     the distance at which ink has faded quite into the paper
const PHONE = matchMedia('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 600;
const Q = Object.assign(PHONE ? { whole: 12, up: 4, out: 1, fog: 120, dpr: 1.5 } : { whole: 20, up: 6, out: 2, fog: 150, dpr: 2 }, (TEST && TEST.q) || {});

// --- renderer, scene, camera ----------------------------------------------------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setPixelRatio(TEST ? 1 : Math.min(window.devicePixelRatio || 1, Q.dpr));       // sharp on a phone, but no more pixels than it can fill with hatching

const PAPER = 0xece0c2;                              // aged ivory. src/page.html uses the same for the page behind the view
const INK = 0x1d1812;                                // nearly black, and warm
const scene = new THREE.Scene();
scene.background = new THREE.Color(PAPER);

const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 400);
camera.rotation.order = 'YXZ';                       // turn, then tilt: what a head does. The walking library expects it.

const animated = [];                                 // functions run every frame: (seconds since the page opened, seconds since the last frame)

// --- pictures --------------------------------------------------------------------
// A picture is a file beside the page, in static/pictures (place.json lists that folder as "pictures", and docs in
// wwwad-core, docs/STATIC.md, say how files like it are served). It is asked for after the page has started and arrives
// when it arrives, or never: on a poor connection, or if whoever set the site up left the files out. So whatever uses one
// must be drawn first without it, and must be all right left like that.
//   picture('amagasa.jpg').then((texture) => { ...use it... }, () => { ...it never came: nothing to do... });
const arriving = [];                                 // one promise a file, settled when it has come or been given up: the tests wait for these
const settling = [];                                 // other things a picture should wait for, that are not this site's files: the lettering's typeface
function picture(file) {
  // The file's address, from the name place.json gives its folder. A name that is not listed there stops the page here, with
  // a message that says so: that is a mistake in the code, to be seen at once, and not a file that failed to arrive.
  const address = wwwadStatic('pictures', file);
  const loading = new Promise((came, lost) => new THREE.TextureLoader().load(address, came, undefined, lost));
  arriving.push(loading.then(() => true, () => false));
  return loading.then((texture) => { texture.colorSpace = THREE.SRGBColorSpace; return texture; });       // its colours are as a screen shows them
}
