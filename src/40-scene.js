// ===========================================================================
// The Interstice itself: one tower, described once, and drawn for ever.
//
// The tower is square. In its middle is the Concourse, a platform round an
// open eye (the oculus). Four bridges cross a well from the Concourse to a
// gallery that runs right round, behind an arcade. The gallery's outer wall is
// the point of the place: a row of arches, five to a side, and each arch is a
// portal, or is waiting to be one. Seven metres up is a second gallery, the
// same again. Seven metres above that is the first gallery again: not another
// like it, the same one. The tower repeats every TOWER_H metres, and a visitor
// who climbs that far is back where they began (90-walk.js does it).
//
// Plan of one storey (the lower; the upper has no Concourse and no bridges):
//
//                         north (-Z)
//     +---------------------------------------------+  z = -20  outer wall, 1 m thick:
//     |   [ ]     [P]     [ ]     [P]     [ ]        |             five bays a side, 5.2 m apart
//     |   . . . . . gallery, 5.7 m wide . . . .      |  z = -19..-13.3
//     |   o=======o=======o=======o=======o=======o  |  z = -13.3..-12.5  arcade
//     |   |               | |                     |  |
//     |   |      well     |b|      well           |  |
//     |   |           +---+ +---+                 |  |  z = -6
//     |   |           | Concourse|          s     |  |          s: a flight of steps, 2.5 m wide,
//     |   |===bridge==|   (  )   |==bridge==s=====|  |  z = 0      crossing each of the east and west
//     |   |           |  oculus  |          s     |  |             bridges on its way up
//     |   |           +---+ +---+                 |  |  z = 6
//     |   |               |b|                     |  |
//     +---------------------------------------------+  z = 20
//   x = -20                                       x = 20
//
// The stairs: on the east, one straight flight runs from the north gallery of
// the upper storey of the tower below (7 m down), up across the east bridge,
// which is its landing, and on up to the south gallery of the upper storey
// (7 m up). On the west the same, turned half round. So from the upper
// gallery there is always a flight going up and a flight going down, and both
// arrive at a bridge of the Concourse: the same bridge.
//
// If you move or add a place that visitors can be put at, change it in three
// files together: PLACES in 90-walk.js, the arrivals in place.json, and the
// spots in test/site.cjs. The routes in test/walk.json are another matter:
// add or change one of those when what can be walked on or bumped into changes.
// ===========================================================================

const STOREY = 7;              // from one gallery floor to the next
const CON = 6;                 // the Concourse runs from -CON to CON
const OCU = 2.2;               // and the eye in it from -OCU to OCU
const ARC0 = 12.5, ARC1 = 13.3;      // the arcade between the well and the gallery: its face to the well, its face to the gallery
const WALL0 = 19, WALL1 = 20;        // the outer wall: its inner face, its outer face
const BAY = 5.2;               // from the middle of one bay to the middle of the next
const BRIDGE = 1.5;            // half the width of a bridge
const SLAB = 0.6;              // how thick a floor is
const STAIR0 = 9, STAIR1 = 11.5;     // the flights lie between these, east (and, turned, west) of the middle
const PORTAL_HALF = 1.4, PORTAL_SPRING = 3.3;      // a bay's arch: half its width, and where its curve begins above the floor

// What is in each bay of the outer wall, where it is not a portal (60-portal.js says which are those).
//   'open'    an arch right through the wall, onto a balcony over the chasm between this tower and the next
//   'bridge'  the same, onto a bridge that sets out across the chasm and stops half way: the next tower's does the same
//   'window'  an arch through the wall with a sill, and nothing outside it
//   'niche'   an arch that goes nowhere. Every portal is one of these with a world put in it.
// A bay is named by [storey (0 lower, 1 upper), side (0 north, 1 east, 2 south, 3 west), bay (-2 to 2)].
// Along the north wall the bays run west to east; turn the tower to see how they run on the others (quarter, in 20-build.js).
const bayKind = (storey, side, bay) => (bay !== 0 ? 'niche' : storey === 0 ? 'open' : 'bridge');

// Where a bay is: the middle of its arch at the wall's inner face, at floor height, and the direction into the wall.
function bayPlace(storey, side, bay) {
  const [x, z] = quarter(side, bay * BAY, -WALL0), [nx, nz] = quarter(side, 0, -1);
  return { x, y: storey * STOREY, z, nx, nz };
}

