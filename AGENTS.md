# Working on this site

This is the Interstice, a World-wide WAD site: one web page that draws
a 3D place people can walk round, see each other in, and chat. Portals
to other sites are plain links, and this site is the hub that links
the others: a tower of galleries drawn as an engraving, in ink on old
paper, that repeats for ever in every direction. It began as a copy of
`gpjt/wwwad-site-template`.

Read `README.md` first for what is here and how to run it, and
`docs/DESIGN.md` for what the place is. The project this belongs to is
described in `gpjt/world-wide-wad` (`DESIGN.md` there); you do not need
it to work here.

This file is for any coding agent. If the owner gives you a rule for
this project, or you learn something the next agent will need, add it
here, **briefly**: see "Keep this file short", under "Rules".

**This site has an agent of its own, and Hainmoor is not that
agent's** (the owner, 1 January 2027): "From now on you keep only
the Interstice; the original session keeps Hainmoor. Do not change
anything in Hainmoor's repository, and read it only when I ask."
Until then one agent kept both, which is why these notes and
`docs/DESIGN.md` so often speak of the two at once ("here and at
Hainmoor"): that is what happened then. It says nothing of Hainmoor
since, and nothing there is this site's agent's to check.

- Hainmoor is another site, as the Palazzo or Tallowwick is. Change
  nothing in its repository, and do not read it unless the owner
  asks in that conversation. If a note here still sends you to a
  file of Hainmoor's for something you need, ask the owner for it.
- If something shared between the two sites comes up again, ask the
  owner whether it is being done at Hainmoor too, so that the two do
  not go different ways by accident.
- The same holds on this machine: other sites' folders are not to be
  read without the owner's leave, and their agents' servers and
  tests run here too. Stop only what you started.

`TEMPLATE-NOTES.md` is something else: feedback for whoever keeps the
template this site began as, and not instructions for this site. If
you find something in the template's part of this site (the guides,
the tests, the shared tools) that is wrong, misleading or missing, add
it there as you meet it, leaving out what is true only of the owner's
own machines: what happened, what it rests on, and one thing that
would have prevented it. After a whole piece of work that added to
it, tell the owner what is new in it and ask them to share it with
the template's owner. `TEMPLATE-VOICE-NOTES.md` is the same, kept
apart, for voice chat and the sound controls. Each is taken out
once it has been passed on: if one is not there, start it afresh
when there is something new, and tell the owner (`docs/SHARED.md`,
"Notes for the template's keeper").

