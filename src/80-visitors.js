// ===========================================================================
// Other visitors. wwwad-core's shared code (wwwad-visitors.js) keeps the list
// of who is here, puts their names over their heads and runs the chat box.
// This file draws them, and tells the shared code about this place. With no
// server answering, none of this shows and the place is walked alone.
//
// How people look is each site's own choice. Here a visitor is a plain
// figure in their own colour: a body, a head, and a dark visor to show which
// way they face. All the figures are drawn as three instanced meshes, so
// thirty people cost no more draw calls than one. Visitors are not colliders:
// people walk through each other.
// ===========================================================================

const VISITOR_MAX = 32;                                    // how many visitors are drawn at once
let drawVisitors = () => 0;                                // set by buildVisitors; draws the visitors in the list and says how many

function buildVisitors() {
  // A figure stands on y = 0 and faces +Z. A visitor's heading is the way their camera looks, which is -Z: hence the half turn below.
  const bodies = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.3, 1.4, 16).translate(0, 0.7, 0), new THREE.MeshLambertMaterial(), VISITOR_MAX);
  const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 16, 12).translate(0, 1.6, 0), new THREE.MeshLambertMaterial({ color: 0xf0e6d8 }), VISITOR_MAX);
  const visors = new THREE.InstancedMesh(new THREE.BoxGeometry(0.24, 0.07, 0.1).translate(0, 1.63, 0.13), new THREE.MeshLambertMaterial({ color: 0x1c2530 }), VISITOR_MAX);
  const meshes = [bodies, heads, visors];
  const M4 = new THREE.Matrix4(), turn = new THREE.Quaternion(), size = new THREE.Vector3(), at = new THREE.Vector3(), colour = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0);
  bodies.setColorAt(0, colour.set(0xffffff));              // so that the mesh has a colour for each figure from the start
  for (const mesh of meshes) { mesh.count = 0; mesh.frustumCulled = false; scene.add(mesh); }
  drawVisitors = (list) => {
    const n = Math.min(list.length, VISITOR_MAX);
    for (let i = 0; i < n; i++) {
      const v = list[i];                                   // v.colour has been through wwwadCleanColour: it is a plain #rrggbb and nothing else
      M4.compose(at.set(v.x, v.y + v.bob, v.z), turn.setFromAxisAngle(UP, v.yaw + PI), size.set(v.s, v.s * v.tall, v.s));
      for (const mesh of meshes) mesh.setMatrixAt(i, M4);
      bodies.setColorAt(i, colour.set(v.colour));
    }
    for (const mesh of meshes) { mesh.count = n; mesh.instanceMatrix.needsUpdate = true; }
    if (n) bodies.instanceColor.needsUpdate = true;
    return n;
  };
}

// Who is here, their names and what they say, the panel that asks for a name, and the chat: the shared code.
const net = wwwadVisitors({
  url: TEST && TEST.server !== undefined ? TEST.server || null : wwwadServerUrl(),       // a test can name a server, or say there is none
  camera, view: canvas, headHeight: 1.9,                   // names go this far above a figure's feet
  me: () => [P.x, P.gy, P.z, P.yaw, P.pitch],              // where this visitor is: their feet, and the way they face
  draw: (list) => drawVisitors(list),
  labels: $('labels'), who: $('who'), nameBox: $('name'), swatchRow: $('swatches'), chat: $('chat'),       // the page's elements
  chatOptions: { buttonClass: 'chip',
    onOpen() { keys.clear(); closePlaces(); if (document.pointerLockElement) document.exitPointerLock(); },      // stop walking and free the mouse while typing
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
