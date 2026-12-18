// ===========================================================================
// Builders: the shapes the Interstice is made of. Nothing here is a three.js
// box or cylinder: every face is written out corner by corner into a few long
// lists, so that the whole tower is one mesh and one draw, and so that each
// corner can carry what the ink shader needs (10-ink.js): the face's own
// coordinates in metres, for the hatching, and how far the corner is from each
// edge that should be inked.
//
// A builder is made for one level of detail: 2 is the tower with everything
// in it, 1 is plainer (fewer segments to an arch, a ramp for a flight of
// steps), 0 is plainest, for copies seen far off. Things are described once,
// in 40-scene.js, and built three times.
//
// What is drawn is not thereby solid. The walking library (wwwad-walk) is
// given two lists and knows nothing else:
//
//   colliders   what cannot be walked through: boxes { x0, x1, z0, z1, y0, y1 }.
//   floors      what can be stood on: rectangles, flat or sloping.
//
// A visitor stands on the highest floor under them that is within a step up
// (0.5 m) of where they are, will not step off a drop of more than 0.95 m, and
// is pushed out of any collider that overlaps their height. Only the builder
// with detail 2 fills the two lists (b.solid, b.floor); the others ignore them.
//
// A builder can be turned: b.turn(q) turns everything made after it by q
// quarter turns about the tower's axis, so that one side of the tower is
// described (the north) and the other three are had by turning. Solids and
// floors turn with it.
// ===========================================================================

const TOWER_H = 21;            // the tower repeats every so many metres up and down: three storeys (40-scene.js)
const PITCH = 56;              // and towers stand so far apart, north to south and east to west
const colliders = [];          // boxes { x0, x1, z0, z1, y0, y1 }
const floors = [];             // { x0, x1, z0, z1, y } where y is a height, or a function (x, z) => height for a slope
const FAR = 1e3;               // "no inked edge": further from one than anything is

// Quarter turns about the tower's axis: one turn takes the north side (z = -d) to the east (x = d), two to the south, three to the west.
const quarter = (q, x, z) => (q === 0 ? [x, z] : q === 1 ? [-z, x] : q === 2 ? [-x, -z] : [z, -x]);

