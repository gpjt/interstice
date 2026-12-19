// ===========================================================================
// The Interstice itself: one tower, described once, and drawn for ever.
//
// The tower is square. In its middle is the Concourse, a platform round an
// open eye (the oculus). Four bridges cross a well from the Concourse to a
// gallery that runs right round, behind an arcade. The gallery's outer wall is
// the point of the place: a row of arches, five to a side, and each arch is a
// portal, or is waiting to be one. Seven metres up is a second gallery, and
// seven above that a third. Seven metres above that is the first gallery
// again: not another like it, the same one. The tower repeats every TOWER_H
// metres, and a visitor who climbs that far is back where they began
// (90-walk.js does it).
//
// It repeats every three storeys so that no door can be seen twice: from any
// floor a visitor sees the two above and the two below, and no further. The
// owner checked that by eye (December 2026). If the destinations ever outgrow
// one period, make the period taller (STOREYS) before putting a second portal
// where the first can be seen.
//
// Plan of one storey (the lowest; the two above have no Concourse and no bridges):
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
// The stairs. On the east, one straight flight runs from the north gallery of
// the top storey of the tower below (7 m down), up across the east bridge,
// which is its landing, and on up to the south gallery of the middle storey
// (7 m up). On the west the same, turned half round. From the middle storey
// to the top one there are two long flights that cross the whole well in the
// air, over the Concourse: one from the west gallery up to the east, north of
// the middle, and one from the east up to the west, south of it. Nothing holds
// them up. So the way up is: bridge, middle gallery, across the well to the
// top gallery, and up to a bridge of the Concourse: the same Concourse.
//
// If you move or add a place that visitors can be put at, change it in three
// files together: PLACES in 90-walk.js, the arrivals in place.json, and the
// spots in test/site.cjs. The routes in test/walk.json are another matter:
// add or change one of those when what can be walked on or bumped into changes.
// ===========================================================================

const STOREY = 7;              // from one gallery floor to the next
const STOREYS = 3;             // how many of them before the tower is the same again: TOWER_H in 20-build.js is this many storeys
const CON = 6;                 // the Concourse runs from -CON to CON
const OCU = 2.2;               // and the eye in it from -OCU to OCU
const ARC0 = 12.5, ARC1 = 13.3;      // the arcade between the well and the gallery: its face to the well, its face to the gallery
const WALL0 = 19, WALL1 = 20;        // the outer wall: its inner face, its outer face
const BAY = 5.2;               // from the middle of one bay to the middle of the next
const BRIDGE = 1.5;            // half the width of a bridge
const SLAB = 0.6;              // how thick a floor is
const STAIR0 = 9, STAIR1 = 11.5;     // the flights from the bridges lie between these, east (and, turned, west) of the middle
const LONG0 = 3.95, LONG1 = 6.45;    // and the long flights across the well between these, north (and, turned, south) of it: in line with the arches next to the middle ones
const PORTAL_HALF = 1.4, PORTAL_SPRING = 3.3;      // a bay's arch: half its width, and where its curve begins above the floor

// The Cartographer's writing desk: in the stacks (the top storey), against the north wall, east of the window. He stands
// at it. x0 to x1 along the wall, from the wall (back) out to front; its top slopes up from `low` at the front to `high`,
// and the last of it, by the wall, is a level ledge for the ink. Heights are from the gallery's floor (y). What lies on
// it and is pinned about it is in 50-furnish.js, which places things by these numbers.
const DESK = { x0: 1.8, x1: 3.1, back: -WALL0, front: -WALL0 + 0.74, ledge: -WALL0 + 0.14, y: 2 * STOREY, low: 1.04, high: 1.24 };
// The directory: a reading stand on the Concourse, in front of the south side of the balustrade round its eye, facing
// whoever arrives. Its board runs from x0 to x1 and slopes up away from the reader, from `low` at `front` (the south) to
// `high` at `back`: steeply, so that it can be read from a few steps off without looking down. On it is a plan of the
// tower that says which arch leads where (50-furnish.js, which lays the plan on by these numbers).
// TO MOVE IT, change these: it reads from the south wherever it is, and the plan's north stays north.
const STAND = { x0: -0.66, x1: 0.66, back: OCU + 0.33, front: OCU + 0.905, low: 0.84, high: 1.48 };

