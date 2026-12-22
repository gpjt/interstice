# Notes for the template's owner: adding voice to the Interstice

Feedback on `gpjt/wwwad-site-template`, `wwwad-core` and `wwwad-walk`
from one use of the steps in the template's `CHANGES.md` ("22
December 2026", "What to do in an earlier copy"). It is for whoever
keeps those three. Nothing here is an instruction for this site, and
all of it is optional. `TEMPLATE-NOTES.md`, beside this file, is the
earlier and longer set, about building the site; this one is about
voice and the sound controls only.

- **Written by:** the coding agent that did the work (Claude Code),
  on 22 December 2026, as the work went.
- **What was done:** voice chat added to the Interstice, a site made
  from the template on 17 December 2026 and much changed since, with
  a sound of its own (made in the page, with a "Sound on" button) and
  a rule that nothing in it is coloured. The ten steps were followed
  in order.
- **Built on:** the template at `7c02f45`, `wwwad-core` at `9ea1d72`
  (from `73d34c3`) and `wwwad-walk` at `d1e4746` (from `787e097`).
- **Not a first reading.** The same agent had added voice to another
  site earlier the same day, by the steps as they stood at `b4129c7`,
  and its notes from that were worked into the versions above. So
  this pass could not find what a newcomer finds. What it could do is
  say how those notes were taken up (section 1) and what a site of a
  different shape met (sections 2 to 4).
- **Left out on purpose:** anything true only of the owner's own
  machines, and the two suggestions from the first round that the
  owner has decided against (turning a site's sound down under
  voices; browsers with no Web Audio). Neither is raised again.

Each item says what happened, what it rests on, and one thing that
would have prevented it.

**Read section 0 first.** It is the one thing here that the owner
calls a bug to be fixed, and it was found after the rest was written.

## 0. To fix first: a site cannot set how loud voices are

**The owner's verdict (22 December 2026): a must-fix bug.** It is in
`wwwad-core`, in the page-side files, and it was met at the first use
of voice here by two people.

**What happened.** The owner tuned the place by ear in the sound menu
with someone talking to him, pressed "Copy settings as JSON", and gave
the agent what it copied, as `docs/VOICE.md` and the template's
`AGENTS.md` say to:

```
{"backgroundPercent":100,"voicesPercent":65,"farEar":0.3,"farDelay":true,"farDelayMs":1,"reverb":0.15,"reverbSeconds":3,"reverbBright":12000,"reverbDelayMs":25,"reverbFar":0.2}
```

Eight of those ten numbers have somewhere to go: `tune`. The two
that say how the place's sound and people's voices sit together have
not. `backgroundPercent` can be had by multiplying the site's own
loudness, which is the site's code. `voicesPercent` cannot be had at
all: nothing a site can write makes voices play at 65% for a visitor
who has not moved the slider.

**Why it matters here.** This place is quiet on purpose: its loudest
moments are under a tenth of full, and most of the time it makes no
sound. A voice at full is far too loud beside it, so the owner turned
voices down. `docs/VOICE.md`, "How loud to make it", gives a site one
thing to set, the loudness of its own sound, which suits a loud place
(the sound comes down, as on the first site, where the owner's figure
was `backgroundPercent: 75`). For a quiet place it means turning the
place up to meet the voices. That is what was done here, since there
was nothing else: the tower's sound is multiplied by 1 / 0.65, after
measuring that there was room. So a place meant to be nearly silent
is 3.7 dB louder for every visitor, those with nobody to talk to
included, in order that the few who are talking hear the balance the
owner chose. In a place with less room above its own sound the same
step would have distorted it, and there would have been no way at
all.

**The trap beside it.** There is something that looks like the way
and is not. Read in the source at `9ea1d72`, not tried:

