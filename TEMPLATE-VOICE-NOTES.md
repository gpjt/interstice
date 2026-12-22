# Notes for the template's owner: the owner's mix, taken into two sites

Feedback on `gpjt/wwwad-site-template` and `wwwad-core` from using
the entry "22 December 2026, later: the owner's mix" in the
template's `CHANGES.md` ("What to do in a copy that already has
voice") on two sites. It is for whoever keeps those repositories.
Nothing here is an instruction for a site, and all of it is optional.
This is the second set; the first was handed over and answered, and
can be read with `git show ff9fb00:TEMPLATE-VOICE-NOTES.md`.

- **Written by:** the coding agent that did the work (Claude Code),
  on 22 December 2026.
- **What was done:** the Interstice and Hainmoor were both moved to
  `wwwad-core` at `2d7a06a` and `wwwad-walk` at `d1e4746`, by the
  template at `38cd362`, and each was given its owner's copied
  settings whole, as `tune` and `mix`.
- **Where each started.** The Interstice had voice by the steps as
  they stood at `7c02f45` (core `9ea1d72`), with voices' 65% worked
  round by making its own sound louder. Hainmoor had voice by the
  steps as they stood at `b4129c7` (core `a73b154`, walk `787e097`),
  with its own sound's 75% written into its own code.
- **Not a first reading.** The same agent wrote the first set, read
  the keeper's reply and the changes before they were pushed, and
  tried them on a scratch copy of the Interstice. So nothing here is
  what a newcomer would find.
- **Kept here for both sites**, so that there is one file to hand
  over. Each item says which site it is from.

**In one line: it worked on both, and nothing here is a fault.**
Sections 1 and 2 are refinements to words; section 3 is small.
Section 5 is not about voice: two older notes from this site that
its owner was holding until the work on voice was done.

## 0. What happened

On each site, in the entry's order: the pins moved, `npm ci`,
`uv sync`, and the whole of `npm test` before anything else. Both
passed as they were ("nothing should have changed" was true: the
voice test printed voices at 100% of full). Then the owner's JSON
went into one constant, given to both pieces of code, and the
loudness that had been changed to make up for it was put back. Both
passed again, the Interstice printing 65% and Hainmoor 100%. The
three pictures were looked at on both.

The Interstice's change was one constant, two lines in the join and
one number put back. Hainmoor's was the same and one expectation in
its own sound test (2.4).