// What is in each bay of the outer wall, where it is not a portal (60-portal.js says which are those).
//   'open'    an arch right through the wall, onto a balcony over the chasm between this tower and the next
//   'bridge'  the same, onto a bridge that sets out across the chasm and stops half way: the next tower's does the same
//   'window'  an arch through the wall with a sill, and nothing outside it
//   'niche'   an arch that goes nowhere. Every portal is one of these with a world put in it.
// A bay is named by [storey (0 lowest, 1 middle, 2 top), side (0 north, 1 east, 2 south, 3 west), bay (-2 to 2)].
// Along the north wall the bays run west to east; turn the tower to see how they run on the others (quarter, in 20-build.js).
const bayKind = (storey, side, bay) => (bay !== 0 ? 'niche' : storey === 0 ? 'open' : storey === 1 ? 'bridge' : 'window');

// Where a flight meets the arcade, the arch it meets has no balustrade across the flight's width. This says which arches
// those are, and gives the flight's two edges, measured from the middle of the side.
function flightAt(storey, side, bay) {
  const ns = side % 2 === 0;
  if (ns && ((storey === 1 && bay === -2) || (storey === 2 && bay === 2))) return [STAIR0, STAIR1];       // up from a bridge to the middle storey; and up from the top storey to a bridge
  if (!ns && ((storey === 1 && bay === 1) || (storey === 2 && bay === -1))) return [LONG0, LONG1];        // the two ends of a long flight
  return null;
}

// Where a bay is: the middle of its arch at the wall's inner face, at floor height, and the direction into the wall.
function bayPlace(storey, side, bay) {
  const [x, z] = quarter(side, bay * BAY, -WALL0), [nx, nz] = quarter(side, 0, -1);
  return { x, y: storey * STOREY, z, nx, nz };
}