function makeBuilder(detail) {
  const pos = [], nor = [], uvs = [], edge = [], par = [], idx = [];
  let count = 0, q = 0;
  const turnXZ = (x, z) => quarter(q, x, z);
  const turned = (p) => { const [x, z] = turnXZ(p[0], p[2]); return [x, p[1], z]; };
  const b = { detail, walk: detail === 2, segs: detail === 2 ? 12 : detail === 1 ? 6 : 4, cut: 0, tris: () => { finish(); return idx.length / 3; } };      // cut: how many triangles came of faces cut to leave part of an edge without its line (finish)
  b.turn = (n) => { q = ((n % 4) + 4) % 4; return b; };
  b.want = (d) => (d || 0) <= detail;

  // A flat face of four corners. o.face: a direction the face should look (the corners are put in the order that makes it so).
  // o.ink: which of its four edges are inked, in order (first to second corner, second to third, ...); all, unless said.
  // o.uv: the face's own coordinates at each corner, if the usual ones will not do. o.normals: a direction at each corner, for a
  // curved thing. o.shade, o.style, o.hatch, o.round: see aParam in 10-ink.js.
  // The face is not put into the mesh at once: it is kept until the mesh is wanted (finish), so that an edge along which
  // it carries on into another face can be left without its line.
  const faces = [];
  b.quad = (p0, p1, p2, p3, o = {}) => {
    if (finished) throw new Error('a face was added to a builder whose mesh has already been made');
    let P = [p0, p1, p2, p3].map(turned), ink = (o.ink || [1, 1, 1, 1]).slice(), uv = o.uv, nn = o.normals && o.normals.map(turned);
    const ax = P[1][0] - P[0][0], ay = P[1][1] - P[0][1], az = P[1][2] - P[0][2], bx = P[3][0] - P[0][0], by = P[3][1] - P[0][1], bz = P[3][2] - P[0][2];
    let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
    // A face that comes to a point (the pole of a turned shape) may have its first two corners in one place, and then
    // those two edges say nothing of which way it looks. Ask the opposite corner, or it is left facing inwards and not drawn.
    if (Math.hypot(nx, ny, nz) < 1e-9) {
      const cx = P[3][0] - P[2][0], cy = P[3][1] - P[2][1], cz = P[3][2] - P[2][2], dx = P[1][0] - P[2][0], dy = P[1][1] - P[2][1], dz = P[1][2] - P[2][2];
      nx = cy * dz - cz * dy; ny = cz * dx - cx * dz; nz = cx * dy - cy * dx;
    }
    const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    if (o.face) {
      const f = turned(o.face);
      if (nx * f[0] + ny * f[1] + nz * f[2] < 0) {
        P = [P[0], P[3], P[2], P[1]]; ink = [ink[3], ink[2], ink[1], ink[0]]; nx = -nx; ny = -ny; nz = -nz;
        if (uv) uv = [uv[0], uv[3], uv[2], uv[1]];
        if (nn) nn = [nn[0], nn[3], nn[2], nn[1]];
      }
    }
    // The face's own coordinates. Faces square to the axes take them from the world, so that hatching runs on unbroken from one block to the next.
    let at, axis = -1;
    if (uv) at = null;
    else if (Math.abs(ny) > 0.99) { at = (p) => [p[0], p[2]]; axis = 1; }
    else if (Math.abs(nx) > 0.99) { at = (p) => [p[2], p[1]]; axis = 0; }
    else if (Math.abs(nz) > 0.99) { at = (p) => [p[0], p[1]]; axis = 2; }
    else {                                                 // a slope: across it level, and up it
      let ux = nz, uz = -nx; const ul = Math.hypot(ux, uz) || 1; ux /= ul; uz /= ul;
      const vx = ny * uz, vy = nz * ux - nx * uz, vz = -ny * ux;
      at = (p) => [p[0] * ux + p[2] * uz, p[0] * vx + p[1] * vy + p[2] * vz];
    }
    faces.push({ P, ink, n: [nx, ny, nz], nn, U: uv || P.map(at), at, axis: nn ? -1 : axis, par: [o.shade || 0, o.style || 0, o.hatch || 0, o.round ? 1 : 0] });
  };

  // One corner into the mesh. `inked`: which of the face's four edges this piece of it is to draw.
  const corner = (f, p, U, normal, inked) => {
    pos.push(p[0], p[1], p[2]);
    if (normal) { const l = Math.hypot(normal[0], normal[1], normal[2]) || 1; nor.push(normal[0] / l, normal[1] / l, normal[2] / l); } else nor.push(f.n[0], f.n[1], f.n[2]);
    uvs.push(U[0], U[1]);
    for (let j = 0; j < 4; j++) {                          // how far this corner is from the line of each inked edge
      const A = f.P[j], B = f.P[(j + 1) % 4], ex = B[0] - A[0], ey = B[1] - A[1], ez = B[2] - A[2], el = Math.hypot(ex, ey, ez);
      if (!inked[j] || el < 1e-7) { edge.push(FAR); continue; }
      const wx = p[0] - A[0], wy = p[1] - A[1], wz = p[2] - A[2];
      edge.push(Math.hypot(wy * ez - wz * ey, wz * ex - wx * ez, wx * ey - wy * ex) / el);
    }
    par.push(f.par[0], f.par[1], f.par[2], f.par[3]);
  };

  // Every face into the mesh, once, when the mesh is first wanted.
  //
  // An outline belongs where a surface ends or turns. Where two faces lie in one plane, look the same way, are the same
  // kind of surface (the same shade, style and hatching) and meet along an edge, they are one surface built in two
  // pieces, and a line between them is a line across a floor (the owner, December 2026: "thick black lines... where floor
  // tiles join"). So the stretch of an edge along which a face carries on into another is not inked. Only faces square
  // to the axes, with four square corners and the world's own coordinates, are looked at: those are the ones whose
  // hatching and paving run on unbroken across the join. A balustrade's panel, a column and a slope are left as they are.
  //
  // Often only part of an edge is shared: a bridge three metres wide meets the long edge of the Concourse, and the rest
  // of that edge is a real drop, which keeps its line. Such a face is cut into triangles about its middle, one for each
  // stretch of each edge, so that each can ink its own stretch or not. The new corners fall where the neighbour's are.
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    const R = (x) => Math.round(x * 1e4), SMALL = 0.02;
    // The edges of the faces that qualify, by the line each lies on and which side of it its face is; and every such
    // face by the plane it lies in, to find what else comes to an edge.
    const sames = new Map(), edgesOf = new Map(), planes = new Map();
    for (const f of faces) {
      if (f.axis < 0) continue;
      const [u, v] = f.axis === 1 ? [0, 2] : f.axis === 0 ? [2, 1] : [0, 1], mid = [0, 1, 2].map((k) => (f.P[0][k] + f.P[1][k] + f.P[2][k] + f.P[3][k]) / 4);
      const mine = [];
      for (let j = 0; j < 4; j++) {
        const A = f.P[j], B = f.P[(j + 1) % 4], along = Math.abs(B[u] - A[u]) > 1e-6 ? u : v, across = along === u ? v : u;
        if (Math.abs(B[across] - A[across]) > 1e-6 || Math.abs(B[along] - A[along]) < 1e-6) { mine.length = 0; break; }      // not square to the axes: leave the whole face be
        mine.push({ f, j, along, across, at: A[across], from: A[along], to: B[along], out: mid[across] > A[across] ? -1 : 1 });      // out: which way is off the face, across this edge
      }
      if (mine.length !== 4) continue;
      edgesOf.set(f, mine);
      const box = { f, lo: [0, 1, 2].map((k) => Math.min(f.P[0][k], f.P[1][k], f.P[2][k], f.P[3][k])), hi: [0, 1, 2].map((k) => Math.max(f.P[0][k], f.P[1][k], f.P[2][k], f.P[3][k])) };
      const key = f.axis + '|' + R(f.P[0][f.axis]);
      f.same = [key, Math.sign(f.n[f.axis]), f.par.join(',')].join('|');      // the same plane, the same way up, the same kind of surface
      for (const [map, k] of [[planes, key], [sames, f.same]]) { if (!map.has(k)) map.set(k, []); map.get(k).push(box); }
    }
    // Take the stretch [a, c] out of a list of stretches.
    const without = (list, a, c) => list.flatMap(([x, y]) => (c <= x || a >= y ? [[x, y]] : [[x, a], [c, y]].filter(([m, n]) => n - m > SMALL)));
    for (const f of faces) {
      const mine = edgesOf.get(f);
      let parts = null;                                    // for each edge, its stretches in the order it runs: [from, to, inked], in metres along it
      if (mine) {
        parts = mine.map((e) => {
          if (!f.ink[e.j]) return [[e.from, e.to, 0]];
          const lo = Math.min(e.from, e.to), hi = Math.max(e.from, e.to);
          let covered = [];
          // The surface carries on where a face of the same kind begins at this edge and goes on from it. (One that only
          // laps over the edge does not count: two handrails crossing at a corner are two things.)
          for (const other of sames.get(f.same)) {
            if (other.f === f || Math.abs((e.out > 0 ? other.lo[e.across] : other.hi[e.across]) - e.at) > 1e-4) continue;
            let a = Math.max(lo, other.lo[e.along]), c = Math.min(hi, other.hi[e.along]);
            if (a - lo < SMALL) a = lo;
            if (hi - c < SMALL) c = hi;
            if (c - a > SMALL) covered.push([a, c]);
          }
          if (!covered.length) return [[e.from, e.to, 1]];
          // Where something else comes to this edge from in front, there is a corner to be drawn after all: a wall
          // carries on in its own plane into the wall of the storey below, but the floor meets it along that very line.
          const front = Math.sign(f.n[f.axis]), plane = f.P[0][f.axis];
          for (const g of planes.get(e.across + '|' + R(e.at)) || []) {
            if (g.lo[f.axis] > plane + 1e-4 || (g.hi[f.axis] - plane) * front < SMALL && (g.lo[f.axis] - plane) * front < SMALL) continue;      // it does not reach the plane, or is all behind it
            if (g.hi[f.axis] < plane - 1e-4) continue;
            covered = without(covered, Math.max(lo, g.lo[e.along]), Math.min(hi, g.hi[e.along]));
          }
          if (!covered.length) return [[e.from, e.to, 1]];
          covered.sort((x, y) => x[0] - y[0]);
          const out = []; let t = lo;
          for (const [a, c] of covered) { if (a > t + SMALL) out.push([t, a, 1]); if (c > t) { out.push([Math.max(t, a), c, 0]); t = c; } }
          if (hi > t + SMALL) out.push([t, hi, 1]);
          const joined = []; for (const o of out) { const last = joined[joined.length - 1]; if (last && last[2] === o[2]) last[1] = o[1]; else joined.push(o); }
          joined[0][0] = lo; joined[joined.length - 1][1] = hi;
          return e.to > e.from ? joined : joined.map(([a, c, inked]) => [c, a, inked]).reverse();
        });
      }
      // In the plainest tower, which is drawn the most times and only far off, nothing is cut: an edge that is shared
      // for part of its length keeps its line there.
      if (parts && detail === 0) parts = parts.map((p, j) => (p.length === 1 ? p : [[mine[j].from, mine[j].to, 1]]));
      if (!parts || parts.every((p) => p.length === 1)) {  // the usual case: four corners, each edge inked or not
        const inked = parts ? parts.map((p) => p[0][2]) : f.ink;
        for (let k = 0; k < 4; k++) corner(f, f.P[k], f.U[k], f.nn && f.nn[k], inked);
        idx.push(count, count + 1, count + 2, count, count + 2, count + 3); count += 4;
        continue;
      }
      // Cut about the middle. Every point is made the same way wherever it is used (a corner is the face's own corner,
      // and a point along an edge is that corner with one number changed), so that the pieces meet exactly and no
      // light shows between them.
      const centre = [0, 1, 2].map((k) => (f.P[0][k] + f.P[1][k] + f.P[2][k] + f.P[3][k]) / 4);
      for (let j = 0; j < 4; j++) {
        const e = mine[j], A = f.P[j], B = f.P[(j + 1) % 4], here = parts[j];
        const point = (x) => { if (x === e.from) return A; if (x === e.to) return B; const p = A.slice(); p[e.along] = x; return p; };
        here.forEach(([x0, x1, drawn], i) => {
          const inked = [0, 0, 0, 0];
          inked[j] = drawn;
          if (i === 0) { const before = parts[(j + 3) % 4]; inked[(j + 3) % 4] = before[before.length - 1][2]; }      // at a corner, the edge round it shows too
          if (i === here.length - 1) inked[(j + 1) % 4] = parts[(j + 1) % 4][0][2];
          for (const p of [centre, point(x0), point(x1)]) corner(f, p, f.at(p), null, inked);
          idx.push(count, count + 1, count + 2); count += 3;
          b.cut++;
        });
      }
    }
    faces.length = 0;
  };

  // A box from corner to corner. o.no: faces to leave out, as letters: x X y Y z Z (small for the side toward less, capital toward more).
  // o.solid: it cannot be walked through. o.d: the least detail that has it. o.floor: 2 for a top that is paving.
  b.box = (x0, x1, y0, y1, z0, z1, o = {}) => {
    if (!b.want(o.d)) return;
    const no = o.no || '', s = o.shade || 0, f = (shade, style) => ({ shade, style, hatch: o.hatch, ink: o.ink });
    if (!no.includes('X')) b.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], { ...f(s), face: [1, 0, 0] });
    if (!no.includes('x')) b.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], { ...f(s), face: [-1, 0, 0] });
    if (!no.includes('Z')) b.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], { ...f(s), face: [0, 0, 1] });
    if (!no.includes('z')) b.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], { ...f(s), face: [0, 0, -1] });
    if (!no.includes('Y')) b.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], { ...f(s, o.floor), face: [0, 1, 0] });
    if (!no.includes('y')) b.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], { ...f(s + (o.under || 0)), face: [0, -1, 0] });
    if (o.solid) b.solid(x0, x1, y0, y1, z0, z1);
  };

  // A block of six faces whose corners are anywhere: for a sloping beam. Corners: the four of one end, then the four of the other, in the same order.
  b.hexa = (c, o = {}) => {
    if (!b.want(o.d)) return;
    const mid = [0, 1, 2].map((k) => c.reduce((s, p) => s + p[k], 0) / 8);
    for (const [i, j, k, l] of [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]]) {
      const face = [0, 1, 2].map((m) => (c[i][m] + c[j][m] + c[k][m] + c[l][m]) / 4 - mid[m]);
      b.quad(c[i], c[j], c[k], c[l], { ...o, face });
    }
  };

  // What cannot be walked through, and what can be stood on. Only the whole tower says; and they turn with the builder.
  b.solid = (x0, x1, y0, y1, z0, z1) => {
    if (!b.walk) return;
    const [ax, az] = turnXZ(x0, z0), [bx, bz] = turnXZ(x1, z1);
    colliders.push({ x0: Math.min(ax, bx), x1: Math.max(ax, bx), z0: Math.min(az, bz), z1: Math.max(az, bz), y0, y1: y1 - 0.05 });      // a little short of the top, so that someone standing on it is not pushed off
  };
  b.floor = (x0, x1, z0, z1, y) => {                       // y: a height, or (x, z) => height in the coordinates of the unturned builder
    if (!b.walk) return;
    const [ax, az] = turnXZ(x0, z0), [bx, bz] = turnXZ(x1, z1), back = (4 - q) % 4;
    const unturn = (x, z) => quarter(back, x, z);
    floors.push({ x0: Math.min(ax, bx), x1: Math.max(ax, bx), z0: Math.min(az, bz), z1: Math.max(az, bz), y: typeof y === 'number' ? y : (x, z) => y(...unturn(x, z)) });
  };

  // The lists, as three.js wants them: a geometry that can be drawn many times over, each copy somewhere else (aOffset).
  b.geometry = (single) => {                             // single: one that is drawn once, or by an InstancedMesh
    finish();
    const g = single ? new THREE.BufferGeometry() : new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setAttribute('aEdge', new THREE.Float32BufferAttribute(edge, 4));
    g.setAttribute('aParam', new THREE.Float32BufferAttribute(par, 4));
    g.setIndex(count > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
    return g;
  };
  return b;
}