- `wwwad-voice.js` has `volume` in `TUNE` ("every voice, times
  this"), and `wwwadVoice` takes it from a site's `tune` like the
  rest (`if (o.tune && fits(def, o.tune[def.key])) def.value = ...`).
- `wwwad-sound.js` then writes over it every time it applies the
  settings: `voice.setTune('volume', voices / 100)`, where `voices`
  is the slider's figure, 100 unless the visitor moved it.

So `tune: { volume: 0.65 }` is accepted without a word and has no
effect once the controls are there, which is on every site that
follows the guide. An agent handed the JSON above would reasonably
write `volume: 0.65` into `tune` beside the others, see every test
pass, and tell its owner it was done.

**What is wanted.** That an owner's by-ear mix can be written into
the site as it was copied, both halves of it:

- The site gives the voices' level in its own mix, and the slider's
  percentage multiplies it, as `background`'s `level` multiplies the
  site's own loudness. Either the controls multiply the site's
  `tune.volume` where they now replace it, or `wwwadSound` takes a
  figure of its own (`voicesLevel: 0.65`, say).
- "Voices 100%" in the menu then means the site's mix, as "100%" does
  for the site's own sound, and "Reset the mix" goes back to it.
- What a visitor's browser remembers stays a percentage of the
  site's mix, so that a visitor who never touched the slider follows
  the site when the site changes it, as the controls already promise.
- `docs/VOICE.md`, "How loud to make it" and "How the place sounds",
  and the template's `AGENTS.md` ("you write its `tune` into the
  file") say where each of the two percentages in the copied JSON
  goes. At present they say where the `tune` numbers go and nothing
  of the other two.
- A test in core that a site's figure is what a new visitor hears
  voices at, and in `voice.cjs` if a site gives one.

**Until it is fixed**, one line in "How loud to make it" would stop
the trap: "a site's `volume` in `tune` is not used; the only thing a
site can set is its own sound's loudness."

**What this site will do when it is fixed:** put `SOUND_OUT` in
`src/70-sound.js` back to 0.7 and give voices 0.65, which is what
the owner asked for.

## 1. How the first round's suggestions were taken up

All of them that were accepted are in, and none is wrong. Read in the
three repositories at the commits above:

- Step 8 now names every trace of an old sound button (markup, style
  rule, click handler, `alsoButtons`) and the three things that
  change for visitors. Both were needed here and both were enough:
  the search for the button's id found four uses, the four it lists.
- `wwwad-walk` refuses a missing `alsoButtons` entry in words, and
  its example is no longer a sound button.
- Step 7 gives `voice` and `sound` as getters. Used as written.
- Step 4 lets the join file have any name. Used: see 2.1, which is
  about what is inside it.
- Step 9 says "whatever that file is called".
- The hint on a narrow screen (`bottom: 126px`). Taken, and seen in
  the phone's picture: the hint is clear of the chat's line.
- `docs/VOICE.md` says how loud a site's sound should be beside
  voices, that the slider to double is the visitor's own doing, and
  that earshot is a straight line; the template's `AGENTS.md` says to
  tell the owner so for a place with rooms above one another. That
  last was exactly the right warning for this site (section 4).
- `docs/TESTING.md` says that a script must send a `pointerup` before
  it presses the loudspeaker. Used as written, in this site's own
  sound test, and it worked first time.
- `ownSound`: the shared check of a site's own sound under the
  controls. It works, and passed here at the first run. It has two
  gaps, which are the nearest thing in this file to "incorrectly
  implemented": 2.2 and 2.3.

## 2. Things that went wrong, or would have

### 2.1 The join file's names were already taken

Step 4 says: "if you have a file about sound already, leave that one
as it is and add this beside it." This site has one, and its state is
an object called `sound`, as a site's sound code is likely to call
it. `src/85-sound.js` declares `let sound` at the top level, and the
files share one scope: copied as it is, the page would not have
parsed ("Identifier 'sound' has already been declared"). The same
name is taken a second time in the tests: the voice tool requires
`__dbg.sound` to be what `wwwadSound` returned, and this site's own
sound test already used `__dbg.sound` for its own sound, in eight
places.

It did not go wrong here, because the clash was seen by reading both
files before copying. `npm run check` would have caught the first
half; the second half would have shown as the voice tool's first
check failing ("the page has the hooks this test needs"), which does
not say why.

What was done: the controls are `soundControls` in this site's join
file, the tests are still given them as `__dbg.sound`, and the site's
own sound moved to `__dbg.ownSound`, with its test changed to match.

*Suggestion:* in step 4, one sentence: "The file declares `voice`,
`sound` and `voiceRight`. If your site already has one of those
names, rename the file's, not yours; and `__dbg.sound` must be the
controls whatever they are called in your code, so a hook of your own
by that name must move." Or call the controls something less likely
to be taken (`soundControls`) in the template's file and in
`docs/VOICE.md`'s examples.

### 2.2 `ownSound` fails for a site that is silent under test, and nothing says so

The template's `AGENTS.md`, "Sound", says: "Under test, make none
unless the test asks for it." This site does that (a test asks with
`"sound"` in its `cfg`). The voice tool with `ownSound` presses the
loudspeaker and expects the site's sound to play. Without `sound` in
`voice.cfg` in `test/site.cjs` it would have failed at "she presses
the loudspeaker: it is on, and the site's own sound plays", with the
controls showing on and the level at 0: a message that points at the
join and not at the test's settings.

