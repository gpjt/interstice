# Working on this site

This is a World-wide WAD site: one web page that draws a small 3D place
people can walk round, see each other in, and chat. Portals to other
sites are plain links. It began as a copy of `gpjt/wwwad-site-template`.

Read `README.md` first for what is here and how to run it, and
`docs/DESIGN.md` for what the place is. The project this belongs to is
described in `gpjt/world-wide-wad` (`DESIGN.md` there); you do not need
it to work here.

This file is for any coding agent. If the owner gives you a rule for
this project, or you learn something the next agent will need, add it
here.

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

## Rules

- **Look at what you build.** A 3D scene cannot be reviewed by reading
  code. After any change to how the place looks, render pictures and
  look at them (`npm run shot`, below). Say what you saw, and say so if
  you could not look.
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
  sign-in button and nothing to say why. To ask a running server
  (with its own address in place of this one):

  ```
  node -e "const ws = new WebSocket('ws://127.0.0.1:8780/ws'); ws.onmessage = (e) => { console.log('sign-in is set up:', JSON.parse(e.data).sign_in); ws.close(); }; ws.onerror = () => console.log('no server answered there');"
  ```

  Setting it up for development is in `README.md`, "Starting". The
  settings must be on the machine the server runs on, which may not be
  the machine the owner's browser is on.
- **Names and chat are untrusted text.** They come from strangers, and
  perhaps from a hostile server. Never put them into `innerHTML`, a
  shader, a URL or a style without cleaning. Use `wwwadCleanName`,
  `wwwadCleanText` and `wwwadCleanColour` from wwwad-core, and
  `textContent` to show them.
- **Keys never go in the repository, in the page, or in a conversation
  with an agent**: Google's client secret, the session secret, bot
  keys. Nor does the list of people allowed to join in. They live in
  files on the machine, outside the repository (`docs/DEPLOY.md`,
  `docs/PYTHONANYWHERE.md`). The same goes for a PythonAnywhere API
  token. Do
  not ask the owner to paste one to you; give them a command that
  writes it to its file without showing it.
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
  show that something is coming. Pictures, models and sounds are kept
  as files beside the page, which is how they come in afterwards: see
  "Pictures, models and sounds" below.
- **Everything in a folder that `place.json` lists under `static` is
  public**, sent to anyone who asks, signed in or not. Put nothing
  there that is not meant to be published, and never list the site's
  own folder (the server refuses to start if you do).
- **Do not add a bot's code here.** A bot is a separate program with a
  repository of its own; the site's part is one line in a file on the
  machine (`docs/DEPLOY.md`, "Bots").
- **Every command the owner must run goes in a command block**, in
  notes and in messages, not only in a sentence.
- Say what a claim rests on: read in the code, shown by a test, seen in
  a picture, or only likely.
- Commit or push only when the owner asks.

## Commands

```
npm install
npx playwright install chromium     # once, for the tests' browser
npm run serve                       # the site at http://localhost:8780/ (needs `uv`)
npm test                            # everything; several minutes
```

One part at a time:

```
npm run check            # build, and check the script parses
npm run test:page        # the page as published, by keyboard, mouse and touch, alone
npm run test:walk        # the walking routes in test/walk.json
npm run test:pictures    # the picture in the doorway: there when its file comes, and the place all right when it does not
npm run test:presence    # two browsers and the real server: seeing each other, chat
npm run test:portal      # this site's side of its portals
```

Run browser tests one at a time. Several at once, drawing without a
graphics card, make each other time out.

Every one of these builds the page first, and so does `npm run shot`:
what is tested or pictured is what is in `src/` now. `npm run serve`
builds once, as it starts. After an edit, `npm run build` and a reload
in the browser show the change; the server need not be restarted.

Pictures, written to `shots/` (which is not committed):

```
npm run shot -- '{"w":1000,"h":640,"shots":[{"out":"shots/a.jpg","place":0},{"out":"shots/b.jpg","walk":[5,0],"yaw":270},{"out":"shots/above.jpg","ui":0,"pos":[0,26,16],"look":[0,0,-1]}]}'
```

`place` is an index into `PLACES`; `walk` puts the visitor at `[x, z]`
facing `yaw` degrees (0 north, 90 west, 180 south, 270 east); `pos` and
`look` put a free camera anywhere. `"ui":0` leaves the buttons out. The
same tool runs expressions in the page: see the top of
`node_modules/wwwad-core/test/tools/shot.cjs`.

Each picture's line of output ends with what that frame cost to draw:
`"calls"` is draw calls and `"tris"` triangles. Note them for one fixed
view before and after adding something heavy. They say how much is
drawn, which is the nearest thing to a measure of speed to be had
here: the tests' browser draws in software, and its phone is a
phone-sized window, which shows whether the page fits and works by
touch and nothing about how fast a real phone is.
"ready" in the output is when the page's script had finished, which is
before the first frame is drawn.

