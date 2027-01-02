# Sound and voice

This is one of the guides that `AGENTS.md` points to: read it before
working on what it covers. The rules in `AGENTS.md` hold here too.

The tower's own sound (the robe, a walker far off, the chant, what
comes through a portal) is made in `src/70-sound.js`, whose top says
how; `docs/DESIGN.md` says what it is meant to be, and
`docs/BUILDING.md` what is easy to get wrong in it. This guide is
about voice chat, and the controls that work both.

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
  are the owner's.** He opens the site with `?sound=tune` after its
  address, which adds a section called "Tuning" to the sound menu
  ("Tuning", below): a visitor at the plain address is not shown
  it. He moves the sliders while someone talks to him (the two at
  the top for how loud voices and the tower are, the ones under
  "Tuning" for the echo), presses "Copy settings as JSON", and
  gives you what it copied. You put it into `SOUND_SETTINGS` whole,
  as it came, in place of what is there: the file gives it to both
  pieces of shared code (`tune` for the voice code, `mix` for the
  controls), and each takes its own numbers from it. Then ask him
  to press "Reset the mix" in his own browser, which still
  remembers the two sliders at the top: until he does he hears the
  mix twice over, his sliders on top of the site's (and so does
  anyone else who moved those two while it was tuned). The numbers
  under "Tuning" need no such step: no browser remembers them, and
  they are gone when the page is loaded again, so **he copies
  before leaving**. Do not choose these numbers yourself and call
  them good. The ones there are his, from the deployed site with someone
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

**"Tuning" is the owner's, and is shown only at `?sound=tune`**
(since 2 January 2027, `wwwad-core` at `c8f8e23`). At the site's
plain address the sound menu holds the two sliders for how loud
things are, and the button that puts them back. With `?sound=tune`
on the end of the address it has a section besides, "Tuning", open,
for anyone who has joined in: a control for each of the voice code's
numbers (how much the far ear hears of someone to one side, and the
echo), "Reset tuning", "Copy settings as JSON", and a line that says
what the page is doing with the nearest voice. Until then the
section was called "Advanced", everyone who had joined in had it,
and a browser kept what was moved in it.

- **He signs in and joins in first, and then opens the address with
  `?sound=tune`.** Signing in comes back to the site's plain
  address, and the setting is lost on the way. Someone who has
  joined in is joined in again when the page loads.
- **Nothing moved under "Tuning" is remembered**: it lasts until the
  page is closed or loaded again, and then the site's own numbers
  are back. What a browser held from before is dropped when it next
  loads the page, so a visitor who once moved one of them hears the
  site's own from then on. The loudspeaker and the two sliders for
  how loud are remembered as before.
- **Anyone may open that address.** It changes what they themselves
  hear, for that visit, and nothing else. Nothing is built or
  deployed to show "Tuning", and nothing to hide it again.
- **The tower's own sounds have no sliders there.** Sliders for a
  site's own sounds, under "Advanced", were this site's suggestion
  to the template; the owner took it up with core's agent, and what
  came of it is this: the voice numbers moved out of a visitor's
  sight, and sliders for a site's own sounds stay the site's to make
  for a while when something is being chosen (`docs/SHOWING.md`,
  "Let the owner try a choice with their own hands"). Whether those
  should go into "Tuning" too is an idea of his, held back for now:
  it is his to raise.

**The controls are in ink, like the rest of the page's buttons.** The
shared code would draw a loudspeaker or a microphone that is on, and
the names beside the sliders, in the page's accent colour. Here they
are given the paper's colour instead (`--wwwad-accent` on `#tools`
and `#soundBox`, in `src/page.html`), because nothing of this place
is coloured: a button that is on has a rim as bright as its picture,
and one that is off has a line through its picture and a faint rim.
The rule about colour (`AGENTS.md`, "Rules") covers these too. On a narrow screen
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
  sound, whose menu holds the one slider for it, and no "Voices", no
  "Tuning" and no microphone. That is not a fault.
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

**Say, in the same message, how his settings get back to you**, when
what he is to try is how the place sounds. Something like this, with
the site's own address in the link, given whole:

> Both of you sign in and join in, at the site's `https` address.
> Then you, the one setting it up, open the site again with
> `?sound=tune` on the end of its address (signing in drops that,
> which is why it comes after). Turn the sound on, and open the menu
> with the arrow beside the loudspeaker. While the other person
> talks, set how loud voices are with the "Voices" slider and how
> loud the tower is with the slider above it, and set the echo under
> "Tuning". When it sounds right, press "Copy settings as JSON" at
> the bottom of "Tuning", and send me all of what it copies, before
> you close or reload the page: the numbers under "Tuning" are not
> remembered.

What he sends goes into `SOUND_SETTINGS`, whole. Once the site is
running with it, ask everyone who moved one of the two sliders at the
top during the trial to load the page again and press "Reset the
mix".

**What lies between two people: not used here.** In core since 26
December 2026: a site may tell the voice code what lies between two
people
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
