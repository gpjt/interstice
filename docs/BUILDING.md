# Things that are easy to get wrong

This is one of the guides that `AGENTS.md` points to: read it before
working on what it covers. The rules in `AGENTS.md` hold here too.

- **`sound` is the tower's own sound, and the shared sound controls
  are `soundControls`.** The template and wwwad-core's guide call the
  controls `sound`; that name was taken here before they came
  (`src/70-sound.js`). For the tests it is the other way about,
  because the shared voice test looks for the controls at
  `__dbg.sound`: that is the controls, `__dbg.voice` is voice chat,
  and the tower's own sound is `__dbg.ownSound`. A line copied from
  the guide needs the name changed.
- **Under test the tower makes no sound unless the test asks**
  (`"sound"` in a spec's `cfg`), and then only once the loudspeaker
  has been pressed, as for a visitor. A test that measures the sound
  calls a hook that presses it (`soundAsked` in `src/70-sound.js`,
  which `__dbg.soundCheck`, `musicHeard` and `chantHeard` begin
  with); a new one must do the same, or it measures silence.
- **There are two clocks, and three things called `clock`.** The
  page's own clock counts seconds since the page opened (`clock` in
  `src/90-walk.js`; `__dbg.clock` for the tests, which is the
  template's name for it; a shot's `"t"` and a stop's `t` set it): the portals'
  pictures and the ink go by it. The time of day is the other
  (`liveClock` in `src/50-furnish.js`): the loose sheet, the sphere
  and the chant go by it, and `#clock=` in the address, `"clock"` in
  a spec's `cfg` and a stop's `clock` all mean that one
  (`__dbg.timeOfDay()` reads it). A spec that gives `"cfg":{"clock":N}`
  holds the time of day still, whatever a stop says.
- **A tour's stop with no `under` is on the top gallery**, as a
  picture's `walk` is (`docs/TESTS.md`). The stop's other framing for an
  upright screen (`tall`) is on the same floor as the stop.
- **Earshot does not know that the tower comes round.** Everyone is
  drawn again in the towers above, below and beside, and the server
  measures how far apart two people are in the one tower. So someone
  on the top storey and someone on the lowest see each other one
  storey apart, through the join, and are fourteen metres apart to
  the server. At the radius of twenty-four they do hear each other,
  as loud as fourteen metres makes them and not as loud as seven
  would: under half of full, where the storey between is at three
  quarters. At a radius under fourteen they would not hear each
  other at all. Nothing in this page can mend that, since the server
  decides whose voice is sent to whom. The owner was told when voice
  was added (22 December 2026).
- **A curved thing made by hand must say truly which way it faces**
  (`normals` on a `quad`). A round thing is inked where it turns
  away from the eye, which is read from those directions: where
  they are wrong, a patch facing the visitor is taken for the edge
  and filled with ink. The cowl's were first guessed from its
  rings' sizes, and it had a black patch on its back when tipped;
  they are now worked out from where the corners are (`band` in
  `src/80-visitors.js`). Look at such a thing turned every way, and
  tipped, close to.
- Drawing a thing does not make it solid, and does not make it a floor.
  `b.box` is neither unless told `{ solid: true }`; `archedWall` and
  `rail` are solid unless told `{ solid: false }`; only `b.floor` and
  `flight` add floors.
- A balustrade (`rail` in `src/20-build.js`) is a flat panel, and seen
  from its end it is a rail and a plinth with air between. An end that
  does not run into a wall needs a newel: `{ posts: 'a' }` for the
  first end given, `'b'` for the second, `'ab'` for both. Where two
  balustrades meet, give them the same end point and let one bring
  the post; two posts a hand's width apart look like a mistake. A
  flight of steps brings newels for its own ends. And leave no gap
  between a balustrade and the wall or balustrade beside it, however
  narrow: it is seen, even where nobody could walk through it.
- **The tower is built three times** (`raiseTowers` in
  `src/40-scene.js`), at three levels of detail, from the one
  description. Only the fullest fills the lists of solids and floors.
  A thing given `{ d: 2 }` is in the fullest only, `{ d: 1 }` in the
  two fuller. Leave small things out of the plainer ones: a triangle
  in the plainest is drawn in a hundred towers.
- **One side is described and turned** (`b.turn(q)`), so a change to
  the north side is a change to all four. To make one side differ,
  ask which side it is (`side`, in `tower`), as `bayKind` does.
- **What is solid or a floor must be the same in every period.** The
  page keeps the visitor's height within one period of the tower
  (`keepWithinTower`) and lists the solids and floors a period above
  and below as well. Something solid that is in the tower once, and
  not in every copy, would be met by visitors who cannot see it. The
  place's `bounds` in `place.json` cover one period and a little.
- **The tower repeats every three storeys** (`STOREYS` in
  `src/40-scene.js`; `TOWER_H` in `src/20-build.js` must be that many
  storeys, and the tower refuses to be built if it is not). It is
  three so that no portal can be seen at the same time as its copy
  above or below, and the portals are drawn in the home tower only,
  not in the towers round it (`buildPortals`). The owner asked for
  both. Keep it so when adding destinations: if they outgrow one
  period, make the period taller. `bounds` in `place.json` must cover
  a whole period.
- A long flight of steps crosses the well above the Concourse. A spot
  beneath one, given no height, is on the flight. Say which floor is
  meant (`under`) for anything put near the north or south edge of
  the Concourse.
- A picture at the top of the repository is the owner's mood board:
  somebody else's drawing, there to be looked at. A PDF there is the
  same: the score the chant's notes were read from is one.
  `.gitignore` keeps them out; do not add one by name.
- **Three of the Cartographer's papers are drawn from the date**
  (`papersFor` in `src/50-furnish.js`): the map on his desk, the
  erratum and the survey. A picture of the desk taken tomorrow is not
  the picture taken today. For a picture or a test that must not
  change, give the day: `"cfg":{"day":20805}` in the spec, as
  `test/papers.json` does. To see another day in a browser, put
  `#day=` and the number of days since 1 January 1970 after the
  address and reload; `__dbg.papers()` says what today's are.
- **The armillary sphere's inner rings are where the clock says they
  are** too (`sphereAt` in `src/50-furnish.js`): they lie flat
  together as the chant's first phrase begins, once in twenty-four
  minutes, so they depend on `CHANT.every` and the number of
  `PHRASES` in `src/70-sound.js`, and `npm run test:sound` checks
  them. `"cfg":{"clock":1441}` in a spec shows them in line; the
  clock is the same one the loose sheet goes by. In a browser,
  `#clock=1410` after the address and a reload puts that visitor's
  clock half a minute before the song begins again (it does so when
  the clock reads 1, and every 1440 seconds after), so that the rings
  coming flat and the first phrase can be watched together without
  waiting up to twenty-four minutes; the sheet and the chant go by
  the same clock. Put nothing through
  the middle of the sphere but the world: the rings pass through its
  poles, which is why it has no axis.
- **The loose sheet is where the clock says it is** (`looseAt` in
  `src/50-furnish.js`), so two pictures of the north-east corner of
  the well taken a second apart differ. For a picture or a test that
  must not change, or to catch the sheet in view, give the time in
  seconds: `"cfg":{"clock":92}` in the spec, as `test/papers.json`
  does (it is level with the Concourse at about 92, and comes round
  every 96, in sight for half of that and a period away for the
  rest). `__dbg.looseAt(t)` says where it is. Keep its path clear:
  it falls through the one part of the well that nothing crosses, and
  `npm run test:papers` fails if a floor or a solid is put there.
- **The koi are where the eye is, less five metres**
  (`KOI` and `paintKoi` in `src/50-furnish.js`): a picture from a
  camera put anywhere has them five metres below that camera, in the
  chasm north of the tower. They are one pair and are not copied
  with the tower. Their round lies between the ends of the two
  broken bridges: change the bridge, its broken stones or the
  belvedere and look at them again (`npm run test:papers` takes
  three pictures and checks their round against what is solid).
  They have a vertex shader of their own, which bends a straight
  fish along its round and beats its tail, and the ink's fragment
  shader; each is drawn twice, the second time as its outline. The
  owner's phone drew it rightly (2 January 2027).
- **A stop of a tour may give a day** (`day`), and the papers are
  then drawn as on that day while the view is there, whatever
  `#day=` or a spec's `"day"` says. The stop `koi.desk` does.
- **The lists of what the papers say are counted on.** The erratum is
  chosen by the day's number over the length of `ERRATA`, and the
  survey likewise, so a line added or taken out changes what every
  later day shows. That is harmless, but `test/papers.json` names two
  days' lines and must be changed with them.
- **The sheet of drawings is one picture, 2048 by 3216**, and every
  drawing has its own rectangle of it (`sheetSlot`). Two that overlap
  draw over each other and nothing says so: look at where the others
  are before adding one. Below the shelves are the Cartographer's
  papers, which are nearly full, and below those the directory's plan,
  with room beside it (to the right of 968 across, from 2568 down).
  It holds no colour: one number a point, how much paper shows.
- **The directory's plan puts the portals on itself** (`directoryEntries`
  and `drawDirectory` in `src/50-furnish.js`), from `PORTALS`: do not
  write a portal's name into the drawing. After adding or moving a
  portal, look at the plan (`shots/directory.jpg` from
  `npm run test:papers`): the name is placed by rule, and may sit on
  another (`docs/DESIGN.md`, "Known shortcomings"). The test names
  the six there are and must be changed with them. To move the
  stand, change `STAND` in `src/40-scene.js`, and the routes in
  `test/walk.json` that are stopped by it; the plan and its "You are
  here" go with it. Nothing on the plan may say that the tower comes
  round again: the owner wants that found by climbing. It is read from the south: turning
  it to be read from another side would also mean turning the plan,
  which is not written.
