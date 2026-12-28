// What the shared test tools need to know about this site. The tools are wwwad-core's (test/tools: prod, fail, shot) and
// wwwad-walk's (test/tools: prod, live, presence, portal); each says at its top what it reads from here, and
// docs/TESTING.md in each says what a page must provide. When the place changes, the spots below must still be on open floor.
const door = (to, key, label, asks, back, at, start) => ({ to, key, start: { walk: start, yaw: start[2], under: 0.4 }, sign: 'To ' + label, asks, back, at, y: 0 });
module.exports = {
  name: 'interstice',                                       // the page is served to the tests at https://interstice.test/
  called: 'the Interstice',                                 // in the wording of checks
  flag: '__SITE_TEST__',                                    // the global the page reads its test settings from (src/00-setup.js)
  // Fewer copies of the tower, and nearer paper, so that a browser drawing without a graphics card keeps up (Q in src/00-setup.js).
  quick: { q: { whole: 1, up: 3, out: 1, fog: 90 } },

  // Two browsers at once: two spots a few metres apart on open floor (from the second, heading 0 looks at the first), and
  // what the third entry of the Places menu is. Both spots are in the north gallery; put there with no height given, a
  // visitor stands on the upper one.
  presence: { front: [0.6, -18], behind: [1.0, -14.5], third: ['the belvedere', [0, -21.6]], phoneDensity: 1, cfg: { q: { whole: 1, up: 2, out: 0, fog: 70 } } },

  // Voice: where the one who speaks stands, where the one who listens stands (a few metres off, well within the radius in
  // place.json), and the listener at that same spot turned so the speaker is square on their right, then on their left.
  // They are the two spots of `presence`, above: the speaker is north of the listener, so facing west (90) puts her on the
  // right and facing east (270) on the left. Two copies of the place run at once here too, so it is thinned out as there.
  // `sound` in cfg: the tower makes no sound under test unless a test asks (src/70-sound.js), and this one checks that the
  // loudspeaker and the slider work it, by `ownSound`: how loud the tower's sound is being played, by the page's own account.
  voice: { speaker: { walk: [0.6, -18] }, listener: { walk: [1.0, -14.5] }, onRight: { walk: [1.0, -14.5], yaw: 90 }, onLeft: { walk: [1.0, -14.5], yaw: 270 },
    ownSound: '__dbg.soundPlaying()', phoneDensity: 1, cfg: { sound: true, q: { whole: 1, up: 2, out: 0, fog: 70 } } },

  // Where a visitor with no link starts, and one place by the name a link would use.
  spots: { start: [0, 7.5], named: ['belvedere', [0, -21.6]] },

  // Each portal: where to stand to walk into it (and the heading that faces it), what the page says, the place its link asks
  // the other site for, and the place here (and where that is) that the other site's portal asks for.
  portals: [
    door('the palazzo', 'palazzo', 'the Palazzo Lariano', 'interstice-door', 'palazzo-door', [-5.2, -16.4], [-5.2, -17.6, 0]),
    door('the street', 'amagasa', 'Amagasa Street', 'interstice-gate', 'amagasa-door', [5.2, -16.4], [5.2, -17.6, 0]),
    door('the moor', 'hainmoor', 'Hainmoor', 'interstice-gate', 'hainmoor-door', [16.4, -5.2], [17.6, -5.2, 270]),
    door('the drowned city', 'nerathis', 'Nerathis', 'interstice-door', 'nerathis-door', [16.4, 5.2], [17.6, 5.2, 270]),
    door('the town', 'tallowwick', 'Tallowwick', 'interstice-door', 'tallowwick-door', [5.2, 16.4], [5.2, 17.6, 180]),
    door('the moon base', 'vaporum', 'Vaporum Base', 'interstice-door', 'vaporum-door', [-10.4, 16.4], [-10.4, 17.6, 180]),
  ],
};