To see how visitors are drawn, without a server or anyone signed in,
draw some yourself. The `"cfg"` here tells the page it has no server.
Leave it out and the page keeps trying to connect, every second or
few, and each time it fails the figures are cleared away: in a scene
that takes a while to draw, they are gone by the second picture.

```
npm run shot -- '{"cfg":{"manual":true,"server":null},"eval":["__dbg.drawVisitors([{x:-1,y:0,z:2,yaw:0.4,s:1,tall:1,bob:0,colour:\"#ff2e88\"},{x:1,y:0,z:1.5,yaw:2.6,s:1.03,tall:0.98,bob:0,colour:\"#2ee6ff\"}])"],"shots":[{"out":"shots/visitors.jpg","pos":[0,1.7,6],"look":[0,1,0],"ui":0}]}'
```

An entry is what `src/80-visitors.js` draws from: where the figure
stands, the way it faces in radians, its size, and its colour.

To find the numbers for a spot, walk there in `npm run serve` with
`#position=on` after the address (`http://localhost:8780/#position=on`).
A line at the top gives `x, y, z yaw degrees`.

## Pictures, models and sounds

The page is one file, and what would make it heavy is kept out of it:
a picture, a model or a sound is an ordinary file beside the page,
which the page asks for once it has started. The template has one, as
the example to copy: the picture of Amagasa Street in the portal's
doorway. The whole account is
`node_modules/wwwad-core/docs/STATIC.md`. In short:

- **Where the files go.** `static/pictures/`, which `place.json` lists
  under `"static"` with the name `pictures` and the address
  `/static/pictures/`. For another kind of file, add a folder and an
  entry of its own (`static/models`, say, named `models`, at
  `/static/models/`). They are committed with the rest.
- **How the code asks for one.** For a picture to put on a surface,
  `picture('name.jpg')` in `src/00-setup.js` gives a promise of a
  texture. For anything else, `wwwadStatic('models', 'hall.glb')` gives
  the file's address, for whatever loads it. Never write the address
  out by hand: the build puts the addresses from `place.json` into the
  page, and they are relative to the page on purpose.
- **A file arrives after the page, or never.** Draw what uses it
  without it first, and leave it all right like that: the doorway is a
  sheet of light until its picture comes. Whatever loads a file must
  add a promise to `arriving` (as `picture` does) that settles when the
  file has come or been given up, and must not let a failure go
  uncaught.
- **Opened straight from disk, the page gets none of them.**
  `dist/index.html` opened as a file, with no web server, starts and
  can be walked, and the doorway stays a sheet of light: a browser will
  not let a page opened from disk read other files into its scene
  (seen in Chromium). To see a file in its place, serve the site:
  `npm run serve`.
- **The tests.** A file that the page asks for and does not get fails
  `npm test`, so a name typed wrongly is found there. The tests also
  hold every file back, and the place must still start
  (`npm run test:page`). `test/door.json` and `test/door-without.json`
  are the two specs to copy for something new: each asserts what the
  page reports and takes pictures, the second with `"noStatic": true`.
- **Look at it both ways**: with the file, and with `"noStatic":true`
  in the spec, which is what a visitor sees until it arrives.

  ```
  npm run shot -- '{"shots":[{"out":"shots/door.jpg","walk":[4.5,0],"yaw":270}]}'
  npm run shot -- '{"noStatic":true,"shots":[{"out":"shots/door_without.jpg","walk":[4.5,0],"yaw":270}]}'
  ```
- **Size.** A file is downloaded by every visitor, often on a phone.
  The site's own server also sends each file whole and gives it ten
  seconds to go, which suits pictures and small models and not big
  files (`STATIC.md`, "What the server is not good at"). Say so to the
  owner before adding anything of more than a megabyte or two.
- **What is already there.** `static/pictures/amagasa-street.jpg` was
  made in Amagasa Street's own repository; `docs/DESIGN.md` says how.
  A picture of someone else's place is theirs: ask before using one.

## How the code is laid out

`build.mjs` joins the shared code and `src/*.js`, in name order, into
`src/page.html`, and writes `dist/index.html`: the whole site in one
file. There is no bundler. The files share one scope, so a later file
uses what an earlier one defines.

- `src/page.html` the page: its elements, its styles, the log shown on
  a black screen while the place is made.
- `src/00-setup.js` the renderer, the camera, the lights, and
  `picture()`, which fetches a picture from `static/pictures/`.
- `src/20-build.js` the shapes: `block`, `post`, `stepsNorth`,
  `standOn`. Read its top: it says what makes a thing solid and what
  makes it a floor.
- `src/40-scene.js` **the place itself. Start here.**
- `src/60-portal.js` the portal: where it leads and when a visitor is
  in it.
