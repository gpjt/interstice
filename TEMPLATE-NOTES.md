# Notes for the template's owner

Feedback on `gpjt/wwwad-site-template` from taking its two newest
entries into the Interstice on 1 January 2027: "1 January 2027: a
tour's tests open a real address; a touch numbered below zero" and
"31 December 2026, last: tours for the owner to look at". It is for
whoever keeps the template and the shared code. Nothing here is an
instruction for this site, and all of it is optional.

- **Written by:** the coding agent that keeps the Interstice (Claude
  Code), as the work went.
- **Taken from:** the template at `42723fe`, with `wwwad-core` at
  `e7389ac` and `wwwad-walk` at `6ef3ccb`. The site was at
  `wwwad-core` `0ff39b7` and `wwwad-walk` `59b59ac` before.
- **What this site is to the steps:** a copy made on 17 December
  2026, before `leftovers.mjs` and `CHANGES.md`, whose files keep the
  template's names; a tower of three storeys, one floor over another
  everywhere, that repeats as a visitor climbs; and a page with two
  clocks, its own and the time of day.
- **Left out on purpose:** anything true only of the owner's own
  machines and addresses.

Each item says what happened, what it rests on, and one thing that
would have prevented it. The steps were otherwise right: taken in
order they worked the first time, and the warnings at the end of the
older entry (the file's place in the order, what reads the camera's
view, a Places entry is not a view) each applied here and each
saved a mistake.

## 1. What the steps left out

- **A site that already goes by the time of day.** "Showing the
  owner" says: "If you make something go by the time of day, so that
  all visitors see it together, give it a clock that a tour can set
  as well". The steps for an existing copy say only "If your page's
  clock is not called `clock`, change the file to match." This site
  has had three things going by the time of day since December (a
  sheet of paper that falls down the well, the rings of a sphere,
  which phrase of a chant is sung), set for one visitor by `#clock=`
  in the address as the page opens. Taken as written, the steps
  leave a tour that cannot replay any of them: a stop's `t` sets the
  page's own clock, and pressing the stop's name does nothing to the
  other. A link with `#clock=` in it does open at the moment, since
  the tour keeps the rest of the address, but only once.
  *What was done:* a stop may hold `clock`, the time of day, put
  there on arriving and when the name is pressed (one line in
  `tourGo`, one in the tests' `view`, and two checks in the spec).
  *Rests on:* read in this site's code; `npm run test:tour` here
  checks it.
  *Would have prevented it:* a sentence in step 2, beside the one
  about the clock's name: "If anything in your place goes by another
  clock (the time of day, say), give a stop a way to set that one
  too, or a tour cannot show it twice."

- **Step 1 for a copy that never had `leftovers.mjs`.** "Take
  `leftovers.mjs` whole." This copy was made before that file, and
  has been a finished place for two weeks: the file lists the
  template's own words left in a new copy, and here there were none
  to list and no script to run it. It was not taken.
  *Rests on:* `git log --all -- leftovers.mjs` is empty here.
  *Would have prevented it:* "if your copy has it" in step 1.

- **Three things called clock.** Step 5 adds `__dbg.clock`, the
  page's own clock. Here `#clock=` in the address and `"clock"` in a
  spec's `cfg` have meant the time of day since December, so after
  the steps a spec could hold `"cfg":{"clock":92}` and read
  `__dbg.clock`, and they are different clocks. Nothing failed; it
  cost a paragraph of warning in this site's instructions. The name
  was kept as the template has it, in case a shared tool comes to
  read it.
  *Rests on:* no tool in `wwwad-core` or `wwwad-walk` at these pins
  reads `__dbg.clock` or `__dbg.zoom` (searched for in both `test/`
  folders and both `docs/TESTING.md`): only a site's own two specs
  do.
  *Would have helped:* step 5 saying so, so that a site whose names
  clash knows it may call the two what it likes.

## 2. What the owner's note asked to be checked with care

The keeper of the shared code asked that a stop on an upper floor be
checked with particular care, since this tower repeats as a visitor
climbs and no site that had taken the steps does. Nothing was wrong.
What was tried, all in the tests' browser:

- A stop on the middle storey, given its floor with `under`: the
  visitor is put on that storey by the link, by the arrows, by the
  stop's name after walking to another storey, and by the page
  loaded again; and with the page's frames running, after which the
  visitor is still there (the code that keeps a visitor's height
  within the tower's one period runs every frame).
- The same stop told the top storey by a shot's own `under`, which
  is still within the one period: put there.
- A view brought nearer: the copies of the tower are chosen by the
  camera's projection, which takes the zoom, so fewer are drawn (97
  copies at 1, 43 at 2, for one view) and the next view, which asks
  for none, draws what it did before. The hatching is sized from
  what a pixel covers, so it is as dense brought near as it would be
  close to. How plainly a far copy is drawn goes by distance and not
  by zoom, so a far thing brought near is still its plain drawing:
  that is a limit of this site's, written into its instructions.
- **One hazard, found by reading and not by a failure:** a stop
  whose floor is above the one period would be put in the copy
  overhead, and brought down a period at the next frame as if the
  visitor had climbed there. The page now refuses to start with such
  a stop. Nothing in the template needs to change for it.

Two things a site with floors over floors meets, neither a fault:

- **Nearly every stop needs `under`**, which the top of
  `src/70-tour.js` lists last, as the rare case. With none, a stop
  here is on the top gallery, or on a flight of steps that passes
  overhead.
- **A stop's other framing (`tall`) is on the stop's own floor**: it
  cannot name one. That suited here. A site where the upright
  framing wants to be a storey up would have to add it.

## 3. One thing about the machine, not the template

- **Nothing tells an agent that another agent's browser tests are
  running.** The owner's note said to say when browser tests start
  and finish, because the machine carries only one agent's at a
  time. This agent said it was starting, looked, and found another
  site's test browser already running; it took that back, and had
  its own wait in a loop until no test browser had been seen for
  fifteen seconds. Two agents that both looked at the same moment
  would still both start.
  *Rests on:* seen in the list of processes here, once.
  *Would prevent it:* the shared test tools taking a lock as they
  start a browser (a file in the system's temporary folder, held
  while any of them runs), and waiting for it with a line that says
  whose tests they are waiting for.
