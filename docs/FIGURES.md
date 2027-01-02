# How visitors are drawn

This is one of the guides that `AGENTS.md` points to: read it before
working on what it covers. The rules in `AGENTS.md` hold here too.

Everyone is drawn by `src/80-visitors.js`, whose top says how: other
visitors, the visitor's own copies in the towers round the one they
are in, and the Cartographer. A figure is a robe with shoulders and
a cowl, white, in ink like the rest of the place. Its visitor's
colour is on the name over its head and nowhere on the figure
(`AGENTS.md`, "Nothing of this place is coloured"). Each figure is
drawn nine times, once in the home tower and once in each of the
towers round it (`FIGURE_COPIES`).

## The head shows where its visitor looks

The rule is in `AGENTS.md`: "Show where each visitor is looking"
(the owner, 30 December 2026 and 1 January 2027).

- The body and the head are two meshes, named `'visitor bodies'`
  and `'visitor heads'`, and there must be as many heads as bodies.
- The head is a cowl, open at the front on a face that is all
  shadow. It tips about the neck as far as its visitor looks up or
  down, to 34 degrees either way (`headAt`, `NECK` and `NECK_MOST`);
  a visitor can look further than that, and the head stops there.
  `test/gaze.cjs` has both numbers too.
- The owner chose the cowl over a round head because it shows from
  the side and from behind as well, and it shows which way a figure
  faces. Keep both true if the figure changes: a head with a front,
  that tips.
- The cowl is rings from its rim back to its point (`band`), with a
  lining of cloth just inside the rim and, behind that, the one kind
  of surface in the place that is all ink (`style: 3` in
  `src/10-ink.js`): the owner asked that it read as a gap with a
  face in shadow, and not as a black shape painted on the front of
  a head. Its faces must say truly which way they look
  (`docs/BUILDING.md`, "A curved thing made by hand").
- Two people who stand close and centre each other on their screens
  each look straight down the other's hood, which the owner found "a
  good proxy for eye contact" on the deployed site (1 January 2027,
  commit `3f65c2c`: "Deployed and confirmed working. Movement is
  smooth and natural").
- `npm run test:gaze` checks that a page is told of another's look
  and that the head tips as far. It cannot say how it looks.
  `?tour=gaze` after the address is the view to judge that from:
  three stand-ins looking up, level and down, from the front, the
  side, behind and along a bridge, which are the views the owner
  chose the cowl from (`docs/SHOWING.md`). `docs/TESTS.md` has how
  to draw such figures in a picture.

## The view is from the figure's eyes

`EYES` (1.62 m) is the middle of the cowl's opening, and where the
figure sees from at its middle size. `src/90-walk.js` begins the
view there, and `worn`, where `src/80-visitors.js` calls
`wwwadVisitors`, puts it at `EYES * drawn.s * drawn.tall` each time
the visitor comes in, as the shared code says their figure is drawn
for everyone else: each visitor's figure is a little larger or
smaller than the next one's. **Change `EYES` if the figure
changes**, or two people facing each other will each seem to the
other to be looking at the ground or over their head. No test of
this site's checks it; `docs/SHARED.md` has what was checked when it
was built (30 December 2026).

## The Cartographer

Any bot that the owner lets in is drawn as the Cartographer: taller,
bearded, hatted, spectacled, one size wherever he is. He does not
bob and does not tip his head; whether a bot sends a look at all
was not looked into. **Add nothing more here that is for a bot or
depends on a visitor being one** (`AGENTS.md`, "A site should not
know about bots at all"): his figure stays for now, and is to move
out of the site once a bot can bring a figure of its own, which
waits on the next section.

## Figures of a visitor's own are off

Avatars (figures of a visitor's own, from a file) are in the shared
code and are off here: `place.json` has no `"avatars"` line,
`build.mjs` does not list `wwwad-avatar.js`, and there is no
`test:avatar`. Read in core's own tests: a server whose place does
not take them says nothing of them and refuses a file. To turn them
on is the owner's decision ("we're not going to enable that yet")
and a piece of work (the template's entries from 28 December 2026
on, its `docs/FIGURES.md`, and
`node_modules/wwwad-core/docs/AVATARS.md`): how a figure in colours
of its owner's choosing is drawn in a place where nothing is
coloured would be a design question, and it would change what the
owner's privacy page must say. It is also what the Cartographer's
figure waits on (`docs/DESIGN.md`, "To come back to").

## How visitors look to each other, and to a watcher

`docs/BUILDING.md` has two things that are easy to get wrong here: a
watcher is not shown people as they are, and a visitor's `id` is
theirs for one stay only.
