import * as THREE from 'three';

// ---------------------------------------------------------------------------
// The Courtyard: a World-wide WAD site to start your own from. A walled yard
// with steps up to a terrace, a wall and a pillar to walk round, and one
// portal. Everything is in flat colours and is made by this page when it
// opens. Units are metres. +Y is up; north is -Z, east is +X.
//
// This file: the things every other file uses. The files are joined end to
// end by build.mjs, in the order of their names, so they share one scope.
// ---------------------------------------------------------------------------

const TEST = window.__SITE_TEST__ || null;           // set only by the tests (test/site.cjs names this flag); a published page never has it
const canvas = document.getElementById('view');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id) => document.getElementById(id);
const PI = Math.PI, TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// --- renderer, scene, camera ----------------------------------------------------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setPixelRatio(TEST ? 1 : Math.min(window.devicePixelRatio || 1, 2));       // sharp on a phone, but no more pixels than twice the screen's own

const SKY = 0x9fc4e8;                                // the sky is one colour; src/page.html uses the same for the page behind the view
const scene = new THREE.Scene();
scene.background = new THREE.Color(SKY);

const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 200);
camera.rotation.order = 'YXZ';                       // turn, then tilt: what a head does. The walking library expects it.

// Two lights and no shadows: the sky from above and the ground from below, and a sun to make the sides of things differ.
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f99, 1.9));
const sun = new THREE.DirectionalLight(0xffffff, 1.6);
sun.position.set(6, 12, 4);
scene.add(sun);

const animated = [];                                 // functions run every frame: (seconds since the page opened, seconds since the last frame)

// --- pictures --------------------------------------------------------------------
// A picture is a file beside the page, in static/pictures (place.json lists that folder as "pictures", and docs in
// wwwad-core, docs/STATIC.md, say how files like it are served). It is asked for after the page has started and arrives
// when it arrives, or never: on a poor connection, or if whoever set the site up left the files out. So whatever uses one
// must be drawn first without it, and must be all right left like that.
//   picture('amagasa-street.jpg').then((texture) => { ...use it... }, () => { ...it never came: nothing to do... });
const arriving = [];                                 // one promise a file, settled when it has come or been given up: the tests wait for these
function picture(file) {
  // The file's address, from the name place.json gives its folder. A name that is not listed there stops the page here, with
  // a message that says so: that is a mistake in the code, to be seen at once, and not a file that failed to arrive.
  const address = wwwadStatic('pictures', file);
  const loading = new Promise((came, lost) => new THREE.TextureLoader().load(address, came, undefined, lost));
  arriving.push(loading.then(() => true, () => false));
  return loading.then((texture) => { texture.colorSpace = THREE.SRGBColorSpace; return texture; });       // its colours are as a screen shows them, like the colours in 40-scene.js
}