// One whole period of the tower, from the lowest gallery's floor to just under the next lowest gallery's floor.
function tower(b) {
  const plainest = b.detail === 0;
  if (STOREY * STOREYS !== TOWER_H) throw new Error('TOWER_H in 20-build.js must be STOREYS storeys');
  for (let storey = 0; storey < STOREYS; storey++) {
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
        const stairs = flightAt(storey, side, bay);      // a flight arrives here, or leaves
        if (lower && bay === 0) {                        // a bridge leaves here: a short length each side, from the arch to the bridge's own balustrade
          rail(b, -2, -ARC0 - 0.2, -BRIDGE + 0.13, -ARC0 - 0.2, y); rail(b, BRIDGE - 0.13, -ARC0 - 0.2, 2, -ARC0 - 0.2, y);
          continue;
        }
        if (stairs) { const s = Math.sign(bay); rail(b, at - 2 * s, -ARC0 - 0.2, s * stairs[0], -ARC0 - 0.2, y); rail(b, s * stairs[1], -ARC0 - 0.2, at + 2 * s, -ARC0 - 0.2, y); }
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
          rail(b, at - 2.45, -WALL1 - 2.45, at + 2.45, -WALL1 - 2.45, y, { d: 1, posts: 'ab' });
          rail(b, at - 2.45, -WALL1 - 2.45, at - 2.45, -WALL1, y, { d: 1 }); rail(b, at + 2.45, -WALL1 - 2.45, at + 2.45, -WALL1, y, { d: 1 });
          // What it rests on. These must stop short of the top of the arch in the storey below, and they have backs: the lower
          // one is seen from inside, through that arch.
          b.box(at - 2.2, at + 2.2, y - 1.4, y - SLAB, -WALL1 - 1.5, -WALL1, { no: 'Y', d: 1 }); b.box(at - 1.8, at + 1.8, y - 2.05, y - 1.4, -WALL1 - 0.7, -WALL1, { no: 'Y', d: 1 });
        } else if (kind === 'bridge') {
          // A bridge across the chasm, which was never finished or has fallen: it ends in mid air, and so does the one that comes to meet it.
          const end = -WALL1 - 5.5;
          archedWall(b, a0, a1, y, y + STOREY, -WALL1, -WALL0, { at, half: 1.5, spring: y + 3.4, ...indoors });
          b.box(at - BRIDGE, at + BRIDGE, y - SLAB, y, end, -WALL1, { floor: 2, no: 'Z', under: 0.12 });
          b.floor(at - BRIDGE, at + BRIDGE, end, -WALL1, y);
          rail(b, at - BRIDGE + 0.13, end + 0.5, at - BRIDGE + 0.13, -WALL1, y, { d: 1, posts: 'a' }); rail(b, at + BRIDGE - 0.13, end + 0.2, at + BRIDGE - 0.13, -WALL1, y, { d: 1, posts: 'a' });
          b.box(at - BRIDGE, at - 0.5, y - SLAB, y - 0.05, end - 0.7, end, { d: 2, no: 'Z' }); b.box(at + 0.4, at + BRIDGE, y - SLAB, y - 0.25, end - 0.4, end, { d: 2, no: 'Z' });       // broken stones at its end
          b.box(at - 1.2, at + 1.2, y - 1.3, y - SLAB, -WALL1 - 2.6, -WALL1, { no: 'Y', d: 1 }); b.box(at - 1, at + 1, y - 2.0, y - 1.3, -WALL1 - 1.2, -WALL1, { no: 'Y', d: 1 });       // what it rests on: as for the balcony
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
      // Its balustrades run from the one in the gallery's arch to the one round the Concourse, and bring the post at each
      // of those corners. Where a flight crosses, the flight's own newels end them.
      for (const x of [-BRIDGE + 0.13, BRIDGE - 0.13]) {
        if (ns) rail(b, x, -ARC0 - 0.2, x, -CON + 0.13, 0, { d: 1, posts: 'ab' });
        else { rail(b, x, -ARC0 - 0.2, x, -STAIR1, 0, { d: 1, posts: 'a' }); rail(b, x, -STAIR0, x, -CON + 0.13, 0, { d: 1, posts: 'b' }); }
      }

      // A quarter of the Concourse, with the balustrade round its edge and round its eye.
      const c0 = ns ? -CON : -OCU, c1 = -c0;
      b.box(c0, c1, -SLAB, 0, -CON, -OCU, { floor: 2, under: 0.12, no: ns ? '' : 'xX' });
      b.floor(c0, c1, -CON, -OCU, 0);
      // Each corner of the Concourse and of its eye is shared by two sides: the post comes with the balustrade that starts there.
      rail(b, -CON + 0.13, -CON + 0.13, -BRIDGE + 0.13, -CON + 0.13, 0, { d: 1, posts: 'a' }); rail(b, BRIDGE - 0.13, -CON + 0.13, CON - 0.13, -CON + 0.13, 0, { d: 1 });
      rail(b, -OCU - 0.13, -OCU - 0.13, OCU + 0.13, -OCU - 0.13, 0, { d: 1, posts: 'a' });
    }
  }

  // The flights from the bridges. East: from the east bridge up to the south, to the middle gallery; and from it down to the
  // north, to the top gallery of the tower below. West: the same, turned half round.
  for (const half of [0, 2]) {
    b.turn(half);
    flight(b, STAIR0, STAIR1, BRIDGE, 0, ARC0, STOREY);
    flight(b, STAIR0, STAIR1, -BRIDGE, 0, -ARC0, -STOREY);
  }
  // The long flights, from the middle gallery to the top one, right across the well. Turned a quarter, a flight "running north"
  // runs east: this one leaves the west arcade and arrives at the east, north of the middle; and its twin the other way, south.
  for (const turn of [1, 3]) {
    b.turn(turn);
    flight(b, -LONG1, -LONG0, ARC0, STOREY, -ARC0, 2 * STOREY);
  }
  b.turn(0);
  desk(b);
  stand(b);
}

// The directory's stand: a foot, a post, and a sloping board with a lip along its lower edge. It is solid.
function stand(b) {
  const { x0, x1, back, front, low, high } = STAND, wood = { shade: 0.16, d: 1 }, run = front - back, rise = high - low, long = Math.hypot(run, rise);
  const thick = 0.05, ny = run / long, nz = rise / long, mid = (x0 + x1) / 2;      // the board's face looks up and to the south: (0, ny, nz)
  const under = (z) => low + rise * (front - z) / run - thick / ny + 0.01;           // how high the board's underside is at z, and a little into it
  b.box(mid - 0.42, mid + 0.42, 0, 0.1, back + 0.06, front - 0.02, { ...wood, no: 'y' });
  const p0 = back + 0.16, p1 = front - 0.12;
  b.hexa([[mid - 0.16, 0.1, p0], [mid - 0.16, 0.1, p1], [mid - 0.16, under(p1), p1], [mid - 0.16, under(p0), p0], [mid + 0.16, 0.1, p0], [mid + 0.16, 0.1, p1], [mid + 0.16, under(p1), p1], [mid + 0.16, under(p0), p0]], wood);
  b.hexa([x0, x1].flatMap((x) => [[x, low, front], [x, high, back], [x, high - thick * ny, back - thick * nz], [x, low - thick * ny, front - thick * nz]]), { shade: 0.05, d: 1 });
  b.box(x0, x1, low - 0.03, low + 0.035, front, front + 0.02, { shade: 0.1, d: 2, no: 'z' });
  b.solid(x0, x1, 0, high, back - thick * nz, front + 0.02);
}