// --- shapes made of those ---------------------------------------------------------------------

// A wall with an arched opening in it. The wall runs east and west (along x) from a0 to a1, stands from y0 to y1, and is as
// thick as from z0 to z1. The opening is centred on o.at, o.half wide each way, begins at o.sill (y0 for a door) and springs
// from o.spring into a half circle. o.blind: the opening does not go through; it is a recess closed at the back (toward
// o.blind: 'z' the side of less z, 'Z' of more), and the back of the wall there is plain.
// Inked: the arch and the jambs, the top and bottom of the wall if o.top / o.bottom, its ends if o.ends.
// o.shadeNorth, o.shadeSouth: shade for one face only (the one toward less z, toward more): the side of a wall that is indoors.
// o.faces: 'z' or 'Z' to make that face only, with no reveal: for a wall seen from far off, and from one side.
function archedWall(b, a0, a1, y0, y1, z0, z1, o) {
  if (!b.want(o.d)) return;
  const L = o.at - o.half, R = o.at + o.half, ys = o.spring, yb = o.sill === undefined ? y0 : o.sill, n = b.segs, s = o.shade || 0;
  const top = o.top ? 1 : 0, bot = o.bottom ? 1 : 0, ends = o.ends ? 1 : 0;
  const arc = []; for (let i = 0; i <= n; i++) { const t = PI - i * PI / n; arc.push([o.at + o.half * Math.cos(t), ys + o.half * Math.sin(t), -Math.cos(t), -Math.sin(t)]); }
  const face = (z, dir, blind) => {
    const f = { face: [0, 0, dir], shade: s + ((dir < 0 ? o.shadeNorth : o.shadeSouth) || 0) }, r = (xa, xb, ya, yb2, ink) => b.quad([xa, ya, z], [xb, ya, z], [xb, yb2, z], [xa, yb2, z], { ...f, ink });
    if (blind) { r(a0, a1, y0, y1, [bot, ends, top, ends]); return; }
    if (yb > y0) { r(a0, L, y0, yb, [bot, 0, 0, ends]); r(L, R, y0, yb, [bot, 0, 1, 0]); r(R, a1, y0, yb, [bot, ends, 0, 0]); }
    r(a0, L, yb, ys, [yb > y0 ? 0 : bot, 1, 0, ends]); r(R, a1, yb, ys, [yb > y0 ? 0 : bot, ends, 0, 1]);
    r(a0, L, ys, y1, [0, 0, top, ends]); r(R, a1, ys, y1, [0, ends, top, 0]);
    for (let i = 0; i < n; i++) b.quad([arc[i][0], arc[i][1], z], [arc[i + 1][0], arc[i + 1][1], z], [arc[i + 1][0], y1, z], [arc[i][0], y1, z], { ...f, ink: [1, 0, top, 0] });
  };
  const back = o.blind === 'z' ? z0 + 0.12 : o.blind === 'Z' ? z1 - 0.12 : null;      // where a recess is closed
  if (o.faces !== 'Z') face(z0, -1, o.blind === 'z');
  if (o.faces !== 'z') face(z1, 1, o.blind === 'Z');
  if (o.faces) return;
  const za = o.blind === 'z' ? back : z0, zb = o.blind === 'Z' ? back : z1, deep = s + (o.blind ? 0.12 : 0.05);
  // The reveal: the two jambs, the soffit of the arch, and the sill of a window.
  b.quad([L, yb, za], [L, yb, zb], [L, ys, zb], [L, ys, za], { face: [1, 0, 0], shade: deep, ink: [1, 1, 0, 1] });
  b.quad([R, yb, za], [R, yb, zb], [R, ys, zb], [R, ys, za], { face: [-1, 0, 0], shade: deep, ink: [1, 1, 0, 1] });
  for (let i = 0; i < n; i++) {
    const A = arc[i], B = arc[i + 1], u0 = i * PI / n * o.half, u1 = (i + 1) * PI / n * o.half;
    b.quad([A[0], A[1], za], [B[0], B[1], za], [B[0], B[1], zb], [A[0], A[1], zb], { face: [o.at - (A[0] + B[0]) / 2, ys - (A[1] + B[1]) / 2, 0], shade: deep + 0.05, ink: [1, 0, 1, 0],
      uv: [[u0, za], [u1, za], [u1, zb], [u0, zb]], normals: [[A[2], A[3], 0], [B[2], B[3], 0], [B[2], B[3], 0], [A[2], A[3], 0]] });
  }
  if (yb > y0) b.quad([L, yb, za], [R, yb, za], [R, yb, zb], [L, yb, zb], { face: [0, 1, 0], shade: s, ink: [1, 0, 1, 0] });
  if (o.blind && !o.open) {                              // the back of the recess: plain wall, in shadow. A portal puts its picture in front of it.
    const zq = back;
    b.quad([L, yb, zq], [R, yb, zq], [R, ys, zq], [L, ys, zq], { face: [0, 0, o.blind === 'z' ? 1 : -1], shade: s + 0.3, ink: [1, 0, 0, 0] });
    for (let i = 0; i < n; i++) b.quad([arc[i][0], ys, zq], [arc[i + 1][0], ys, zq], [arc[i + 1][0], arc[i + 1][1], zq], [arc[i][0], arc[i][1], zq], { face: [0, 0, o.blind === 'z' ? 1 : -1], shade: s + 0.3, ink: [0, 0, 0, 0] });
  }
  if (o.top) b.quad([a0, y1, z0], [a1, y1, z0], [a1, y1, z1], [a0, y1, z1], { face: [0, 1, 0], shade: s });
  if (o.ends) { b.quad([a0, y0, z0], [a0, y0, z1], [a0, y1, z1], [a0, y1, z0], { face: [-1, 0, 0], shade: s }); b.quad([a1, y0, z0], [a1, y0, z1], [a1, y1, z1], [a1, y1, z0], { face: [1, 0, 0], shade: s }); }
  if (o.solid !== false) {
    b.solid(a0, L, y0, y1, z0, z1); b.solid(R, a1, y0, y1, z0, z1);
    if (yb > y0) b.solid(L, R, y0, yb, z0, z1);
    if (o.blind) b.solid(L, R, y0, y1, o.blind === 'z' ? z0 : back - 0.1, o.blind === 'z' ? back + 0.1 : z1);
  }
}