// One whole period of the tower, from the lower gallery's floor to just under the next lower gallery's floor.
function tower(b) {
  const plainest = b.detail === 0;
  for (let storey = 0; storey < 2; storey++) {
    const y = storey * STOREY, lower = storey === 0, top = y + STOREY - SLAB;
    for (let side = 0; side < 4; side++) {
      b.turn(side);
      const ns = side % 2 === 0, g0 = ns ? -WALL0 : -ARC0, g1 = -g0;       // north and south floors run the whole width; east and west lie between them

      // The gallery's floor, which is the ceiling of the gallery below.
      b.box(g0, g1, y - SLAB, y, -WALL1 + 0.03, -ARC0, { floor: 2, under: 0.28, no: ns ? 'z' : 'zxX' });      // right through the outer wall, all but a finger's width: its arches need a floor in their thickness too
      b.floor(g0, g1, -WALL1, -ARC0, y);                 // as far as the wall's outer face: the wall itself keeps people out of all of that but its arches

      // The arcade: an arch to each bay, on piers, with a balustrade across each arch that nothing leads out of.
      for (let bay = -2; bay <= 2; bay++) {
        const at = bay * BAY;
        if (plainest && bay !== 0) continue;             // from far off only the arch on the axis is ever looked through
        archedWall(b, at - BAY / 2, at + BAY / 2, y, top, -ARC1, -ARC0, { at, half: 2, spring: y + 4, bottom: 1, shadeNorth: 0.16, ends: plainest });
        if (plainest) continue;
        const stairs = !lower && ns && Math.abs(bay) === 2;       // a flight arrives here
        if (lower && bay === 0) continue;                // a bridge leaves here
        if (stairs) { const s = Math.sign(bay); rail(b, at - 2 * s, -ARC0 - 0.2, s * STAIR0, -ARC0 - 0.2, y); rail(b, s * STAIR1, -ARC0 - 0.2, at + 2 * s, -ARC0 - 0.2, y); }
        else rail(b, at - 2, -ARC0 - 0.2, at + 2, -ARC0 - 0.2, y);
      }
      b.box(-ARC1 - 0.1, -ARC0 + 0.1, y, top, -ARC1 - 0.1, -ARC0 + 0.1, { solid: true, d: 1 });       // the pier at the corner

      // The outer wall, bay by bay, and the plain lengths of it at the corners.
      for (let bay = -2; bay <= 2; bay++) {
        const at = bay * BAY, kind = bayKind(storey, side, bay), a0 = at - BAY / 2, a1 = at + BAY / 2, indoors = { bottom: 1, shadeSouth: 0.13 };
        if (kind === 'open') {
          archedWall(b, a0, a1, y, y + STOREY, -WALL1, -WALL0, { at, half: 1.5, spring: y + 3.4, ...indoors });
          b.box(at - 2.6, at + 2.6, y - SLAB, y, -WALL1 - 2.6, -WALL1, { floor: 2, no: 'Z' });       // the balcony
          b.floor(at - 2.6, at + 2.6, -WALL1 - 2.6, -WALL1, y);
          rail(b, at - 2.45, -WALL1 - 2.45, at + 2.45, -WALL1 - 2.45, y, { d: 1 });
          rail(b, at - 2.45, -WALL1 - 2.45, at - 2.45, -WALL1, y, { d: 1 }); rail(b, at + 2.45, -WALL1 - 2.45, at + 2.45, -WALL1, y, { d: 1 });
          b.box(at - 2.2, at + 2.2, y - 1.5, y - SLAB, -WALL1 - 1.5, -WALL1, { no: 'ZY', d: 1 }); b.box(at - 1.8, at + 1.8, y - 2.3, y - 1.5, -WALL1 - 0.7, -WALL1, { no: 'ZY', d: 1 });       // what it rests on
        } else if (kind === 'bridge') {
          // A bridge across the chasm, which was never finished or has fallen: it ends in mid air, and so does the one that comes to meet it.
          const end = -WALL1 - 5.5;
          archedWall(b, a0, a1, y, y + STOREY, -WALL1, -WALL0, { at, half: 1.5, spring: y + 3.4, ...indoors });
          b.box(at - BRIDGE, at + BRIDGE, y - SLAB, y, end, -WALL1, { floor: 2, no: 'Z', under: 0.12 });
          b.floor(at - BRIDGE, at + BRIDGE, end, -WALL1, y);
          rail(b, at - BRIDGE + 0.13, end + 0.5, at - BRIDGE + 0.13, -WALL1, y, { d: 1 }); rail(b, at + BRIDGE - 0.13, end + 0.2, at + BRIDGE - 0.13, -WALL1, y, { d: 1 });
          b.box(at - BRIDGE, at - 0.5, y - SLAB, y - 0.05, end - 0.7, end, { d: 2, no: 'Z' }); b.box(at + 0.4, at + BRIDGE, y - SLAB, y - 0.25, end - 0.4, end, { d: 2, no: 'Z' });       // broken stones at its end
          b.box(at - 1.2, at + 1.2, y - 1.6, y - SLAB, -WALL1 - 2.6, -WALL1, { no: 'ZY', d: 1 }); b.box(at - 1, at + 1, y - 2.8, y - 1.6, -WALL1 - 1.2, -WALL1, { no: 'ZY', d: 1 });
        } else if (kind === 'window') {
          archedWall(b, a0, a1, y, y + STOREY, -WALL1, -WALL0, { at, half: 1.3, spring: y + 3.3, sill: y + 1.0, ...indoors });
        } else if (!plainest) {
          archedWall(b, a0, a1, y, y + STOREY, -WALL1, -WALL0, { at, half: PORTAL_HALF, spring: y + PORTAL_SPRING, blind: 'z', ...indoors });
        }
      }
      // The plain lengths of the wall at the corners; and, from far off, all of it but the bay on the axis.
      const plainFrom = plainest ? 0.5 * BAY : 2.5 * BAY;
      b.box(-WALL1, -plainFrom, y, y + STOREY, -WALL1, -WALL0, { solid: true, no: 'X' });
      b.box(plainFrom, WALL0, y, y + STOREY, -WALL1, -WALL0, { solid: true, no: 'xX' });

      // The outside of the wall, which is seen from the balconies and from the other towers: a cornice at each floor, and a
      // pilaster between each bay and the next.
      b.box(-WALL1 - 0.3, WALL1 + 0.3, y - 0.45, y, -WALL1 - 0.3, -WALL1, { no: 'Z' });
      for (let n = -3; n < 3; n++) b.box((n + 0.5) * BAY - 0.45, (n + 0.5) * BAY + 0.45, y, y + STOREY - 0.45, -WALL1 - 0.22, -WALL1, { no: 'Zy', d: 1 });
      // Inside, on the well: a plinth and an impost to each pier of the arcade, and a keystone to each arch.
      for (let n = -2; n < 2; n++) {
        const a = (n + 0.5) * BAY;
        b.box(a - 0.68, a + 0.68, y, y + 0.32, -ARC1 - 0.08, -ARC0 + 0.08, { d: 2, no: 'y' }); b.box(a - 0.68, a + 0.68, y + 3.84, y + 4, -ARC1 - 0.08, -ARC0 + 0.08, { d: 2 });
      }
      for (let bay = -2; bay <= 2; bay++) b.box(bay * BAY - 0.22, bay * BAY + 0.22, y + 5.86, y + 6.4, -ARC0, -ARC0 + 0.09, { d: 2, no: 'zY' });

      if (!lower) continue;

      // The bridge from the Concourse to this side's gallery. The east and west bridges are left open where the flights cross them.
      b.box(-BRIDGE, BRIDGE, -SLAB, 0, -ARC0, -CON, { floor: 2, no: 'zZ', under: 0.12 });
      b.floor(-BRIDGE, BRIDGE, -ARC0, -CON, 0);
      for (const x of [-BRIDGE + 0.13, BRIDGE - 0.13]) {
        if (ns) rail(b, x, -ARC0, x, -CON, 0, { d: 1 });
        else { rail(b, x, -ARC0, x, -STAIR1, 0, { d: 1 }); rail(b, x, -STAIR0, x, -CON, 0, { d: 1 }); }
      }

      // A quarter of the Concourse, with the balustrade round its edge and round its eye.
      const c0 = ns ? -CON : -OCU, c1 = -c0;
      b.box(c0, c1, -SLAB, 0, -CON, -OCU, { floor: 2, under: 0.12, no: ns ? '' : 'xX' });
      b.floor(c0, c1, -CON, -OCU, 0);
      rail(b, -CON, -CON + 0.13, -BRIDGE, -CON + 0.13, 0, { d: 1 }); rail(b, BRIDGE, -CON + 0.13, CON, -CON + 0.13, 0, { d: 1 });
      rail(b, -OCU - 0.13, -OCU - 0.13, OCU + 0.13, -OCU - 0.13, 0, { d: 1 });
    }
  }

  // The flights. East: from the east bridge up to the south, to the upper gallery; and from it down to the north, to the upper
  // gallery of the tower below. West: the same, turned half round.
  for (const half of [0, 2]) {
    b.turn(half);
    flight(b, STAIR0, STAIR1, BRIDGE, 0, ARC0, STOREY);
    flight(b, STAIR0, STAIR1, -BRIDGE, 0, -ARC0, -STOREY);
  }
  b.turn(0);
}

