# The shared code and the template: what this site has taken

This is one of the guides that `AGENTS.md` points to: read it before
moving a pin or taking a change from the template. The rules in
`AGENTS.md` hold here too.

The page code for presence, chat and voice (`wwwad-core`) and for
walking (`wwwad-walk`) is shared with other sites, and pinned to a
commit in `package.json`. Nothing under `node_modules/` is this
site's to change. The template this site began as
(`gpjt/wwwad-site-template`) goes on changing too, and says how in
its `CHANGES.md`:
https://github.com/gpjt/wwwad-site-template/blob/main/CHANGES.md

**The newest entry there that this site has taken is "2 January
2027: the voice numbers are the owner's "Tuning", shown only at
`?sound=tune`"** (the template at `0912cbf`), with every entry below
it. Change this line when a later one is taken. The pins are
`wwwad-core` at `c8f8e23` and `wwwad-walk` at `6ef3ccb`.

## Taking a change

- **Read every entry above the one named here**, and not only the
  ones you were sent for: someone who asks for a change names its
  entries, and there may be others between. (On 2 January 2027 this
  site was sent for two and found a third, the cutting of
  `AGENTS.md`.) Entries already taken are sometimes added to: look
  at what the template's history changed in them.
- **Say what it is before doing much**, when it is more than a pin:
  the owner has asked for that before.
- To move a pin, `README.md`, "What is here", has the command; then
  `npm ci`, `uv sync --project node_modules/wwwad-core/server`, and
  `npm test`. The build refuses until `npm ci` has been run.
- **A commit that moves a pin changes `package.json`, so it is
  deployed whole, with a restart**, whatever the move was for
  (`AGENTS.md`, "Rules"; `docs/DEPLOY.md`, "Updating").
- **Read what the move changes in
  `node_modules/wwwad-core/docs/PRIVACY.md`**, and tell the owner of
  anything that alters what his privacy page says (`AGENTS.md`,
  "Rules").
- Add to the record below what the move brought, what was checked
  and what it rests on, and when it was deployed.
- What was wrong or unclear in the entry goes in `TEMPLATE-NOTES.md`
  ("Notes for the template's keeper", at the foot).

## What each move brought, oldest first

Where these say "here and at Hainmoor", that is what happened when
one agent kept both sites (`AGENTS.md`). What stands now of avatars
is in `docs/FIGURES.md`, and of what lies between two voices in
`docs/SOUND.md`.