// A balustrade from (xa, za) to (xb, zb), level, standing on y: a plinth, a row of balusters and a rail. It runs along x or
// along z. The balusters are a flat panel, drawn on both sides (style 1 in 10-ink.js). o.solid === false: it stops nobody.
// A newel: the square post that a balustrade ends in. The balusters are drawn on a flat panel (see rail), and a panel seen
// from its end is nothing at all: a rail and a plinth with air between. So every end that does not run into a wall has
// one of these in front of it. It is drawn and not solid: the rail's own collider is as near as makes no difference.
function newel(b, x, z, y) {
  if (b.detail === 0) return;
  if (b.detail === 1) { b.box(x - 0.17, x + 0.17, y, y + 1.25, z - 0.17, z + 0.17, { no: 'y' }); return; }      // seen across the chasm: one block
  b.box(x - 0.15, x + 0.15, y, y + 1.16, z - 0.15, z + 0.15, { no: 'yY' });
  b.box(x - 0.19, x + 0.19, y + 1.16, y + 1.25, z - 0.19, z + 0.19);
}

// A balustrade from (xa, za) to (xb, zb), standing on a floor at height y. o.posts says which ends have a newel: 'a' the
// first, 'b' the second, 'ab' both, and none unless asked. Where two balustrades meet, give their ends the same point and
// let one of them bring the post.
function rail(b, xa, za, xb, zb, y, o = {}) {
  if (!b.want(o.d)) return;
  if (o.posts && o.posts.includes('a')) newel(b, xa, za, y);
  if (o.posts && o.posts.includes('b')) newel(b, xb, zb, y);
  const alongX = Math.abs(xb - xa) > Math.abs(zb - za), x0 = Math.min(xa, xb), x1 = Math.max(xa, xb), z0 = Math.min(za, zb), z1 = Math.max(za, zb);
  const w = 0.11, base = 0.14, panel = 0.8, topY = y + base + panel;
  const grow = (g) => (alongX ? [x0, x1, z0 - g, z0 + g] : [x0 - g, x0 + g, z0, z1]);
  if (b.detail === 2) { const [a, c, e, f] = grow(w); b.box(a, c, y, y + base, e, f, { no: 'y' }); }
  if (b.detail > 0) { const [a, c, e, f] = grow(w + 0.03); b.box(a, c, topY, topY + 0.14, e, f, { no: b.detail === 2 ? '' : 'y' }); }
  const yA = b.detail === 2 ? y + base : y, pv = b.detail === 2 ? 0 : -base;
  const P = alongX ? [[x0, yA, z0], [x1, yA, z0], [x1, topY, z0], [x0, topY, z0]] : [[x0, yA, z0], [x0, yA, z1], [x0, topY, z1], [x0, topY, z0]];
  const along = alongX ? [x0, x1] : [z0, z1], uv = [[along[0], pv], [along[1], pv], [along[1], panel], [along[0], panel]];
  b.quad(P[0], P[1], P[2], P[3], { style: 1, uv, ink: [0, 0, 0, 0] });
  b.quad(P[1], P[0], P[3], P[2], { style: 1, uv: [uv[1], uv[0], uv[3], uv[2]], ink: [0, 0, 0, 0] });
  if (o.solid !== false) { const [a, c, e, f] = grow(w); b.solid(a, c, y, y + base + panel + 0.14, e, f); }
}