// The height of what a visitor stands on at (x, z), for someone whose feet are at height y: the highest floor a step
// up could reach. Where there is none (in the well, outside the walls) it is -Infinity, and the walking library takes
// that as somewhere nobody can go. Asked with no height (to put someone at a place), it means the floor of the tower's
// own period, and not the same floor again fourteen metres up.
function groundAt(x, z, y) {
  return walker.floorAt(x, z, y > 1e6 ? TOWER_H - 0.51 : y);
}

// --- the tower, many times over ------------------------------------------------------------------
// Three meshes: the whole tower, a plainer one and the plainest. The whole one is drawn where the visitor is and for a
// storey or two above and below; the others further up and down and to every side, as far as the paper lets anything be
// seen. Which copies are drawn is worked out every frame from where the visitor is looking: a copy that is out of view,
// or wholly faded, is left out.
const lattice = [];                                        // { mesh, offsets (the attribute), cells: [[i, k, j], ...] }
let drawnCopies = 0;

function raiseTowers() {
  const made = [2, 1, 0].map((detail) => { const b = makeBuilder(detail); tower(b); return b; });
  // The floors and the solids were listed once, for one period. A visitor near the top of it must be able to step onto the
  // next, and one near the bottom down onto the one before: so list them twice more, a period up and a period down.
  const f0 = floors.slice(), c0 = colliders.slice();
  for (const k of [-1, 1]) {
    for (const f of f0) floors.push({ ...f, y: typeof f.y === 'number' ? f.y + k * TOWER_H : (x, z) => f.y(x, z) + k * TOWER_H });
    for (const c of c0) colliders.push({ ...c, y0: c.y0 + k * TOWER_H, y1: c.y1 + k * TOWER_H });
  }
  const cells = [[], [], []];
  for (let i = -Q.out; i <= Q.out; i++) for (let j = -Q.out; j <= Q.out; j++) for (let k = -Q.up; k <= Q.up; k++) {
    const home = i === 0 && j === 0, near = Math.max(Math.abs(i), Math.abs(j)) <= 1;
    const which = home && Math.abs(k) <= Q.whole ? 0 : home || (near && Math.abs(k) <= 1) ? 1 : 2;       // the home tower is looked up and down from inside, so it is never the plainest
    cells[which].push([i, k, j]);
  }
  made.forEach((b, n) => {
    const geometry = b.geometry(), offsets = new THREE.InstancedBufferAttribute(new Float32Array(cells[n].length * 3), 3);
    offsets.setUsage(THREE.DynamicDrawUsage); geometry.setAttribute('aOffset', offsets);
    const mesh = new THREE.Mesh(geometry, inkMaterial); mesh.frustumCulled = false; mesh.renderOrder = n; scene.add(mesh);
    lattice.push({ mesh, offsets, cells: cells[n], tris: b.tris() });
  });
}

const latticeFrustum = new THREE.Frustum(), latticeMatrix = new THREE.Matrix4(), latticeSphere = new THREE.Sphere(new THREE.Vector3(), 36);
function chooseTowers() {
  camera.updateMatrixWorld();
  latticeFrustum.setFromProjectionMatrix(latticeMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  drawnCopies = 0;
  for (const part of lattice) {
    const a = part.offsets.array; let n = 0;
    for (const [i, k, j] of part.cells) {
      latticeSphere.center.set(i * PITCH, k * TOWER_H + 3.5, j * PITCH);
      if (latticeSphere.center.distanceTo(camera.position) - 36 > Q.fog || !latticeFrustum.intersectsSphere(latticeSphere)) continue;
      a[n * 3] = i * PITCH; a[n * 3 + 1] = k * TOWER_H; a[n * 3 + 2] = j * PITCH; n++;
    }
    part.mesh.geometry.instanceCount = n; part.mesh.visible = n > 0; part.offsets.needsUpdate = true; drawnCopies += n;
  }
}
