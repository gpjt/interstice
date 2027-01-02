# Showing the owner

This is one of the guides that `AGENTS.md` points to: read it before
working on what it covers. The rules in `AGENTS.md` hold here too.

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
   "commit it" (`AGENTS.md`, "Rules").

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
from, kept for the next change to the figure. **The tour called `koi`**
is the koi under the broken bridge from the bridge's end and from
the belvedere, and the Cartographer's desk on a day when his plan
and his erratum both have them: the views the owner chose their
place from (2 January 2027). **The tour called `tower` is two stops for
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
  make a tour because a guide says to: a plaque moved a little is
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
  pressing the stop's name. A stop with no `t` puts the view back
  and leaves that clock running: pressing its name starts nothing
  again, so a stop with anything in view that moves by that clock
  wants one, 0 if no moment is better than another. The loose sheet, the armillary sphere's
  rings and which phrase of the chant is sung go by the time of day,
  so that every visitor sees them together: a stop's `clock` puts
  this visitor's there (as `#clock=` after the address does when the
  page opens), and the sheet and the sphere are there at once. The
  chant takes it up only when the phrase being sung is over, and
  nobody has listened to that. The Cartographer's papers go by the
  date, which `#day=` in the link sets and a tour keeps; a stop may
  give a `day` of its own, and then the papers are that day's while
  the view is there, however the stop was come to. (The owner
  stepped to the desk by the arrows from a link with no day in it
  and found the day's own papers, with no koi: hence `day`.) If you make
  something new that moves, have it go by one of these two, and see
  that all that depends on the moment agrees when it is played
  again.
- **Let the owner try a choice with their own hands.** Where the
  question is which of two looks better, or how much of something is
  right (a weight of line, a size, a speed), a switch or a slider on
  the page, for a while, answers it faster than rounds of pictures:
  the sliders in the sound menu do this for how loud voices and the
  tower are (`docs/SOUND.md`). Show the number it is at, so that they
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
  broken. Press each stop's name too, with the sound on, where
  something in it moves or sounds. And say what you could not
  judge: a still picture does not show movement, and nothing here
  can hear.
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