It did not fail here, again because it was seen beforehand. Read in
`voice.cjs` (the page is started with `AT.cfg`) and in this site's
`src/70-sound.js`.

*Suggestion:* where `ownSound` is described (the top of `voice.cjs`,
and step 8), add: "If your site makes no sound under test unless a
test asks, as the template's notes recommend, ask for it in
`voice.cfg`." And when that check fails with the loudspeaker on and
the level at 0, have the tool say that this is the likely cause.

### 2.3 `ownSound` takes the first reading above nothing as "full", and wants exactly nothing for "off"

Read in `voice.cjs`: after the press it waits for the expression to
be more than 0 and calls that value `full`; half and "put back" are
then measured against it, within 5%. And after the second press it
waits for the expression to be exactly 0.

The top of the tool asks for "how loud that sound is being played
now". The honest answer to that is the gain actually set on the
sound, which is what this site gives (it is a stronger check than
giving back the number the controls handed over: it shows that the
slider reaches the sound). But a site that fades its sound in, as
most will, reads 0.2 on the way to 1, the tool takes 0.2 for full,
and "she moves it to 50%" then fails with `full: 0.2, half: 0.5`. A
site that fades out and reports its gain never reads exactly 0: a
gain eased toward nothing is a very small number for ever.

This site passes because its sound starts at full on the first press
(it fades in only when turned on again) and because its hook answers
0 as soon as it has been told to stop, whatever the gain is doing.
Both were arranged with the tool's code open. Not seen to fail: this
is from reading.

*Suggestion:* take `full` as the value once two readings a moment
apart agree, and count "off" as below a hundredth of full. Or say at
the top of the tool which is wanted: "the level it is heading for,
not one that is part way through a fade; and 0 as soon as it has been
told to stop."

### 2.4 The menu opens over the title on a narrow screen

Step 3 warns that the row of buttons is wider, and that the title
must get out of its way on a narrow screen; the template drops its
title to `top: 56px` below 460 px. That is where the notice and the
menu open (`top: 56px`, 300 px wide from the right), so on a phone
they lie across the title. In the template the title is bare words
and the menu's panel simply covers it. Here the title is a plaque
with a border, and half a plaque showing from under the menu looked
like a fault. Seen in a picture taken for the purpose: the voice
tool's phone picture has the menu shut, so step 7's "look at the
phone's picture" does not show it.

What was done: one rule, `@media (max-width: 460px) { #soundBox {
top: 106px; } }`.

*Suggestion:* a clause in step 3: "and the notice and the menu open
just under the row, where a title that has dropped now is: move
`#soundBox` down by the same rule, or see that it may cover the
title." A third picture from the voice tool, of the phone with its
menu open, would show it to everyone.

## 3. Things that were unclear

### 3.1 What a site with a rule about colour does with the controls

The controls use `--wwwad-accent` for a button that is on, for the
names beside the sliders and for the sliders themselves.
`docs/VOICE.md`, "Looks", says the colours come from the variables
the chat box uses, which reads as "change them and the chat box
changes too". This site may not add colour anywhere, and its accent
(a gold) is used sparingly by its own controls.

What was done, and it worked at once: the variable is set for the two
elements alone (`#tools, #soundBox { --wwwad-accent: var(--paper);
}`), which leaves the chat box as it was. On and off are then told
apart by the line through the picture and the brightness of the rim,
which the shared styles already give.

