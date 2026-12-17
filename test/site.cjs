// What the shared test tools need to know about this site. The tools are wwwad-core's (test/tools: prod, fail, shot) and
// wwwad-walk's (test/tools: prod, live, presence, portal); each says at its top what it reads from here, and
// docs/TESTING.md in each says what a page must provide. When the place changes, the spots below must still be on open floor.
module.exports = {
  name: 'courtyard',                                        // the page is served to the tests at https://courtyard.test/
  called: 'the courtyard',                                  // in the wording of checks
  flag: '__SITE_TEST__',                                    // the global the page reads its test settings from (src/00-setup.js)
  quick: {},                                                // test settings to make a heavy scene lighter; this one needs none

  // Two browsers at once: two spots a few metres apart on open floor (from the second, heading 0 looks at the first), and
  // what the third entry of the Places menu is.
  presence: { front: [0.6, 3], behind: [1.0, 7.5], third: ['the far corner', [-7, 7]], phoneDensity: 2 },

  // Where a visitor with no link starts, and one place by the name a link would use.
  spots: { start: [0, 6], named: ['terrace', [0, -7.5]] },

  // Each portal: where to stand to walk into it, what the page says, the place its link asks the other site for, and the
  // place here (and where that is) that the other site's portal asks for.
  portals: [
    { to: 'the street', key: 'amagasa', start: { walk: [8.6, 0], yaw: 270 }, sign: 'To Amagasa Street', asks: 'the-street', back: 'amagasa-door', at: [8, 0], y: 0 },
  ],
};