- Since 22 December 2026 (`wwwad-walk` at `ebac33f`, by the
  template's entry "the view no longer takes hold of the mouse") a
  click on the view does not take hold of the mouse: it looks
  around only while a button is held, and the hint no longer says
  "(or click to hold the view)". The owner had only ever set the
  hold off by accident. The two calls that let the mouse go, on
  leaving by a portal and on opening the chat, are out of this
  site's code: nothing holds it.
- The same move of the pins brought `wwwad-core` at `97a417a`: a
  number in `SOUND_SETTINGS` that does not fit its range is named
  in a console warning, on which the voice test fails; and that
  test prints the tower's share of the owner's mix beside the
  voices'.
- Since 23 December 2026 `wwwad-core` is at `39b4d7e`, by the
  template's entry "a microphone turned off and on is heard
  again". Until then someone who turned their microphone off and
  on was not heard again by anyone who had heard them before, for
  up to some twenty-two minutes after they first turned it on: the
  count in each message of sound begins again when the microphone
  is opened again, and the listening page took that for a very
  long pause. The fix is one line of the shared voice code; what
  is sent and the server are as they were, and nothing of this
  site's own changed but the pin. No test here shows it (the voice
  test's one speaker presses the microphone once): it rests on
  core's own test of four people speaking, and on the owner's
  trying it with two devices on both deployed sites (28 December
  2026: "That all worked!"; `docs/DESIGN.md`, "To come back to").
  Core also notes that nothing holds down how loud
  several voices are together, and that nobody has yet heard
  whether that matters.
- Since 30 December 2026 `wwwad-core` is at `081245f` and
  `wwwad-walk` at `a6aa1fd`, by the template's `CHANGES.md` at
  its `b021204` (the owner asked for the move, "but leave avatars
  switched off"). What a visitor meets that is new: W, A, S and D
  walk and the four arrow keys look, as dragging does (until now
  the up and down arrows walked), and the hint, which is the
  walking library's, says so; the box for joining in has the tick
  "Show my position" and a "Cancel" button, as the You panel has,
  and the cursor goes to the name box only for someone who has
  given no name in this browser. `README.md` said the arrow keys
  walk, and was changed; nothing else of this site's own spoke of
  them. `npm test` passed whole on the new pins that day, and
  the pictures of the box for joining in, the You panel and the
  sound menu were looked at. On a phone the hint shows faintly
  through the box for joining in, now behind the name box; by the
  sizes it lay behind that box before the update too (worked out,
  not seen). **The server and the page go together** in this
  update: it is deployed whole, with a restart (`docs/DEPLOY.md`,
  "Updating"). The owner ran that on both sites on 30 December
  2026 ("Done!"); asked from outside the same day, the public
  page was the build of this repository's head (`203a982`) byte
  for byte. That shows the page; that the server was restarted
  rests on his word, since a server with avatars off says nothing
  new to a page. The owner then looked at both deployed sites
  himself: "the arrow key changes are confirmed, as are the
  changes to the Join dialog."
- Since later on 30 December 2026 `wwwad-core` is at `55b4e5f`
  and `wwwad-walk` at `59b59ac`, by the template's `CHANGES.md`
  at its `839a834` (the owner: "let's get everything including
  the eye fix"). Avatars are still off. What it brought:
  - **The view is from the figure's eyes.** Two people facing
    each other each seemed to the other to be looking at the
    ground: every view was from 1.68 m, while each visitor's
    figure is drawn a little larger or smaller than the next
    one's (`v.s`, `v.tall`). Now `EYES` in `src/80-visitors.js`
    (1.62 m: the eyes in the figure's shadowed face) is where the
    figure sees from at its middle size; `src/90-walk.js` begins
    the view there; and `worn`, where that file calls
    `wwwadVisitors`, puts it at `EYES * drawn.s * drawn.tall` each
    time the visitor comes in, as the shared code says their
    figure is drawn for everyone else. **Change `EYES` if the
    figure changes.** A visitor alone, or watching, sees from 6 cm
    lower than before. The visitor's own figure in the other
    copies of the tower is drawn at that size too, once they have
    joined in (`net.drawnAs`), and no longer always at the middle
    one. Checked with two visitors joined in, two metres apart on
    a level gallery floor, each looking level: each one's view was
    at the height the other's page draws their eyes (1.67 m and
    1.56 m above their feet), and in the two pictures the taller
    sees the other's face a little below the middle and the
    shorter a little above. No test of this site's checks it. Not
    seen by a person yet. The Cartographer is a bot, drawn at one
    size, and sees nothing: he is as he was.
  - **A change of name or colour no longer turns the microphone
    off** (the shared code's; nothing here).
  - **The site can be opened to everyone**: a list of those kept
    out in place of the list of those let in, so that anyone else
    with a Google account may join in. **Nothing opens by
    itself**: it is two settings on the machine, after this
    update is there, and the owner's choice (he means to open it
    for a blog post). `docs/DEPLOY.md`, "Opening the site to
    everyone", has the lines, how to keep someone out, and what
    it means: strangers can chat and speak, the list is all the
    moderation there is, and the server's log then holds
    strangers' addresses. **Those addresses are never to be
    pasted into a conversation with an agent**, as keys are not.
    Whoever is turned away is told "That Google account may not
    join in here, so you are still watching."
  `npm test` passed whole with all of this in. **The server and
  the page go together**: it is deployed whole, with a restart.
  **Deployed, and the site is open** (30 December 2026). The
  owner ran the update; asked from outside, the public page was
  the build of this repository's head (`a9e99c9`) byte for byte.
  He then ran the lines that open the site, here and at Hainmoor
  (the file of those kept out "already existed from the previous
  deployments", and is shared), and the log showed that "both
  sites were started correctly" once it was asked after a pause.
  He was asked to sign in with an account never on the list, and
  to stand two devices facing each other; his answer: "Tests
  passed OK." From now on strangers may be here, and **the
  server's log holds their addresses: nothing from it is pasted
  into a conversation**. What he found in trying it is in
  `docs/DESIGN.md`, "To come back to": a figure's head does not
  show which way up or down its visitor is looking.
- **A link to the privacy page ends the row of buttons** (31
  December 2026: `wwwad-core` at `0ff39b7`, by the template's
  `CHANGES.md` at its `80ed4d2`; `wwwad-walk` is as it was). The
  owner has a privacy page for all his World-wide WAD sites,
  https://wwwad.gpjt.dev/privacy.html, kept in a repository of
  its own that is not this one's to change. Its address is
  `privacy` where `src/80-visitors.js` calls `wwwadVisitors`; the
  shared code makes the link, "Privacy", last in the row at the
  foot of the page, for a watcher (beside "Sign in with Google")
  and for someone who has joined in (after Chat, the count of
  watchers and You). It opens in a tab of its own and the page it
  opens is not told where from. It takes its colours from the
  page's own (`--wwwad-panel`, `--wwwad-dim`), so nothing of it
  is coloured. With no address there is no link. Only the page's
  side of core changed: the server is as it was. Looked at on a
  phone's width, 390 and 360 px, both ways, with a second page
  watching so that the count showed: the row is one line and
  ends at 298 px. No test of this site's checks it; `npm test`
  passed whole with it in. **Deployed and checked by the owner**
  (31 December 2026, commit `1d5db4d`), here and at Hainmoor:
  "the privacy link is in the right place and goes to the right
  URL. Checked both signed in and as a watcher on both desktop
  and mobile."
  **That page says it lists everything the site keeps, logs,
  stores in a visitor's browser or sends to anyone** (read
  against this site and the shared code on 30 December 2026,
  twice, at the owner's asking). So a change here that alters
  any of that (a new host a file is fetched from, something more
  remembered in the browser, avatars turned on, a bot let in) is
  to be raised with the owner as a change to that page too; a
  move of the pins likewise, and
  `node_modules/wwwad-core/docs/PRIVACY.md` is core's own list
  to read against. Nothing in the place may say that anything is
  private that is not.
- Since 1 January 2027 `wwwad-core` is at `e7389ac` and
  `wwwad-walk` at `6ef3ccb`, by the template's `CHANGES.md` at its
  `42723fe` (its two newest entries, "1 January 2027" and "31
  December 2026, last": tours, `docs/SHOWING.md`). What
  the pins brought besides:
  - **The shot tool fails on an error in the page's console.**
    three.js says there that a shader would not compile, and then
    draws the scene without whatever wore it, so a picture with a
    hole in it was passing. Nothing of this site's failed on it:
    the only error its console has under test is the connection to
    a server that is not there, which the tool leaves out.
  - **A spec for the shot tool may give `"address"`**, what follows
    the page's name in the address it is opened at, and
    `{"reload": true}` among its expressions loads the page again.
    The tour's tests use both.
  - **A touch numbered below zero is a touch like any other** (the
    walking library's). An iPhone's numbers for touches are
    reported to be sometimes negative, and there a second thumb on
    one side took over from the first. `npm run test:page` checks
    it. Not tried on an iPhone here, and no longer waited for
    (the owner, 1 January 2027: "if and when someone with an
    iPhone uses it, hopefully they'll ping us if there is an
    issue").
  - In core and of no effect here while avatars are off: a figure
    of a visitor's own tips its head as its wearer looks up and
    down, and is shown level in the You panel's frame. The server
    is as it was, but for its checker of such files.
  Passed over on the way then: the template's entry "31 December
  2026: a figure's head tips with its visitor's view", which is
  the template's own figure and its own test. This site's figures
  tip their heads since later that day, in their own way ("Show
  where each visitor is looking", in `AGENTS.md`). **Nothing of all
  this changes what the site keeps, logs, stores in a browser or
  sends to anyone**: a tour makes no connection and remembers
  nothing, and the address is only rewritten in place.
  **Deployed and checked by the owner** (1 January 2027, commit
  `8315054`, the full update with a restart): "Deployed and
  checked". Asked from outside the same day, the public page was
  that build byte for byte. So a tour's link opens on the public
  site too, for anyone who has it. What he checked there was not
  said.
- Since later on 1 January 2027 `wwwad-core` is at `47b8c79`, by
  the template's entry "one site's browser tests at a time"
  (`wwwad-walk` is as it was). Only core's test tools and their
  guide differ: the first browser a test process starts waits for
  its turn on the machine (`AGENTS.md`, "Commands"). This site's agent
  had asked for it, after its tests met another site's. The page
  and the server are as they were, so **nothing needs deploying**:
  the page built on this pin was the public page byte for byte.
  `npm test` passed whole on it (exit 0), with no other site's
  tests running, so nothing here has yet been seen to wait.
- **2 January 2027: three entries of the template taken together**
  (`wwwad-core` at `c8f8e23`, by the template's `CHANGES.md` at its
  `0912cbf`; `wwwad-walk` is as it was). The owner sent the core
  agent's note, which named two; the third was found by reading
  down to the last one taken.
  - **"The voice numbers are the owner's 'Tuning', shown only at
    `?sound=tune`".** The sound menu's "Advanced" section, which
    everyone who had joined in could open, is "Tuning", shown only
    when the address ends `?sound=tune`, and no browser remembers
    its numbers (`docs/SOUND.md`, "Tuning"). This is what came of
    the sliders suggestion (`docs/SOUND.md` has that too). Only the
    page's side of core changed. None of this site's tests opened
    "Advanced", so none changed; the words changed in
    `src/85-voice.js` and the guides. **What a browser keeps is
    less than it was**: `localStorage['wwwad.sound']` no longer
    holds the voice numbers a visitor changed, and what was held is
    removed at the next visit (core's `docs/PRIVACY.md` says so).
    The owner was told, for his privacy page: "We're OK on the
    privacy page -- core and I have already checked that."
  - **"The build checks what it is built from".** `build.mjs` has
    the template's two blocks: it refuses, writing nothing, when
    `node_modules` does not hold the commits that `package.json`
    names, and it prints a `NOTE` when the server has no `.venv` to
    run from. With the blocks in and the pins as they were, the
    page was the same byte for byte; with the pin moved and nothing
    installed, it refused and named both commits. `docs/DEPLOY.md`,
    "Updating", has the template's new words and order (`uv sync`
    before the build). The fault the entry is about, `npm ci` run
    on a server with no `uv sync` after it, was not done here by
    any note of this site's. But on 1 January 2027 this site's
    agent gave the short update (a pull and a build) for a pull
    that touched `package.json` (`a7ee58a`, which moved the pin to
    `47b8c79` for a test tool, and `3f65c2c`), because the page
    came out the same either way. So the server's `node_modules`
    has held core at `e7389ac` while `package.json` named
    `47b8c79`: harmless then, and exactly what the build now
    refuses. No `npm ci` was run, so the server's `.venv` should be
    as it was (worked out, not seen). The rule is in `AGENTS.md`
    now.
  - **"`AGENTS.md` cut to a third, with guides beside it".** This
    site's file was 84,476 bytes, and one coding agent (Codex) loads
    only the first 32,768 of such a file: everything from the middle
    of the record of the pins on, the rules among it, would have
    been out of its reach. The agent that has kept this site loads
    the file whole, so nothing was built without it. The file is
    now the rules, the commands, "Showing the owner" in short and
    the layout; the rest is in guides under `docs/`, moved word for
    word but for the cross-references and what the other two
    entries changed: `SHOWING.md`, `TESTS.md`, `FILES.md`,
    `SOUND.md`, `PUBLISHING.md`, `BUILDING.md`, this file, and
    `FIGURES.md`, which is new words for what the rules and this
    record held about the figure. `agents-size.mjs` is part of
    `npm run check` and fails past the limit. Lifted into "Rules",
    as the template did: only the visitor turns their microphone
    on, tell no visitor that something is private when it is not,
    you cannot hear, and keep the file short; and of this site's
    own, the privacy page, and which update it is.
  Also read, in entries already taken: the tours' entries now say
  that a stop with no `t` starts nothing again when its name is
  pressed (the top of `src/70-tour.js` and `docs/SHOWING.md` have
  it), and that sound which goes by a clock a stop can set must be
  told that the clock jumped. Here the chant goes by the time of
  day and takes a new time up only when the phrase being sung is
  over, which nobody has listened to; neither tour here (`tower`,
  `gaze`) sets that clock.
  **What was run, and what it showed** (2 January 2027, headless
  Chromium, drawing in software). With the two blocks in `build.mjs`
  and the pin not yet moved, the page came out the same as before,
  byte for byte. With `package.json` moved and nothing installed,
  the build refused and named both commits. After `npm ci` and
  `uv sync`, `npm test` passed whole (exit 0), and `npm run check`
  passed with the size check in it, this site's `AGENTS.md` at
  about 25,700 bytes. The suite took 84 minutes and not nine: it
  waited 71 of them for four other sites' tests, 48 before its first
  turn,
  which is the first time the lock of `47b8c79` was seen to hold
  this site back ("Notes for the template's keeper", below). No
  shared test opens `?sound=tune`, so a script written for the day
  and not kept did: a visitor joined in at a phone's shape and
  another at a desktop's, against the tests' server. At the plain
  address the menu held the two sliders and "Reset the mix" and no
  "Tuning". At `?sound=tune` it held "Tuning" as well, open, with
  its eight controls, "Reset tuning" and "Copy settings as JSON",
  drawn in this page's own ink and scrolling inside itself where it
  is taller than the screen. "Reverb amount" moved there from 0.15
  to 0.6 was 0.15 again after a reload, and the browser kept only
  that the sound was on. No error or warning in either page. Looked
  at in pictures, all of it. **Not checked:** how any of it sounds.
  **Deployed by the owner the same day, as the whole update**
  (commit `16cf9d0`): the build there gave the size it gives here,
  with no refusal and no `NOTE`, so the server's `node_modules` and
  its `package.json` agree again. Asked from outside, the public
  page was this build byte for byte. The owner, signed in and
  joined in with the sound on, found all three as they should be:
  no "Advanced" and no "Tuning" at the plain address; "Tuning" at
  `?sound=tune`, open, with its controls; and a number moved there
  back at the site's own after a reload.

## Notes for the template's keeper

What `TEMPLATE-NOTES.md` and `TEMPLATE-VOICE-NOTES.md` are for is in
`AGENTS.md`. Each is taken out once it has been passed on. **There
is neither at present.**

The last `TEMPLATE-NOTES.md` was begun on 2 January 2027, with two
items from taking the three entries above: the tests' turn goes to
whoever asks first and not to whoever has waited longest (this
site's suite waited 71 minutes of 84), and no site's test pictures
"Tuning" in the site's own page. The owner passed the first on that
day, whole, in a message that named the file for the second ("core
has your message so you can clear down those notes"), so it was
taken out; it can be read with
`git show 59b715f:TEMPLATE-NOTES.md`. Neither had been answered
when this was written: look in the template's `CHANGES.md` for what
came of them.

The `TEMPLATE-NOTES.md` before that was begun on 1 January 2027 and held
what taking the tours into this site found (`docs/SHOWING.md`). The
owner passed it on that day and the template's keeper answered it:
its three notes on the steps are in the template's steps now
(the template's `347a637`), and the lock it asked for, so that two
sites' browser tests do not run at once, was built in the shared
tools (`wwwad-core` at `47b8c79`). So it was
taken out; it can be read with `git show bfa41ea:TEMPLATE-NOTES.md`.
The file before that had all been given to the template's keeper
(its first six sections on 18 December 2026, which were answered
that day, and the two later items on 22 December 2026, with the
second set of voice notes), and on 22 December 2026 the owner had it
taken out. That one can be read with
`git show 2b5c011:TEMPLATE-NOTES.md`, which is also the form to
follow: each item says what happened, what it rests on, and one thing
that would have prevented it. When there is something new and no
file, start the file afresh with the new entries only, and tell the
owner.

`TEMPLATE-VOICE-NOTES.md` is the same kind of thing, kept apart, for
what is found about voice chat and the sound controls. **There is no
such file at present.** Two sets have been given to the template's
keeper, both on 22 December 2026, and each was taken out afterwards
so that the next starts clean. The first, from adding voice here by
the template's steps, can be read with
`git show ff9fb00:TEMPLATE-VOICE-NOTES.md`; the second, from taking
the owner's mix into this site and into Hainmoor, with
`git show aecb748:TEMPLATE-VOICE-NOTES.md`. When there is something
more, start the file afresh with the new entries only, and tell the
owner.
