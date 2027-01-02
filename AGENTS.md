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
here.

**This site has an agent of its own, and Hainmoor is not that
agent's** (the owner, 1 January 2027). Until then one agent kept
this site and Hainmoor together, which is why these notes and
`docs/DESIGN.md` so often speak of the two at once ("here and at
Hainmoor"). On that day the owner gave each site its own: "From now
on you keep only the Interstice; the original session keeps
Hainmoor. Do not change anything in Hainmoor's repository, and read
it only when I ask." So:

- Hainmoor is another site, as the Palazzo or Tallowwick is. Change
  nothing in its repository, and do not read it unless the owner
  asks in that conversation.
- Where these notes say a thing was done or tried "here and at
  Hainmoor", that is what happened then. It says nothing of Hainmoor
  since, and nothing there is this site's agent's to check.
- If a note here still sends you to a file of Hainmoor's for
  something you need, ask the owner for it.
- Two things that were on this site's list ("To come back to" in
  `docs/DESIGN.md`) were Hainmoor's as well, and both have left it:
  the head that shows the gaze was built here on 1 January 2027,
  and the sliders suggestion the owner took up with core's agent
  himself on 2 January 2027. If something shared between the two
  sites comes up again, ask the owner whether it is being done at
  Hainmoor too, so that the two do not go different ways by
  accident.
- The picture in Hainmoor's portal was taken from its scene
  (`docs/DESIGN.md`, "The portal pictures"). To take it again is to
  ask the owner first, as for any other site's.