- `src/80-visitors.js` how other people are drawn, and the join to the
  shared visitors code.
- `src/90-walk.js` the places, the join to the walking library, the
  frame loop, and the hooks the tests use.
- `static/` files served beside the page, each folder listed in
  `place.json`. They are not built into `dist/index.html`.

The tests need the page to keep certain elements and hooks
(`node_modules/wwwad-core/docs/TESTING.md` and
`node_modules/wwwad-walk/docs/TESTING.md` list them). If a shared test
fails after you renamed something in the page, look there first.

## Helping the owner put the site on the web

There are two guides: `docs/PYTHONANYWHERE.md` (an account on
PythonAnywhere; suggest this first) and `docs/DEPLOY.md` (a machine of
their own). Read the whole of the one they choose before starting.

- **You will usually not be on the machine.** The commands run in the
  owner's PythonAnywhere console or on their server, typed by them.
  Give one step at a time, each command in a command block, say what
  it should print, and wait for them to tell you what happened.
- **Follow the guide; do not improvise a different way.** The steps
  were tried in that order. If one fails, ask for the exact output and
  work from that and from the logs the guide names.
- **Push first.** The guide clones the owner's repository, so what is
  not pushed is not deployed.
- **Never ask to see a secret**, the API token included, and never ask
  for a command's output when that output would show one. The guides'
  commands write secrets to files without showing them; keep it so.
- **A command that waits for something to be typed gets a command
  block to itself**, as the guides' prompts for the Google keys have.
  Pasted together with the lines after it, such a prompt can take the
  next line as its answer.
- **Ask whether the machine already runs a World-wide WAD site, or
  anything else behind nginx,** before starting `docs/DEPLOY.md`. Its
  first section is for a new machine and replaces nginx's
  configuration. A site added to a machine that is already set up
  starts at "Installing", with a port of its own. Ask too what
  provides `https` there: where a web server in front of nginx does,
  step 5 ends after the site's file.
- **When something does not answer, find which part.** "Checking it"
  in `docs/DEPLOY.md` asks the site's server, then nginx, then the
  public address, and its check of sign-in prints the address Google
  will send people back to and nothing else. Ask for that, not for the
  whole address the server sends people to.
- **Where a guide says something is untried or not known, say so** to
  the owner before they rely on it, and if a step turns out wrong,
  correct the guide in the same piece of work.
- **Have the owner check the static files for real, once the site is
  up.** The tests here serve them from this machine and prove nothing
  about the deployed site. Each guide has the check: a command that
  asks the site for a file from each folder and compares it with the
  one in the repository, and then a look at the place in a browser, on
  a phone too. The portal's doorway shows a street in the rain when its
  picture has come, and a plain sheet of moving colour when it has not.

## Things that are easy to get wrong

- Drawing a thing does not make it solid, and does not make it a floor.
  `block` adds a collider unless told `{ solid: false }`; only
  `standOn` and `stepsNorth` add floors.
- A visitor cannot go where there is no floor under them. Leaving the
  floor out is how the template keeps people from under the steps.
- Where one floor is above another (a bridge over a path, an upstairs
  room), putting a visitor at a spot puts them on the highest floor
  there. To mean a lower one, give its height: a sixth value in a
  place in `PLACES`, `"under"` in a picture
  (`{"walk":[4,-3],"under":0}`), the fourth argument of `__dbg.walk`
  in a route (`__dbg.walk([4,-3],[4,2],undefined,0)`). Give routes
  both over and under.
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
  doorway as well as the near (`src/60-portal.js`). In the courtyard
  nothing is behind the wall. Once something is, a test with no far
  side takes whoever walks past behind it.
- A watcher (someone who has not signed in) is not shown people as
  they are. The server gives each person a number for a name and a
  colour picked at random, and picks again whenever that person joins
  in afresh, which changing their name or colour does. So check how
  visitors look to each other from two browsers that have both joined
  in. From a signed-out window the colours look wrong, and are meant
  to.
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
- A static file's name must be right to the letter, capitals included.
  `Sign.PNG` is not `sign.png` on the machines sites are served from,
  whatever the machine it was made on says. A file or folder whose
  name starts with a dot is never served.
- A picture's colours come out wrong unless the texture is marked as
  holding screen colours (`texture.colorSpace = THREE.SRGBColorSpace`,
  which `picture()` does). A picture that is not lit, like the one in
  the doorway, goes on a `MeshBasicMaterial`.
- three.js is loaded from a CDN at the version in `src/page.html`'s
  import map. Keep it the same as `three` in `package.json`: the tests
  serve it from `node_modules`.
- A heading of 0 looks north, along -Z, and positive turns left (west).
  The page's own angles are radians; `PLACES`, `place.json` and the
  protocol use degrees.
- The server does not know where the walls are. Only this page keeps
  people out of them.
