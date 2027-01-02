# The Interstice

[World-wide WAD](https://github.com/gpjt/world-wide-wad) is a
cheap-and-cheerful metaverse: you do not need to be a big company to
build a world of your own. Each world is an ordinary web page that draws its
own 3D place. A shared protocol lets visitors see each other and chat,
and a portal from one world to another is a plain link.

This repository is the Interstice: the place between those worlds, and
the hub from which the others are reached. It is a tower of galleries,
bridges and staircases drawn as an old engraving, in ink on yellowed
paper, which goes on for ever upward, downward and to every side. The
only colour in it is what is seen through its portals. Climb far
enough and you are back where you began. `docs/DESIGN.md` says what it
is and why it is built as it is.

It began as a copy of
[gpjt/wwwad-site-template](https://github.com/gpjt/wwwad-site-template).

You will almost certainly build with a coding agent. `AGENTS.md` is
written for it, whichever one you use: the rules of the project, the
commands, and where things are. It is kept short on purpose, since
some agents load only the first part of such a file, and it points
to a guide under `docs/` for each kind of work.

## Starting

On GitHub, press "Use this template" to make a repository of your own,
and clone it. You need Node 22 or later, and
[`uv`](https://docs.astral.sh/uv/) to run the server (it fetches Python
by itself).

```
npm install
npx playwright install chromium
npm run serve
```

(npm 11 and older warn about a setting they do not know, `allow-git`.
That is expected and harmless: `.npmrc` says why it is there.)

If something else on your machine has port 8780, give another for this
one run. (The site's usual port is the one in `package.json`.)

```
npm run serve -- --port 8790
```

Then open `http://localhost:8780/`. You are standing at the mouth of
a bridge, facing the Concourse: W A S D walk, the arrow keys or
dragging look around. On a phone, the left thumb walks and the right
looks. The loudspeaker at the top right turns the tower's sound on: it
is off until you press it, and your browser remembers what you chose.
The arrow beside it opens a menu with how loud the tower is and, once
you have joined in, how loud other people's voices are.

**There is no sign-in button yet, and that is as it should be.**
Without sign-in set up, everyone is a watcher: you can walk, but nobody
sees you, there is no chat, and the page offers no way to sign in. The
server says so as it starts ("no sign-in is set up"). That is enough to
build the place.

To see yourself from a second browser and talk, set up sign-in for
development with `node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`: its
Part 1, then, skipping Part 2, from "What to do with the keys" to
"Checking it works". The addresses to give Google for this site are:

```
http://localhost:8780/auth/google/callback
http://127.0.0.1:8780/auth/google/callback
```

Then start the server again, and open the site at one of those two
addresses and no other: Google sends people back only to an address it
has been given. If the site is being built on another machine than the
one your browser is on, that guide says how to reach it ("If the
development server is on another machine").

The tests cannot tell you whether sign-in works where you are looking.
They start a server of their own, with a stand-in for Google, so they
pass whether or not yours has sign-in.

Check that all is well before you change anything:

```
npm test
```

It takes several minutes: it opens the page in a headless browser as a
desktop and as a phone, walks the routes in `test/walk.json`, and runs
two browsers against the real server.

## Changing it

`AGENTS.md` has the rules and the layout. The short of it:

- **The tower** is `src/40-scene.js`, made of the shapes in
  `src/20-build.js`. One side is described and turned for the other
  three; the whole is described once and drawn many times over.
- **How it is drawn** (the hatching, the outlines, the paper) is one
  shader, `src/10-ink.js`.
- **Plaques, maps, shelves, doors and windows** are drawings made by
  the page as it opens: `src/50-furnish.js`. The wording of every sign
  is there.
- **Sound** is `src/70-sound.js`.

After a change, build the page again and reload it in the browser. The
server can be left running: it reads the page afresh each time it is
asked for.

```
npm run build
```

To find the coordinates of a spot, stand on it with `#position=on`
after the address: `http://localhost:8780/#position=on`.

### Looking at work as it is made

`npm run serve` answers this machine alone. To look from a phone, or
from any other machine, as your agent works, which is how a place
gets built quickest, serve it at an address of this machine's that
the other device can reach:

```
npm run serve -- --host 192.0.2.10
```

with your machine's address in place of that one. If the machine is on
a private network you trust, use its address there. `--host 0.0.0.0`
listens on every network the machine is on, which is more than a
phone in the same room needs. Leave it running: after each change the
agent builds the page again, and you load it again. If you do not
know which address to use, tell your agent where the page is running
and how your phone gets onto the network, and ask it to help.

Your agent will send you links that open the page at a view of what
it has just made: `?tour=tower` after the address opens the first of
a few views, with nobody else there and arrows to step through them
(`src/70-tour.js`, and `docs/SHOWING.md`). The tour
called `tower` has two views only, which the tests use; others come
and go with whatever is being tried.

## Portals

There are six: to the Palazzo Lariano, Amagasa Street, Hainmoor,
Nerathis, Tallowwick and Vaporum Base. A portal is only a link. Forty-eight arches in
the tower can hold one, and the rest wear plaques saying "Reserved" or
"Not yet".

**To add a destination**: one line in `PORTALS` in
`src/60-portal.js`, naming an empty arch; a place beside it in
`PLACES` (`src/90-walk.js`), `place.json` and `test/site.cjs`, which is
where people coming from there arrive; and a picture of the place in
`static/pictures/`. The top of `src/60-portal.js` and
`docs/DESIGN.md` ("The portal pictures") say how. Without a picture
the arch holds a sheet of moving colour, which also works.

What is seen through a portal moves: rain falls in one, mist drifts
in another. Its colour is full from the gallery in front of it and
fades toward the paper with distance (`PORTAL_WASH`). The picture is still, and the portal draws the movement
over it (`alive` in the portal's line; `docs/DESIGN.md`, "What moves
in the portals"). A new portal's picture is still until it is given
one.

On the Concourse, facing whoever arrives, is a stand with a plan of
the tower that says which arch leads where. A new portal is on it
without being drawn there; look at it all the same, since its name is
placed by rule (`docs/DESIGN.md`, "The directory").

A portal back to here has to be added to the other site by its owner.
It should lead to this site's address and ask for the place made for
it: `palazzo-door`, `amagasa-door`, `hainmoor-door`, `nerathis-door`,
`tallowwick-door`, `vaporum-door`. `docs/DESIGN.md`, "Destinations",
says which of them do.

## The Cartographer

The Interstice's one inhabitant is a bot, which is a separate program
with a repository of its own, and is not written yet. This site's part
is to draw any bot that is let in as him (`docs/DESIGN.md`, "The
Cartographer") and one line in a file on the machine
(`docs/DEPLOY.md`, "Bots").

## Putting it on the internet

Two ways, both with Google sign-in so that you choose who may join in:
a list of friends, or everyone but a list of those you keep out.

- `docs/PYTHONANYWHERE.md`: an account on PythonAnywhere, at
  `https://<your username>.pythonanywhere.com`. No machine, DNS or
  certificate to arrange. Start here.
- `docs/DEPLOY.md`: a machine of your own, at a name of your own.

## What is here

- `src/` the site: `page.html` and the script, in parts that
  `build.mjs` joins into one page, `dist/index.html`.
- `place.json` what the server is told about the place, which
  folders of files it serves beside the page, and that it has voice
  chat and how far a voice carries (take `"voice"` out and it has
  none).
- `static/` those files: a picture for each portal, of the place it
  leads to.
- `test/` what the shared tests need to know about this site, and its
  walking routes.
- `src/70-tour.js` tours: views the page can be opened at, alone, for
  looking at work as it is made.
- `deploy/`, `docs/DEPLOY.md`, `docs/PYTHONANYWHERE.md` running it for
  real.
- `docs/DESIGN.md` what the place is.
- `AGENTS.md` instructions for a coding agent; `CLAUDE.md` only points
  to it. Its guides are in `docs/`: `SHOWING.md`, `BUILDING.md`,
  `TESTS.md`, `FIGURES.md`, `FILES.md`, `SOUND.md`, `PUBLISHING.md`
  and `SHARED.md`. `agents-size.mjs` keeps it short enough for every
  agent to load whole (part of `npm run check`).

The code for presence, chat, voice, sign-in and the server is
[wwwad-core](https://github.com/gpjt/wwwad-core), and for walking
[wwwad-walk](https://github.com/gpjt/wwwad-walk). Both are fetched by
`npm install`, pinned to a commit in `package.json`. To take a newer
version of either, install it again at the newer commit and run the
tests:

```
npm install "git+https://github.com/gpjt/wwwad-core.git#<commit>"
```

Use that command. Changing the commit in `package.json` by hand and
then running `npm install` leaves the old version in `node_modules`
and says "up to date".

## Licence

Apache 2.0; see `LICENSE`. Your site is yours: change the licence of
what you add if you wish.
