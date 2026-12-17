// ===========================================================================
// The courtyard itself. THIS IS THE FILE TO CHANGE to make the place your own:
// everything a visitor sees and bumps into is made here, from the shapes in
// 20-build.js.
//
//            north (-Z)
//     +-----------------------+   z = -10
//     |        terrace        |   1.5 m up
//     +---------+===+---------+   z = -5
//     |         |   | steps   |
//     |         +===+         |   z = -2
//     |   o                   [portal, in the east wall, at z = 0]
//     |             ---       |          o  a pillar       -  a wall to walk round
//     |         x             |          x  places a visitor can be put
//     |   x                   |
//     +-----------------------+   z = 10
//    x = -10                x = 10
//
// If you move or add a place that visitors can be put at, change it in three
// files together: PLACES in 90-walk.js, the arrivals in place.json, and the
// spots in test/site.cjs, where the tests stand visitors. The routes in
// test/walk.json are another matter: add or change one of those when what can
// be walked on or bumped into changes.
// ===========================================================================

const YARD = 10;               // the yard runs from -YARD to YARD, east to west and north to south
const WALL_H = 4;              // how high the walls round it are
const TERRACE_Y = 1.5;         // how high the terrace is
const TERRACE_Z = -5;          // its front edge; it runs back from here to the north wall
const STEPS = { x0: -2, x1: 2, z0: TERRACE_Z, z1: -2 };      // the flight up to it

// The colours. Flat, and few: change them here.
const COLOUR = {
  ground: 0xd8cfb8, terrace: 0xe9e2d0, steps: 0xc9bfa6, cheek: 0x8d99a6,
  north: 0xd98c5f, south: 0x6f9fb8, east: 0xa8b67a, west: 0xc9a2c4,      // each wall its own, so that a visitor always knows which way they face
  wall: 0xf0c75e, pillar: 0x4f6d8f, frame: 0x2f3a4a,
};

function buildScene() {
  // The ground: drawn as one slab under everything, but stood on in three parts, so that there is no ground under
  // the steps or the terrace. Someone beside the steps cannot walk in under them, because there is nothing there to
  // stand on.
  block(COLOUR.ground, -YARD - 0.5, YARD + 0.5, -0.2, 0, -YARD - 0.5, YARD + 0.5, { solid: false });
  standOn(-YARD, YARD, STEPS.z1, YARD, 0);
  standOn(-YARD, STEPS.x0, TERRACE_Z, STEPS.z1, 0);
  standOn(STEPS.x1, YARD, TERRACE_Z, STEPS.z1, 0);

  // The terrace: a solid block with a floor on top. From the yard it is a wall 1.5 m high, too high to step up.
  block(COLOUR.terrace, -YARD, YARD, 0, TERRACE_Y, -YARD, TERRACE_Z);
  standOn(-YARD, YARD, -YARD, TERRACE_Z, TERRACE_Y);

  // The steps, and a low wall down each side of them to keep people from walking off the edge or in from the side.
  stepsNorth(COLOUR.steps, STEPS.x0, STEPS.x1, STEPS.z0, STEPS.z1, 0, TERRACE_Y, 10);
  block(COLOUR.cheek, STEPS.x0 - 0.3, STEPS.x0, 0, TERRACE_Y + 0.5, STEPS.z0, STEPS.z1);
  block(COLOUR.cheek, STEPS.x1, STEPS.x1 + 0.3, 0, TERRACE_Y + 0.5, STEPS.z0, STEPS.z1);

  // The four walls round the yard, half a metre thick, standing just outside it. The east wall is in two parts,
  // with the portal's doorway between them (60-portal.js fills the gap).
  const t = 0.5, out = YARD + t;
  block(COLOUR.north, -out, out, 0, WALL_H + TERRACE_Y, -out, -YARD);
  block(COLOUR.south, -out, out, 0, WALL_H, YARD, out);
  block(COLOUR.west, -out, -YARD, 0, WALL_H, -YARD, YARD);
  block(COLOUR.east, YARD, out, 0, WALL_H, -YARD, -PORTAL_AT.w / 2);
  block(COLOUR.east, YARD, out, 0, WALL_H, PORTAL_AT.w / 2, YARD);
  block(COLOUR.east, YARD, out, PORTAL_AT.h, WALL_H, -PORTAL_AT.w / 2 - 0.05, PORTAL_AT.w / 2 + 0.05, { solid: false });      // over the doorway, lapping into the parts either side so that no crack of sky shows between them

  // Two things to walk round: a free-standing wall and a round pillar.
  block(COLOUR.wall, 3.5, 7, 0, 2.4, 3, 3.5);
  post(COLOUR.pillar, -6, -0.5, 0.45, 0, 3.2);
}

// The height of what a visitor stands on at (x, z), for someone whose feet are at height y: the highest floor a step
// up could reach. Where there is none (under the terrace, outside the walls) it is -Infinity, and the walking library
// takes that as somewhere nobody can go.
function groundAt(x, z, y) {
  return walker.floorAt(x, z, y);
}
