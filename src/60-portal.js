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
// forty-eight. The new one is on the directory's plan on the Concourse without
// being drawn there (50-furnish.js): look at it, since its name is placed by rule. The tests name the portals there
// are, and must be told of it; docs/BUILDING.md says which ("Adding a portal touches more than its line").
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
  { key: 'palazzo', label: 'the Palazzo Lariano', href: PORTAL_HREF.palazzo || 'https://palazzo.gpjt.dev/', arrive: 'interstice-door', back: 'Palazzo door', bay: [0, 0, -1], number: 47, motto: 'lacus et sol', picture: 'palazzo.jpg', glow: [0xf2c46a, 0x6fb7e8], alive: { kind: 'lake', where: [[0.692, 0.707, 0.462, 0.495], [0.625, 0.385, 0, 0]] } },
  { key: 'amagasa', label: 'Amagasa Street', href: PORTAL_HREF.amagasa || 'https://amagasa.gpjt.dev/', arrive: 'interstice-gate', back: 'Amagasa door', bay: [0, 0, 1], number: 12, motto: 'pluvia perpetua', picture: 'amagasa.jpg', glow: [0xff3f9c, 0x35d6ff], alive: { kind: 'rain', where: [[0.613, 0.635, 0.657, 0.922]] } },
  { key: 'hainmoor', label: 'Hainmoor', href: PORTAL_HREF.hainmoor || 'https://hainmoor.gpjt.dev/', arrive: 'interstice-gate', back: 'Hainmoor door', bay: [0, 1, -1], number: 3, motto: 'saxa vetera', picture: 'hainmoor.jpg', glow: [0x7e9358, 0xc5c9c0], alive: { kind: 'mist', where: [[0.44, 0, 0, 0], [0.93, 0.92, 0.88, 0]] } },
  { key: 'nerathis', label: 'Nerathis', href: PORTAL_HREF.nerathis || 'https://nerathis.gpjt.dev/', arrive: 'interstice-door', back: 'Nerathis door', bay: [0, 1, 1], number: 709, motto: 'sub aquis', picture: 'nerathis.jpg', glow: [0x19b9a5, 0x1c5fae], alive: { kind: 'sea', where: [[0.44, 0.5, 0, 0]] } },
  { key: 'tallowwick', label: 'Tallowwick', href: PORTAL_HREF.tallowwick || 'https://tallowwick.gpjt.dev/', arrive: 'interstice-door', back: 'Tallowwick door', bay: [0, 2, -1], number: 91, motto: 'forum et fumus', picture: 'tallowwick.jpg', glow: [0xd9682f, 0xe6c65a], alive: { kind: 'fair', where: [[0.491, 0.8155, 1.46, 0.066], [0.235, 0.335, 0.665, 0.73], [0.402, 0.673, 0.542, 0.689]] } },
  // was: what the plaque over this arch said while it led nowhere, for a portal put in after the plaques had been read (50-furnish.js).
  { key: 'vaporum', label: 'Vaporum Base', href: PORTAL_HREF.vaporum || 'https://vaporum.gpjt.dev/', arrive: 'interstice-door', back: 'Vaporum door', bay: [0, 2, 2], number: 2000, motto: 'cras hesternum', picture: 'vaporum.jpg', glow: [0xf2b45e, 0x226581], was: 'Mislaid', alive: { kind: 'moon', where: [[0.498, 0.392, 0.915, 0.429], [0.459, 0.494, 0.484, 0], [0.512, 0.543, 0.9, 0.54]] } },
];
const PORTAL_FADED = 0.17;                                 // how faded what is seen through a portal is: 0 as the picture is, 1 bare paper. The owner found them too bright as they were
// A portal is as bright as that only from near by. The colour of a portal goes toward the paper as the visitor goes
// away from it (the owner's idea, 19 December 2026: the colour was getting the better of the ink): within `near`
// metres, which is the gallery in front of it, it is as above; from `far` metres and beyond, which is the other side of
// the place, it is `most` faded, on the same scale as PORTAL_FADED; and evenly between. The colour it spills on the
// floor before it goes the same way (50-furnish.js). From the middle of the Concourse a portal is 20 metres off.
const PORTAL_WASH = { near: 7, far: 32, most: 0.6 };
const PORTAL_DEPTH = 4;                                    // how far behind the arch the picture seems to hang, in metres
const PORTAL_VIEW = [10, 7.5];                             // and how wide and how high it is there. The pictures are made to fit: 4 by 3, looking level from eye height
// What moves in a portal's picture, drawn over it by the portal's own shader: `alive` in a line of PORTALS (none, and the
// picture is still). The picture itself is never changed: every one of these is worked out from the clock, a frame at a
// time, and costs nothing to download. `kind` says what moves, `strength` how much of it (1 if not given; 0.5 is half),
// and `where` tells the shader where things are in that picture, in up to three sets of four numbers. A place in a
// picture is given across and up, each from 0 to 1, from its bottom left corner. The pictures' horizon is half-way up.
//   rain   Rain falling at three distances, a wet road's reflections shivering, drops landing on it, and one sign that
//          stutters now and then. where: that sign, as left, bottom, right, top (tools/amagasa-picture.cjs prints it).
//   lake   Sunlight glittering on water, wind crossing it, the sun's haze breathing, and the light on the paving in front
//          coming and going as if clouds were passing. where: the sun (across, up), then the water's foot and its far
//          shore (up); and then where the water ends on the right (across) and the top of the paving (up).
//   mist   Mist blown from the left: banks of it along the skyline, thinner wisps nearer, and patches lying on the ground
//          that cross quickly when near and slowly when far. where: the skyline, which is where the ground is last seen
//          (up); and then the mist's colour, as red, green and blue, each from 0 to 1.
//   sea    Under water: the whole view swaying a little, a web of light moving on the sea floor, shafts of light from
//          above, weed leaning, and bubbles going up. where: the top of the sea floor (up), and where the light comes
//          from at the top (across).
//   fair   A string of pennants fluttering, and smoke from two chimneys. where: the string's lowest point (across, up),
//          how sharply it curves up to either side, and how far the pennants hang below it; then the two ends of the
//          string and, between them, the two ends of the stretch that has clear sky behind it (all across), since the
//          pennants in front of a building are moved less, so as not to bend the building; and then the two chimney
//          tops (across, up, across, up).
//   moon   A base on the Moon, seen from indoors: steam off the cups on two tables, a puff of gas let off now and then by
//          a ship standing outside, and two lamps far off, one flashing twice and waiting, one coming and going slowly.
//          where: the two lots of cups (across, up, across, up); then where the gas comes out (across, up) and the left
//          edge of the window post in front of the ship (across), right of which none of it is drawn; and then the two
//          lamps (across, up, across, up).
// A picture that is taken or painted again needs its `where` looked at again. A visitor who has asked for less motion
// gets every picture alone (ALIVE is 0). `npm run test:pictures` checks that each one moves, and that none does then.
const ALIVE = { rain: 1, lake: 2, mist: 3, sea: 4, fair: 5, moon: 6 };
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
uniform sampler2D uMap, uNoise; uniform float uCame, uTime, uFog, uDepth, uFaded, uMove; uniform vec3 uWash;
uniform vec3 uA, uB, uPaper, uInto, uAcross; uniform vec2 uView; uniform vec4 uWhere[3];
varying vec3 vPos; varying vec2 vAt;
float chance(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float chance(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// Chance made smooth, and three sizes of it laid together: the shape of a cloud, a bank of mist, a gust. The smooth
// kind is read from the picture of random numbers that the ink is drawn with (uNoise, 10-ink.js), and NOT worked out
// with chance() at the four corners round a point and mixed: that is the usual way, and on the owner's phone the mist
// it made had a hard upright edge that no desktop showed (19 December 2026). The likely cause, which could not be
// reproduced here: chance() multiplies a sine by tens of thousands, so the least difference in how a graphics chip
// does the sum gives another number altogether, and a corner that two neighbouring squares share must come out the
// same from both. Reading a picture has no such sum in it. chance() is still right for what is all one square (a
// streak of rain, a glint, a bubble).
float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return textureLod(uNoise, (i + f + 0.5) / 256.0, 0.0).r; }
float cloud(vec2 p) { return 0.5 * soft(p) + 0.3 * soft(p * 2.1 + 7.3) + 0.2 * soft(p * 4.3 + 1.7); }
// Where on the ground a point of the picture below its horizon is, in metres: to the right of the middle, and away.
// The pictures look level from eye height with 86 degrees from top to bottom, which is where the numbers come from.
vec2 ground(vec2 p) { float away = 0.911 / max(0.5 - p.y, 0.004); return vec2(2.487 * (p.x - 0.5) * away, away); }
#if ALIVE == 1
// Rain at one distance: so many streaks across the picture, each so long (as a part of the picture's height) and
// falling so fast (in picture heights a second), leaning a little with the wind. Brightest at its foot.
float rain(vec2 p, float across, float tall, float speed, float thin) {
  p.x += p.y * 0.045;
  float col = floor(p.x * across), x = fract(p.x * across) - 0.5, own = chance(col);
  float y = p.y / tall + uTime * speed / tall * (0.8 + 0.4 * own) + own * 53.0, row = floor(y), fy = fract(y);
  float there = step(0.5, chance(vec2(col, row)));
  float line = smoothstep(thin, 0.0, abs(x - (chance(vec2(row, col)) - 0.5) * 0.7));
  return there * line * smoothstep(0.0, 0.08, fy) * (1.0 - fy);
}
#elif ALIVE == 4
// The light that moving water throws on what is under it: a web of bright lines, where three waves cancel.
float ripples(vec2 p, float t) {
  float a = sin(p.x * 1.3 + t * 0.8 + 1.7 * sin(p.y * 0.9 - t * 0.5)), b = sin(p.y * 1.7 - t * 0.7 + 1.5 * sin(p.x * 1.1 + t * 0.6)), c = sin((p.x + p.y) * 1.1 + t * 0.9 + 1.3 * sin((p.x - p.y) * 0.8 - t * 0.4));
  return pow(1.0 - min(1.0, abs(a + b + c) * 0.75), 7.0);
}
// Bubbles going up: the picture in so many columns, a bubble in some of them, each a ring with a brighter rim, wandering
// from side to side as it rises, and a different size each time it comes round.
float bubbles(vec2 p, float across, float speed, float size) {
  float col = floor(p.x * across), own = chance(col);
  float rise = uTime * speed * (0.7 + 0.6 * chance(col + 3.0)) + own * 31.0, y = fract(rise) * 1.15 - 0.05;
  float x = (fract(p.x * across) - 0.5) / across - 0.012 * sin(uTime * 1.7 + own * 40.0 + y * 25.0);
  float r = length(vec2(x * 1.333, p.y - y)), R = size * (0.6 + 0.8 * chance(col + floor(rise) * 0.61));
  return step(0.62, own) * smoothstep(R, R * 0.82, r) * (0.3 + 0.7 * smoothstep(R * 0.4, R * 0.95, r)) * (1.0 - smoothstep(0.75, 1.0, y));
}
#elif ALIVE == 5
// Smoke from a chimney: leaning with the wind and widening as it rises, thinning to nothing, and never the same twice.
float smoke(vec2 p, vec2 from) {
  vec2 q = (p - from) * vec2(1.333, 1.0); float h = q.y;
  float mid = -0.75 * h - 0.01 * sin(h * 42.0 - uTime * 1.1) * smoothstep(0.0, 0.04, h), wide = 0.006 + 0.17 * h;
  float body = exp(-pow((q.x - mid) / wide, 2.0)) * smoothstep(0.0, 0.01, h) * (1.0 - smoothstep(0.04, 0.11, h));
  return body * (0.3 + 0.7 * cloud(vec2(q.x * 55.0 + uTime * 0.2, h * 42.0 - uTime * 1.3)));
}
#elif ALIVE == 6
// Steam off a cup, indoors, where the air is still: straight up, wavering a little, widening, and gone a hand's height up.
float steam(vec2 p, vec2 from) {
  vec2 d = (p - from) * vec2(1.333, 1.0); float h = d.y;
  float mid = 0.003 * sin(h * 110.0 - uTime * 1.6 + from.x * 40.0) * smoothstep(0.0, 0.02, h), wide = 0.003 + 0.075 * h;
  float body = exp(-pow((d.x - mid) / wide, 2.0)) * smoothstep(0.0, 0.006, h) * (1.0 - smoothstep(0.018, 0.055, h));
  return body * smoothstep(0.25, 0.75, cloud(vec2(d.x * 80.0 + from.x * 9.0, h * 70.0 - uTime)));
}
// A lamp a long way off: a point of light, and a little glow round it.
float lamp(vec2 p, vec2 at) { vec2 d = (p - at) * vec2(1.333, 1.0); float r = dot(d, d); return exp(-r / 0.00001) + 0.22 * exp(-r / 0.00007); }
#endif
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
  vec2 inView = vec2(q.x, q.y * 0.5 + 0.5);                        // where in the picture that would be, were the picture not made to give way: a straight line in this is straight on the screen
  float up = max(abs(q.y) - 0.55, 0.0);
  q.y = sign(q.y) * (min(abs(q.y), 0.55) + 0.44 * tanh(up / 0.44));
  vec2 uv = vec2(1.0 - abs(1.0 - mod(q.x, 2.0)), q.y * 0.5 + 0.5);
#if ALIVE == 1
  float road = clamp((0.5 - uv.y) * 2.0, 0.0, 1.0);
  // The wet road's reflections shiver: more, the nearer.
  uv.x += uMove * road * (0.0013 * sin(uv.y * 130.0 - uTime * 4.0 + 2.0 * sin(uv.x * 30.0 + uTime * 1.3)) + 0.0008 * sin(uv.y * 57.0 + uTime * 2.3));
  vec3 seen = texture2D(uMap, uv).rgb;
  // One sign stutters: steady for a while, and then a bad few seconds.
  vec4 lamp = uWhere[0];
  vec2 inLamp = smoothstep(lamp.xy - 0.012, lamp.xy + 0.004, uv) * (1.0 - smoothstep(lamp.zw - 0.004, lamp.zw + 0.012, uv));
  float bad = step(0.8, chance(floor(uTime * 0.3))) * step(0.45, chance(floor(uTime * 13.0)));
  seen *= 1.0 - 0.72 * uMove * bad * inLamp.x * inLamp.y;
  // Drops landing on the road: a point of light where each one falls, gone at once.
  vec2 cell = vec2(uv.x * 70.0, log(0.52 - min(uv.y, 0.5)) * 16.0), which = floor(cell);
  float turn = uTime * 1.7 + chance(which) * 9.0, drop = step(0.86, chance(which + floor(turn))) * (1.0 - fract(turn));
  seen += uMove * 0.3 * road * step(uv.y, 0.495) * drop * smoothstep(0.4, 0.0, length(fract(cell) - 0.5)) * vec3(0.8, 0.82, 1.0);
  // And the rain itself, near, further and far, taking a little of the colour of what is behind it.
  float fall = 0.5 * rain(uv, 38.0, 0.15, 1.25, 0.07) + 0.34 * rain(uv + 0.37, 85.0, 0.085, 0.85, 0.1) + 0.2 * rain(uv + 0.71, 170.0, 0.05, 0.55, 0.16);
  seen += uMove * fall * mix(vec3(0.72, 0.78, 1.0), seen + 0.25, 0.4);
#elif ALIVE == 2
  vec3 seen = texture2D(uMap, uv).rgb;
  vec2 sun = uWhere[0].xy, toSun = (uv - sun) * vec2(1.333, 1.0);
  float foot = uWhere[0].z, shore = uWhere[0].w, ends = uWhere[1].x, paving = uWhere[1].y, off = length(toSun);
  // The water: between its foot and the far shore, and not where something green stands in front of it.
  float water = smoothstep(foot, foot + 0.006, uv.y) * (1.0 - smoothstep(shore - 0.004, shore, uv.y)) * (1.0 - smoothstep(ends - 0.03, ends, uv.x)) * step(seen.g - max(seen.r, seen.b), 0.05);
  float sunward = smoothstep(0.1, ends, uv.x), under = sqrt(max(shore - uv.y, 0.0));
  // Glitter: the water in little cells, narrower the further off, and now one and now another catching the sun, each
  // at a spot of its own in its cell, so that they do not fall into rows.
  vec2 cell = vec2(uv.x * 300.0 + 17.0 * chance(floor(under * 90.0)), under * 90.0), which = floor(cell);
  float turn = uTime * 1.6 + chance(which) * 11.0, spark = step(0.86 - 0.22 * sunward, chance(which + floor(turn))) * sin(3.14159 * fract(turn));
  vec2 spot = fract(cell) - 0.5 - 0.5 * (vec2(chance(which + 1.3), chance(which + 2.7)) - 0.5);
  seen += uMove * water * spark * (0.28 + 0.35 * sunward) * smoothstep(0.3, 0.05, length(spot * vec2(0.8, 1.0))) * vec3(1.0, 0.95, 0.82);
  // Wind crossing it, in lighter patches.
  seen += uMove * water * 0.07 * smoothstep(0.45, 0.8, cloud(vec2(uv.x * 9.0 - uTime * 0.07, under * 30.0 + uTime * 0.02))) * vec3(0.8, 0.9, 1.0);
  // The sun's haze breathes, and its rays turn very slowly.
  seen += uMove * vec3(1.0, 0.92, 0.78) * (0.07 * (0.5 + 0.5 * sin(uTime * 0.5)) * exp(-off * off / 0.02) + 0.06 * exp(-off / 0.22) * soft(vec2(atan(toSun.y, toSun.x) * 5.0 + uTime * 0.04, uTime * 0.11)));
  // And the light on the paving comes and goes, as clouds pass.
  seen *= 1.0 + uMove * (1.0 - smoothstep(paving - 0.03, paving, uv.y)) * 0.24 * (smoothstep(0.3, 0.7, cloud(ground(uv) * 0.22 + vec2(uTime * 0.09, uTime * 0.03))) - 0.5);
#elif ALIVE == 3
  float horizon = uWhere[0].x;
  vec3 seen = texture2D(uMap, uv).rgb;
  // Mist, blown from the left, which in that place is the west and where its wind is from. It is placed by how far across
  // the view it is (q.x), not across the picture (uv.x): beyond the picture's edge the picture is met again turned over,
  // and mist placed by the picture would turn back there and drift the other way, along a line.
  // Banks of it along the skyline, so that what stands there comes and goes, and thinner wisps a little nearer.
  float bank = smoothstep(0.38, 0.72, cloud(vec2(q.x * 2.4 - uTime * 0.06, uv.y * 7.0 + uTime * 0.02))) * exp(-pow((uv.y - horizon - 0.02) / 0.1, 2.0));
  float wisp = smoothstep(0.45, 0.8, cloud(vec2(q.x * 5.0 - uTime * 0.13, uv.y * 14.0 + uTime * 0.03))) * smoothstep(0.2, horizon, uv.y) * (1.0 - smoothstep(horizon, horizon + 0.25, uv.y));
  // And mist lying on the ground, in patches some metres across that the wind carries at a walking pace: so the near ones
  // cross the view quickly and the far ones slowly, which is what says how deep the place is. None at the visitor's feet.
  float away = 0.911 / max(0.5 - uv.y, 0.004);
  vec2 m = vec2(2.487 * (q.x - 0.5) * away - uTime * 1.5, away);
  float lying = smoothstep(0.42, 0.74, cloud(vec2(m.x * 0.13 + 0.4 * sin(uTime * 0.11 + m.y * 0.3), m.y * 0.26 + uTime * 0.04))) * smoothstep(2.2, 7.0, away) * (1.0 - smoothstep(horizon - 0.03, horizon + 0.02, uv.y));
  seen = mix(seen, uWhere[1].rgb, uMove * min(0.8, 0.6 * bank + 0.2 * wisp + 0.5 * lying));
#elif ALIVE == 4
  float bed = uWhere[0].x;
  // Everything seen through moving water sways a little, and the weed on the sea floor leans one way and the other.
  uv += uMove * vec2(0.0022 * sin(uv.y * 9.0 + uTime * 0.9), 0.0016 * sin(uv.x * 7.0 + uTime * 0.7));
  vec2 g = ground(uv); float low = 1.0 - smoothstep(bed - 0.08, bed, uv.y);
  uv.x += uMove * low * 0.03 / (2.487 * g.y) * sin(g.y * 2.0 + uTime * 1.1 + g.x);
  vec3 seen = texture2D(uMap, uv).rgb;
  // The web of light on the sea floor, fainter with distance.
  seen += uMove * low * (0.13 * ripples(g * 3.1, uTime) + 0.09 * ripples(g.yx * 5.3 + 4.0, uTime * 1.3)) * (0.35 + 0.65 * soft(g * 0.7 + uTime * 0.1)) / (1.0 + 0.08 * g.y) * vec3(0.65, 1.0, 0.92);
  // Shafts of light from the surface, fanning out from over the top of the picture and shifting. They are laid out in
  // the view (inView) and not in the picture (uv): the picture gives way toward its top and sways, and shafts laid out
  // in it were bent by both (the owner saw them curve, 19 December 2026). Light goes straight. The point they fan from
  // is three picture heights up, further than anybody can look through the arch: nearer, it could be seen from close
  // under the arch, as a star with shafts going up from it as well as down.
  vec2 fromTop = (inView - vec2(uWhere[0].y, 3.0)) * vec2(1.333, 1.0); float fan = atan(fromTop.x, -fromTop.y);
  float shaft = soft(vec2(fan * 38.0 + uTime * 0.06, uTime * 0.09)) * soft(vec2(fan * 92.0 - uTime * 0.04, 4.0 + uTime * 0.05)) * step(fromTop.y, 0.0);
  seen += uMove * 0.17 * smoothstep(0.2, 0.6, shaft) * smoothstep(0.15, 0.95, inView.y) * vec3(0.55, 0.95, 0.9);
  // And bubbles, some nearer and some further off.
  seen += uMove * (0.3 * bubbles(uv, 15.0, 0.07, 0.0075) + 0.2 * bubbles(uv + 0.31, 27.0, 0.05, 0.0045)) * vec3(0.8, 1.0, 0.97);
#elif ALIVE == 5
  // The pennants: the further below their string, the more they move, so that each swings from where it is tied.
  vec4 line = uWhere[0], along = uWhere[1];
  float below = line.y + line.z * (uv.x - line.x) * (uv.x - line.x) - uv.y;
  float hang = clamp(below / line.w, 0.0, 1.0) * (1.0 - smoothstep(line.w, line.w * 1.3, below));
  float clear = 0.35 + 0.65 * smoothstep(along.y - 0.03, along.y, uv.x) * (1.0 - smoothstep(along.z, along.z + 0.03, uv.x));
  float tied = smoothstep(along.x, along.x + 0.02, uv.x) * (1.0 - smoothstep(along.w - 0.02, along.w, uv.x));
  uv += uMove * hang * clear * tied * (0.6 + 0.4 * sin(uTime * 0.6 + uv.x * 5.0)) * vec2(0.0045 * sin(uv.x * 46.0 - uTime * 5.2 + 1.5 * sin(uTime * 1.3)), 0.002 * sin(uv.x * 71.0 - uTime * 7.0));
  vec3 seen = texture2D(uMap, uv).rgb;
  seen = mix(seen, vec3(0.97, 0.97, 0.95), uMove * 0.5 * min(1.0, smoke(uv, uWhere[2].xy) + smoke(uv, uWhere[2].zw)));
#elif ALIVE == 6
  vec3 seen = texture2D(uMap, uv).rgb;
  // Steam off the cups.
  seen = mix(seen, vec3(1.0, 0.98, 0.95), uMove * 0.55 * min(1.0, steam(uv, uWhere[0].xy) + steam(uv, uWhere[0].zw)));
  // The ship outside lets off gas from a tank, every eleven seconds: a jet that shoots out to the left, widening as it
  // goes, and is gone in about three seconds, as it would be with no air to hold it up. Each leans a little differently.
  float turn = uTime / 11.0, which = floor(turn), age = fract(turn) * 11.0 / (2.5 + chance(which));
  vec2 from = (uv - uWhere[1].xy) * vec2(1.333, 1.0), way = normalize(vec2(-1.0, 0.2 + 0.3 * chance(which + 0.5)));
  float along = dot(from, way), across = dot(from, vec2(-way.y, way.x)), reach = 0.055 * sqrt(min(age * 3.0, 1.0));
  float jet = exp(-pow(across / (0.0015 + 0.2 * max(along, 0.0)), 2.0)) * smoothstep(0.0, 0.004, along) * (1.0 - smoothstep(reach * 0.5, reach, along));
  jet *= smoothstep(0.0, 0.05, age) * (1.0 - smoothstep(0.3, 1.0, age)) * (0.35 + 0.65 * smoothstep(0.3, 0.7, cloud(vec2(along * 150.0 - uTime * 2.5, across * 200.0 + which * 3.7))));
  jet *= 1.0 - smoothstep(uWhere[1].z - 0.006, uWhere[1].z, uv.x);       // not over the window post, which is nearer than the ship
  seen = mix(seen, vec3(0.95, 0.97, 1.0), uMove * 0.75 * jet);
  // And the two lamps: the nearer flashes twice and waits, the further comes and goes slowly.
  float beat = fract(uTime / 2.6);
  float flash = smoothstep(0.0, 0.015, beat) * (1.0 - smoothstep(0.05, 0.08, beat)) + smoothstep(0.13, 0.145, beat) * (1.0 - smoothstep(0.18, 0.21, beat));
  seen += uMove * (0.9 * flash * lamp(uv, uWhere[2].xy) * vec3(1.0, 0.32, 0.2) + 0.8 * pow(0.5 + 0.5 * sin(uTime * 1.7), 6.0) * lamp(uv, uWhere[2].zw) * vec3(1.0, 0.75, 0.35));
#else
  vec3 seen = texture2D(uMap, uv).rgb;
#endif
  float wave = 0.5 + 0.5 * sin(uTime * 1.3 + vAt.y * 1.7 + sin(vAt.x * 2.3 + uTime * 0.7));
  vec3 colour = mix(mix(uA, uB, wave), seen, uCame);
  // A little faded, like a coloured plate in an old book: some of the colour gone, and the paper showing through the darks.
  // And more faded the further off the portal is (PORTAL_WASH): from across the place it is a pale plate, mostly paper.
  float faded = mix(uFaded, uWash.z, smoothstep(uWash.x, uWash.y, dist));
  colour = mix(colour, vec3(dot(colour, vec3(0.3, 0.59, 0.11))), faded * 0.8);
  colour = mix(colour, uPaper, faded);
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
    const alive = portal.alive || {}, where = [0, 1, 2].map((n) => new THREE.Vector4(...((alive.where || [])[n] || [2, 2, 2, 2])));
    const material = new THREE.ShaderMaterial({ vertexShader: PORTAL_VERTEX, fragmentShader: PORTAL_FRAGMENT, side: THREE.DoubleSide, defines: { ALIVE: REDUCED ? 0 : ALIVE[alive.kind] || 0 }, uniforms: {
      uMap: { value: null }, uNoise: inkUniforms.uNoise, uCame: { value: 0 }, uTime: inkUniforms.uTime, uFog: { value: Q.fog * 1.3 }, uDepth: { value: PORTAL_DEPTH }, uFaded: { value: PORTAL_FADED }, uWash: { value: new THREE.Vector3(PORTAL_WASH.near, PORTAL_WASH.far, PORTAL_WASH.most) }, uView: { value: new THREE.Vector2(...PORTAL_VIEW) },
      uMove: { value: alive.strength ?? 1 }, uWhere: { value: where },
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
  onLeave() { $('fade').classList.add('on'); net.leave(); },
  onReturn(portal) { $('fade').classList.remove('on'); goTo(PLACES.findIndex((p) => p[0] === portal.back)); },      // they pressed Back at the other site
});
