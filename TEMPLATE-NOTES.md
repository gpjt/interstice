# Notes for the template's owner

Feedback on `gpjt/wwwad-site-template` from one whole use of it: a
site built from a copy, changed through several rounds of the owner's
comments, and put on a machine of the owner's. It is for whoever
keeps the template. Nothing here is an instruction for this site, and
all of it is optional.

- **Written by:** the coding agent that did the work (Claude Code),
  on 18 December 2026, from the record of the session. Nobody kept
  notes as the work went, so the early part is reconstructed: see the
  first item. What came after that day's deployment (the sound, and
  the portal picture) was added as it was met.
- **What was built:** the Interstice, a hub that links other sites. It
  kept the template's page, tests, build and deploy files, and
  `wwwad-walk` unchanged. It replaced the scene, the shape builders
  and the way everything is drawn.
- **Built on:** the template as it stood on 17 December 2026 (the
  first commit of this repository), with `wwwad-core` at `d974173` and
  `wwwad-walk` at `1c58093`.
- **Left out on purpose:** anything that was true only of the owner's
  own machines, addresses and other sites.

**Answered.** The keeper of the template and the shared code read
these notes as they stood at this repository's commit `fe79944`, and
replied on 18 December 2026: most of the suggestions are built
(`wwwad-core` `73d34c3`, `wwwad-walk` `787e097`, the template
`e14d349`, whose `CHANGES.md` lists them), and four limits in section
5 were decided by the owner and are not to be built. This site took
the new shared code the same day. The notes below are left as they
were sent, with one correction marked where it applies. Anything met
after that reply goes in section 7, at the end, so that what is new
can be told from what has been answered.

Each item says what happened, what it rests on, and one thing that
would have prevented it. The items are in rough order of what they
cost, within each section.

## 1. Things that went wrong

### Nobody was keeping these notes

The owner asked late in the work whether notes for the template were
being kept. They were not: nothing in the template says to. An earlier
request of his, "add something to the template notes", I took to mean
this site's `AGENTS.md`, because that was the only notes file there
was.