// A flight of steps running north and south, between x = l0 and l1. It begins at (z = s0, height y0) and ends at (z = s1,
// height y1); s1 may be north or south of s0. It is a flight from underneath too: its underside is cut in steps like its top,
// since in this place a staircase is as likely to be used from below. With little detail it is a ramp.
// It has a balustrade down each side unless o.rails === false. What is walked on is one slope (b.floor): a body that climbed
// real steps would jolt at each.
function flight(b, l0, l1, s0, y0, s1, y1, o = {}) {
  if (y1 < y0) [s0, y0, s1, y1] = [s1, y1, s0, y0];                       // described from the bottom up, whichever way it was given
  const run = s1 - s0, n = Math.max(2, Math.round(Math.abs(run) / 0.44)), r = (y1 - y0) / n, T = 0.5, dir = Math.sign(run);
  if (b.detail < 2) {
    b.hexa([[l0, y0 - T, s0], [l1, y0 - T, s0], [l1, y0, s0], [l0, y0, s0], [l0, y1 - T, s1], [l1, y1 - T, s1], [l1, y1, s1], [l0, y1, s1]], { shade: o.shade });
  } else {
    for (let i = 0; i < n; i++) {
      const sa = s0 + run * i / n, sb = s0 + run * (i + 1) / n, Y = y0 + (i + 1) * r, B = y0 + i * r - T;
      b.quad([l0, Y, sa], [l1, Y, sa], [l1, Y, sb], [l0, Y, sb], { face: [0, 1, 0] });                                 // the tread
      b.quad([l0, B, sa], [l1, B, sa], [l1, B, sb], [l0, B, sb], { face: [0, -1, 0] });                                // and the tread beneath
      b.quad([l0, Y - r, sa], [l1, Y - r, sa], [l1, Y, sa], [l0, Y, sa], { face: [0, 0, -dir] });                      // the riser
      b.quad([l0, B, sb], [l1, B, sb], [l1, B + r, sb], [l0, B + r, sb], { face: [0, 0, dir] });                       // and the riser beneath
      for (const [l, out] of [[l0, -1], [l1, 1]]) {                                                                   // the two sides, in three bands, so that only the outline of the steps is inked
        const band = (ya, yb, ink) => b.quad([l, ya, sa], [l, ya, sb], [l, yb, sb], [l, yb, sa], { face: [out, 0, 0], ink });
        band(B, B + r, [1, 1, 0, 0]); band(B + r, B + T, [0, 0, 0, 0]); band(B + T, Y, [0, 0, 1, 1]);
      }
    }
  }
  const slope = (y1 - y0) / run;
  b.floor(l0, l1, Math.min(s0, s1), Math.max(s0, s1), (x, z) => y0 + (z - s0) * slope);
  if (o.rails === false || b.detail === 0) return;
  for (const l of [l0 + 0.12, l1 - 0.12]) {
    const base = 0.1, panel = 0.8, w = 0.11;
    // The panel of balusters leans with the flight; its balusters stand upright.
    const P = [[l, y0 + base, s0], [l, y1 + base, s1], [l, y1 + base + panel, s1], [l, y0 + base + panel, s0]], uv = [[s0, 0], [s1, 0], [s1, panel], [s0, panel]];
    b.quad(P[0], P[1], P[2], P[3], { style: 1, uv, ink: [0, 0, 0, 0] });
    b.quad(P[1], P[0], P[3], P[2], { style: 1, uv: [uv[1], uv[0], uv[3], uv[2]], ink: [0, 0, 0, 0] });
    const t0 = y0 + base + panel, t1 = y1 + base + panel;
    b.hexa([[l - w, t0, s0], [l + w, t0, s0], [l + w, t0 + 0.14, s0], [l - w, t0 + 0.14, s0], [l - w, t1, s1], [l + w, t1, s1], [l + w, t1 + 0.14, s1], [l - w, t1 + 0.14, s1]]);
    // A newel at each end, set a little past it: on the line of the balustrade that the flight meets there.
    newel(b, l, s0 - dir * 0.13, y0); newel(b, l, s1 + dir * 0.13, y1);
    // What stops a body: a row of short boxes that climb with the flight.
    const pieces = Math.ceil(Math.abs(run) / 0.8);
    for (let i = 0; i < pieces; i++) {
      const za = s0 + run * i / pieces, zb = s0 + run * (i + 1) / pieces, ya = y0 + (y1 - y0) * i / pieces, yb = y0 + (y1 - y0) * (i + 1) / pieces;
      b.solid(l - w, l + w, Math.min(ya, yb), Math.max(ya, yb) + 1.05, Math.min(za, zb), Math.max(za, zb));
    }
  }
}

