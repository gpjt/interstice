// ===========================================================================
// Tours: a few views of one thing, for the owner to look at.
//
// When something has been built or changed, the owner is sent a link, and
// the link opens the page at a view of it with two arrows to step through
// the others. It is how they look at work on a phone without having to walk
// to it, and how the two of you come back to the same view after each
// change. AGENTS.md, "Showing the owner", and docs/SHOWING.md say when to
// make one and what goes in it.
//
//   ?tour=tower              the first stop of the tour called tower
//   ?tour=tower.gallery      that tour, at its stop called gallery
//
// A tour is walked alone: the page makes no connection for presence, chat or
// voice, so nobody is met and no one need sign in (it still fetches its
// pictures and sounds). Walking and looking work as ever, and the arrows
// bring the view back. A tour is not a place: it is not in the Places menu,
// not in place.json, and no other site can ask for it. Whatever else the
// address holds is kept as the stops change (?tour=tower.gallery&rail=thin,
// say, for a switch you have made to compare two ways of doing something;
// and #day= and #position=on after it, which this page already reads). The
// same stops serve the pictures the tests take: a shot may name one
// ({ "tour": "tower.gallery" } in a spec for the shot tool).
//
// This file is joined before 80-visitors.js, which reads `tour` as the page
// loads so as to connect to nothing: keep it so if the files are renamed.
//
// To add a tour, add a list. To add a stop, add a row:
//   [name, what the bar says, x, z, heading, how far up they look, more]
// The numbers are as for PLACES in 90-walk.js (walk there with #position=on
// after the address to read them off). Keep the words short: about twenty
// letters fit a phone, and longer ones are cut off with dots. `more` may be
// left out. It can hold:
//   under: y                     the floor at or below this height. HERE NEARLY EVERY STOP NEEDS IT: with none, the visitor is put on the
//                                highest floor at that spot, which is the top gallery, or a flight of steps that passes overhead. 0.4 is
//                                the lowest storey, STOREY + 0.4 the middle one, 2 * STOREY + 0.4 the top. Keep it within the tower's one
//                                period (less than TOWER_H): the climb comes round, and a height beyond it is a floor of the copy above
//   tall: [x, z, heading, up, zoom]   where to stand on a screen taller than it is wide, when the first framing loses the point there.
//                                Its zoom is its own: left out it is 1, whatever the stop's `zoom` is. It is on the stop's floor (`under`)
//   zoom: times                  how much nearer the view is brought, for a thing no one can walk close enough to; less than 1 takes it
//                                further off, which can fit a wide thing on an upright screen. An ordinary stop is 1. The zoom stays while
//                                the visitor walks and looks about from the stop, and goes at the next stop. What is far off is drawn
//                                more plainly (40-scene.js), and brought near it is still the plain drawing: look at the picture
//   t: seconds                   the page's own clock is put to this on arriving, and again when the bar's words are pressed: for something
//                                that moves, a second or two before the moment worth seeing, so that it need not be waited for. It is
//                                the clock the portals' pictures move by, and the ink's own slight drift. A stop with none puts the view
//                                back and leaves that clock running: pressing its words starts nothing again. So a stop with
//                                anything in its view that moves by that clock wants a `t`, 0 if no moment is better than another
//   clock: seconds               the other clock, the one every visitor shares: the time of day, which places the loose sheet, sets the
//                                armillary sphere's rings and chooses the chant's phrase (50-furnish.js). It is put to this on arriving
//                                and when the words are pressed, as #clock= after the address does when the page opens, and runs on from
//                                there. The sheet and the sphere are there at once; the chant takes it up when the phrase being sung is
//                                over. A stop that gives none leaves that clock as it is, so it carries on from the stop before
//   day: days since 1 January 1970   the Cartographer's papers are drawn as on that day while the view is at this stop (50-furnish.js),
//                                and as on the day the page opened on at a stop that gives none: for the few of them that a day brings
//                                round seldom. A picture's spec that gives "cfg":{"day":N} is overruled by a stop's own
//   figures: [[x, z, heading, up], ...]   people who are not there: a figure is drawn at each spot, on the stop's floor, facing `heading`
//                                and looking `up` degrees from level, for judging how figures look without a second device. They are
//                                gone at the next stop. They are drawings only: they have no names, and nobody else sees them
//
// For your own pictures of a stop (`npm run shot`), a shot names it: {"out":"shots/try.jpg","tour":"tower.gallery"}. With
// "address":"?tour=tower" beside "shots" in the spec the page is opened at that address, as a link opens it, so the tour
// is open and the bar is in the picture. There is no test setting that opens a tour, and there should be none: one that stood
// in for the address would pass when the address itself was broken. Any shot may give "t", a time for the page's clock, and
// "zoom". A shot of a stop that has a time may give "after", seconds later than it: the start, the middle and the end of
// something are then three shots of one stop. The clock jumps there, and the frames between are not played: right for a thing
// worked out from the clock, as everything that moves here is, while a thing that builds up as it goes (a trail, a line being
// drawn) must be able to make what it would have built by then. (A spec that gives "cfg":{"clock":N} holds the time of day
// still at N whatever a stop says: leave it out of a spec that is to show a stop's own `clock`.)
//
// The two stops of `tower` are for the tests, which need something to step between: where a visitor arrives, and a view from
// an upper storey. They are not a tour of the place, and the place needs none. `gaze` is the views the owner chose the figures'
// cowl from, kept for the next change to the figure. Make a tour when there is something to show the
// owner, and take it out again if the trial is dropped. test/tour.json and test/tour-phone.json check these two
// (npm run test:tour): change them if these change.
// ===========================================================================
const TOURS = {
  tower: [
    ['arrival', 'On arriving', 0, 7.5, 0, 0, { under: 0.4 }],       // the first of PLACES: the Concourse, the directory and the sphere
    ['gallery', 'The upper gallery', -15.4, 0, 270, -8, { under: STOREY + 0.4, tall: [-14.9, 0, 270, -3] }],       // across the well from the middle storey: the long flights, and the copies of the tower above and below
  ],
  // A figure's cowl tips as its visitor looks up and down (80-visitors.js; the owner chose it from these views, 1 January
  // 2027). Three stand-ins: looking up as far as a head goes, level, and down as far.
  gaze: [
    ['front', 'Up, level, down', 0, 6.9, 0, -2, { under: 0.4, figures: [[-0.8, 4, 180, 34], [0, 4, 180, 0], [0.8, 4, 180, -34]] }],
    ['side', 'From the side', 0, 6.9, 0, -2, { under: 0.4, figures: [[-0.8, 4, 90, 34], [0, 4, 90, 0], [0.8, 4, 90, -34]] }],
    ['behind', 'From behind', 0, 6.9, 0, -2, { under: 0.4, figures: [[-0.8, 4, 0, 34], [0, 4, 0, 0], [0.8, 4, 0, -34]] }],
    ['far', 'From along a bridge', 13, 0, 90, -3, { under: 0.4, figures: [[5.2, 0.7, 180, 34], [5.2, 0, 180, 0], [5.2, -0.7, 180, -34]] }],
  ],
  // The koi under the broken bridge (50-furnish.js), and the Cartographer's word on them: the views the owner chose the
  // place from (2 January 2027). The desk is shown on a day when both his plan and his erratum have them.
  koi: [
    ['end', 'The broken bridge', 0, -25.3, 0, -58, { under: STOREY + 0.4 }],
    ['belvedere', 'From the belvedere', 0, -22.1, 0, -40, { under: 0.4 }],
    ['desk', 'His plan, and his erratum', 2.45, -17.5, 0, -46, { under: 2 * STOREY + 0.4, zoom: 1.5, day: 20831, tall: [2.78, -17.35, 0, -44, 1] }],
  ],
};