// The desk, and what stands on and beside it. It is in every copy of the tower, like everything else: he is in several
// places at once and thinks nothing of it. The desk and the basket are solid; the books are low enough to step over.
function desk(b) {
  const { x0, x1, back, front, ledge, y, low, high } = DESK, wood = { shade: 0.16, d: 1 }, small = { shade: 0.1, d: 2 };
  for (const x of [x0 + 0.03, x1 - 0.1]) for (const z of [back + 0.02, front - 0.1]) b.box(x, x + 0.07, y, y + 0.88, z, z + 0.07, { ...wood, no: 'yY' });      // four legs
  b.box(x0 + 0.05, x1 - 0.05, y + 0.2, y + 0.24, back, front - 0.06, { ...wood, no: 'z' });                  // a shelf between them
  b.box(x0, x1, y + 0.88, y + 1, back, front, { ...wood, no: 'zY' });                                        // the drawer
  b.box((x0 + x1) / 2 - 0.03, (x0 + x1) / 2 + 0.03, y + 0.92, y + 0.96, front, front + 0.03, { ...small, no: 'z' });      // and its knob
  // The top: a slope to write on, a ledge behind it, and a lip at the front so that nothing slides off.
  const o0 = x0 - 0.03, o1 = x1 + 0.03, f = front + 0.04;
  b.hexa([[o0, y + 1, ledge], [o0, y + 1, f], [o0, y + low, f], [o0, y + high, ledge], [o1, y + 1, ledge], [o1, y + 1, f], [o1, y + low, f], [o1, y + high, ledge]], { shade: 0.05, d: 1 });
  b.box(o0, o1, y + 1, y + high, back, ledge, { shade: 0.05, d: 1, no: 'zZy' });
  b.box(o0, o1, y + low, y + low + 0.03, f, f + 0.015, { ...small, no: 'z' });
  b.solid(o0, o1, y, y + high, back, f);
  // On the ledge: an inkwell with a quill in it, and a candle that has burnt down.
  const top = y + high, ix = x1 - 0.2, iz = (back + ledge) / 2, cx = x0 + 0.16;
  lathe(b, ix, iz, [[0.04, top], [0.05, top + 0.025], [0.05, top + 0.06], [0.028, top + 0.075], [0.034, top + 0.09], [0, top + 0.09]], 8, { ...small, shade: 0.3 });
  if (b.want(2)) for (const face of [[0, 0, 1], [0, 0, -1]]) b.quad([ix, top + 0.08, iz], [ix + 0.012, top + 0.08, iz], [ix + 0.15, top + 0.4, iz + 0.02], [ix + 0.075, top + 0.43, iz + 0.02], { face, d: 2, ink: [0, 1, 1, 1] });
  lathe(b, cx, iz, [[0.06, top], [0.07, top + 0.012], [0.045, top + 0.018], [0.02, top + 0.02], [0.02, top + 0.055], [0.026, top + 0.06], [0.012, top + 0.07], [0, top + 0.072]], 8, small);
  // On the shelf and on the floor by the window, books; and east of the desk a basket of rolled maps.
  let at = y + 0.24;
  for (const [x, w, d, h] of [[x0 + 0.16, 0.3, 0.22, 0.06], [x0 + 0.19, 0.26, 0.2, 0.045], [x0 + 0.6, 0.22, 0.3, 0.07], [x0 + 0.86, 0.34, 0.24, 0.05], [x0 + 0.84, 0.3, 0.21, 0.06], [x0 + 0.9, 0.24, 0.18, 0.04]]) {
    if (x > x0 + 0.5 && x < x0 + 0.8) at = y + 0.24; else if (x > x0 + 0.8 && w === 0.34) at = y + 0.24;
    b.box(x, x + w, at, at + h, back + 0.08, back + 0.08 + d, { d: 2, shade: h > 0.05 ? 0.22 : 0.04, no: 'y' }); at += h;
  }
  at = y;
  for (const [x, w, d, h] of [[x0 - 0.42, 0.33, 0.24, 0.07], [x0 - 0.4, 0.3, 0.22, 0.05], [x0 - 0.37, 0.26, 0.19, 0.06], [x0 - 0.39, 0.29, 0.2, 0.045]]) {
    b.box(x, x + w, at, at + h, back + 0.03, back + 0.03 + d, { d: 2, shade: h > 0.055 ? 0.22 : 0.04, no: 'y' }); at += h;
  }
  const bx = x1 + 0.36, bz = back + 0.27;
  lathe(b, bx, bz, [[0.15, y], [0.2, y + 0.42], [0.215, y + 0.46], [0, y + 0.44]], b.detail === 2 ? 10 : 6, { shade: 0.2, d: 1, rings: true });
  for (const [dx, dz, h] of [[-0.07, -0.03, 0.92], [0.06, -0.06, 0.78], [0.02, 0.08, 1.02], [-0.04, 0.07, 0.7], [0.1, 0.05, 0.86]]) lathe(b, bx + dx, bz + dz, [[0.032, y + 0.4], [0.032, y + h], [0, y + h]], 6, { d: 2 });
  b.solid(bx - 0.21, bx + 0.21, y, y + 0.9, back, bz + 0.21);
}