*Suggestion (the owner's, 18 December 2026):* the template's
`AGENTS.md` should ask for both halves, so that every site made from
the template sends something back:

- **Keep the notes from the start.** Ship an empty `TEMPLATE-NOTES.md`
  with the template, and a rule: when something in the template is
  wrong, misleading or missing, write it there at the time, apart
  from what is written in `AGENTS.md` for this site's next agent. Say
  that the file is for the template's owner, so that nobody mistakes
  it for instructions, and that it leaves out what is true only of
  the site owner's own machines.
- **Once the site is deployed, ask the owner to send them.** A rule
  under "Helping the owner put the site on the web": when the site is
  up and checked, tell the owner that the notes exist, what is in
  them, and ask them to share the file with the template's owner. Say
  where to send it (an issue on the template's repository, say), since
  a site's owner will not know. The agent asks; the owner decides and
  sends. Deployment is the right moment: it is the end of one whole
  use, and the deploy guide is where most of the gaps here were.

### A spot with two floors means the upper one, and that was found late

A place, a picture or a route that gives no height is put on the
highest floor at that spot. `AGENTS.md` says so, clearly. It still
went wrong three times, each time when a floor was added *above*
something that already existed and had been right until then:

- A named place moved up a storey when a bridge was built over it.
- Five portal arrival places landed on the gallery above their
  portals. Only `npm run test:presence` noticed ("place.json lists the
  same arrival points as the page has places"), which is among the
  slowest tests and was run late.
- Three walking routes failed after a staircase was built over their
  starting points. Their recorded results were right; their starting
  points had changed meaning.

*Suggestions:*

- Run the check of places against `place.json` somewhere quick as
  well: `npm run check`, or `test:page`. Today it is in `presence.cjs`
  and `portal.cjs` only.
- Have the walking routes' tool say which floor it chose when a spot
  has more than one and no height was given, or warn.
- In `AGENTS.md`, add to the existing note that adding a floor over
  something changes every place, route and picture beneath it that
  gave no height.

### The owner's reference pictures had not arrived, and I built anyway

The brief said a mood board "will be provided". It had not been. I
built the whole first version from the brief's words and mentioned the
missing pictures only in the final report. The owner was surprised.
The hatching then had to be rewritten once he had sent one.

*Suggestion:* a rule in `AGENTS.md`: if the owner's brief promises
something that has not arrived (pictures, a list, a file), say so
before starting, and say what will be assumed meanwhile.

### The first commit went to a new branch

`AGENTS.md` says "Commit or push only when the owner asks" and nothing
about where. My own harness's default, on the default branch, is to
make a branch first, so I did. The owner wanted everything on `main`.

*Suggestion:* say it in the template's `AGENTS.md` either way: which
branch commits go to, or "ask before the first commit". (wwwad-core's
own notes already say "Commit directly to `main`"; the template's do
not.)

### Renaming the site left the template's words behind

`README.md` lists where the template's name is. I followed it and
still left a line in `AGENTS.md` describing the template's picture
(`static/pictures/amagasa-street.jpg`) long after the file had gone.
It was found by chance, during deployment.

The list is short of what there is. In the template as copied,
`courtyard` appears 80 times in 17 files. Not in the list: `AGENTS.md`,
`README.md` itself, `docs/PYTHONANYWHERE.md`, the `aria-label` of the
canvas in `src/page.html`, the comment at the top of each `src/` file,
and the route names in `test/walk.json`. The example picture's name is
in seven files (`AGENTS.md`, `README.md`, three in `docs/`, two in
`src/`), and none of those is in the list as a place to look.

*Suggestions:*

- A script (`npm run rename -- interstice "The Interstice"`) that
  changes every mention and the service file's name, and prints what
  it could not change.
- Or a check that fails while the template's own name, or the name of
  a file that `static/` no longer holds, is still in the repository.

### A picture of another site had its start-up log across it

The pictures in this site's portals were taken from the other sites
with the picture tool. One site's start-up log (the lines shown while
the place is made) was still fading out when its frame was drawn, and
the picture went into the portal with pale text across its top
corner. I had hidden the log for one site, where it was plain on a
black screen, and not for this one, where it was faint over the
scene; I looked at the picture small and missed it. The owner found
it on the deployed site.

*Suggestion:* let the picture tool hide the log (and whatever else is
laid over the scene) whenever `"ui":0` is asked, or say in the
template's notes on pictures that a frame can be drawn before the log
has gone, with the line that hides it.

*Correction, from the keeper's reply:* `"ui":0` had nothing to do with
it. The template's own page stops its log fading under test; the
owner's older sites do not, and their pages fade the log out and the
view in, so a picture taken at once caught both part-way. The fix is
in the shared picture tool, which now runs every CSS transition to
its end before a picture (`wwwad-core` from `73d34c3`).

### Sound was mixed on one device and wrong on the others

The template has no sound and says nothing about adding any, beyond
keeping sound files beside the page. This site makes all of its
sound in the page. I cannot hear, so every level was a guess checked
by the owner, and it took about ten rounds:

- Levels he found right on a desktop were wrong on a phone's
  speaker, and the other way about. A small speaker is loud in the
  middle and gives almost nothing low, so a hiss was too loud there
  and a low rumble was not there at all. The two now have a mix
  each.
- Headphones showed what no speaker had: a low tone under one sound
  that he had never heard, and then heard as a boom.
- Two sounds played together were taken for one. He approved a mix,
  one of the two was removed, and the other turned out to have been
  inaudible all along.
- Sounds I had added were so quiet that he thought they had not been
  written yet.

*Suggestions,* for a paragraph on sound in the template's
`AGENTS.md`:

- Say that the agent cannot hear it and must say so, and that the
  owner's ears are the only test of whether it is any good.
- Before calling any sound done, ask the owner to listen on a
  phone's own speaker, on a desktop, and through headphones, and to
  say what they hear of each sound by name, the ones they cannot
  hear included.
- Change one sound at a time, and show the owner the change as a
  table of before and after. That is what ended the rounds here.
- Say that a browser plays nothing before the visitor's first key or
  touch, and that under test there should be no sound unless the
  test asks.

### Footsteps were timed by the nod of the head

`wwwad-walk` keeps a number, `P.bob`, that drives the small rise and
fall of the view as the visitor walks. I took it for a count of
strides and played a footstep each time it passed a whole number. It
passes about two to the metre, so walking gave five steps a second
and running ten. The owner called the result comical. Nothing
documents `P.bob`; I had read its name and not the line that uses it.

*Suggestion:* a line on `P.bob` in `wwwad-walk`'s notes (what it is,
and that it is not a stride), or a count of metres walked that a site
can use for anything that should keep time with the feet.

## 2. Things that were misleading

### `look` in a picture is a point, not a direction

`AGENTS.md` says "`pos` and `look` put a free camera anywhere", and
its example is `"pos":[0,26,16],"look":[0,0,-1]`. `[0,0,-1]` reads as
"facing north". It is the point the camera looks at
(`camera.lookAt`, in `src/90-walk.js`). Several of my pictures were
aimed wrongly before I read the code.

*Suggestion:* say "`look` is the point looked at", and use an example
that cannot be read as a direction, such as `"look":[0,2,-12]`.

### `RECORD=1` records every route, not the new ones

`RECORD=1 npm run test:walk` rewrites the expectation of every route
in the file (`shot.cjs`, where each result is stored). The rule beside
it is "never re-record a route's expected result just to make a
failure go away". The tool makes that rule easy to break without
meaning to: add two routes, record, and a third that had quietly
changed is recorded with them. I ran without `RECORD` first every
time, and wrote down where each new route should end before recording
it; nothing in the template says to.

*Suggestions:*

- A way to record only the routes that have no expectation yet
  (`RECORD=new`), and make that the one the notes recommend.
- Until then, say in `AGENTS.md`: run without `RECORD` first, and
  record only when every existing route passes.

### The deploy guide is written for one way of serving the pictures

The guide and `deploy/nginx.conf` have the site's own server send the
files in `static/`. That is the right default, but it reads as the
only way, and the first I learned of the other was the owner asking
for it part-way through. The choice changes the settings file and the
web server's file, so it has to be made before the first command.

The owner then gave this as a rule, which the template should carry:
**an agent helping with a deployment asks who is to serve the static
files.** On PythonAnywhere the site's own server must. Anywhere else
it is the owner's decision; the agent asks what stands in front of the
site, and guides them if they do not know.

*What I did here, which may be worth copying:* the paragraph "Ask who
is to serve the static files" in this repository's `AGENTS.md`, and
the section "The pictures, and other files beside the page" in its
`docs/DEPLOY.md`, which describes both ways and what each check
prints. wwwad-core's `docs/STATIC.md` already has the facts; what was
missing was the question.

## 3. Things missing from the deploy guide

All of these were met while adding the site to a machine that already
ran several sites of this kind, with another web server in front
providing `https`. The guide's steps worked, in order, first time.
These are the gaps round them.

- **No way to look first.** The guide says what to do "if the machine
  already runs a World-wide WAD site" and gives no commands to find
  out what is there: which ports are taken, which names, whether a
  list of who may join in is shared, whether nginx or the site's
  server sends each site's static files, whether nginx listens on 80
  only. I wrote a block of commands that only read and print no
  secret; it is in this repository's `docs/DEPLOY.md` under "Is the
  machine already set up?".
- **A trap in looking.** The settings folder may be closed to ordinary
  users. Then `sudo grep ... /etc/wwwad/*.env` finds nothing, because
  the shell looks for the files before `sudo` runs. It needs
  `sudo sh -c '...'`. My first attempt failed this way.
- **A second site on the same Google client has to type the keys
  again.** wwwad-core's sign-in guide recommends one client for all of
  an owner's sites. Step 3 of the deploy guide still prompts for the
  ID and the secret. They can be copied from the other site's settings
  without being shown; the commands, and a check that prints the names
  of the settings and no values, are in this repository's
  `docs/DEPLOY.md`, step 3. They worked.
- **The address must be in the repository before the clone.** Step 5
  copies `deploy/nginx.conf` out of the clone, so the real name has to
  be committed and pushed before step 1. The guide says "change the
  address throughout" and `AGENTS.md` says "push first"; nothing joins
  the two. I caught it, narrowly. A line in step 1, or a check before
  step 5 (`grep server_name /opt/<site>/deploy/nginx.conf`), would do.
- **Step 1 does not say what it prints.** `AGENTS.md` tells the agent
  to "say what it should print" for every step, and the guide gives
  that for most steps, not for the clone, `npm ci`, the build and
  `uv sync`. I supplied it from what I had seen on my own machine.
- **"See yourself" from a second browser.** The guide's last checks
  say to open the site in a second browser and see yourself. If that
  browser has not signed in, it is a watcher and is shown random
  colours. The owner did exactly this and thought his colour was being
  ignored, having been caught by the same thing before. `AGENTS.md`
  explains it to agents; the guide's check is where the owner meets
  it. Add "signed in and joined in there too" to that step, in both
  guides.
- **`static.cjs check` names the outermost web server.** Its "sent by"
  line is the `Server` header, so where two web servers stand in
  front it names the outer one, which is not the one that read the
  file. The proof that nginx on the machine serves the files is that
  the site's own port answers 404 for one. Worth a sentence where the
  check is described.

## 4. Things that would make life easier

- **A port for one run.** The owner's first question on trying the
  site was how to use another port, because 8780 was taken. The
  `README` says to edit `package.json`. For one run I gave him the
  long form (`npm run build && node
  node_modules/wwwad-core/scripts/serve.cjs --port 8790`). A `PORT`
  that `npm run serve` reads, or that line in the `README`, would
  save the question.
- **The position readout is easy to forget.** The owner wanted to
  point me at a spot and could not remember `#position=on`. It is in
  the `README` and `AGENTS.md`. A place the owner sees while walking
  (the hint, or a key) would be better than a place he reads once.
- **Shapes that can be turned.** The template's steps rise to the
  north only. Anything with four sides, or stairs in another
  direction, means writing the shape again. I replaced the builders
  with ones that take a quarter-turn (`b.turn(q)` in
  `src/20-build.js`), which turns what is drawn, what is solid and
  what is a floor together. Something like it in the template would
  let a first design be more than one room.

## 5. Limits met, for wwwad-core's owner

These are not faults in the template. A design that went beyond one
room ran into them.

- **A hub needs a picture of every site it links, and there is no way
  to get one without that site's source.** I made each by building a
  copy of the other site and photographing it with its own tools.
  That works for one owner's sites and not for a stranger's. If sites
  are to link to each other freely, a site could publish a picture of
  itself at a known address, for portals elsewhere to show.
- **The same for arrival names.** A portal asks for a place on the
  other site by name. I read the names from the other sites'
  repositories. I do not know whether a site publishes them anywhere;
  if it does, the template's notes on portals should say where.
- **A place cannot say that it repeats.** The tower here repeats for
  ever. Going round vertically works only because the server measures
  moves along the ground. Sideways it cannot be done: the server
  would refuse the jump. And a visitor's name sits over one copy of
  their figure, not over the copy the reader can see.
- **Nothing in the tools measures sound, though it can be done.** The
  tests' browser runs sound: an audio context there is "running", and
  an analyser put on any part of the sound gives how loud it is and
  what pitch is strongest in it. That was enough to set levels
  between the owner's listenings, to compare one sound with another
  in decibels, and to test that a tune sings the notes written down
  for it (`soundListen` and `chantHeard` in this repository's
  `src/70-sound.js`, and `test/sound.json`). It says nothing about
  whether a sound is any good. Two things to know: with
  `manual: true` the page's frame loop does not run, so a spec that
  measures sound has to call the page's frame itself on a timer; and
  a measurement shorter than a sound's slowest swell gives the wrong
  peak, which I did once. A hook like `soundListen` in the shared
  code would save each site writing its own.
- **Nothing gives sites a common clock.** This site sings one phrase
  of a song every two minutes and wants everybody to hear the same
  one, so it takes the phrase from the visitor's own clock. That is
  as good as their clocks. If the server sent its time, things that
  happen for everybody at once could be exact.

## 6. What worked, and should be kept

- **Each guide's status paragraph** (tried, not tried). It let me tell
  the owner, before each step, which ones nobody had run.
- **The checks from the inside outwards** in "Checking it". Every one
  passed, so they were not needed to find a fault, but each said
  exactly which part it proved.
- **Secrets by hidden prompt, and checks that print no value.** The
  whole deployment was done without my seeing a key or an address
  from the list of who may join in.
- **`"noStatic": true`** and the two door specs. Seeing the place
  before its pictures arrive caught nothing here, and made it cheap
  to be sure.
- **The presence test's check of places against `place.json`.** It
  found a real mistake (above) that no other test did.
- **"Look at what you build."** Almost every fault in the scene was
  found in a picture, not in the code or a test.

## 7. Since the reply of 18 December 2026

(Both items below were given to the template's keeper on 22 December
2026, with the second set of notes on voice: section 5 of
`git show aecb748:TEMPLATE-VOICE-NOTES.md`. Anything newer goes
after them.)

### A test that listens must not set its timers in the turn that makes the sound

For the `AGENTS.md` section on sound. This site's test of the chant
sings twelve phrases at once on voices made for the test and reads the
pitch of each note at its moment. It began to fail about one run in
three, always the same way: the first note of four phrases was heard
as their second. Measured: those listenings came 0.5 to 1.7 seconds
after their moment, and the rest within a few milliseconds.

Making the voices and giving them their notes takes the tests' browser
the best part of a second, and the moments to listen at were reckoned
in that same turn, from `currentTime`, and set with `setTimeout`. What
fits the measurements, and is not proved, is that `currentTime` as the
page reads it does not move during one turn of script, so every timer
was late by however long the turn took.

What cured it (six runs of six afterwards): make everything first;
start the sound a second or two ahead, in a turn of its own; arrange
the listening in the turn after that; have each listener wait by the
sound's clock, checking again when its timer fires, not trusting one
`setTimeout`; and mark a reading that still came too late as late,
not as a wrong note. It showed first after the shared code was moved
to `73d34c3`, but the fault was in this site's test, and nothing says
the new code caused it.

### The picture tool cannot be a visitor who has asked for less motion

For `shot.cjs` in `wwwad-core`. This site leaves things out, or holds
them still, for a visitor whose device asks for less motion
(`prefers-reduced-motion`): a falling sheet, a turning sphere, what
moves in its portals. Nothing in a spec asks the tests' browser to be
such a visitor, so none of that could be pictured or tested. This
site added a switch of its own (`"cfg":{"reduced":true}`, read where
the page reads the media query), which tests the page's own flag and
not the query.

Playwright can set it for real: `reducedMotion: 'reduce'` among the
options to `newContext`. A word in the spec that passes it through
(`"reduced": true`, say) would let any site test this with no switch
in its page. Not tried here, since the tool is not this site's to
change.