// The climb comes round: a stop whose floor is above the tower's one period would be put in the copy overhead, and brought
// down a period at the next frame with the loose sheet a period out. So such a stop is refused as the page starts.
for (const [name, stops] of Object.entries(TOURS)) for (const row of stops) if (row[6] && row[6].under >= TOWER_H) throw new Error('the stop ' + name + '.' + row[0] + ' of a tour is above the tower\'s one period (70-tour.js)');

// Which tour was asked for, by the page's address: the tour's name, then a stop's if one is named. A stop's name need only be
// its own within its tour, since the address always says both. What the address says is only ever looked up in the lists
// above. A tour's name that is not there opens the page as usual. A stop's name that is not in its tour opens the tour at its
// first stop, alone as any tour is: a link whose stop has since been renamed still shows the owner the tour.
const tour = (() => {
  const asked = String(new URLSearchParams(location.search).get('tour') || '');
  const [name, stop] = asked.split('.'), stops = Object.hasOwn(TOURS, name) ? TOURS[name] : null;
  return stops ? { name, stops, at: Math.max(0, stops.findIndex((row) => row[0] === stop)) } : null;
})();

// A stop as a view: where to stand, which way to look, how near the view is brought, and each clock's time if it sets one.
// The shot tool's shots are the same shape, which is how one row serves a picture and a tour.
function tourView(row) {
  const more = row[6] || {}, tall = more.tall && camera.aspect < 1, v = tall ? more.tall : row.slice(2, 6);
  return { walk: [v[0], v[1]], yaw: v[2], pitch: v[3] || 0, under: more.under, t: more.t, clock: more.clock, zoom: (tall ? more.tall[4] : more.zoom) || 1, figures: more.figures || [], day: more.day };
}
// The view of a stop named as an address names it ('tower.gallery'), or null. For the test hooks in 90-walk.js. If that
// tour is the one open, the tour goes to the stop as it does for a visitor, so that the bar in the picture, and the address,
// are the stop's own.
function tourShot(asked) {
  const [name, stop] = String(asked).split('.'), stops = Object.hasOwn(TOURS, name) ? TOURS[name] : [], row = stops.find((r) => r[0] === stop) || (stop === undefined ? stops[0] : null);
  if (row && tour && tour.name === name) tourGo(stops.indexOf(row) - tour.at);
  return row ? tourView(row) : null;
}
// Go to the stop `step` on from this one (0 is this one again, from its start), and say so in the bar and in the address, so
// that a link copied now, or a page loaded again, opens here.
function tourGo(step) {
  const n = tour.stops.length; tour.at = (tour.at + step + n) % n;
  const row = tour.stops[tour.at], v = tourView(row);
  placeAt(v.walk[0], v.walk[1], v.yaw, v.pitch, v.under);
  if (v.t !== undefined) clock = v.t;
  if (v.clock !== undefined) clockReads(v.clock);
  camera.zoom = v.zoom; camera.updateProjectionMatrix();
  papersOn(v.day);                                         // the Cartographer's papers, as on the stop's day, or the day the page opened on
  others = v.figures.map(([x, z, heading, up]) => ({ x, y: groundAt(x, z, v.under), z, yaw: heading * PI / 180, pitch: (up || 0) * PI / 180, s: 1, tall: 1, bob: 0, colour: '#ffffff' }));       // the stop's stand-ins (80-visitors.js draws them)
  $('tourName').textContent = row[1]; $('tourCount').textContent = (tour.at + 1) + ' of ' + n;       // the words are this file's own, and are put in as text
  const address = new URL(location.href); address.searchParams.set('tour', tour.name + '.' + row[0]);       // only the tour's part of the address changes
  history.replaceState(null, '', address);
  address.searchParams.delete('tour'); $('tourExit').href = address.pathname + address.search + address.hash;       // the way out: the page as it is now, with no tour
}
// Called once the place is made, if a tour was asked for: show the bar and go to the first stop asked for.
function tourBegin() {
  document.body.classList.add('tour');
  $('tourPrev').onclick = () => tourGo(-1); $('tourNext').onclick = () => tourGo(1); $('tourHere').onclick = () => tourGo(0);
  tourGo(0);
}
