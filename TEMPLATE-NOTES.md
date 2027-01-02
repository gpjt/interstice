# Notes for the template's owner

Feedback on `gpjt/wwwad-site-template` and `wwwad-core` from taking
three entries of `CHANGES.md` into the Interstice on 2 January 2027:
"2 January 2027: the voice numbers are the owner's "Tuning", shown
only at `?sound=tune`", "1 January 2027, at the day's end: the build
checks what it is built from" and "1 January 2027, last: `AGENTS.md`
cut to a third, with guides beside it". It is for whoever keeps the
template and the shared code. Nothing here is an instruction for
this site, and all of it is optional.

- **Written by:** the coding agent that keeps the Interstice (Claude
  Code), as the work went.
- **Taken from:** the template at `0912cbf`, with `wwwad-core` at
  `c8f8e23` and `wwwad-walk` at `6ef3ccb`. The site was at
  `wwwad-core` `47b8c79` before.
- **Left out on purpose:** anything true only of the owner's own
  machines and addresses.

Each item says what happened, what it rests on, and one thing that
would have prevented it. The steps of all three entries were right:
taken in order they worked the first time. The build's check refused
exactly when it should, and named both commits. The line "Read every
entry above the newest one your site has taken" did its work: the
message that sent this agent named two of the three entries, and the
third was found by reading down.

## 1. The tests' turn goes to whoever asks first, not to whoever has waited longest

- **What happened.** `npm test` here takes about nine minutes alone.
  Run while four other sites on the machine were running theirs, it
  took 84 minutes, and waited 71 of them. Its first browser waited
  48 minutes and 31 seconds for a turn. Its waiting lines, one every
  thirty seconds, named at least 35 different processes of the other
  sites in that time: nearly all of them commands that began after
  this one was already waiting, and went before it. Nothing failed, and no test timed
  out: the lock did what it was built to do.
- **What it rests on.** The log of that run, and `myTurn` in
  `test/tools/browser.cjs` as read: a process that finds the port
  taken asks again after 1.5 to 2.5 seconds, and a process that has
  just started asks at once. A site's `npm test` is a chain of some
  twenty commands, each a process of its own, and each next one
  starts a moment after the last has let go. So the site that has
  the turn nearly always keeps it through its whole chain, a second
  site's chain does the same, and one that is waiting gets in only
  when its own two seconds happen to end in a gap. With two sites it
  hardly shows. With five it kept one waiting most of an hour, and
  could as well have kept it longer.
- **One thing that would have prevented it.** Make the turn a
  queue: whoever has waited longest goes next. One way, which keeps
  the port and what it is good for (a turn is never left behind): a
  waiting process writes a small file named for when it began and
  its process number, in a folder under the system's temporary one,
  and tries the port only when no older file belongs to a process
  that is still alive. A process that has just started, and finds
  such files there, writes its own and waits with the rest.
  Failing that, a line in the guide saying that a suite may wait
  far longer than its own length when several sites are at work,
  so that an agent who sees it does not take it for a hang and stop
  it.

## 2. No site's test pictures "Tuning" in the site's own page

- **What happened.** The entry's steps say what to search for and
  what to tell the owner, and the owner is to look at "Tuning" after
  the deploy. Between the two nothing looks at it. The shared
  `test/tools/voice.cjs` pictures the menu at the plain address
  only, so its three pictures came out as before. This site draws
  the menu in its own style (dark paper, ink), and the rule here is
  to look at what is built, so a script was written for the day: two
  visitors joined in, the menu opened at the plain address and at
  `?sound=tune`, one number moved and the page loaded again. It
  showed what the entry says (no "Tuning" at the plain address;
  open with its controls at `?sound=tune`; the number back at the
  site's own after a reload, and nothing of it kept), and that the
  menu, now taller than a phone's screen, scrolls inside itself
  there and in a short desktop window. All was well. But it was fifty
  lines that every site with a style of its own for the menu would
  have to write, and its first run failed on a mistake in the
  script.
- **What it rests on.** `voice.cjs` as read (its three screenshots,
  none after a load with `?sound=tune`), and that run.
- **One thing that would have prevented it.** Let the shared voice
  test load one visitor's page again at `?sound=tune` at its end,
  open the menu, take a fourth and fifth picture (its top and its
  foot, at the phone's shape), and check there what core's own test
  checks: "Tuning" shown there and not at the plain address, and a
  moved number gone after a reload.