The template's own history is its `CHANGES.md`
(https://github.com/gpjt/wwwad-site-template/blob/main/CHANGES.md),
of which this site has no copy. **Read every entry above the newest
one this site has taken**, and not only the ones you were sent for:
the top of `docs/SHARED.md` names that entry.

## What you may change freely, and what you may not

- **Yours to change:** everything in `src/`, `static/`, `place.json`,
  `test/`, `deploy/`, `docs/` and the files at the top.
- **Not yours to change:** anything under `node_modules/`. The page
  code for presence and chat (`wwwad-core`) and for walking
  (`wwwad-walk`) are shared with other sites. They are pinned to a
  commit in `package.json`. If one of them seems wrong, tell the owner;
  do not patch a copy. Their documentation is the comment at the top of
  each file, and `node_modules/wwwad-core/docs/` and
  `node_modules/wwwad-walk/docs/`.

What stands now, of what the shared code offers (`docs/SHARED.md`
has what each move of the pins brought, and what was checked):

- **The site is open** to anyone with a Google account, since 30
  December 2026. Whether it is open or shut is the owner's choice,
  made on the server (`docs/DEPLOY.md`, "Opening the site to
  everyone"). Strangers may be here, and the server's log holds
  their addresses.
- **Avatars (figures of a visitor's own, from a file) are off**
  (`docs/FIGURES.md`), and **nothing tells the voice code what lies
  between two people** (`between`; `docs/SOUND.md`). Both are the
  owner's decisions: build neither unless he asks.

## Rules

- **Look at what you build.** A 3D scene cannot be reviewed by reading
  code. After any change to how the place looks, render pictures and
  look at them (`npm run shot`, below). Say what you saw, and say so if
  you could not look.
- **Make it easy for the owner to look too.** When they say to try
  something that can be seen, what comes back from you is links that
  open the page at views of it, and not a description of it. It is
  built in for good when they have looked and said it is right.
  "Showing the owner", below, has how.
- **Show where each visitor is looking** (the owner, 30 December
  2026 and 1 January 2027). People read each other's gaze. A
  figure's head is a cowl, open at the front on a face that is all
  shadow, and it tips about the neck as far as its visitor looks up
  or down, to 34 degrees either way. Keep both true if the figure
  changes: a head with a front, that tips. The view is from the
  middle of the cowl's opening (`EYES` in `src/80-visitors.js`):
  change it if the figure changes. `npm run test:gaze` checks that
  the head tips as far, and cannot say how it looks: `?tour=gaze`
  after the address is the view to judge that from.
  `docs/FIGURES.md` has the rest.
- **After any change to what is solid or what can be stood on, run the
  walking routes** (`npm run test:walk`), and add a route for anything
  new that people can walk on or bump into.
- **Never re-record a route's expected result just to make a failure go
  away.** A route that now ends somewhere else is telling you something.
  Record a new expectation only when you have checked that the new
  behaviour is what is wanted.
- **The page should work alone** (a recommendation; the owner may
  decide otherwise). With no server answering, it still loads and can
  be walked, just without other people. `npm run test:page` checks
  this, so if the owner drops it, change that test with them.
- **Do not tell the owner that people can sign in until you have
  checked the server they are looking at.** The tests cannot tell you:
  `npm run test:presence` starts a server of its own, with a stand-in
  for Google, and passes whether or not theirs has sign-in. A server
  with no sign-in settings says so as it starts ("no sign-in is set
  up"), every visitor to it is a watcher, and its page shows no
  sign-in button and nothing to say why. `docs/PUBLISHING.md` has a
  command that asks a running server. Setting it up for development
  is in `README.md`, "Starting". The settings must be on the machine
  the server runs on, which may not be the machine the owner's
  browser is on.
- **Names and chat are untrusted text.** They come from strangers, and
  perhaps from a hostile server. Never put them into `innerHTML`, a
  shader, a URL or a style without cleaning. Use `wwwadCleanName`,
  `wwwadCleanText` and `wwwadCleanColour` from wwwad-core, and
  `textContent` to show them.
- **Keys never go in the repository, in the page, or in a conversation
  with an agent**: Google's client secret, the session secret, bot
  keys. Nor does the list of people allowed to join in, or of those
  kept out, or any address from the server's log. They live in
  files on the machine, outside the repository (`docs/DEPLOY.md`,
  `docs/PYTHONANYWHERE.md`). The same goes for a PythonAnywhere API
  token. Do not ask the owner to paste one to you; give them a
  command that writes it to its file without showing it. Never ask
  to see one, nor for a command's output when that output would show
  one.
- **If the places change, change them in three files together:**
  `PLACES` in `src/90-walk.js`, the `arrivals` in `place.json`, and
  `test/site.cjs`. The server lets a visitor jump only to the spots in
  `place.json`, so a place missing from it does not work for anyone but
  the visitor themselves. Other sites' portals ask for places here by
  name: renaming one breaks their links.
- **Keep `run` in `src/90-walk.js` no faster than `max_speed` in
  `place.json`**, and the whole place inside its `bounds`. The server
  refuses moves that break either.
- **Treat phones as mattering as much as desktops** (a recommendation;
  the owner may decide otherwise). Many visitors will come on one. The
  tests run both sizes.
- **Think about how long the place takes to arrive.** Whatever the
  page needs before a visitor sees anything has to be downloaded
  first, often by a phone on a slow connection. If you add something
  heavy (pictures, models, a large library), consider what it does to
  that wait, and do not leave visitors looking at nothing for long:
  show the place early and bring the heavy things in afterwards, or
  show that something is coming (`docs/FILES.md`).
- **Everything in a folder that `place.json` lists under `static` is
  public**, sent to anyone who asks, signed in or not. Put nothing
  there that is not meant to be published, and never list the site's
  own folder (the server refuses to start if you do).
- **Do not add a bot's code here.** A bot is a separate program with a
  repository of its own; the site's part is one line in a file on the
  machine (`docs/DEPLOY.md`, "Bots").
- **A site should not know about bots at all** (the owner, December
  2026): it is to be self-contained. This one still does: any bot is
  drawn as the Cartographer, which stays for now and is to move out
  of the site once a bot can bring a figure of its own
  (`docs/FIGURES.md`). Until then, add nothing more here that is for
  a bot or depends on a visitor being one.
- **A picture of someone else's place is theirs: ask the owner
  before taking or using one**, Hainmoor's included (`docs/DESIGN.md`,
  "The portal pictures").
- **Nothing of this place is coloured** (the owner, 19 December
  2026). Colour comes from other worlds: it is in what is seen
  through a portal, in the light a portal spills on the floor before
  it, and on the name over a visitor's head, and nowhere else. Do not
  add colour anywhere else, however small or useful, without asking
  the owner first: a wash of colour on the directory's plan was tried
  and taken off, and the figures were made white, because each
  addition weakened the ink. Tell things apart in ink: weight of
  line, hatching, a number, a name, a small drawing. And say so if a
  change makes the colour that is already there stronger, larger or
  busier.
- **Only the visitor turns their microphone on, by pressing its
  button, in this visit.** Never from a setting remembered from last
  time, never from anything in a link, never from your own code.
  **Nothing a microphone picks up is kept, logged, measured or sent
  anywhere but to the people nearby.** These are about people's
  microphones, so they are not the owner's to waive lightly: raise
  it with them if a change would touch one (`docs/SOUND.md`, "Rules
  for voice").
- **Tell no visitor that something is private when it is not**, in
  the page or in the place's own story. A voice made quieter by
  distance or by anything else is still sent to every page within
  earshot. Chat goes to the whole place.
- **You cannot hear, and must say so.** How loud a sound is, how the
  place echoes: those numbers are the owner's, by ear, and
  `docs/SOUND.md` says how they get them to you. Do not choose them
  yourself and call them good. **Do not turn the tower's sound down
  when someone speaks**: a place keeps its own loudness.
- **The owner's privacy page says it lists everything the site
  keeps, logs, stores in a visitor's browser or sends to anyone**
  (https://wwwad.gpjt.dev/privacy.html; a link to it ends the row
  of buttons, and its repository is not this one's to change). So a
  change here that alters any of that (a new host a file is fetched
  from, something more remembered in the browser, avatars turned
  on, a bot let in) is to be raised with the owner as a change to
  that page too; a move of the pins likewise, and
  `node_modules/wwwad-core/docs/PRIVACY.md` is core's own list to
  read against.
- **If the owner's brief promises something that has not arrived**
  (pictures to work from, a list of places, a file), say so before you
  start, and say what you will assume meanwhile. Do not build a whole
  first version on a guess and mention it at the end.
- **Every command the owner must run goes in a command block**, in
  notes and in messages, not only in a sentence. One that waits for
  something to be typed gets a block to itself.
- **Give the commands to deploy, and what to try after them, only
  once what they deploy is pushed.** Ask whether to commit and push
  in a message with no deploy command in it. A command that stands
  above a closing question is easily run before the question is
  read.
- **Which update it is goes by two files and nothing else.** If what
  is to be deployed touches `package.json` or `place.json`, it is
  the whole update with a restart (`docs/DEPLOY.md`, "Updating"),
  whatever the change was for, and never `npm ci` without the
  `uv sync` and the restart after it. Otherwise the short one will
  do, and the build refuses when it will not.
- Say what a claim rests on: read in the code, shown by a test, seen in
  a picture, or only likely.
- Commit or push only when the owner asks.
- **Everything is kept on `main`.** Commit there and push there. Do
  not make a branch unless the owner asks for one.
- **Keep this file short.** Some coding agents load only the first
  32,768 bytes of it, and say so once in a warning that is easy to
  miss: whatever comes after is then simply not known to them.
  `npm run check` fails past that size. A rule goes here, in a few
  lines. How to work on one part of the site goes in a guide under
  `docs/`, with a line for it in the list below. What a piece of
  work found, and what was checked, goes in `docs/DESIGN.md` or
  `docs/SHARED.md`.

## Read the guide before you work on these

Read the one that covers what you are about to do, every time you
come to it fresh: each has things in it that cannot be guessed.

- **Anything the owner is to look at or listen to**: "Showing the
  owner", below, and `docs/SHOWING.md`, which has each point in full
  and an example of a message.
- **Anything solid, a floor, the tower's repeating, a portal, the
  papers, the sphere, the two clocks, a shader**: `docs/BUILDING.md`,
  the things that are easy to get wrong.
- **Taking pictures, recording a walking route, drawing visitors
  with nobody there**: `docs/TESTS.md`.
- **How visitors are drawn**: the figure, where its eyes are, its
  cowl tipping with its visitor's look, the Cartographer, and
  figures of a visitor's own, which are off: `docs/FIGURES.md`.
- **A picture, a model or a sound file**: `docs/FILES.md`.
- **The tower's own sound, and voice chat**: `docs/SOUND.md`.
- **Putting the site on the web**: `docs/PUBLISHING.md`, and then
  the whole of `docs/DEPLOY.md`, which is how this site is deployed
  (`docs/PYTHONANYWHERE.md` is the other way, not used here).
- **Moving a pin, or taking a change from the template**:
  `docs/SHARED.md`.

## Commands

```
npm install
npx playwright install chromium     # once, for the tests' browser
npm run serve                       # the site at http://localhost:8780/ (needs `uv`)
npm test                            # everything; about nine minutes
```

One part at a time:

```
npm run check            # build, check the script parses, and check that this file is short enough
npm run test:page        # the page as published, by keyboard, mouse and touch, alone
npm run test:walk        # the walking routes in test/walk.json
npm run test:pictures    # the portals' pictures: there when their files come, moving, still for a visitor who asked for less motion, and the place all right without them
npm run test:sound       # every sound is made without falling over, the chant sings the notes it should, and the sphere's rings keep its time
npm run test:papers      # the Cartographer's papers on a given day and the next, the loose sheet falling clear, the koi keeping below the eye, and every portal on the directory's plan
npm run test:presence    # two browsers and the real server: seeing each other, chat
npm run test:portal      # this site's side of its portals
npm run test:voice       # two browsers and the real server: the loudspeaker works the tower's sound, and a voice gets from one to the other, from the correct side
npm run test:gaze        # two browsers and the real server: one looks up and down, and the other's page tips the figure's cowl as far
npm run test:tour        # the tour's bar and its stops, at a desktop's shape and a phone's; change its two specs in test/ when the tours change
```

Run browser tests one at a time. Several at once, drawing without a
graphics card, make each other time out. Another site's tests on the
same machine count too, and you may not know of them: the shared
tools wait for each other by themselves. A test that finds another
running prints whose it is waiting for and goes on when that one
ends, so a suite can take longer than it does alone.

A new walking route is recorded with `RECORD=new npm run test:walk`.
`RECORD=all` rewrites every expectation in the file, a route that
has quietly broken with the rest: read `docs/TESTS.md` first.

Every one of these builds the page first, and so does `npm run shot`:
what is tested or pictured is what is in `src/` now. `npm run serve`
builds once, as it starts. After an edit, `npm run build` and a reload
in the browser show the change; the server need not be restarted.

A picture, written to `shots/` (which is not committed):

```
npm run shot -- '{"w":1000,"h":640,"shots":[{"out":"shots/a.jpg","place":0},{"out":"shots/b.jpg","walk":[5.2,-15],"yaw":0,"under":0.4}]}'
```

`place` is an index into `PLACES`; `walk` puts the visitor at `[x, z]`
facing `yaw` degrees (0 north, 90 west, 180 south, 270 east), **on
the top gallery unless told otherwise**: `"under":7.4` is the middle
storey and `"under":0.4` the lowest (the Concourse, the bridges, the
portals). `docs/TESTS.md` has the rest: a free camera, a stop of a
tour, what a phone draws, what a frame cost to draw, and how to draw
visitors with no server. To find the numbers for a spot, walk there
in `npm run serve` with `#position=on` after the address: a line at
the top gives `x, y, z yaw degrees`.

## Showing the owner

The owner cannot review a place by reading what you say you built,
any more than you can by reading code. The way of working that has
served best, in the sites made from the template this one began as:

1. The owner says what they would like, or you suggest something and
   say briefly what you would do. Once they have said to try it, or
   to build what was their own idea, that is the go-ahead: do not ask
   twice.
2. **You build the least that shows it, look at it yourself, and send
   links** that open the page at views of it, with what you make of
   it.
3. They look, usually on a phone, and say what they think. You change
   it and they load the same links again, as often as it takes.
4. When they say it is right, it is finished properly (tests, notes)
   and it stays. Until then it is a trial. "That is right" is not
   "commit it" ("Rules").

This is for whatever one visitor can see or hear. For sign-in,
putting the site on the web or a fix to a test, a test's result or a
plain account is the answer. For what visitors see and hear of each
other (whether two figures' eyes meet, how a voice carries), give the
owner a short script for two devices: what to do on each, in order,
and what should then be seen or heard.

In the order you will come to them. `docs/SHOWING.md` has each in
full, with what is here for it and an example of a message to the
owner: read it before you show them something.

- **How the owner will look at work in progress is settled**: the
  working copy is served at this machine's address on his private
  network (`npm run serve -- --host` and the address), on the usual
  port or another free one, and he opens the links from his own
  devices. **The address is his: do not write it in the
  repository**, nor the machine's name. The server is yours to
  stop, and never stop another agent's.
- **One question at a time, and the smallest thing that settles it.**
  Small is not rough: it must be finished enough to judge.
- **Decide where the owner will stand as you decide what to build.**
  It often changes what you build.
- **Choose the views that help them judge it.** A view is a stop of
  a tour, a row in `src/70-tour.js`, and `?tour=tower.gallery`
  after the page's address opens the page there, alone. Often one
  stop is enough: do not make a tour because this file says to.
  Nearly every stop here needs its floor (`under`).
- **Something that moves goes by one of two clocks here, and a stop
  can set either** (`t`, `clock`), so that pressing its name plays
  it again.
- **Let the owner try a choice with their own hands**: for which of
  two, or how much, a switch or a slider on the page for a while,
  showing its number.
- **Look at every stop yourself before you send it**, as the owner
  will see it: with the bar, and at a phone's shape as well as a
  desktop's.

  ```
  npm run shot -- '{"w":390,"h":780,"touch":true,"mobile":true,"address":"?tour=tower","shots":[{"out":"shots/try.jpg","tour":"tower.gallery"}]}'
  ```

  The owner should not be the first to find that a trial is broken.
- **Send the links, and say what you make of it**: what changed and
  what did not, each link whole with what to look for, and what you
  think. Do not find a doubt to fill the space.
- **When the owner says something is wrong, keep everything that was
  right**, and the stop and the moment they looked from.
- **Afterwards**, keep the tours that show something the owner
  agreed to, say in `docs/DESIGN.md` which link shows it, and take
  out those of trials that were dropped.

## How the code is laid out

`build.mjs` joins the shared code and `src/*.js`, in name order, into
`src/page.html`, and writes `dist/index.html`: the whole site in one
file. It refuses when `node_modules` does not hold the shared code
that `package.json` names. There is no bundler. The files share one scope, so a later file
uses what an earlier one defines.

- `src/page.html` the page: its elements, its styles, the log shown
  while the place is made.
- `src/00-setup.js` the renderer, the camera, `Q` (how many copies of
  the tower a desktop and a phone draw), and `picture()`, which fetches
  a picture from `static/pictures/`. There are no lights: see the next.
- `src/10-ink.js` **how everything is drawn**: one shader that lays
  down hatching and outlines in ink on paper. Its top says how.
- `src/20-build.js` the shapes: `makeBuilder` and its `quad`, `box`,
  `hexa`, `solid`, `floor`, and `archedWall`, `rail`, `flight`,
  `lathe`. Read its top: it says what makes a thing solid and what
  makes it a floor.
- `src/40-scene.js` **the place itself. Start here.** One period of
  the tower, described for its north side and turned for the others;
  and `raiseTowers`, which builds it at three levels of detail and
  draws it many times over.
- `src/50-furnish.js` the plaques, maps, shelves, doors and windows
  (drawings made on a canvas as the page opens, and every word
  written on them), the Cartographer's papers, the directory's plan,
  the loose sheet that falls down the well, the koi under the broken
  bridge, the colour spilt in front of each portal, and the
  armillary sphere. The desk itself and the
  directory's stand are in `src/40-scene.js`.
- `src/60-portal.js` the portals: where each leads, which arch it is
  in, what is seen through it, what moves there, and when a visitor
  is in one. Its top says how to add a destination.
- `src/70-sound.js` the tower's own sound, made in the page: the
  robe, a walker far off, the chant, what comes through a portal.
  `__dbg.soundListen` measures how loud a part of it is and what
  pitch is strongest in it; the owner's ears are the only test of
  whether it is any good. It has no button: the shared loudspeaker
  turns it on and off (`playSound`; `docs/SOUND.md`).
- `src/70-tour.js` tours: views for the owner to look at, opened by
  the page's address ("Showing the owner", above). It must stay
  before `src/80-visitors.js` in the order of the names.
- `src/80-visitors.js` how other people, the visitor's own copies and
  the Cartographer are drawn (a body and a head that tips, two
  meshes; `docs/FIGURES.md`), and the join to the shared visitors
  code.
- `src/85-voice.js` the join to the shared voice chat and sound
  controls (`docs/SOUND.md`).
- `src/90-walk.js` the places, the join to the walking library,
  `keepWithinTower` (which is what makes the climb come round), the
  frame loop, and the hooks the tests use.
- `static/` files served beside the page, each folder listed in
  `place.json`. They are not built into `dist/index.html`.
- `tools/` programs run by hand to make a file in `static/`, and no
  part of the page: `amagasa-picture.cjs` paints one portal's picture.
- `agents-size.mjs` fails `npm run check` when this file has grown
  past what every agent loads ("Rules", "Keep this file short").

The tests need the page to keep certain elements and hooks
(`node_modules/wwwad-core/docs/TESTING.md` and
`node_modules/wwwad-walk/docs/TESTING.md` list them). If a shared test
fails after you renamed something in the page, look there first.