`ownSound` after its change has now had two real runs. The
Interstice's hook gives the gain as it is while the sound is on, and
0 once it is told to stop; it passed as it was. Hainmoor had no
`ownSound` (it was added to the tool after Hainmoor's steps); one
was added now, giving the level the sound is heading for, and passed
at the first run.

## 1. The entry, for a copy that is further behind than it expects

Both from Hainmoor.

### 1.1 "`wwwad-walk` is unchanged", and step 1 moves one pin

The entry says the walking library is unchanged and its step 1 moves
`wwwad-core` alone. That is true of a copy at the pins of the entry
before. Hainmoor took voice from that entry early, when it pinned
walk at `787e097`; the entry was corrected in place afterwards and
its pins moved on. So Hainmoor's walk was behind, and nothing in the
new entry would have said so. It was seen because both pins were
compared with the template's `package.json` before starting.

*Suggestion:* step 1: "Move both pins to the commits in
`package.json` here (the walking library's may not have moved)."

### 1.2 Steps corrected in place leave no trace for a copy that followed them early

The entry "22 December 2026" was followed by Hainmoor at `b4129c7`,
and then corrected, twice, from what Hainmoor and the Interstice
found. Its text is now right, and a copy that followed the earlier
text has no way to learn what it lacks but to compare the two
versions of the template's history. For Hainmoor that was two
things: the rule that lifts the hint clear of the chat on a narrow
screen (its phone picture showed the chat's newest line lying across
the hint: taken now, and seen clear), and `ownSound`. The rest of
what was added did not apply to it.

*Suggestion:* one paragraph in the new entry: "If you added voice
before `7c02f45`, also take: the rule for `#hint` below 700 px;
`ownSound` in `test/site.cjs`, if your site has a sound of its own;
and read steps 3, 4, 7 and 8 again, which have gained sentences." Or
a habit for the file: when a published step is corrected, a dated
line under it saying what was added.

## 2. Words that could be closer

### 2.1 Two places disagree about a loudness kept in the site's own code

The entry's step 3: "or you changed your own sound's loudness to
make up for it, undo that and use `mix`." `docs/VOICE.md`, "Two
things that look like other ways": "A site with a sound of its own
may instead make that sound quieter or louder in its own code, and
leave `backgroundPercent` at 100", with Amagasa Street as the
example. Hainmoor was exactly this case (its sound at 75% in its own
code). A builder who reads the guide leaves it; one who reads the
entry undoes it. Step 3 was followed, since the entry is the newer
and the more particular, and nothing a visitor hears differs.

*Suggestion:* say in one of them which is wanted. If either will
do, step 3 could keep "undo that" for the case that needs it (a
place made louder to meet voices, as the Interstice was) and say of
the other "a sound you turned down in your own code may stay there,
or go into `mix`: it sounds the same".

### 2.2 "Reset advanced", "or they hear their changes twice over"

Said in `docs/VOICE.md` (step 4), the template's `AGENTS.md` and
the comment over `SOUND_SETTINGS`. Only the two sliders of the mix
are heard twice: they multiply the site's figures. The numbers
under "Advanced" replace the site's, so a browser that remembers
them plays what the site now plays, once. Read in `wwwad-sound.js`
at `2d7a06a` (`setTune` with the remembered value), not tried.
Pressing "Reset advanced" is still worth asking for, for another
reason: until it is pressed that browser will not follow the site
when the owner's numbers change again.

*Suggestion:* "press 'Reset the mix', or they hear the mix twice
over; and 'Reset advanced', so that their browser follows the site
from now on."

### 2.3 The owner is not the only one

Whoever talked to the owner while the place was tuned, and any
visitor who had already turned voices down for themselves, also
hears the mix twice until they reset. Nothing can mend it, as the
reply says. A clause would have the owner tell the one person they
can: "and so does anyone who moved their own sliders while you
tuned it."

### 2.4 The first call of `background` may not be at level 1

`docs/VOICE.md`: "`level` is 1 for your sound as your code makes
it". With a mix other than 100 the first call, at the visitor's
first press, already carries another figure (0.75 on Hainmoor).
Hainmoor's function made its sound at full and went to `level` only
"when `level` changes", easing over a tenth of a second. That was
harmless there, because everything fades in from nothing; a site
that starts its sound at once would play a moment at full. It was
already so for a visitor with a remembered slider, and a mix makes
it so for everyone. Mended on Hainmoor: the sound is made at
`level`.

*Suggestion:* in the paragraph about the first call: "that first
call may carry a `level` other than 1 (the owner's mix, or a slider
the visitor left moved): make the sound at that level."

## 3. Small things

- **A copied mix of more than double is given as 200 without a
  word.** With a site's mix at 150% and the owner's slider at 150%,
  what is heard is 225% of full, and "Copy settings as JSON" gives
  200. Read in `wwwad-sound.js` (`heardAt`); the comment there says
  so, the menu does not. It will be rare. A notice when the figure
  was held back would be enough.
- **A number in `tune` that does not fit is dropped without a
  word**, where one in `mix` now stops the page. Read in
  `wwwad-voice.js` at `2d7a06a` (`if (o.tune && fits(def, ...))`):
  a `reverbSeconds` out of range, or `"farDelay": "true"`, leaves
  the shared code's own number in place and nothing says so. With
  the JSON pasted whole it is unlikely today. It becomes likely the
  day a range is narrowed, when settings copied under the old range
  stop fitting on a site that moves its pin. The reason given for
  refusing a bad `mix` ("dropped without a word would be the same
  trap again") holds here too: a warning in the console, at least,
  naming the key.
- **The voice test says how loud voices are for a new visitor, and
  nothing of the site's own sound.** With `ownSound` it measures
  everything against the first reading, so a `backgroundPercent`
  that never reached the sound would pass. A line beside the one for
  voices ("the site's own sound at N% of what its code makes", from
  `state().mix.background`) would at least put the figure in front
  of the builder. Hainmoor's own test checks its 0.75.
- **That test of Hainmoor's had been passing too easily**, which is
  the site's own fault and is mended there: the picture tool matches
  numbers within 0.15 unless told otherwise, which suits positions
  in metres, and a level of 0.375 passed where 0.5 was expected. The
  top of `shot.cjs` says so. A clause in `docs/TESTING.md` might
  save another site: "give `tol` in a spec that asserts levels or
  other small numbers."
- **In the reply, not in any guide:** "the top and bottom storeys do
  not hear each other through the join". At the Interstice's radius
  of twenty-four metres they do, at the loudness of fourteen metres
  where they are seen seven apart. Nothing to change.

## 4. What worked, and should be kept

- **The copied JSON going in whole.** On both sites the owner's
  line was pasted as it had been given, and there was no deciding
  which number went where. That deciding is what went wrong the
  first time.
- **"Run `npm test`: nothing should have changed."** True on both,
  and it made the second run's result mean something.
- **The line the voice test prints**, with the figure in it. "65% of
  full" is the whole of the first set's section 0, checked, in four
  words.
- **The third picture.** On the Interstice it shows the menu clear
  of the plaque; on Hainmoor it shows the menu across the title,
  which is bare words there, for the owner to see and judge.
- **The first check now tells the two hooks apart** and stops with
  the likely cause.
- **Step 3 of the entry** named the Interstice's case exactly,
  including what to tell the owner.

## 5. Two older notes, not about voice

These are section 7 of this site's `TEMPLATE-NOTES.md`, written on
19 and 20 December 2026, after the keeper's reply to the rest of
that file. The owner held them back so as not to cross the work on
voice. Checked against the template at `38cd362` and `wwwad-core` at
`2d7a06a`: neither has been met since.

### 5.1 A test that listens must not set its timers in the turn that makes the sound

For the template's `AGENTS.md`, "Sound". This site's test of its
chant sings twelve phrases at once on voices made for the test and
reads the pitch of each note at its moment. It began to fail about
one run in three, always the same way: the first note of four
phrases was heard as their second. Measured: those listenings came
0.5 to 1.7 seconds after their moment, and the rest within a few
milliseconds.

Making the voices and giving them their notes takes the tests'
browser the best part of a second, and the moments to listen at were
reckoned in that same turn, from `currentTime`, and set with
`setTimeout`. What fits the measurements, and is not proved, is that
`currentTime` as the page reads it does not move during one turn of
script, so every timer was late by however long the turn took.

What cured it (six runs of six afterwards, and each of the runs made
on 22 December 2026): make everything first; start the sound a second or two ahead, in a
turn of its own; arrange the listening in the turn after that; have
each listener wait by the sound's clock, checking again when its
timer fires, not trusting one `setTimeout`; and mark a reading that
still came too late as late, not as a wrong note. The fault was in
this site's test, not in the shared code.

*Suggestion:* those five points, as a short paragraph where the
template's notes on sound speak of testing it.

### 5.2 The picture tool cannot be a visitor who has asked for less motion

For `shot.cjs` in `wwwad-core`. This site leaves things out, or
holds them still, for a visitor whose device asks for less motion
(`prefers-reduced-motion`): a falling sheet, a turning sphere, what
moves in its portals. Nothing in a spec asks the tests' browser to
be such a visitor, so none of that could be pictured or tested. This
site added a switch of its own (`"cfg":{"reduced":true}`, read where
the page reads the media query), which tests the page's own flag and
not the query.

Playwright can set it for real: `reducedMotion: 'reduce'` among the
options to `newContext`. *Suggestion:* a word in the spec that
passes it through (`"reduced": true`, say), so that any site can
test this with no switch in its page. Not tried here, since the tool
is not this site's to change.
