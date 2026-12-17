// ===========================================================================
// The portal: a doorway in the east wall that leads to another site. A portal
// is a link. Walking into it takes the browser to the other site's address, as
// clicking a link would, and the Back button comes back. What happens on
// walking in is wwwad-core's (wwwad-links.js); this file draws the doorway,
// says when the visitor is near it or in it, and names where it leads.
//
// In the doorway is a picture of the place it leads to. This page cannot draw
// another site's scene, so the picture is a file: static/pictures/
// amagasa-street.jpg, made in that site's own repository (docs/DESIGN.md here
// says how). It is the template's one example of a static file: a picture
// served beside the page and not built into it.
//
// To add a portal: another entry in PORTALS, something drawn for it, and its
// own "near" and "through" in portalFrame. Say where "through" ends on every
// side, the far side of the doorway too: a test that only asks "have they
// come this close?" also takes whoever is walking past behind the wall. To
// have people arrive here from another site, that site's portal asks for one
// of this site's places by name: here, 'Amagasa door' (see PLACES in
// 90-walk.js and place.json).
// ===========================================================================

// Where each portal leads, written here as a link's address is written in a page. A test can name other addresses (portalHref).
const PORTAL_HREF = (TEST && TEST.portalHref) || {};
const PORTALS = [
  // key: this page's name for it. label: what the visitor is told. href: the other site. arrive: the place there to appear at
  // (one of that site's arrival points, by name). back: the place here to come back to when the visitor presses Back.
  { key: 'amagasa', label: 'Amagasa Street', href: PORTAL_HREF.amagasa || 'https://amagasa.gpjt.dev/', arrive: 'the-street', back: 'Amagasa door' },
];
const PORTAL_AT = { x: YARD, z: 0, w: 1.8, h: 2.4 };       // the doorway: in the east wall, this wide and this high
const PORTAL_RIM = 0.1;                                    // how much of the light shows round the picture in it. The picture is made to fit: 1.6 m by 2.2 m, so 320 by 440
let portalView = null;                                     // the picture in the doorway, once it has come

function buildPortal() {
  const { x, z, w, h } = PORTAL_AT;
  // A dark frame round the doorway, and in it a sheet of light that is not lit by the sun: it glows the same from anywhere.
  block(COLOUR.frame, x - 0.12, x + 0.5, 0, h + 0.15, z - w / 2 - 0.15, z - w / 2);
  block(COLOUR.frame, x - 0.12, x + 0.5, 0, h + 0.15, z + w / 2, z + w / 2 + 0.15);
  block(COLOUR.frame, x - 0.12, x + 0.5, h, h + 0.15, z - w / 2, z + w / 2, { solid: false });
  const glow = new THREE.MeshBasicMaterial({ color: 0xff4fa3 });
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glow);
  sheet.rotation.y = -PI / 2; sheet.position.set(x + 0.3, h / 2, z);       // facing west, into the yard, a little way into the wall
  scene.add(sheet);
  colliders.push({ x0: x + 0.3, x1: x + 0.5, z0: z - w / 2, z1: z + w / 2, y0: 0, y1: h });      // nobody walks out through the back of it
  // It moves between two colours, slowly, so that it reads as a way out and not as paint. Still, for those who ask for less motion.
  const a = new THREE.Color(0xff4fa3), b = new THREE.Color(0x4fd8ff);
  if (!REDUCED) animated.push((t) => glow.color.copy(a).lerp(b, 0.5 + 0.5 * Math.sin(t * 1.3)));
  // The view through it: the picture, a little smaller than the doorway and just in front of the light, which is left
  // showing as a rim round it. Until the picture has come the doorway is the sheet of light alone, and it stays so if the
  // picture never comes. The picture is as it is: not lit, and not tinted by the light behind it.
  picture('amagasa-street.jpg').then((texture) => {
    const view = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * PORTAL_RIM, h - 2 * PORTAL_RIM), new THREE.MeshBasicMaterial({ map: texture }));
    view.rotation.y = -PI / 2; view.position.set(x + 0.28, h / 2, z);
    scene.add(view); portalView = view;
  }, () => {});
}

// Called every frame while walking: say where the portal leads as the visitor comes up to it, and take them there when they walk in.
function portalFrame() {
  if (portalWays.leaving) return;
  const { x, z, w } = PORTAL_AT, out = x - P.x;            // out: how far in front of the doorway they are. Less than nothing is behind it.
  const facingIt = -Math.sin(P.yaw) > 0.2;                 // looking east, more or less. Someone who has just arrived through it has their back to it, and is not told about it.
  // On the ground, and on the yard's side of the doorway. Nobody can get behind it here, because the courtyard ends at this wall.
  // If you build on beyond the wall, someone behind it and in line with the doorway must not be taken through it: hence out >= 0.
  const inFront = P.gy < 0.5 && out >= 0;
  let near = null, through = null;
  if (inFront && out < 7 && Math.abs(P.z - z) < 1.5 + out * 0.5 && facingIt) near = PORTALS[0];
  if (inFront && out < 0.75 && Math.abs(P.z - z) < w / 2) through = PORTALS[0];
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