- **What moves in a portal is drawn over its picture by the portal's
  shader** (`alive` in a line of `PORTALS`, `src/60-portal.js`; the
  kinds are listed above `ALIVE` there and in `docs/DESIGN.md`, "What
  moves in the portals"). It is told where things are in that one
  picture (`where`): if a picture is taken or painted again, look at
  it and find the numbers again, or the lake's glitter will be on a
  hillside. A new portal needs no `alive`; its picture is then still.
  A portal and the colour it spills are paler the further off they
  are seen from (`PORTAL_WASH` there), so a picture taken from across
  the place shows them washed out, and that is meant.
  Two pictures of a portal taken at different times differ: `"t"` in
  a shot (seconds by the page's own clock) fixes it. You cannot see it
  move, only stills, and must say so; `"cfg":{"reduced":true}` in a
  spec shows the place as a visitor who has asked for less motion
  gets it, with the pictures alone.
- **Adding a portal touches more than its line** (learnt adding
  Vaporum Base's, 28 December 2026). Besides what the top of
  `src/60-portal.js` lists: the tests name the portals there are
  (`test/door.json` and `test/door-still.json`, and the first also
  counts the files that arrive; `test/papers.json`, the directory;
  `test/sound.json`, how many portals have a sound, if it is given
  one in `src/70-sound.js`, and what is heard at each that has a
  file). The plaques over the arches that lead
  nowhere take their words in turn, so a portal in an arch whose
  plaque has been read says what that plaque was (`was` in its
  line), or every later plaque moves along by one; the page will
  not start if the word is not the one that was there. And
  `npm run check` does not find a mistake in a shader: the page
  starts, the console says "Shader Error", and that portal is not
  drawn. A picture finds it, and so does `npm run test:pictures`.
  (`out` is a word the shader language keeps for itself.)
- **A shader that looks right here may not on a phone**, and the
  tests' browser, which draws in software, will not show it. One
  cause met: random numbers made from a sine multiplied by a large
  number (`chance` in `src/60-portal.js`) come out differently on
  different graphics chips. That is harmless for one cell (a streak
  of rain), and wrong for anything smooth that is mixed from several
  cells' corners, which must agree: for that, read the picture of
  random numbers (`soft` there; `drift` in `src/10-ink.js`). Say that
  a new shader has not been seen on a phone, and ask the owner to
  look.
- **A comment inside a shader must have no backtick in it.** The
  shaders are written between backticks, and one in a comment ends
  the shader there: the page then fails as it starts. `npm run check`
  finds it; run that before taking pictures.
- The chant's phrase is chosen by the clock (`chantWhen` in
  `src/70-sound.js`), so a visitor may wait up to two minutes for
  it. `#clock=` after the address, and a reload, puts this visitor's
  clock where a phrase is about to begin (the sphere's entry, above,
  has the number for the first). There was a setting that sang the
  song from its beginning, `#chant=start`; the owner had it taken
  out on 1 January 2027.
- A sign's words are drawn on a canvas, not put in the page as text,
  and they are this site's own. If a visitor's name or anything from
  the server is ever written on one, clean it first as for any other
  use (`AGENTS.md`, "Rules").
- A visitor cannot go where there is no floor under them. That is what
  ends the broken bridges: the floor stops, and so does the visitor.
- Where one floor is above another (a bridge over a path, an upstairs
  room), putting a visitor at a spot puts them on the highest floor
  there. To mean a lower one, give its height: a sixth value in a
  place in `PLACES`, `"under"` in a picture
  (`{"walk":[4,-3],"under":0}`), the fourth argument of `__dbg.walk`
  in a route (`__dbg.walk([4,-3],[4,2],undefined,0)`). Give routes
  both over and under.
- Building a floor over something changes the meaning of what is under
  it. Every place, route and picture at that spot that gave no height
  now means the new floor: a place moves up a storey, and a route sets
  off from the wrong level and ends somewhere odd though nothing on
  its way has changed. When you add a floor above anything, give the
  height to each place, route and picture beneath it in the same piece
  of work. Two things are there to catch it: a route's result has
  `y0`, the height it set off from, and `npm run test:page` checks
  each place's height against `place.json`.
- A collider stops anyone whose body is level with it, whichever floor
  they are on: it is passed over or under only if its top is no more
  than 0.3 m above their feet, or its bottom more than 1.75 m above
  them. So a rail on a bridge must not reach down to the path beneath,
  and the path's own floor must still be there under the bridge.
- A doorway is narrower to walk through than it looks. A visitor is a
  circle 0.38 m in radius, so an opening 1.6 m wide leaves their
  middle 0.84 m of room. Give a route that comes at it from an angle
  and one that hits the jamb, not only one down the middle.
- A portal's test for "walked in" must end on the far side of the
  doorway as well as the near (`src/60-portal.js`). Behind the north
  wall here is the belvedere and behind the upper one a bridge: a test
  with no far side would take whoever stands on them.
- A watcher (someone who has not signed in) is not shown people as
  they are. The server gives each person a number for a name and a
  colour picked at random, and picks again whenever that person joins
  in afresh, which changing their name or colour does. So check how
  visitors look to each other from two browsers that have both joined
  in. From a signed-out window the colours look wrong, and are meant
  to. The colour is on the name over a visitor's head and not on the
  figure, which is white for everybody.
- A visitor's `id` is theirs for one stay: it is new when they come
  back, and when they change their name or colour. So is the number
  handed to `dress`, which is made from it (`dress` is where a site
  gives each new visitor what its figures need: see the top of
  `node_modules/wwwad-core/client/wwwad-visitors.js`). If a figure has
  something that should belong to the person, such as which of several
  characters they are, take it from their colour or name, and by the
  same rule wherever else it shows.
- Two boxes of different colours that meet edge to edge can show a
  hairline of sky between them. Let one lap a little into the other.
- **A line is not drawn between two faces that are one surface.**
  Where two flat faces square to the axes lie in the same plane, look
  the same way, have the same shade, style and hatching, and meet
  edge to edge, the builder leaves that stretch of edge without its
  outline (`finish` in `src/20-build.js`, whose comment says the
  rest). So a floor may be laid in as many pieces as is convenient.
  To have a line where two such faces meet, make them differ: a
  different shade, or a step of a centimetre. The thin broken lines
  on a floor are the paving's own joints, drawn by the shader, and
  are meant.
- A static file's name must be right to the letter, capitals included.
  `Sign.PNG` is not `sign.png` on the machines sites are served from,
  whatever the machine it was made on says. A file or folder whose
  name starts with a dot is never served.
- A picture's colours come out wrong unless the texture is marked as
  holding screen colours (`texture.colorSpace = THREE.SRGBColorSpace`,
  which `picture()` does). A picture that is not lit, like the one in
  the doorway, goes on a `MeshBasicMaterial`. The ink shader is the
  other way about: it has no lights and writes screen colours as they
  are, so a colour handed to it (a visitor's, a portal's spill) must
  be a screen colour already (`rgb()` in `src/10-ink.js`;
  `convertLinearToSRGB()` on a `THREE.Color`).
- three.js is loaded from a CDN at the version in `src/page.html`'s
  import map. Keep it the same as `three` in `package.json`: the tests
  serve it from `node_modules`.
- A heading of 0 looks north, along -Z, and positive turns left (west).
  The page's own angles are radians; `PLACES`, `place.json` and the
  protocol use degrees.
- The server does not know where the walls are. Only this page keeps
  people out of them.