// The height of what a visitor stands on at (x, z), for someone whose feet are at height y: the highest floor a step
// up could reach. Where there is none (in the well, outside the walls) it is -Infinity, and the walking library takes
// that as somewhere nobody can go. Asked with no height (to put someone at a place), it means the highest floor of the
// tower's own period, and not the same floor again a period up.
function groundAt(x, z, y) {
  return walker.floorAt(x, z, y > 1e6 ? TOWER_H - 0.51 : y);
}

// --- the tower, many times over ------------------------------------------------------------------
// Three meshes: the whole tower, a plainer one and the plainest. The whole one is drawn where the visitor is and for
// Q.whole metres above and below them; the others further up and down and to every side, as far as the paper lets anything
// be seen. Which copies are drawn, and how plainly, is worked out every frame from where the visitor is and is looking: a
// copy that is out of view, or wholly faded, is left out.
const lattice = [];                                        // one a mesh: { mesh, offsets (the attribute), tris, n (copies drawn this frame) }
const latticeCells = [];                                   // every copy there could be: [i, k, j], so many towers east, periods up, towers south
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
  for (let i = -Q.out; i <= Q.out; i++) for (let j = -Q.out; j <= Q.out; j++) for (let k = -Q.up; k <= Q.up; k++) latticeCells.push([i, k, j]);
  made.forEach((b, n) => {
    const geometry = b.geometry(), offsets = new THREE.InstancedBufferAttribute(new Float32Array(latticeCells.length * 3), 3);      // room for every copy: any of them may be drawn with this mesh
    offsets.setUsage(THREE.DynamicDrawUsage); geometry.setAttribute('aOffset', offsets);
    const mesh = new THREE.Mesh(geometry, inkMaterial); mesh.frustumCulled = false; mesh.renderOrder = n; scene.add(mesh);
    lattice.push({ mesh, offsets, tris: b.tris(), cut: b.cut, n: 0 });
  });
}

const latticeFrustum = new THREE.Frustum(), latticeMatrix = new THREE.Matrix4(), latticeSphere = new THREE.Sphere(new THREE.Vector3(), 36);
function chooseTowers() {
  camera.updateMatrixWorld();
  latticeFrustum.setFromProjectionMatrix(latticeMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  drawnCopies = 0;
  for (const part of lattice) part.n = 0;
  const cy = camera.position.y;
  for (const [i, k, j] of latticeCells) {
    latticeSphere.center.set(i * PITCH, (k + 0.5) * TOWER_H, j * PITCH);
    if (latticeSphere.center.distanceTo(camera.position) - 36 > Q.fog || !latticeFrustum.intersectsSphere(latticeSphere)) continue;
    // How plainly: by how far above or below the eye this copy is. The home tower is looked up and down from inside, so it
    // is whole wherever the visitor is near and never the plainest; the towers round it are never whole.
    const gap = Math.max(0, k * TOWER_H - SLAB - cy, cy - (k + 1) * TOWER_H);
    const home = i === 0 && j === 0, near = Math.max(Math.abs(i), Math.abs(j)) <= 1;
    const part = lattice[home ? (gap < Q.whole ? 0 : 1) : near && gap < TOWER_H ? 1 : 2], a = part.offsets.array, n = part.n++;
    a[n * 3] = i * PITCH; a[n * 3 + 1] = k * TOWER_H; a[n * 3 + 2] = j * PITCH;
  }
  for (const part of lattice) { part.mesh.geometry.instanceCount = part.n; part.mesh.visible = part.n > 0; part.offsets.needsUpdate = true; drawnCopies += part.n; }
}