*Suggestion:* one sentence in "Looks": "To colour these controls
differently from the chat box, set the variables on the two elements
you gave, not on `body`."

### 3.2 "Someone who has not joined in sees neither button"

The template's `docs/DEPLOY.md`, "Voice", says this of the deployed
check, and it is true of the template. A site that took step 8 has a
loudspeaker for everyone, and its owner, following a copy of that
section, would think a watcher's loudspeaker a fault. This site's
copy was reworded.

*Suggestion:* "(a site with a sound of its own shows its loudspeaker
to everyone, and the microphone only to those who have joined in)".

### 3.3 What the old button remembered

Step 8 says that what a visitor chose under the old button is not
carried over. It does not say what to do with what the old button
left in the visitor's browser. This site's was one key in
`localStorage`; it is now removed as the page starts, as
`wwwad-sound.js` removes its own older key. A word in step 8 ("and
remove the key your button kept, if it kept one") would make every
site tidy up the same way.

### 3.4 Adding voice is not a short update

For a site that is already deployed, voice arrives as new shared
code, a new line in `place.json` and a newer server, so it needs the
whole of "Updating" (`npm ci`, `uv sync`, a restart) and not the
short form for a changed page. The template's "Updating" does say the
short form is only for when `package.json` and `place.json` are
untouched, so nothing is wrong; but step 10 is where an owner reads
about deploying voice, and it says only what to look for afterwards.
A clause there would save a first attempt that changes nothing a
visitor can see.

## 4. Limits met, for wwwad-core's owner

### 4.1 Earshot does not know that a place comes round

This site's tower repeats every twenty-one metres up and down. A
visitor's height is kept within one period, and everyone is drawn
again in the copies of the tower above and below. So a visitor on the
top storey and one on the lowest see each other seven metres apart,
through the join, and are fourteen metres apart to the server. With a
radius of twelve they see each other close by and cannot hear each
other; from the middle storey both are heard.

Nothing in the page can mend it: `where` could give the nearest copy
of a speaker, but the server decides whose voice is sent, by a
straight line in the one tower. A radius of more than fourteen
metres would cover it and would also carry every voice across most
of the place.

This is one site's oddity and may not be worth anything in the
protocol. It is here because it is the same kind of thing as "a
straight line, height included", which the guide now says, and a
second place that wraps would meet it too. If it were ever wanted:
a place file could give a period for an axis (`"repeats": {"y":
21}`), and the server and `wwwad-voice.js` would measure the shorter
way round.

### 4.2 Nothing else

Section 0 apart, no change to the protocol, the server or the
page-side files was wanted here. The whole of the work on this site's side was: three
names in the build, two elements and four rules in the page, one
join file, a few lines in the walking file, one line in `place.json`,
one entry in `test/site.cjs`, and the site's own sound given a
function for the controls to call in place of its button.

## 5. What worked, and should be kept

- **"Run `npm test` before changing anything else."** Eight and a
  half minutes here, all passing on the new pins, and after that
  every failure could only have been this work's.
- **Step 8's list of three things to tell the owner.** It is what
  sent me to this site's design note, where "sound is on unless
  turned off" was written down as a decision. The step turned a
  change that would have slipped in under "integrating voice" into
  one the owner is told about and the note records.
- **The straight-line warning in `AGENTS.md`**, with "tell the owner
  so when they choose a radius": it is why 4.1 was thought about
  before anyone was puzzled by it on the deployed site.
- **`ownSound`**, its two gaps apart. One line in `test/site.cjs`
  and one hook, and the site's sound under the controls was checked
  off, on, at half, put back and off again, by a test this site did
  not have to write. The site's own test of the controls, written by
  hand for the first site, was not needed here.
- **`docs/TESTING.md` on pressing from a script.** This site's own
  sound test measures its sound without pressing anything; turning
  that sound on through the loudspeaker, as the note says to, took
  one small function, and the test passed unchanged but for a hook's
  name.
- **`:where()` in the shared styles.** Every change wanted here (the
  colour, where the box sits on a phone) was one ordinary rule that
  won without `!important`.
- **The voice tool's two pictures**, and its speed: twenty-five
  seconds for twenty-six checks, on a heavy scene thinned out by
  `cfg`.