// A round column standing from y0 to y1.
function column(b, cx, cz, r, y0, y1, o = {}) {
  if (!b.want(o.d)) return;
  const n = b.detail === 2 ? 14 : b.detail === 1 ? 8 : 6;
  for (let i = 0; i < n; i++) {
    const t0 = i * TAU / n, t1 = (i + 1) * TAU / n, c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    b.quad([cx + r * c0, y0, cz + r * s0], [cx + r * c1, y0, cz + r * s1], [cx + r * c1, y1, cz + r * s1], [cx + r * c0, y1, cz + r * s0],
      { face: [c0 + c1, 0, s0 + s1], ink: [1, 0, 1, 0], round: 1, shade: o.shade, uv: [[t0 * r, y0], [t1 * r, y0], [t1 * r, y1], [t0 * r, y1]], normals: [[c0, 0, s0], [c1, 0, s1], [c1, 0, s1], [c0, 0, s0]] });
  }
  if (o.solid !== false && b.walk) colliders.push({ cx, cz, r, y0, y1 });      // a round collider does not turn: use b.turn(0) for columns, or place them by hand
}

// A thing turned on a lathe about an upright axis at (cx, cz): profile is a list of [radius, height] from the bottom up.
// It is not solid: say so separately if it should be.
function lathe(b, cx, cz, profile, sides, o = {}) {
  if (!b.want(o.d)) return;
  for (let m = 0; m + 1 < profile.length; m++) {
    const [r0, y0] = profile[m], [r1, y1] = profile[m + 1], lean = (r0 - r1) / (Math.hypot(r0 - r1, y1 - y0) || 1), up = Math.sqrt(1 - lean * lean);
    if (y1 === y0 && r0 === r1) continue;
    for (let i = 0; i < sides; i++) {
      const t0 = i * TAU / sides, t1 = (i + 1) * TAU / sides, c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1), rm = (r0 + r1) / 2;
      b.quad([cx + r0 * c0, y0, cz + r0 * s0], [cx + r0 * c1, y0, cz + r0 * s1], [cx + r1 * c1, y1, cz + r1 * s1], [cx + r1 * c0, y1, cz + r1 * s0], {
        face: [(c0 + c1) * up / 2, lean, (s0 + s1) * up / 2], ink: o.rings === false ? [0, 0, 0, 0] : [m === 0 || o.rings ? 1 : 0, 0, m + 2 === profile.length || o.rings ? 1 : 0, 0], round: 1, shade: o.shade, hatch: o.hatch,
        uv: [[t0 * rm, y0], [t1 * rm, y0], [t1 * rm, y1], [t0 * rm, y1]], normals: [[c0 * up, lean, s0 * up], [c1 * up, lean, s1 * up], [c1 * up, lean, s1 * up], [c0 * up, lean, s0 * up]] });
    }
  }
}