`TEMPLATE-NOTES.md` is something else: feedback for whoever keeps the
template this site began as, and not instructions for this site. If
you find something in the template's part of this site (the guides,
the tests, the shared tools) that is wrong, misleading or missing, add
it there as you meet it, leaving out what is true only of the owner's
own machines. After a deployment, or any other whole piece of work
that added to it, tell the owner what is new in it and ask them to
share it with the template's owner. **There is no such file at
present.** The last was begun on 1 January 2027 and held what taking
the tours into this site found ("Showing the owner", below). The
owner passed it on that day and the template's keeper answered it:
its three notes on the steps are in the template's steps now
(the template's `347a637`), and the lock it asked for, so that two
sites' browser tests do not run at once, was built in the shared
tools (`wwwad-core` at `47b8c79`; "Commands", below). So it was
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
  - **Avatars (figures of a visitor's own, from a file) are in the
    shared code and are off here**: `place.json` has no `"avatars"`
    line, `build.mjs` does not list `wwwad-avatar.js`, and there is
    no `test:avatar`. Read in core's own tests: a server whose place
    does not take them says nothing of them and refuses a file. To
    turn them on is the owner's decision and a piece of work (the
    template's entries from 28 December 2026 on, and
    `node_modules/wwwad-core/docs/AVATARS.md`): how a figure in
    colours of its owner's choosing is drawn in a place where
    nothing is coloured would be a design question. It is also what
    the Cartographer's figure waits on (`docs/DESIGN.md`, "To come
    back to").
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
    December 2026, last": tours, "Showing the owner", below). What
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
    where each visitor is looking", under "Rules"). **Nothing of all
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
    its turn on the machine ("Commands", below). This site's agent
    had asked for it, after its tests met another site's. The page
    and the server are as they were, so **nothing needs deploying**:
    the page built on this pin was the public page byte for byte.
    `npm test` passed whole on it (exit 0), with no other site's
    tests running, so nothing here has yet been seen to wait.
  - Also in core since 26 December 2026 and not used here: a site
    may tell the voice code what lies between two people
    (`between`; `node_modules/wwwad-core/docs/VOICE.md`, "What lies
    between two people"), so that a wall or a floor makes a voice
    quieter or duller. Here a voice carries 24 m and the storeys are
    7 m apart, so people on different floors hear each other as if
    no floor lay between. Told of it on 30 December 2026, the
    owner decided against it here for now: "I think that the
    Interstice is open enough that sound has many possible routes
    and so should not use it. But we can revisit"
    (`docs/DESIGN.md`, "To come back to"). Do not build it unless
    he asks. If he does: the numbers are his by ear, and a voice
    made quieter is not made private: never say or suggest that it
    is.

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
  or down, to 34 degrees either way (`headAt`, `NECK` and
  `NECK_MOST` in `src/80-visitors.js`); the owner chose the cowl
  over a round head because it shows from the side and from behind
  as well, and it shows which way a figure faces. Keep both true if
  the figure changes: a head with a front, that tips. `EYES` there
  is the middle of the cowl's opening, and the view is from it: two
  people who stand close and centre each other on their screens each
  look straight down the other's hood, which the owner found "a good
  proxy for eye contact" on the deployed site (1 January 2027,
  commit `3f65c2c`: "Deployed and confirmed working. Movement is
  smooth and natural").
  `npm run test:gaze` checks that a page is told and that the head
  tips as far; it cannot say how it looks, and `?tour=gaze` after
  the address is the view to judge that from. The Cartographer is a
  bot's figure and does not tip.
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
  keys. Nor does the list of people allowed to join in, or of those
  kept out, or any address from the server's log. They live in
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
- **A site should not know about bots at all** (the owner, December
  2026): it is to be self-contained. This one still does: any bot is
  drawn as the Cartographer (`src/80-visitors.js`). That drawing stays
  for now and is to be moved out of the site later, once each visitor,
  and so each bot, can bring an avatar of its own, which is work to be
  done in the shared code first. Until then, add nothing more here
  that is for a bot or depends on a visitor being one.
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
- **If the owner's brief promises something that has not arrived**
  (pictures to work from, a list of places, a file), say so before you
  start, and say what you will assume meanwhile. Do not build a whole
  first version on a guess and mention it at the end.
- **Every command the owner must run goes in a command block**, in
  notes and in messages, not only in a sentence.
- Say what a claim rests on: read in the code, shown by a test, seen in
  a picture, or only likely.
- Commit or push only when the owner asks.
- **Everything is kept on `main`.** Commit there and push there. Do
  not make a branch unless the owner asks for one.

## Commands

```
npm install
npx playwright install chromium     # once, for the tests' browser
npm run serve                       # the site at http://localhost:8780/ (needs `uv`)
npm test                            # everything; about nine minutes
```

One part at a time:

```
npm run check            # build, and check the script parses
npm run test:page        # the page as published, by keyboard, mouse and touch, alone
npm run test:walk        # the walking routes in test/walk.json
npm run test:pictures    # the pictures in the portals: there when their files come, moving, still for a visitor who has asked for less motion, and the place all right when they do not come
npm run test:sound       # every sound is made without falling over, the chant sings the notes it should, and the sphere's rings keep its time
npm run test:papers      # what the Cartographer's papers say on a given day and the day after, that the loose sheet falls clear, and that the directory's plan has every portal on it, where the portal is
npm run test:presence    # two browsers and the real server: seeing each other, chat
npm run test:portal      # this site's side of its portals
npm run test:voice       # two browsers and the real server: the loudspeaker works the tower's own sound, and a voice gets from one to the other, from the correct side
npm run test:gaze        # two browsers and the real server: one looks up and down, and the other's page tips the figure's cowl as far
npm run test:tour        # the tour's bar and its stops, at a desktop's shape and a phone's; change its two specs in test/ when the tours change
```

Run browser tests one at a time. Several at once, drawing without a
graphics card, make each other time out. Another site's tests on the
same machine count too, and you may not know of them: since 1
January 2027 the shared tools wait for each other by themselves. A
test that finds another running prints whose it is waiting for (by
the name of that site's folder) and goes on when that one ends, so a
suite can take longer than it does alone. Between the commands of
one `npm test` another site's command may take its turn.
`tools/amagasa-picture.cjs` starts a browser of its own and takes no
turn: it draws one flat picture in a few seconds, by hand.

A new walking route goes into `test/walk.json` as a line with no
expectation: a string holding the expression, like the `js` of the
routes already there. Say where it should end, then record it and
compare:

```
RECORD=new npm run test:walk
```

That writes down where each new route ended, checks every route that
already had an expectation, and writes nothing if one of those fails.
`RECORD=all` is another thing altogether: it rewrites every
expectation in the file, a route that has quietly broken along with
the rest. Keep it for a change that was meant to move many routes, and
look at each one it changes (`git diff test/walk.json`). (`RECORD=1`
was the same thing and is now refused.)

Every one of these builds the page first, and so does `npm run shot`:
what is tested or pictured is what is in `src/` now. `npm run serve`
builds once, as it starts. After an edit, `npm run build` and a reload
in the browser show the change; the server need not be restarted.

Pictures, written to `shots/` (which is not committed):

```
npm run shot -- '{"w":1000,"h":640,"shots":[{"out":"shots/a.jpg","place":0},{"out":"shots/b.jpg","walk":[5.2,-15],"yaw":0,"under":0.4},{"out":"shots/c.jpg","walk":[-16,3],"yaw":270,"pitch":-20},{"out":"shots/out.jpg","ui":0,"pos":[0,9,-34],"look":[0,0,0]}]}'
```

`place` is an index into `PLACES`; `walk` puts the visitor at `[x, z]`
facing `yaw` degrees (0 north, 90 west, 180 south, 270 east); `pos` and
`look` put a free camera anywhere: `look` is the point it looks at,
not a direction. `"ui":0` leaves the buttons out. A shot may also
name a stop of a tour, give a time for the page's clock, or bring the
view nearer: the top of `src/70-tour.js` has those. The
same tool runs expressions in the page: see the top of
`node_modules/wwwad-core/test/tools/shot.cjs`.

**`walk` puts the visitor on the top gallery unless told otherwise**
(or on a long flight of steps, where one passes overhead), since that
is the highest floor there. For the middle storey give `"under":7.4`,
and for the lowest storey
(the Concourse, the bridges, the portals) give `"under":0.4`; the same
goes for `__dbg.walk` in a route (its fourth argument) and for a place
in `PLACES` (its sixth value).

The pictures above are drawn with as many copies of the tower as a
desktop draws. `"cfg":{"q":{"whole":12,"up":4,"out":1,"fog":120}}` in
the spec draws what a phone draws (`Q` in `src/00-setup.js` says what
the numbers are); the tests ask for fewer still, to be quick.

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
stands, the way it faces in radians, its size, and its colour. Add
`pitch` to one, in radians up from level, and its head tips; add
`bot:true` and it is drawn as the Cartographer. A stop of a tour can
draw such figures too (`figures`, at the top of `src/70-tour.js`),
which is how the owner is shown them. Every figure
is drawn white whatever its colour (the owner, December 2026): the
colour shows on the name over a visitor's head, which only a server
puts there, so it is not in such a picture.

To find the numbers for a spot, walk there in `npm run serve` with
`#position=on` after the address (`http://localhost:8780/#position=on`).
A line at the top gives `x, y, z yaw degrees`.

## Showing the owner

The owner cannot review a place by reading what you say you built,
any more than you can by reading code. The way of working that has
served best, in the sites made from the template this one began as
(taken into this site on 1 January 2027, at the owner's asking):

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

The links are there to get the two of you standing in the same spot.
What is said there can go anywhere. An owner who starts on another
idea while looking at this one is doing what the views are for: go
with them, and do not hold them to the question you asked.

This is for whatever one visitor can see or hear. For sign-in,
putting the site on the web or a fix to a test, a test's result or a
plain account is the answer. For what visitors see and hear of each
other (whether two figures' eyes meet, how a voice carries), give the
owner a short script for two devices: what to do on each, in order,
and what should then be seen or heard.

**What is here for it.** A tour is a list in `src/70-tour.js` and a
view is a row of it, a stop; the top of that file says all that a
stop can hold. `?tour=tower.gallery` after the page's address opens
the page there, alone (no connection for presence, chat or voice),
with a bar at the foot: two arrows to the tour's other stops, the
stop's name (press it to come back to the view, from its start), and
a way out. The bar is in ink like the rest of the page, with no
accent: it is not part of the place, and the rule about colour
covers it all the same. A stop can also stand figures in the view
(`figures`): stand-ins that nobody else sees, for judging how
visitors look without a second device. **The tour called `gaze`**
is three of them looking up, level and down, from the front, the
side, behind and along a bridge: the views the owner chose the cowl
from, kept for the next change to the figure. **The tour called `tower` is two stops for
the tests** (`npm run test:tour`), where a visitor arrives and a view
from the middle storey. It is not a tour of the place, and the place
needs none: the owner asked whether every site was to have one "as
some kind of ritual", and the answer is no. Make a tour when there
is something to show, and take it out if the trial is dropped.

In the order you will come to them:

- **How the owner will look at work in progress** is settled first.
  Which network the machine is opened to is the owner's decision,
  **and the address is theirs: do not write it in the repository**,
  nor the machine's name. `README.md`, "Looking at work as it is
  made", has how the working copy is served to another device
  (`npm run serve -- --host` and an address). Before you send a
  first link, check that the server answers at it, with the page you
  have just built. If their device cannot reach this machine at all,
  send pictures (`npm run shot`) and say that a link would be better.
  **For this owner it is settled** (1 January 2027): the working
  copy is served on the site's usual port, or on another that is
  free if a working copy of another site has it (8790 was used when
  Tallowwick's had 8780: say which in the message, and never stop
  another agent's server), at this machine's address
  on his private network, as his other sites' working copies are,
  and he opens the links from his own devices ("Yes, that works
  well"). Find that address on the machine (it is the one the other
  sites' servers listen at); do not guess it, and do not write it
  down here. The server is one you start and so one you stop; see
  whether it is still running before sending a link in a later
  session.
- **One question at a time, and the smallest thing that settles it.**
  One lamp hung in one arch settles how a lamp looks in ink, and the
  galleries are then lit with a lamp that is known to be right.
  Forty lamps hung first are expensive to think again about. Small
  is not rough: the one lamp must be finished enough to judge what
  standing under it is like.
- **Decide where the owner will stand as you decide what to build.**
  Ask yourself from where the thing will be judged, and what must be
  in view together for that. It often changes what you build.
  Sometimes what is to be judged is going from one spot to another
  (up a flight, through a portal's arch, round the well to where the
  tower is seen to repeat), and no view from one spot shows it:
  start the owner where the movement starts, and say what to do.
- **Choose the views that help them judge it.** Every stop is there
  because it helps the owner judge something. Sometimes that is one
  stop; a walk through a new part of the place may be twelve. Do not
  make a tour because this file says to: a plaque moved a little is
  one link to a stop that is there already, and a sentence. **A
  place in the Places menu is where a visitor is put, and often no
  view of the thing**: choose each stop as a view, and look at its
  picture. (A corner of the top gallery that seemed a fine place to
  look down the well from was a pier filling the screen.) For a
  thing nobody can walk close to, and here that is most of what is
  across the well or in a copy of the tower, a stop can bring the
  view nearer (`zoom`). What is far off is drawn more plainly, and
  brought near it is still the plain drawing.
- **Nearly every stop here needs its floor** (`under`): with none, a
  visitor is put on the highest floor at that spot, which is the top
  gallery or a flight passing overhead. And it must be within the
  tower's one period: the page refuses to start with a stop above
  it, since the climb comes round.
- **Something that moves goes by one of two clocks here, and a stop
  can set either.** The pictures in the portals, and the ink's own
  slight drift, go by the page's own clock, which starts when the
  page opens: a stop's `t` puts it a second or two before the moment
  worth seeing, and the owner sees that at once, and again by
  pressing the stop's name. The loose sheet, the armillary sphere's
  rings and which phrase of the chant is sung go by the time of day,
  so that every visitor sees them together: a stop's `clock` puts
  this visitor's there (as `#clock=` after the address does when the
  page opens), and the sheet and the sphere are there at once. The
  chant takes it up only when the phrase being sung is over, and
  nobody has listened to that. The Cartographer's papers go by the
  date, which `#day=` in the link sets and a tour keeps. If you make
  something new that moves, have it go by one of these two, and see
  that all that depends on the moment agrees when it is played
  again.
- **Let the owner try a choice with their own hands.** Where the
  question is which of two looks better, or how much of something is
  right (a weight of line, a size, a speed), a switch or a slider on
  the page, for a while, answers it faster than rounds of pictures:
  the sliders in the sound menu do this for how loud voices and the
  tower are ("Voice", below). Show the number it is at, so that they
  can send it back to you. A setting in the address
  (`?tour=tower.gallery&rail=thin`) is kept from stop to stop, so
  two links can show the two ways. When the choice is made, write
  the number into the code and take the control out. (This page
  reads no such setting now: every trial switch it had was taken
  out in December 2026, each number left as built, and the last,
  `#chant=start`, on 1 January 2027.)
- **Look at every stop yourself before you send it**, as the owner
  will see it: with the bar, and at a phone's shape as well as a
  desktop's.

  ```
  npm run shot -- '{"w":390,"h":780,"touch":true,"mobile":true,"address":"?tour=tower","shots":[{"out":"shots/try.jpg","tour":"tower.gallery"}]}'
  ```

  See that the thing is in the view at all, and not under the bar: a
  good view of the Concourse is the wrong link if a flight of steps
  stands between it and what you changed. Run the tests that bear on
  the change too (`npm run test:walk` after a change to what is
  solid). The owner should not be the first to find that a trial is
  broken. And say what you could not judge: a still picture does not
  show movement, and nothing here can hear.
- **Send the links, and say what you make of it.** The owner has a
  collaborator who has looked, and not only a builder. Say what
  changed and what did not, give each link whole with what to look
  for, and say what you think. If a choice is left, or you are
  unsure of something, say what. Like this (the address and the
  tour are made up):

  > The mist in Hainmoor's portal now crosses in twelve seconds,
  > where it took twenty. Nothing else has changed.
  >
  > http://192.0.2.10:8780/?tour=mist.close
  > The portal from just inside the east gallery. Press the name to
  > see the bank come in from the left again.
  >
  > http://192.0.2.10:8780/?tour=mist.concourse
  > The same from the Concourse, which is about how far off most
  > visitors will first see it, and where it is washed paler.
  >
  > Close to, I think twelve reads as weather and not as a loop.
  > From the Concourse I am less sure that it can be seen to move at
  > all. I have only seen stills, a second apart: does it move
  > enough for you from there?

  Do not find a doubt to fill the space. Sometimes the whole message
  is one link and "I think we have it." For a long tour, send the
  link to its start and perhaps two stops worth going straight to.
- **When the owner says something is wrong, keep everything that was
  right**: what they had agreed to, and the stop and the moment they
  looked from, so that they compare like with like. If they tell you
  where they stood when they saw a fault (`#position=on` after the
  address shows it), make that the first stop of what you send back.
- **Afterwards**, keep the tours that show something the owner
  agreed to, and say in `docs/DESIGN.md`, with the thing itself,
  which link shows it (`?tour=tower.gallery`). Take out those of
  trials that were dropped, and change `test/tour.json` and
  `test/tour-phone.json` if the stops they name have gone. **A tour
  on the published site can be opened by anyone who has its
  address**: it shows them the place alone, which they could see
  anyway, and nothing more.

## Pictures, models and sounds

The page is one file, and what would make it heavy is kept out of it:
a picture, a model or a sound is an ordinary file beside the page,
which the page asks for once it has started. This site has eight: a
picture for each of its six portals, of the place it leads to, and
what comes through two of them, music at one and voices on a radio
at another. The whole account
is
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
  without it first, and leave it all right like that: a portal is a
  sheet of moving colour until its picture comes. Whatever loads a file must
  add a promise to `arriving` (as `picture` does) that settles when the
  file has come or been given up, and must not let a failure go
  uncaught.
- **Opened straight from disk, the page gets none of them.**
  `dist/index.html` opened as a file, with no web server, starts and
  can be walked, and the portals stay sheets of colour: a browser will
  not let a page opened from disk read other files into its scene
  (seen in Chromium). To see a file in its place, serve the site:
  `npm run serve`.
- **The tests.** A file that the page asks for and does not get fails
  `npm test`, so a name typed wrongly is found there. The tests also
  hold every file back, and the place must still start
  (`npm run test:page`). `test/door.json` and `test/door-without.json`
  are the two specs to copy for something new: each asserts what the
  page reports and takes pictures, the second with `"noStatic": true`.
  (`test/door-still.json` is the first again as a visitor who has
  asked for less motion sees it: `"cfg":{"reduced":true}`.)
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
- **What is already there.** Six pictures in `static/pictures/`, one
  for each portal, named for its site (`palazzo.jpg` and so on). Each
  was made from that site's own scene, but for Amagasa Street's,
  which is painted by `tools/amagasa-picture.cjs`; `docs/DESIGN.md`
  says how ("The portal pictures"). A picture of someone else's place is
  theirs: ask before using one. And two sounds, in `static/sounds/`:
  `tallowwick.mp3`, fifteen seconds of a lute, which that site's owner
  gave for its portal (`MUSIC` in `src/70-sound.js`, which is the
  pattern for another: the file is fetched as the page starts, read
  when the sound starts, and the portal is silent without it); and
  `vaporum.mp3`, three minutes of people talking by radio, copied
  from that site, which is the pattern for a large one: marked
  `late`, it is fetched only when a visitor first turns the sound
  on, so it is not among the files `__dbg.loaded()` counts.
- **A new folder needs a block in the web server's file too**, where
  a web server and not the site's own serves the files, as on this
  site's machine: `deploy/nginx.conf` has one for each folder, and
  the owner must copy that file to the machine and reload nginx
  (`docs/DEPLOY.md`, "The pictures, and other files beside the page").
  Until then the page gets a 404 for the new folder's files and goes
  without them. A new file in a folder that is already there needs
  nothing but the pull.

## Voice

People who have joined in can talk: each hears the others nearby,
quieter with distance and from the side they are on. It is
`wwwad-core`'s shared code, and
`node_modules/wwwad-core/docs/VOICE.md` is its guide: read "The page's
side" before changing anything here. What this site holds of it:

- `place.json`: `"voice": {"radius": 24}` turns it on, and says how
  many metres a voice carries. Take the entry out and there is no
  voice: the microphone is then not shown, and the loudspeaker stays,
  for the tower's own sound. The guide lists the other settings and
  what voice costs the server in traffic.
- `src/85-voice.js`: tells the shared code about this place. Where
  the visitor is, where the others are, which way is the visitor's
  right, the tower's own sound (`playSound` in `src/70-sound.js`), and
  the owner's numbers for how voices sound here and how loud they are
  (`SOUND_SETTINGS`, at its top).
- `src/page.html`: two empty elements, `#sound` in the row of buttons
  and `#soundBox` under it, which the shared code fills; and the
  rules that keep the controls in ink (below).
- `build.mjs`: lists `wwwad-icons.js`, `wwwad-voice.js` and
  `wwwad-sound.js`, in that order.
- `test/site.cjs`: `voice`, where the test's two visitors stand, and
  how the test asks what the tower's own sound is doing.

**Rules for voice.** These are about people's microphones, so they are
not the owner's to waive lightly: raise it with them if a change would
touch one.

- **Only the visitor turns their microphone on, by pressing its
  button, in this visit.** Never from a setting remembered from last
  time, never from anything in a link, never from your own code. The
  shared code keeps to this; do not write anything that presses the
  button for them or calls `soundControls.microphone(true)` or
  `voice.speak(true)` unasked.
- **Nothing a microphone picks up is kept, logged or sent anywhere
  but to the people nearby.** Do not add code that records, measures
  or forwards it. (`soundListen` in `src/70-sound.js` measures the
  tower's own sound, which is another thing: voices are played by the
  shared code, apart from it, and nothing here can reach them.)
- **Do not change how the buttons and the menu behave**, and do not
  patch the shared files. If something about them seems wrong, tell
  the owner, and note it in `TEMPLATE-VOICE-NOTES.md`.
- **Do not turn the tower's sound down when someone speaks** (the
  owner, 22 December 2026). A place keeps its own loudness, and where
  it is loud people come close together to talk, as they would there.

**What is yours to change:**

- The radius, in `place.json`. A visitor hears a voice at full within
  a metre and a half, fading evenly to nothing at the radius. The
  distance is a straight line and knows nothing of walls or floors,
  and here that matters. It is twenty-four metres (the owner, 22
  December 2026; it was the template's twelve for an hour), which
  from the middle of the Concourse reaches the whole of that storey,
  and from a gallery reaches the Concourse and not the gallery
  opposite, thirty-two metres off. The storeys are seven metres
  apart, so someone straight overhead is heard at three quarters of
  full, and someone two storeys off at under half. It knows nothing
  of the tower coming round, either (below). Tell the owner what a
  new radius would join and what it would part before changing it.
  The server sends a listener the four nearest voices and no more
  (`"voices"` in the same entry of `place.json`).
- How voices sound here, and how loud they and the tower's own sound
  are for a visitor who has touched nothing: `SOUND_SETTINGS` at the
  top of `src/85-voice.js`. **You cannot hear it, so these numbers
  are the owner's.** He moves the sliders in the sound menu while
  someone talks to him (the two at the top for how loud voices and
  the tower are, the ones under "Advanced" for the echo), presses
  "Copy settings as JSON", and gives you what it copied. You put it
  into `SOUND_SETTINGS` whole, as it came, in place of what is
  there: the file gives it to both pieces of shared code (`tune` for
  the voice code, `mix` for the controls), and each takes its own
  numbers from it. Then ask him to press "Reset the mix" and "Reset
  advanced" in his own browser, which still remembers his sliders:
  until he does he hears the mix twice over, his sliders on top of
  the site's. Do not choose these numbers yourself and call them
  good. The ones there are his, from the deployed site with someone
  talking to him (22 December 2026): the tower as it is made, and
  voices at 65% of full, because this is a quiet place. Both sliders
  in the menu read 100% at that mix, and "Copy settings as JSON"
  gives what is being heard, of full, so what he copies next time
  replaces what is there and nothing has to be multiplied.
- How loud the tower's own sound is as it is made: `SOUND_OUT` in
  `src/70-sound.js`, which is the owner's by ear as well, as `MIX`
  there is. **Do not change it to make the tower sit differently
  beside voices**: that is what the mix above is for. (For a day it
  was done so, 0.7 / 0.65, because the shared code then gave a site
  no way to say how loud voices were. The owner reported that as a
  fault, it was mended the same day, 22 December 2026, in
  `wwwad-core` at `2d7a06a`, and `SOUND_OUT` went back to 0.7.)
- Where the notice and the menu sit: rules for `#soundBox` in
  `src/page.html`.
- Whether the site has voice at all (above).

**The controls are in ink, like the rest of the page's buttons.** The
shared code would draw a loudspeaker or a microphone that is on, and
the names beside the sliders, in the page's accent colour. Here they
are given the paper's colour instead (`--wwwad-accent` on `#tools`
and `#soundBox`, in `src/page.html`), because nothing of this place
is coloured: a button that is on has a rim as bright as its picture,
and one that is off has a line through its picture and a faint rim.
The rule about colour, above, covers these too. On a narrow screen
the notice and the menu open below the plaque, which has dropped to
where they would otherwise be (`#soundBox`, in the same file).

**The buttons at the top are pictures.** The sound controls draw
theirs. Places and Full screen are this page's own buttons, written
in `src/page.html` as buttons of words, and `src/90-walk.js` gives
each its picture with `wwwadIcon` (from `wwwad-core`'s
`wwwad-icons.js`; its top lists the pictures there are). The words
become the button's name for a screen reader. A button of your own in
that row wants a picture too, or it will look odd beside the rest: if
none of the pictures fits, tell the owner, and keep words for now.
Code that changes what such a button says must set its `aria-label`,
not its text, or the picture is wiped. For someone who has joined in
the row is five buttons, about 235 px wide: on a narrow phone the
plaque at the top left moves down out of its way (the rule for
`#mark` in `src/page.html`); `shots/voice_phone.jpg` shows the row at
its widest.

**The tower's own sound is worked by the same loudspeaker.** There is
no Sound button of this site's own any more. The shared controls call
`playSound(play, level)` in `src/70-sound.js`, over and over with the
same values, and first with `play` true at a press or a key. Three
things follow, which are the shared controls' and not to be worked
round here: someone who has never been to the site finds the sound
off; their choice is remembered by their browser (in
`localStorage['wwwad.sound']`, which is the shared code's to write);
and for someone who left it on, it starts at their first press or key
on a later visit.

**Testing it, and what the test cannot tell you.** `npm run
test:voice` starts the real server and two browsers, one with a sound
file for a microphone. It shows that the loudspeaker and the slider
work the tower's own sound, that a voice gets from one page to the
other, is played, and comes from the correct side, that voices are
played at the owner's level for them (it prints 65), and it takes three
pictures of the controls (`shots/voice_desktop_menu.jpg`,
`shots/voice_phone.jpg`, `shots/voice_phone_menu.jpg`): look at
them. When the place changes, the
spots in `voice` in `test/site.cjs` must still be on open floor,
within the radius of each other, with nothing said there about which
way is right that is no longer true. If "which side" fails after you
changed the camera, `right` in `src/85-voice.js` is the place to
look.

**It cannot tell you how anything sounds, or that a real microphone
works.** Say so to the owner, and ask them to try it:

- on a server with sign-in set up, since only someone who has joined
  in can speak or hear. On `npm run serve` with no sign-in settings
  everyone is a watcher: there is a loudspeaker, for the tower's own
  sound, and no microphone, and that is not a fault.
- at an `https` address (or `localhost`). A browser gives a microphone
  to no other kind of page.
- with a second person, or a second device in another room. Two
  devices in one room hear each other through the air as well, which
  muddles what is being judged.
- on a phone as well as a desktop.

Ask what they heard by name: the other voice at all; quieter as they
walked away, and gone by the radius; from the left when the other
person was on their left; and how the voice sat against the chant,
the robe and what comes through a portal.

## How the code is laid out

`build.mjs` joins the shared code and `src/*.js`, in name order, into
`src/page.html`, and writes `dist/index.html`: the whole site in one
file. There is no bundler. The files share one scope, so a later file
uses what an earlier one defines.

- `src/page.html` the page: its elements, its styles, the log shown
  while the place is made.
- `src/00-setup.js` the renderer, the camera, `Q` (how many copies of
  the tower a desktop and a phone draw), and `picture()`, which fetches
  a picture from `static/pictures/`. There are no lights: see the next.
- `src/10-ink.js` **how everything is drawn**: one shader that lays
  down hatching and outlines in ink on paper. Its top says how.
  Hatching never closes up; the one kind of surface that is all ink
  (`style: 3`) is the shadow inside a figure's cowl.
- `src/20-build.js` the shapes: `makeBuilder` and its `quad`, `box`,
  `hexa`, `solid`, `floor`, and `archedWall`, `rail`, `flight`,
  `lathe`. Read its top: it says what makes a thing solid and what
  makes it a floor.
- `src/40-scene.js` **the place itself. Start here.** One period of
  the tower, described for its north side and turned for the others;
  and `raiseTowers`, which builds it at three levels of detail and
  draws it many times over.
- `src/50-furnish.js` the plaques, maps, shelves, doors and windows
  (drawings made on a canvas as the page opens, and every word that is
  written on them), the Cartographer's papers (the notes he has
  pinned about the tower and the map on his desk, three of which are
  different every day), the directory's plan,
  the loose sheet that falls down the well, the colour spilt in front
  of each portal, and the armillary sphere. The desk itself and the
  directory's stand are in `src/40-scene.js`.
- `src/60-portal.js` the portals: where each leads, which arch it is
  in, what is seen through it, what moves there, and when a visitor
  is in one. Its top says how to add a destination.
- `src/70-sound.js` the sound, all of it made in the page: the robe,
  a walker far off, the chant. You cannot hear it,
  and must say so. `__dbg.soundListen` measures how loud a part of it
  is and what pitch is strongest in it, which is how its levels were
  set; the owner's ears are the only test of whether it is any good.
  It has no button: the shared loudspeaker turns it on and off
  (`playSound`; "Voice", above).
- `src/70-tour.js` tours: views for the owner to look at, opened by
  the page's address ("Showing the owner", above). It must stay
  before `src/80-visitors.js` in the order of the names.
- `src/80-visitors.js` how other people, the visitor's own copies and
  the Cartographer are drawn (a body and a head that tips, two
  meshes), and the join to the shared visitors code.
- `src/85-voice.js` the join to the shared voice chat and sound
  controls: "Voice", above.
- `src/90-walk.js` the places, the join to the walking library,
  `keepWithinTower` (which is what makes the climb come round), the
  frame loop, and the hooks the tests use.
- `static/` files served beside the page, each folder listed in
  `place.json`. They are not built into `dist/index.html`.
- `tools/` programs run by hand to make a file in `static/`, and no
  part of the page: `amagasa-picture.cjs` paints one portal's picture.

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
- **Ask who is to serve the static files** (the pictures and whatever
  else `place.json` lists under `static`) before giving the first
  command. It is the owner's decision, it depends on what is in front
  of the site, and it changes the settings file and the web server's
  file, so it cannot be left until the end.
  - On PythonAnywhere there is no choice: the site's own server serves
    them, and nothing is set.
  - Anywhere else, ask what stands in front of the site and how their
    other sites do it, and look (`docs/DEPLOY.md` has commands that
    show it without changing anything). If a web server on the same
    machine is in front and can read the site's folder, it can serve
    them, which is lighter on the site's server and right for big
    files: that takes a block in the web server's file and
    `WWWAD_SERVE_STATIC=no` in the settings, together. If nothing in
    front can read the folder (it is on another machine, or there is
    nothing in front), the site's server must.
  - If the owner does not know, say what each way means and recommend
    one: the same as their other sites if they have any, and
    otherwise the site's own server, which needs nothing set up and
    is fine for a few small pictures.
  `node_modules/wwwad-core/docs/STATIC.md`, "Who serves them", is the
  account. `docs/DEPLOY.md` here is written for nginx serving them,
  which is what this site's owner chose, and says what to leave out
  for the other way.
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
  a phone too. Each portal shows the place it leads to when its
  picture has come, and a plain sheet of moving colour when it has not.

## Things that are easy to get wrong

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
  picture's `walk` is (above). The stop's other framing for an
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
  use (the rule above).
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
