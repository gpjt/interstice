# The Interstice

What this site is, and why it is built as it is. Keep it up to date as
the place changes: it is what the next person, or the next agent, reads
to learn what was meant.

## What it is for

The Interstice is the hub of a collection of World-wide WAD sites: the
space between worlds, from which every other place can be reached. It
is to those sites what a great railway terminus is to a country, but it
is meant to be somewhere worth coming back to, and not a menu of
destinations drawn in three dimensions.

The owner's brief (Giles Thomas, December 2026) asked for five things,
in this order:

1. The illusion of walking through a hand-drawn, crosshatched
   architectural print on aged paper.
2. The contrast between that monochrome place and the colour of the
   worlds seen through its portals.
3. Impossible, apparently endless architecture: Escher and Piranesi,
   the Wood between the Worlds, an ancient and infinite library.
4. Practical use as a hub that more destinations can be added to
   without redesigning it.
5. The quiet absurdity of its one inhabitant, the Cartographer.

The mood is timeless, peaceful, mysterious, intellectually playful and
now and then absurd. It is never sinister. There are no puzzles and
nothing to win.

The brief has two parts. **This repository is the first: the place.**
The second, the Cartographer, is a bot: a separate program in a
repository of its own, not yet written (see "The Cartographer" below).
The full text of the brief is not in this repository; the owner has it.

## What is there

**One tower, drawn for ever.** The tower is square, forty metres on a
side. In its middle is the Concourse, a platform round an open eye in
which an armillary sphere turns on nothing. Four bridges cross a well
to a gallery that runs right round behind an arcade. The gallery's
outer wall is a row of arches, five to a side, and each arch is a
portal or is waiting to be one. Seven metres up is a second gallery,
whose way out is a bridge that stops half way across the chasm, and
seven above that a third, the stacks, nearly all shelves, with a
window where the others have a way out.

Seven metres above that is the first gallery again. It is not another
like it: it is the same one. The tower repeats every twenty-one
metres, upward and downward, for as far as can be seen, and other
towers, the same tower, stand fifty-six metres away in every direction
across a chasm. There is no sky and no ceiling: distance fades into
bare paper.

**The repeat is real, going up and down.** A flight of steps climbs
from the east bridge to the middle gallery, and another from the west.
From the middle gallery two long flights cross the whole well in the
air, held up by nothing, to the top gallery. From the top gallery a
flight climbs to a bridge of the Concourse: the one the visitor set
out from. "Go upstairs until you find yourself downstairs" is a true
direction here. Sideways the repeat is only seen: the bridges that set
out across the chasm stop half way, and so do the ones that come to
meet them.

**No door is seen twice.** The tower repeats every three storeys
because from any floor a visitor can see two floors up and two down
and no further, so a portal and its copy are never in view together.
The owner checked that by eye (December 2026). The other towers have
no portals in them at all: their arches are blind.

**Everyone is in every tower.** Because the tower repeats, so does
whoever is in it. A visitor who looks across the chasm from a balcony,
or far enough up the well, sees a figure standing exactly where they
stand: it is themselves. Other visitors are drawn in the copies too.

**The look.** Ink on yellowed paper, and nothing else. Tone is laid
down as hatching, never as grey, and the hatching is a hand's and not
a machine's: separate strokes of a pen, laid in patches of a dozen
side by side, each patch leaning its own way, deep shadow worked over
two and three times. Outlines wander a little and vary in weight;
distance thins and bleaches the ink. The only colour is what is seen
through a portal, the wash it spills on the floor in front of it, and
the names over the visitors, who come from outside ("Decisions",
below, has the rule). What is seen through a portal is
a little faded, like a coloured plate in an old book, and paler the
further off it is seen from: across the place it is mostly paper.

**What else is in it.** Plaques over every arch in an old printer's
typeface: a destination's name and a catalogue number that follows no
order, or, over an arch that leads nowhere yet, "Reserved", "Not yet",
"Here, formerly", "Ask the Cartographer", "Do not ask the Cartographer".
Bearings over the arcade ("North, provisionally"; "South, formerly
North"). Shelves of books and rolled maps. Maps of places that cannot
exist, one of whose islands is the map. Doors and windows in the outer
walls and in the piers where there is nothing to stand on, some of them
on their sides or upside down. Flights of steps whose undersides are
also flights of steps.

**What the Cartographer has left.** He is not here, and the place
says so. In the stacks, against the north wall beside the window, is
the desk he stands at: a sloping top, a drawer, a shelf of books
under it, an inkwell with a quill in it and a candle burnt down on
the ledge, a basket of rolled maps beside it. On the slope is a map
he is drawing, with his pen lying where the line stops and his
spectacles on the sheet. It is a plan of the tower. Being in the
tower, the desk is in every copy of it.

About the tower are slips of paper in his hand, signed "C.", each
somewhere a visitor passes, and together they lead up to the desk: one
pinned under the cap of the post at the corner of the balustrade round
the eye of the Concourse, to the right of whoever arrives ("Gone to
the stacks. Do not wait."); one beside the arch that the broken bridge leaves by ("Back
five minutes ago."); one on the pier that faces whoever climbs the
long flight to the east; one by the window in the stacks; one on the
shelves next to the desk; and over the desk, "Back in five minutes."

Three things there are different every day, and the same for
everybody who comes that day (the day is Greenwich's, and turns at
its midnight). The map has one thing more on it each day for eleven
days, the last of them himself, marked "Self (one of)", and on the
twelfth is a clean sheet with "Begun again." on it. On its last two
days the plan also has two very small koi between the bridges' ends,
one pale and one dark, head to tail, with "Koi (two)" under them. An
erratum on the desk has a number one higher than yesterday's, and
one of twenty-one corrections, the last of them "for ‘carp’ read
‘koi’." (2 January 2027; the day that has both comes once in
eighty-four, and 20831 is one). A slip over the desk says what was surveyed today and
what was found, one of nineteen. A visitor who stays past midnight
has yesterday's until they reload. `#day=` and a number after the
address shows another day (`src/50-furnish.js` says how the days are
numbered).

**The directory.** On the Concourse, in front of the balustrade round
the eye and facing whoever arrives, is a reading stand with a plan on
its sloping board: "A true plan of the Interstice: this floor only,
corrected". It says which arch leads where. Each of the portals
(six, since 28 December 2026) is drawn in its own arch, heavier than the arches that lead nowhere,
with its name and its number from the plaque over it beside it. The
plan lies the way the place does: its north is north for whoever
stands reading it, so the mark for a portal is in the direction of
the arch. A small mark says "You are here. (Also there.)".

It is a plan of the one storey, and says what is on the others:
beside it the tower is drawn from the side, a storey to a row. "This
floor. Portals: six." "A gallery. Half a bridge. Portals: none."
"The stacks. A desk. Portals: none." Those counts are true, and are
counted from the portals there are. The owner asked for that (19
December 2026): the plan showed one level and did not say so. Above
the stacks and below this floor are two more rows in broken line,
marked "Tabulatum incognitum" (an unknown storey) and "Terra
incognita". They are the same three storeys again, and the plan does
not say so: the first version did ("This floor, again"), and the
owner had it changed, so that a visitor finds the repeat by climbing.

The rest is the Cartographer's and no help: a compass marked "North,
provisionally", a scale of "1 to 1, elsewhere", flights marked "Up"
and "Down (see Up)", "More of the same" beyond the west wall, and
"All portals verified. Nothing else is." signed "C.". The words are a
first draft, like those of his notes.

The owner asked for it (19 December 2026) because finding the five
doors depended on the Places button, which does not list them. The
portals are put on the plan from the list the portals themselves are
made from, so a new destination is on it without being drawn. The
stand is solid. The owner was unsure of where it stands until he had
seen it there, and then kept it (19 December 2026, once the colour
was off the plan). `STAND` in `src/40-scene.js` is the one thing to
change to move it.

The owner asked for the Cartographer's traces (December 2026) as a way of making the place
worth coming back to and worth climbing, and of having the
Cartographer's absurdity without the Cartographer. The first slip was
at first a folded card stood on the rail; the owner found that it
looked oddly balanced there and had it pinned to the post. The words
are a first draft: he is to go over them when he has seen them in place.

**Two koi.** In the chasm north of the tower, between the end of the
broken bridge and the end of the one that comes to meet it, two koi
swim round and round as if the chasm held water (2 January 2027).
They are in ink: one pale with a few dark patches, one dark with a
pale saddle, each about a metre long. Nothing points to them. A
visitor who walks to the end of the bridge, where there is no
balustrade, and looks down sees them come out from under their feet;
they are seen from the belvedere below it as well, and perhaps just
over the sill of the window above. There is one pair, and it is
always five metres below the eye of whoever looks, so each visitor
has their own and no two people on different floors see them in the
same place; where they are on their round (52 seconds) comes from
the clock, so at that they agree. They are not solid and make no
sound, and for a visitor who has asked for less motion they hang
still. The owner wants koi, and "Flow, my tears", somewhere in each
of his sites and not prominent; here the song is the chant.
`?tour=koi` after the address shows them, and the Cartographer's
word on them ("Decisions" says how the place was chosen).

**Sound.** Mostly silence. The visitor makes no footsteps: a robe
moves as they walk, and that is all. Now and then someone else walks,
far off, where nobody is; a pen on paper; a page turned; the building
settling; and close to a portal a little of what is on its other
side: rain at Amagasa Street's, the sea coming in at the Palazzo's,
wind at Hainmoor's, and at Nerathis's deep water and bubbles rising.
At Tallowwick's it is music: a lute, fifteen seconds of it, which
that site's owner gave (18 December 2026), played over and over while
a visitor is near and from its beginning when they come near again.
It was the one sound here that is a file (`static/sounds/`, 124 kB)
until Vaporum Base's radio (below);
the portal is silent until it has come. Its level was set by
measurement to be as loud at its loudest as the sea at the Palazzo's,
which the owner had found right. It was made to go round, and its end
runs straight into its beginning with nothing laid over the join.
At Vaporum Base's (28 December 2026) it is two things. Under
everything, the air being moved round a sealed building, steady,
made in the page as the others' sounds are. And over it, people out
on the Moon's surface talking to each other by radio, a beep after
each has spoken: that site's own sound, which a visitor there hears
on going outside, copied from its repository
(`static/sounds/radio-english.mp3` there at its commit `9c8ecf8`,
`static/sounds/vaporum.mp3` here; its `docs/sound` says what is
said and how it was made). It is a second file, 564 kB and 197
seconds long, most of which is silence: five conversations with
fifteen to twenty-five seconds between them.

The first cut had a chime of two notes there instead, made in the
page, and he was told it was the part least sure. The owner: "I
agree that the two-note chime doesn't quite work" (whether he had
listened to it on the server here, he did not say), and he
suggested the radio, with a doubt: "it's from outside
and the scene is inside, so maybe it doesn't work." What was said to
him, and he agreed ("Sounds good!"): that the picture looks out
through the glass at the ship and the far building, so the radio
belongs to what is seen; that a portal's sound is a little of what
is on its other side and not a recording of the spot in its
picture; and that the voices of that place's lounge, which that
site also has, would be the wrong choice here, since this place has
voice chat and plain talk through an arch could be taken for
visitors who are really there, where the radio's narrow sound and
its beeps mark it as elsewhere. And four things about how it is
used: the air stays under it and the chime goes, since by itself
the radio would leave the portal silent for most people who pass;
each time a visitor comes near it begins at one of its five
conversations, by chance, and not always at the first; it is asked
for only when a visitor first turns the sound on, being four and a
half times the size of the lute, so nobody who keeps the sound off
downloads it; and its level is set by measurement. At the arch the
air measures -46 dB and the voices as they speak -41 to -43: under
the rain (-40), the loudest portal, and over the sea at the
Palazzo's (-44), which the owner found right. Like the other
portals' sounds it also goes into the building's long echo, and he
was told that this might blur speech. **He listened to it the same
day, on a server here, and kept all of it:** "That works really
well! The echo actually is quite atmospheric -- it would not make
sense in-world on Vaporum, but it does in the context of sounds
from it being heard in the Interstice." So the level and the echo
are his, as the other portals' are.

And a chant, far away, which comes for half a minute or a minute and
is gone for a minute or more. It is John Dowland's "Flow, my tears"
(1600), very slowly and one phrase at a time: a phrase, sung by one
side of a choir with the song's lowest part under it; then everybody
comes to rest on two notes a fifth apart; then silence. There are
twelve phrases, split as the owner gave them, and each strain is
sung once (the song has each twice, to different words).

Which phrase is sung is told by the clock: every two minutes begins
the next, so everybody in the place hears the same phrase at the same
moment, and the song comes round every twenty-four minutes. Somebody
who arrives while a phrase is being sung hears nothing of it and
waits for the next, which is at most two minutes.

It is loudest out over the well and faint in the galleries, and is
meant to be hardly noticed. Its pitch follows the visitor's height,
one octave to a turn of the tower, and every voice sounds in four
octaves at once, fading out above and below: so climbing carries the
chant up and it is never any higher, as the stairs are.

All of it is made by the page from noise and a few tones: nothing is
downloaded. The loudspeaker at the top of the page turns it on and
off, and it is off until a visitor first presses that ("Decisions",
below, says why that changed). No switch after the address is for the
chant any more. (Until 23 December 2026 there were five:
`#chant=plain`, which left out the part under the tune,
`#chant=loud`, `#chant=still`, `#chant=off`, and `#chant=start`,
which sang the song from its beginning, a phrase every ten seconds
or so, whatever the clock said. Shown every switch
the two sites still read, the owner had those that were for trying
something taken out that day, and kept `#clock=`, `#day=` and
`#chant=start`, which are for seeing and hearing what comes
seldom. The four can be read at `git show 999c80b:src/70-sound.js`.
On 1 January 2027 he had `#chant=start` taken out as well: "We can
drop chant=start". It can be read at
`git show 3bd2ae3:src/70-sound.js`. `#clock=` still puts a visitor
just before any phrase.)

## Places

| Name | Where | In the menu |
|---|---|---|
| Concourse | the mouth of the south bridge, looking north across the Concourse | yes; where visitors start |
| Upper gallery | the west side of the middle gallery, looking across the well | yes |
| Belvedere | the balcony outside the north wall, over the chasm | yes |
| Broken bridge | on the bridge that sets out north from the middle gallery | yes |
| Palazzo door, Amagasa door, Hainmoor door, Nerathis door, Tallowwick door, Vaporum door | just inside each portal, back to it | no: each is where that site's portal to here should put people |

## Destinations

| Portal | Leads to | Asks that site for | Bay |
|---|---|---|---|
| Palazzo Lariano | `https://palazzo.gpjt.dev/` | `interstice-door` | lowest storey, north wall, left of the axis |
| Amagasa Street | `https://amagasa.gpjt.dev/` | `interstice-gate` | lowest storey, north wall, right of the axis |
| Hainmoor | `https://hainmoor.gpjt.dev/` | `interstice-gate` | lowest storey, east wall, left |
| Nerathis | `https://nerathis.gpjt.dev/` | `interstice-door` | lowest storey, east wall, right |
| Tallowwick | `https://tallowwick.gpjt.dev/` | `interstice-door` | lowest storey, south wall, left |
| Vaporum Base | `https://vaporum.gpjt.dev/` | `interstice-door` | lowest storey, south wall, furthest right |

Every one of the five sites now has a portal back to here (the owner
said so on 18 and 19 December 2026 and gave the names), so each portal
asks for the place beside that one, and a visitor steps out of the
door or gate they would come back through. The names are those
sites' own and differ: a door at three, a gate at two. The portals
back ask this site for the matching "door" place above
(`palazzo-door` and so on).

The owner walked all of it on the deployed site (19 December 2026, on
a desktop): into each of the five portals, arriving beside that
site's portal back; round, and back through it, arriving at the
matching door here. All ten were right. A few were tried on a phone
as well, and were right there. A name that is wrong does no harm (the
visitor lands at that site's first place), which is why it took
walking to know.

**Vaporum Base was added on 28 December 2026**, at the owner's
asking: a base on the Moon in the year 2000, as 1979 imagined it. He
named the arch: two to the right of Tallowwick's, whose plaque said
"Mislaid". That site's portal to here is in its arrivals hall and
its place beside it is "Interstice door", which is what this portal
asks for. **Its portal does not yet ask for the place made for it
here**: asked from outside on 28 December 2026, that site's page
asked this one for `concourse`, so a visitor coming from there
arrives at the mouth of the south bridge and not by the arch. It
should ask for `vaporum-door`, once this portal is deployed; that is
a change in that site's repository, and the owner has been told.
**This portal was deployed on 28 December 2026** (commit `ad1a04e`):
the owner reported "Deployed and confirmed working", and asked from
outside afterwards the public page was that commit's build, and the
picture and the radio's file those in the repository, each byte for
byte. That site's page still asked for `concourse` then; the owner
says that site's agent has the change on its own list, so it is not
kept on this site's ("To come back to").

The plaque over an arch that leads nowhere takes its words in turn
from a list, so a portal put in such an arch would have moved every
later plaque along by one: "Mislaid" to the next arch, and so on
round the tower. So that it does not, a portal's line may say what
its arch's plaque was (`was`), and that plaque's turn goes with it.
The five first portals were there before the plaques, and have none.

There are forty-eight bays that can hold a portal (four to a side on
each of three storeys; the fifth, on the axis, is a balcony, a bridge
or a window). Six are used. If there are ever more destinations than
bays, make the period taller (`STOREYS` in `src/40-scene.js`, and
`TOWER_H`), and not by putting a portal where its copy can be seen. **To add a destination**, see the
top of `src/60-portal.js`: one line there, a place by it in three
files, and a picture.

## How it is built

- **One shader draws everything** (`src/10-ink.js`). It has paper and
  ink and decides how much ink. Hatching is worked out from each
  surface's own coordinates in metres, so it is fixed to the surface
  and does not slide as the visitor moves; its spacing is chosen from
  how big a metre looks at that spot, so near and far are hatched about
  equally closely on the screen, and between one spacing and the next
  every other line thins to nothing. A line is drawn as strokes: the
  surface is divided into patches, so many lines wide and one stroke
  long, and each patch has a lean, and each stroke in it a beginning,
  an end, a bend and a weight of its own, all got from where it is, so
  that they are the same every time. Patches grow with the spacing, a
  few at a time. Outlines come from numbers each
  corner of a face carries: how far it is from each edge that should be
  inked. An edge is not inked where the surface only carries on: where
  two faces lie in one plane, are the same kind of surface and meet
  edge to edge, they are one floor or one wall built in two pieces,
  and there is no line between them. The builder finds those when the
  mesh is made (`finish`, in `src/20-build.js`). The owner asked for
  it on seeing a heavy bar across the floor at each end of a bridge
  (December 2026), and for every other line to stay. Where something
  else comes to the join from in front, a floor to a wall, the line
  stays, since that is a corner.
- **One mesh is the tower** (`src/20-build.js`, `src/40-scene.js`).
  Nothing is a three.js box: every face is written out corner by
  corner. The tower is described once and built three times, at three
  levels of detail, and each is drawn many times over at different
  offsets. Which copies are drawn is chosen every frame from where the
  visitor looks.
- **A balustrade is a flat panel with a post at each end.** Its
  balusters are drawn on the panel by the shader, which throws away
  what lies between them. Two things keep that from showing. Seen at
  an angle, the shader thickens each baluster by as much as a round
  one would hide, so a row closes up as a real one does. And a panel
  seen from its end is nothing, so every end that does not run into a
  wall has a newel in front of it (`posts`, in `rail`; a flight brings
  its own). The owner asked for both on 18 December 2026, having
  found an end with air where the balusters should be, and a gap
  between each bridge's balustrade and the arch it leaves by.
- **The repeat for walking** (`src/90-walk.js`). The floors and solids
  of one period are listed three times (a period down, here, a period
  up), and a visitor's height is kept within one period: whoever climbs
  out of the top is put at the bottom. What is drawn a period up is
  identical, so nothing is seen to happen. The server sees no jump
  either: it measures how far a visitor moves along the ground only
  (`node_modules/wwwad-core/docs/PROTOCOL.md`, "Positions"), and this
  is straight down. That is also why the sideways repeat is not
  walkable: the server would refuse the jump.
- **Plaques, maps, shelves, doors and windows are drawings**
  (`src/50-furnish.js`), made with canvas strokes when the page opens,
  on one sheet 2048 pixels wide and 3216 high, and pasted about the tower on flat
  panels. Nothing is downloaded for them but the typeface, IM Fell
  English, from Google Fonts; they are drawn first in the device's own
  serif and again when it arrives.
- **A portal's view** is a picture, a file in `static/pictures`, shown
  as if it hung four metres behind the arch, ten metres wide and seven
  and a half high: the part seen shifts as the visitor moves, as a view
  through a doorway does. Until the picture comes, and if it never
  does, the arch holds a sheet of slowly moving colour. Over each
  picture the portal draws what moves there ("What moves in the
  portals", below).
- **Walking** is the shared library `wwwad-walk`, unchanged. Seeing
  other people, names, sign-in, chat and the server are `wwwad-core`.
- **Visitors** are robed and cowled figures in ink, all of them
  white. The cowl is open at the front on a face that is all
  shadow, its point hangs behind, and it tips as its visitor looks
  up and down ("Decisions", below). A
  visitor's colour is on the name over their head. A bot is drawn as
  the Cartographer (below).

### The portal pictures

Five of the six are pictures taken of the places they show; the
other, Amagasa Street's, is painted here (below). A portal's picture
need not be a true likeness: the owner's view (19 December 2026) is
that it is this site's idea of the other place, as other sites'
portals are theirs, and that it should give the feel of a quite
different world, in colour, and not be in this site's ink.

Each of the five is 896 by 672, the first four taken on 17 December
2026 (Hainmoor's again on 22 December 2026, and Vaporum Base's on 28
December 2026, both below) from that site's own
scene with its own picture tool, looking level from eye height with a
field of view of 86 degrees top to bottom, which is what the numbers in
`src/60-portal.js` (`PORTAL_DEPTH`, `PORTAL_VIEW`) assume. A picture
taken otherwise will look wrong as the visitor moves past it. They were
taken from copies of the sites' repositories, so that nothing in those
repositories was touched, with (in each copy, after `node build.mjs`):

```
node node_modules/wwwad-core/test/tools/shot.cjs '{"w":896,"h":672,"shots":[{"out":"shots/portal.jpg","ui":0,"fov":86,"place":0,"pitch":0}]}'
```

and for two of them something other than `"place":0`:

| Picture | View |
|---|---|
| `palazzo.jpg`, `tallowwick.jpg` (and `amagasa.jpg` until it was painted) | `"place":0,"pitch":0`: where a visitor arrives |
| `hainmoor.jpg` | `"walk":[0.6,21],"yaw":2,"pitch":0,"part":0,"house":0,"t":100`, with `"cfg":{"clock":1205}` beside `"shots"`: on the path between two of the tall stones, the low ring ahead, the fog shut (below) |
| `vaporum.jpg` | `"walk":[-8.92,-48.24],"yaw":62,"pitch":0,"under":15.4`: in the lounge at the top of that place's tower, looking west over a table and four chairs to the windows and the ship on its pad (below) |
| `nerathis.jpg` | `"at":[0,6,30],"yaw":0`, with the log hidden as for Hainmoor. It was first taken without, and had that site's start-up log written across its top corner, still fading: the owner saw it in the portal. Retaken 18 December 2026 |

**Hainmoor's was taken again on 22 December 2026**, because that
place had been remade (21 December 2026) and the picture was still
of the old one, with its trilithons. The owner was shown three views
of the place as it is (where this site's portal puts a visitor; on
the path between the tall stones; the ring with the fog parted) and
chose the second. Of the third it was said to him, and he agreed,
that it gives away the parting, which a visitor is meant to come
upon, and that mist drifting over it would fight it. It was taken
in that site's own repository, not a copy, at its commit `ed5df1a`,
with nothing there changed: its tool takes a field of view, and
`part`, `house` and `t` hold the fog shut, the far house away and
the fog where it is after a hundred seconds of wind, so that the
same picture comes each time but for the paper's grain. The old
view was `"walk":[0,24],"yaw":0,"pitch":0`, with the log on the
black screen hidden first. Its numbers in `src/60-portal.js` were
found again with it: the skyline (0.44 of the way up), the mist's colour, which is that
picture's fog (read from the page at a spot of sky), and the second
of its two colours without a picture, which was a lilac grey for the
old sky and is the new one's pale fog.

What moves in it was made again too, the same day. With the new
picture deployed the owner said: "The mist is moving really slowly,
and the grass effect is more like a ripple in the bottom two thirds
of the grass below the neared stone." Both had been made for the old
picture. Its grass was drawn in tufts, which a sideways push made
lean; the new ground is a soft wash with nothing upright in it, and
the same push only makes it wobble like water. And pale mist shows
against the old grey sky and stones but hardly against the new pale
fog, so that little of its movement was seen. So the grass's leaning
is taken out, and in its place mist lies on the ground in patches
that the wind carries at a metre and a half a second, as that
place's own wind does: near ones cross the view in a few seconds
and far ones slowly. The banks on the skyline go nearly twice as
fast as they did, and all of it now goes from the left, the west,
where that place's wind is from (it went the other way).
He watched it in his own browser, on a server here, and said that
"the fog looks right now".
Deployed the same day, picture and mist both: he reported it, and
asked from outside afterwards, the public page was the build of
commit `516204b` and the public picture the one in the repository,
each byte for byte.

**Vaporum Base's was taken on 28 December 2026.** The owner proposed
a view when he asked for the portal, an upright picture of that
place's lounge: round chairs with red cushions, a table with two
cups on it, and through the window a ship standing on its pad on
the Moon; and said that the picture was this site's to alter. It is
the same view in the shape an arch here needs: four by three,
level, from eye height, 86 degrees top to bottom, which shows the
ship smaller and more of the room, with the ribs of the glass roof
overhead and black sky between them. It was taken from a copy of
that site's repository at its commit `9c8ecf8`, with nothing there
touched; that site's tool takes a field of view. Seven other views
were looked at first (where a visitor arrives, the arrivals window,
the concourse, the lounge's bar, two of its other windows, and the
glasshouse from outside). The place's own figures were not in the
view. Its two colours without a picture are the amber of that floor
and the teal of its cups.

Amagasa Street's and Nerathis's picture hooks take no `fov`. In the
copies, one line was added to each to take it
(`if (s.fov) { camera.fov = s.fov; camera.updateProjectionMatrix(); }`
before the frame is drawn). Nothing remakes a picture when its site
changes. Together the six are 562 kB (the first five 421: 434 before Hainmoor's was retaken, and 540 before the painted one, which is smaller).

Those two sites' pages fade their start-up log out, and the view in,
over their first moments, and the picture tool they had drew its frame
before that was over. The shared picture tool has since been changed
to run every such fade to its end first (`wwwad-core` from `73d34c3`,
which this site has; the keeper of the shared code found the cause).
A site still on an older version needs its log hidden as above. Either
way, look at the whole picture afterwards, corners included, at its
full size.

**Amagasa Street's is painted**, by `tools/amagasa-picture.cjs`, which
draws it on a canvas in the tests' browser and writes the file:

```
node tools/amagasa-picture.cjs
```

A narrow street at night: neon signs in Japanese standing out from
both walls, an arch over the street that says 雨傘通り (Umbrella
Street, which is what the name means), red lanterns, shop windows,
shutters and drinks machines, two people under clear umbrellas, purple
light at the far end, and a wet road with the whole street reflected
in it. It is laid out in metres and drawn in the same perspective the
others were taken in, so it sits behind its arch as they do. It has
no rain in it, on purpose: the picture that was taken of the real
place had rain frozen in mid-air, which would have hung there among
the falling rain the portal draws (the owner saw that before it
was built). And since it is not a likeness, that site can change
without this having to. The signs' words are real ones (noodles, a
bar, a chemist, karaoke and so on) and are written with a font from
the machine the tool is run on, so run it where a Japanese font is
installed and look at the result. The picture taken on 17 December is
in the repository's history. The tool also prints where one of the
signs is in the picture, the cyan one that says ホテル (hotel): that
sign stutters in the portal, which has to be told where it is (below).

### What moves in the portals

The pictures are still, and the portals are not (19 December 2026):
each portal's shader draws, over its picture, whatever would be moving
in that place. Nothing more is downloaded for it, and the pictures
are not changed. It is all in `src/60-portal.js`: `alive` in a
portal's line of `PORTALS` says which kind of movement, how much of
it (`strength`), and where things are in that picture (`where`); the
comment above `ALIVE` there says what each number is.

| Portal | Kind | What moves |
|---|---|---|
| Palazzo Lariano | `lake` | sunlight glittering on the lake, more of it toward the sun; lighter patches where wind crosses the water; the haze round the sun brightening and fading; the light on the paving coming and going as if clouds were passing |
| Amagasa Street | `rain` | rain falling, near, further and far; the reflections in the wet road shivering; drops landing on it; the hotel sign going bad for a few seconds now and then |
| Hainmoor | `mist` | mist blown from the left, which there is the west: banks of it along the skyline, so that the far stones come and go, and thinner wisps nearer; patches of it lying on the ground, crossing quickly when near and slowly when far (until 22 December 2026 the mist went more slowly and the other way, there was none on the ground, and gusts crossed the grass, which leaned: below) |
| Nerathis | `sea` | the whole view swaying slightly, as through water; a web of light moving on the sea floor; shafts of light from above; the weed leaning; bubbles rising |
| Tallowwick | `fair` | the string of pennants over the street fluttering; smoke from the two chimneys by the clock |
| Vaporum Base | `moon` | steam off the cups on two of the tables; the ship outside letting off a jet of gas from a tank every eleven seconds, which widens and is gone in about three; a red lamp on the ship's gantry that flashes twice and waits; an amber one on the mast of a far building that comes and goes slowly |

What to know before changing any of it:

- **`where` belongs to the picture.** The lake's glitter is put
  between two heights, the pennants along a curve, the smoke over two
  chimney tops, the stutter on one sign. A picture that is taken or
  painted again needs its numbers found again, by looking at it.
- **The pictures of Tallowwick and the Palazzo had things in them
  that the movement is laid over**: two wisps of smoke, which the
  drawn smoke rises through and leans the same way as; and the sun's
  own reflection. Amagasa Street's rain was the one that could not be
  laid over, which is why that picture was painted.
- **The shafts of light at Nerathis are laid out in the view, not in
  the picture.** A portal's picture gives way toward its top and
  bottom so that it is never run off, and that one also sways; shafts
  laid out in the picture were bent by both, and the owner saw them
  curve (19 December 2026). Anything that should be straight (a
  shaft, a beam, a wire) goes by the view (`inView` in the shader).
- **Pennants in front of a building move less** than those against
  the sky, since moving them moves that part of the picture, and a
  roof's edge would bend with them.
- **A visitor who has asked for less motion gets the pictures alone.**
  The movement is compiled out of the shader for them, not slowed.
- **Vaporum Base's was made from stills** (28 December
  2026): they show the steam over the cups, the jet leaving the
  tank and thinning, and each lamp lit on its gantry or mast, and
  nothing about how any of it moves. The owner watched it on his
  phone, on the deployed site, on 1 January 2027: "it looks
  great!" Nothing of the jet is drawn right of the window post that
  stands in front of the ship (the third number of its second set),
  since the post is nearer than the ship. That place has no air
  outside, which is why the jet spreads and is gone and does not
  drift. All of it is placed in the picture and not the view, so in
  the mirror beyond the picture's edge it is there again, as the
  ship and the cups are.
- **The owner watched the first five and approved them** (19 December
  2026, on his own machine, before they were deployed), with one
  change: the lake's glitter was made 30% dimmer than first drawn.
  The agent that built them saw stills only, which show that each
  thing is drawn in the right place and at a sensible weight, and
  nothing about speed. Each kind has one `strength`, and its parts
  can be turned down separately in the shader.
- **On the owner's phone the mist at Hainmoor had a hard upright edge
  on its right** that no desktop showed (19 December 2026, on the
  deployed site; the other four looked right there). It could not be
  reproduced here, so what was changed is what could differ from one
  graphics chip to another; **he has looked again and it is gone**,
  and the other portals are as they were. Two things. The smooth noise that
  shapes the mist (and the gusts, the cloud shadows, the shafts of
  light and the smoke) was worked out from a sine multiplied by tens
  of thousands, at the four corners of a square, and that sum can
  come out differently on different chips, which would put an edge
  where two squares meet; it is now read from the same picture of
  random numbers the ink is drawn with, which every device already
  draws rightly. And the mist was placed by where it is in the
  picture, so beyond the picture's edge, where the picture is met
  again in a mirror, it turned back along a line; it is now placed by
  where it is in the view. Stills before and after look alike. The
  owner, asked afterwards: he had been looking at the portal straight
  on, and the line was upright and moved with the mist. That is the
  first of the two and not the second, whose line would have stayed
  where it was and been seen only from one side.
- `npm run test:pictures` draws each portal twice, two seconds apart,
  and fails if one has stopped moving (`__dbg.portalMoves`); and
  again as for a visitor who has asked for less motion
  (`test/door-still.json`), when none may move.

## The Cartographer

The Cartographer is the Interstice's one inhabitant: a scholar who maps
the place and the worlds joined to it, which cannot be done, and who is
in several places at once and thinks nothing of it. He is the second
part of the brief and **is not built yet**. He will be a bot, which is
a separate program with a repository of its own
(`node_modules/wwwad-core/docs/BOTS.md`; `gpjt/wwwad-bot-template` is
the one to copy); no bot's code belongs here.

What this site already does for him:

- **Any bot is drawn as the Cartographer**: taller than a visitor,
  bearded, in a broad hat and spectacles, an atlas open in his hands,
  and with no colour (`src/80-visitors.js`). If the owner lets in
  several bots, or one program connects several times, each is the
  Cartographer, which is how the brief has it.
- Bots are drawn in the copies of the tower like everyone else, so he
  can be seen in several places from one spot even when he is in one.

**This is to change.** The owner has since decided that a site should
not know about bots (December 2026). The figure drawn here is kept for
now and will be moved out of the site once visitors, and so bots, can
bring avatars of their own; that has to be made in the shared code
first.

What it does not do: a bot has a position and a heading and nothing
else, so he cannot sit, or stand on the underside of a staircase.

His writing desk is built, in the stacks, with his notes about the
tower ("What the Cartographer has left", above). None of that knows
whether there is a bot: it is furniture and paper. A bot that wants
to stand at the desk can be told where it is; the desk is not told
about the bot.

The armillary sphere keeps the song's time (19 December 2026). Its
three outer rings are a cage that turns slowly as it always did, with
the world inside. The three rings within swing each about a diameter
of its own, at a rate of its own, so the sphere is always slowly
rearranging itself. As the chant begins "Flow, my tears" again, once
in twenty-four minutes, all three lie flat in the cage's horizon
ring, one inside another like a target; for half a minute before they
can be seen closing, and after, opening. As each of the other phrases
begins, every two minutes, two of them lie flat and the third does
not. Nothing in the place says so. It goes by the visitor's own
clock, as the chant does. For a visitor who has asked for less motion
the sphere is still, with its rings at the angles they used to have.

It has no axis any more. There was a rod through its poles, and a
ring that swings across the horizon passes through the poles at every
half turn: the rings cut through the rod, and the owner saw it the
first time he looked. Hanging the rings on the axis, to turn about it
as a real armillary sphere's do, cured that and was dull. The owner
chose to take the axis away: the sphere hangs on nothing in any case.
The second of the inner rings was made smaller (1.02 m, from 1.2) so
that the three can lie inside one another, and each keeps to a shell
of its own size, touching nothing.

Seen in pictures in line, half a minute before, and at a phrase's
beginning; a test gives the angles (`sphereAt` in
`src/50-furnish.js`, `__dbg.sphereOff`). Nobody has yet seen it come
into line while hearing the chant begin.

One of his sheets has got away (19 December 2026). A loose sheet from
an atlas, 72 cm by 50, falls down the north-east corner of the well,
sliding from side to side and banking as a leaf does, and coming
slowly over, so that from any floor both faces are seen: a piece of a
map ("Sheet XIV (not lost)") and a bare back. It is the same sheet
every time, since the tower repeats. It falls a storey in sixteen
seconds, and there is a sheet in every other period of the tower, so
it is 48 seconds going through a period and then for 48 seconds there
is none (the owner's choice: with a sheet in every period it came by
too often, and slowed to come by less it looked wrong). The page moves
a visitor a period down when they have climbed one, and moves the
sheets with them so that they do not jump; so two visitors who have
climbed a different number of periods, one odd and one even, see the
sheet 48 seconds apart though they are drawn side by side. Where it is comes from the clock, so
everybody sees it in the same place. That corner is the one part of
the well with nothing across it at any height, and a test says that
the sheet stays inside it (`looseAt` in `src/50-furnish.js`,
`__dbg.looseFalls`). It is not solid and makes no sound, and it is
left out for a visitor who has asked for less motion. It is drawn in
the home tower and above and below it, not in the towers round
about. Seen in pictures from the Concourse, from above and from
below; nobody has yet watched it fall in a browser, which is the
only way to judge the motion.

## What has and has not been checked

- **The tests** (18 December 2026, headless Chromium, drawing in
  software): `npm run check`, `test:page`, `test:walk`, `test:pictures`,
  `test:presence` and `test:portal` all passed, each run by itself,
  after the last change to what is solid. All five portals are in
  `test:portal`. The thirty-nine walking routes were recorded once, and
  each result was compared with a figure worked out beforehand from the
  plan (the figure is in each route's name).
- **Tours, for the owner to look at work as it is made** (1 January
  2027, the same browser; `docs/SHOWING.md`).
  `?tour=tower` after the address opens the page alone at a view,
  with a bar to step between views. It is the means and not a tour
  of the place: the one list, `tower`, has two stops for the tests
  (`?tour=tower.arrival`, where a visitor arrives, and
  `?tour=tower.gallery`, across the well from the middle storey).
  `npm run test:tour` passed, opened by a real address at a desktop's
  shape and a phone's: the bar, each stop on its own storey, the
  address following the stop with the rest of it kept, the page
  loaded again at the stop, no connection for presence, chat or
  voice, a shot that names a stop, a time and a nearer view asked
  for by a shot, the top storey, the time of day set by a stop, and
  on a phone the stop's other framing and a bar that fits. Its
  pictures were looked at, at both shapes, with the bar in them, and
  a view brought twice as near read as
  a closer drawing would (the plaques across the well can be read in
  it). Tried once besides, with the page's frames running: a stop on
  the middle storey holds, and so does a stop's zoom through a
  change of the window's size. `npm test` passed whole (exit 0) on
  the pins that came with it (`wwwad-core` `e7389ac`, `wwwad-walk`
  `6ef3ccb`). The owner opened both links from the working copy,
  served to his own device, the same day: "Looks good!" (which
  device was not said). Deployed by him that day (commit `8315054`):
  "Deployed and checked"; asked from outside, the public page was
  that build byte for byte. **Not known:** the cure for a touch
  numbered below zero has not been tried on an iPhone here, and is
  no longer waited for (the owner, 1 January 2027: "if and when
  someone with an iPhone uses it, hopefully they'll ping us if
  there is an issue"); and a
  picture that gives a time (`"t"`) from a walking view is now taken
  at that time, where it was taken a sixtieth of a second after it.
  Later that day the pin moved once more, to `wwwad-core` `47b8c79`,
  for the test tools alone (one site's browser tests at a time on a
  machine): `npm test` passed whole on it, and the page it builds is
  the one already deployed.
- **The cowl, and the head that tips** (1 January 2027, the same
  browser; "Decisions", below). `npm run test:gaze` passed, in two
  browsers against the real server: one visitor looks twenty degrees
  up, sixty down and level, and the other's page is told each and
  tips her figure's head as far about a neck that stays put, and no
  further than 34 degrees. `npm test` passed whole with it in (exit
  0). Looked at in pictures, with three stand-in figures looking up,
  level and down: from the front, a quarter, the side and behind at
  two and a half metres, close to at one metre, turned eight ways,
  from eight metres along a bridge (where the look shows little),
  and the four stops of `?tour=gaze` at a desktop's shape and a
  phone's. The owner looked at those stops on the working copy,
  served to his own device: "That is just right! Let's go with
  that." **Deployed and tried by the owner with two devices** the
  same day (commit `3f65c2c`; asked from outside, the public page
  was that build byte for byte): "Deployed and confirmed working.
  Movement is smooth and natural. Usefully, if two figures stand
  very close, and then I centre each one on the other's screen,
  we're looking straight down the centre of the hood, which gives a
  good proxy for eye contact. Everything looks just right!" So the
  head moving, which only stills had shown here, is seen; which
  devices they were was not said. That two people who centre each
  other look down each other's hoods follows from the view being at
  the middle of the cowl's opening (`EYES`): keep it there. Nothing
  about any of this changes what a page sends: the look was already
  sent.
- **"Tuning", the build's checks and the shorter `AGENTS.md`**
  (2 January 2027, the same browser; `wwwad-core` at `c8f8e23`).
  `npm test` passed whole on the new pin, and `npm run check` with
  the size check in it. The sound menu was looked at in pictures at
  a phone's shape and a desktop's, for someone who had joined in:
  no "Tuning" at the plain address; at `?sound=tune`, "Tuning" open
  with its controls, in ink; and a number moved there back at the
  site's own after a reload, with nothing of it kept in the
  browser. `docs/SHARED.md` has the whole account. **Deployed and
  checked by the owner** the same day (commit `16cf9d0`; the public
  page was that build byte for byte): he found the same three
  things on the site itself. **Not checked:** how it sounds, which
  is the owner's.
- **The koi** (2 January 2027, the same browser). Looked at in
  pictures: from the end of the broken bridge and from the belvedere
  at a desktop's shape and a phone's, from straight above and from
  one side close to, and the desk on day 20831, where the plan's koi
  and the erratum can both be read. `npm run test:papers` says that
  they are as far below the eye from the belvedere as from the
  bridge a storey up, and that nothing of the tower's to walk on or
  bump into is in their round; `npm test` passed whole with them in
  (exit 0). The owner looked at the working copy,
  served to his own device, and chose the place: "The broken bridge
  is right"; and of the finished version, with the desk reached by
  the tour's arrows, "That looks excellent!" **Deployed by the
  owner the same day** (commit `1ace1f6`; asked from outside, the
  public page was that build byte for byte): "Live site deployed and
  working." He had looked at the trial on his phone, so a phone has
  drawn the koi's shader, and he has seen them swim: "I was actually
  checking your original design on my phone, so it's been checked
  there already." The agent has still seen stills only.
- **Voice, and the sound under the shared loudspeaker** (22 December
  2026, the same browser): `npm run test:voice` passed, in two
  browsers against the real server. It shows that the loudspeaker
  and its slider work the tower's own sound (off for a new visitor,
  on at a press, half at 50%, off again), and that a voice from a
  sound file gets from one page to the other, is played, and comes
  from the side its speaker is on. `npm run test:sound` passed with
  the sound turned on through the loudspeaker. Looked at in
  pictures: the row of buttons for someone who has joined in, on a
  desktop and a phone; the menu open on each; what a new visitor
  finds. **Not checked, because no test can:** how a voice sounds
  here, whether a real microphone works, how voices sit against the
  chant, and any of it on a real phone or on the deployed site.
  (The owner has since spoken in the place with someone, and set its
  mix: "To come back to".) After the owner's mix went in (the same
  day, `wwwad-core` at `2d7a06a`): the whole of `npm test` passed,
  `test:voice` showing as well that a visitor who has moved no
  slider is played voices at 65% of full; and the phone's menu was
  looked at open, clear of the plaque, both sliders reading 100%.
- **The portal to Vaporum Base** (28 December 2026, the same
  browser): the whole of `npm test` passed, run by itself with the
  code as it is committed, `test:portal` walking into the sixth
  portal and arriving by it. Looked at in pictures: the arch from in
  front, close to, from one side and from the Concourse, with its
  plaque, and the next arch's, which still says "Here, formerly";
  the arch without its picture; the middle of its picture enlarged at three moments, for
  the steam, the jet and the lamps; the directory's plan with the
  sixth name on it. Measured: its sound at the arch, beside the
  other five's, the air and the radio's voices each by itself; and
  `test:sound` stands a visitor at the arch and hears the radio
  there and not away from it. The owner then walked up to it on a
  server here with the sound on ("That works really well!", said of
  the portal with its radio; of what moves in the picture he said
  nothing by itself). **Seen by the owner on a phone** (1 January
  2027, his Fold, on the deployed site): "it looks great!" That was
  the one thing outstanding about how it looks: a shader that is
  right here may not be on a phone's graphics chip, as the mist once
  was not. **Not checked:** the walk through
  it either way on the deployed sites.
- **Looked at in pictures**: the arrival view at a desktop size and at
  a phone's; each kind of bay close to; a portal from in front, from
  one side and from across the well, with its picture and without; the
  balcony and the broken bridge; visitors and the Cartographer on a
  bridge; the plaques in their typeface.
- **Seen by the owner on the deployed site** (18 December 2026, at
  `https://interstice.gpjt.dev`): on a desktop, the place, the
  pictures in the portals, signing in with Google, and one visitor
  seeing another from a second window; on a phone, that it loads and
  that signing in and chat work. A second window that has not signed
  in is a watcher, and is shown other people in colours the server
  picks, not their own: the owner's visitor looked white from one.
  Later the same day, the newels and the balustrades beside the
  bridges, which he said had put right what he had found.
- **Not checked by anyone**:
  - **How it sounds.** The owner listened to the first cut and
    called its footsteps comical; they are gone. He has listened to
    the chant on a desktop (18 December 2026): it "sounds more like
    an organ than voices, but that's no bad thing", it "works pretty
    well" at its ordinary loudness, and the rising pitch was "a bit
    odd the first time" and then liked. The robe he found right on a desktop. On a phone, through its own
    speaker, the chant was fine and the robe too loud: such a speaker
    is loudest where the hiss of cloth is. So on a phone the hiss is
    now lower and about a third as much (`PHONE`, in `startSound`);
    he has not yet heard that. With the two set to play the same
    video equally loud, the phone was otherwise right (chant, and the
    treads, pen, page and creaks, all heard), and the desktop had the
    chant "a bit quiet" and those others "essentially inaudible". So
    the desktop now has the chant about 3 dB up, the treads 8 and the
    rest 10 (`MIX`, in `src/70-sound.js`). He then asked for the
    chant 2 dB higher again on a desktop and the robe 8 dB lower
    again on a phone, which is how they stand. With that the
    desktop is "just right" and the phone, heard on the deployed
    site through its own speaker, "perfect". With headphones on the phone the
    chant and the rest were right and movement had too much bass. The
    agent first took that for the low part of the robe and thinned
    it, which did not help and has been undone. It was the treads:
    each had a tone under it falling from 85 Hz to 48, which no small
    speaker gives and headphones give in full. That tone is now
    higher (140 Hz to 80) and a third as strong, on every device; he
    has not heard it yet. Then, having listened on a desktop
    with headphones, he had the visitor's own treads out altogether:
    "it's not clear what they are, and I don't think they add
    anything". The distant walker he likes and it stays. So movement
    is the robe alone, which he has heard on a desktop through
    speakers and through headphones and found good. On a phone the
    robe then could not be heard at all, through the speaker or
    headphones: the mix he had called perfect there had had the
    treads in it, and he had taken them for the robe. So the phone's
    robe is up 5 dB (now 3 dB under a desktop's, and its hiss 12
    under), and its distant walker, pen, page and creaks are up to 5
    dB under a desktop's, as its chant is. With that he found
    every level good, on the deployed site (18 December 2026). So
    the sound as it stands has been heard and approved on a desktop
    and a phone, each through its speaker and through headphones.
    That was with the chant as it first was: the song's opening,
    twice over, above a held A and E. The whole song, a phrase at a
    time, came after. He first heard its tune on a page made for the
    purpose that played the voice part plainly, in his twelve
    phrases: "notes and lengths are correct as far as I can tell".
    He has since heard the whole of it in the place, from the
    beginning (`#chant=start`, a switch since taken out), and found it good (18 December
    2026): that is the tune, the part under it, which the agent read
    from the same score and thinned to the notes the harmony turns
    on, and the note each phrase comes to rest on, which the agent
    chose. Nobody has compared the part under the tune with the
    score note by note; it has been judged by ear only. Measured, the
    chant is no louder than it was (about -45 dB over the well at a
    desktop's mix).
    At the portals he could hear the rain at Amagasa Street's, the
    Palazzo's "very faint", Hainmoor's perhaps, and nothing at
    Nerathis's. Measured, the four were 10 to 20 dB under the rain.
    They were set to be about as loud as it at their fullest, and
    Nerathis's higher in pitch, 240 Hz for 140. He heard that: the
    Palazzo's "just right", Hainmoor's wanting a little more, and
    Nerathis's heard in headphones and still not through speakers.
    So Hainmoor's is up 2.5 dB and Nerathis's 3, bubbles rise at
    Nerathis's in a pitch a small speaker can give (250 to 800 Hz),
    and Tallowwick's sound is taken out at his wish. Having heard
    those: "all sounds are now good" (18 December 2026). Measured in the doorway over a whole swell, at
    their fullest: the rain -42 dB and steady, the Palazzo's -43,
    Hainmoor's -40.5, Nerathis's -42, and two bubbles together
    about -42. (A swell takes up to fourteen seconds. The agent
    first measured over four, and gave him figures a decibel or two
    low for Hainmoor's.) The rest is measured in
    the tests' browser: the choir sings the notes it should (a test), and the
    parts stand in this relation, as loudness at the output: close to
    the loudest portal about -44 dB; walking, the robe alone, about
    -46; the chant out over the well about -48 and in
    a gallery about -60. (Those were before the two devices were
    given mixes of their own, and are a phone's but for its robe.) Whether that is a robe, a building and a
    choir, or hiss, thumps and an organ, only ears can say.
  - **How fast it is.** The tests' browser draws in software. At a
    desktop's settings the arrival view is about 395,000 triangles in
    12 draws; at a phone's, about 230,000. The hatching also costs more
    for each pixel than the ruled lines of the first cut did. Nobody
    has measured how fast a real phone or desktop draws it, or said
    that it is slow. `Q` in `src/00-setup.js` is where to turn it down.
  - **Whether the climb is seamless to the eye** on a real machine:
    it rests on the copies being identical, which the code makes them,
    and has been seen only in still pictures.
  - Any browser but the owner's own on his desktop and phone, and
    the tests' Chromium.
  - Whether a watcher's or a visitor's name sits over the right copy
    of a figure across the seam (below).

## To come back to

Things the owner has said he means to return to, kept here so that
they are not lost. As of 2 January 2027: one waits on avatars; and
one is decided against for now, and may be looked at again. (Two
more have left the list. A figure's head that shows where its
visitor looks was built on 1 January 2027: "Decisions", below. And
the suggestion of sliders for a site's own sounds under "Advanced"
in the shared sound menu, which was to be passed to whoever keeps
the template and core, the owner took up with core's agent himself
on 2 January 2027: "I'll have the convo with core now". It is not
this site's to pass on or to raise again; what comes of it will
arrive, if it does, as a change to the template. The suggestion as
it stood can be read with `git show 54d0a55:docs/DESIGN.md`. What
came of it arrived the same day, as the template's entry "the voice
numbers are the owner's 'Tuning', shown only at `?sound=tune`": the
section that was "Advanced" is out of a visitor's sight, and sliders
for a site's own sounds stay the site's to make for a while when
something is being chosen. `docs/SOUND.md`, "Tuning", has it.)

- **The Cartographer's figure** is to move out of the site, once the
  shared code lets each visitor, and so each bot, bring an avatar of
  its own (`AGENTS.md`, "A site should not know about bots at all").
  The shared code this site is pinned to since 30 December 2026
  (`wwwad-core` `081245f`) has avatars, and its notes say a site's
  bots may send one. They are off here at the owner's asking ("we're
  not going to enable that yet"), so this still waits: on his
  turning them on, and on the bot's side, which is not this site's.
  Put to him so on 30 December 2026: "Agreed re the cartographer."

- **What a floor or a wall does to a voice: not here, for now.** The
  shared code can be told what lies between two people (`between`;
  `docs/SOUND.md` has where its guide is). Here a voice carries 24 m and the storeys are 7 m
  apart, so people on different floors hear each other as if no
  floor lay between. Told of it, the owner (30 December 2026):
  "Let's put the wall-aware sound on our list. Provisionally we
  should do it for hainmoor's barrow, but I think that the
  Interstice is open enough that sound has many possible routes and
  so should not use it. But we can revisit". So it is not built
  here. (At Hainmoor it was built for the barrow that day, and for
  nothing else there; he tried it on the deployed site: "That worked
  well!") Do not build it here unless he asks.


And two things are done with, and kept here for what they leave:

- **Someone who turns their microphone off and on is heard again**
  (`wwwad-core` `39b4d7e`, deployed here and at Hainmoor by 28
  December 2026: both public pages were the builds that have it).
  No test in either site shows it. **Tried by the owner with two
  devices on 28 December 2026, on both deployed sites, and it
  works** ("That all worked!"): one speaks and is
  heard, turns the microphone off and on, at once and after a
  minute or more, and is heard again, each way round. Of Hainmoor
  he added: "it seemed to take a second or two for the mic to come
  back after the off/on, but it did come back (and Hainmoor is
  noisy enough on its own that it can be hard to be sure)." Read in
  the shared code, not measured: a listener plays a voice 0.12 to
  0.4 seconds behind, so a wait longer than that is on the
  speaker's side, where each turning-on asks the browser for the
  microphone afresh and starts its echo cancelling and levelling
  again.

- **Voice chat, and the sound** (22 December 2026). The owner tried
  voice with a second person on the deployed site, and gave from it
  how voices sound here (a long, bright echo) and how the two sit
  together: the tower as it is made, and voices at 65% of full. Both
  are in the site as he copied them (`SOUND_SETTINGS` in
  `src/85-voice.js`; "Decisions", below). Later that day: "the sound
  is, I think, just right on Hainmoor (and, in fact, on the
  Interstice)." So nothing about the sound or about voice waits on
  him, the twenty-four metres a voice carries included, and none of
  it is to be changed without his asking. The mix (commit `f4ef8a6`)
  was deployed at some time before that night's update, which his
  pull showed starting from it; whether before or after he said
  this is not known here. If voices ever seem too quiet to him alone, his own
  browser may still remember its slider at 65%, on top of the
  site's: "Reset the mix" in the sound menu puts that right.

Looked at since and done with (the owner, 19 and 20 December 2026):

- **The portals, now that they move.** He liked how they looked and
  thought there might be changes to make, since they are where the
  colour is and moving had made it busier. His answer was to fade
  them with distance ("Decisions", below), and nothing else about
  them is waiting.
- **The Cartographer's words**, every one of which he read and
  passed, with two changes (a plaque "Elsewhen" beside "Elsewhere"
  in place of "Awaiting a world", and the nineteenth erratum's
  singing made eldritch chanting).
- **On a real phone**: the directory's plan, the moving portals, the
  mist at Hainmoor, whose hard edge has gone, and the portals fading
  with distance.
- **The sphere and the chant together**, which keep time: the rings
  come into line as the song begins again. That need not be waited
  for: `#clock=1410` after the address, and a reload, puts that
  visitor's clock half a minute before it.

## Known shortcomings

- **A name is over one copy of a figure only**: the one in the
  visitor's own period. Someone standing just above the seam, seen from
  just below it, is drawn close by (as their copy) with their name
  twenty-one metres away.
- **A balustrade has no thickness.** Looked down on from close above,
  along its length, the panel of balusters is a sheet between the
  rail and the plinth. The newels hide its ends and nothing hides
  that.
- **Copies further above and below are plainer**, by how far they
  are from the visitor's eye (`Q.whole`, in metres). A copy changes as
  the visitor climbs toward it. It is some way off when it does, and
  the change has not been seen in pictures; nobody has watched for it
  in motion.
- **Seen steeply from one side, a portal's picture is met again in a
  mirror** at its edge, since the picture is flat and has no more to
  show. It replaced streaks, which were worse.
- **The Cartographer's papers are flat.** The map, the erratum and
  the spectacles on the desk are one drawing laid on the slope, and
  the slips on the walls have no thickness. From very close and from
  the side that shows.
- **The desk and what is on it have been seen in pictures only**, on
  a desktop's size and a phone's. Nobody has yet walked up to it on a
  real phone to see whether the smallest writing (the erratum, and
  the long slip by the stairs) can be read there.
- **The directory's plan has room for the portals there are.** A
  name is written beyond the wall beside its arch. Two portals in
  neighbouring arches of the north or south wall, on the same side of
  the middle, would have the second one's name a line further out with
  its leader through the first; a portal in the west wall has seventy
  points of margin for its name, which is shrunk to fit; and a portal
  on an upper storey is drawn at its arch on this plan of the lowest,
  with "one up" or "two up" after its name. None of that has been
  seen, since no such portal exists. **Under the south wall there
  is no room for the line further out**: it would be off the sheet.
  That was seen on 28 December 2026, when Vaporum Base's portal was
  put in the last arch of the south wall. A name at the end of a
  wall was then set further out whatever stood beside it, and this
  one came out half off the sheet and across "You are here.", which
  was written under that corner. Now such a name is set further out
  only if the arch beside it is a portal too, and "You are here." is
  written under the plan's other southern corner when a name has
  its usual one. Still wrong, and not seen: two portals side by side
  on one half of the south wall; and a portal in each of the south
  wall's two end arches, when "You are here." would be under a
  name.
- **On a phone held upright the plan is wider than the screen** from
  as close as a visitor can get: a step back shows all of it. The
  owner has read it on a real phone (19 December 2026).
- The six portals are on the north, east and south walls of the
  lowest storey. The west wall and the two galleries above have none
  yet. Nothing depends on which arch a portal is in.
- The outer faces of the far towers have no doors or windows (the
  nearer ones do): they are too small to see at that distance.

## Decisions

Choices that someone might otherwise undo by accident.

- **The hatching is loose, on purpose.** The first cut ruled its
  lines, straight and even, as an engraver does. The owner found that
  mechanical and asked for something more organic, with a ballpoint
  drawing of a hand as the example (18 December 2026): short strokes
  in bundles, overlapping, at angles that drift. `uStroke`, `uPatch`,
  `uLean` and `uSwerve` in `src/10-ink.js` are how loose it is.
- **The koi are under the broken bridge, one pair, and not easy to
  come on** (2 January 2027). The owner asked how koi could be
  fitted in, not prominently. Of what the agent offered he took all
  three: two koi circling far down the well, koi on the
  Cartographer's map now and then ("a nice little easter egg"), and
  an erratum. He asked that the pair be "just one instance -- not
  repeated like the floors -- always the same distance down from the
  viewer. That would differ for different viewers at the same time,
  but i think that's OK." Built in a corner of the well, they could
  not be looked down on: a balustrade's coping hides whatever is
  more than about fifty degrees below level, so they were seen only
  from across the well, small, and lost in its hatching even at
  1.6 m long with an outline drawn round them. The agent tried the
  chasm under the end of the broken bridge as well, where there is
  no rail, and showed him both. He chose it: "The broken bridge is
  right, I agree. It's less immediately obvious -- something people
  can find without getting their face rubbed in it, which I think is
  a risk with a deliberately still scene like the Interstice." So
  do not move them somewhere they are seen without being looked for,
  do not add a sign to them, and do not give the tower a pair to
  every period. They take no colour, from a portal's light or
  anywhere. The agent had said the koi would be on "his sea chart":
  his sea charts do not change, and it is his plan of the tower that
  is drawn day by day, so they are on that, where the chasm is.
- **A figure's head is a cowl, and it tips with its visitor's view**
  (1 January 2027). The owner found, with two devices on the
  deployed site, that nobody's head showed whether they were looking
  up or down (30 December 2026). The head was then a round hood with
  a dark patch for a face, one shape with the robe. It was made a
  mesh of its own that tips about the neck as far as the visitor
  looks, to 34 degrees either way (the template's number; a visitor
  can look 77). Shown that in views of three stand-in figures, it
  read from the front and hardly at all from the side, since a round
  head has no front in profile; a hood with a point behind was
  offered beside it, and the owner saw a cowl in it: "I actually
  read the peak as more of a cowl, and that might actually work
  well." Of the first cut of that: "the front still looks like a
  black square painted onto a round front to the face. Can we make
  it clearer that it's a gap, with a face invisible due to shadows?
  I'm thinking rounding the outline, and having some small amount of
  'cloth' visible inside". So the cowl is built from its rim back
  to its point: an oval opening with a drawn rim, a band of its own
  cloth in light hatching just inside, deeper hatching behind that,
  and then solid ink, which is the one place in the tower where the
  paper is covered outright (hatching here never closes up). His
  answer: "That is just right! Let's go with that.", and of the
  deployed site, with two devices, "Movement is smooth and natural"
  ("What has and has not been checked", above). The views he
  chose from are kept: `?tour=gaze` after the address. The round
  head is gone. The Cartographer keeps his own head, hat and beard,
  and does not tip: he is a bot's figure (whether a bot sends a
  look at all was not looked into).
- **The portals are a little faded** (`PORTAL_FADED` in
  `src/60-portal.js`), and the colour they spill on the floor is
  light. At full strength the owner found they stood out too much.
- **A portal's colour goes toward the paper with distance**
  (`PORTAL_WASH` in `src/60-portal.js`; the owner's idea, 20 December
  2026, to keep the colour from getting the better of the ink). From
  the gallery in front of it, within 7 m, it is as above. From the
  far side of the place, 32 m and more, it is six parts paper in ten
  and half its colour gone, and half-way between from the middle of
  the Concourse. The colour it spills on the floor pales with it. He
  tried it more faded from far off (0.9, 0.8 and 0.7 for `most`) and
  came back to 0.6: "You can tell that there's something different
  there, but not quite what it is." He has walked it on a desktop
  and looked at it on a phone.
- **The sky is paper.** Fog is the paper's own colour, and the page
  behind the view is the same colour, so the place has no edge.
- **Portals on the flanks, infinity on the axes.** From the Concourse,
  each bridge points at an arch that opens on a balcony and, beyond it,
  on the same arch in the next tower and the next. The portals are the
  arches either side. So the four axes show that the place goes on for
  ever, and the colour is beside them.
- **The first place is at the mouth of the south bridge**, not on the
  Concourse itself, so that the first sight has the armillary sphere,
  two portals, both flights of steps and the arch on the axis in it.
- **The door places are left out of the Places menu**, so that portals
  are found by walking. The four in the menu are the views.
- **Colour is what comes from other worlds, and nothing of this
  place has any.** It is in three places: what is seen through a
  portal; the light that spills from it on the floor in front; and
  the name over a visitor, who is from elsewhere. The directory's
  plan had a wash of each portal's colour over its arch for an hour,
  to make the arches easy to tell apart; the owner had it taken off
  (19 December 2026): "the Interstice is losing something each time
  we add more colour", and being easier to read was not worth that.
  The figures were made white the same day for the same reason. So:
  what needs telling apart here is told apart in ink (a heavier line,
  a number, a name, a drawing), and colour is not added anywhere else
  without asking the owner.
- **The directory's plan does not say that the tower repeats.** That
  is for a visitor to discover (the owner, 19 December 2026). It hints,
  as the rest of the place does ("You are here. (Also there.)", "Down
  (see Up)"), and no more.
- **The directory says where the portals are and the Places menu
  still does not.** A visitor reads which way to go, and walks.
- **Visitors are white, and their colour is on their name.** They
  were in colour at first: a strong wash of the colour each had
  chosen, as a second exception to the monochrome after the portals.
  The owner found them too vibrant, taking the eye from the place
  (19 December 2026). Three other ways were drawn for him: bare paper,
  which lost the figures against the stone; a faint wash of the
  colour, like a tinted plate; and every figure washed with the white
  among the colours a visitor may choose, which he chose. It comes
  out a little paler than the paper. A visitor's own colour is still
  theirs and still sent to other sites: here it is the line round
  their name and a spot before it, which this site draws heavier than
  the shared code does (`src/page.html`). So somebody too far off for
  their name to show cannot be told from anybody else. The
  Cartographer is bare paper. `FIGURE_BODY` and `FIGURE_WASH` in
  `src/80-visitors.js` are the two settings.
- **A visitor's own figure in the other towers is white too**,
  whether or not they have joined in.
- **Sound is off until the visitor turns it on**, and the choice is
  kept in the browser (22 December 2026). Until then it was the other
  way about: on unless turned off, beginning at the first key or
  touch, with a Sound button of this site's own. That button went
  when voice chat came, because one loudspeaker now works everything
  a visitor hears, the tower's sound and people's voices, and it is
  the shared one that every site has. How it behaves was settled for
  all the sites together and is not this site's to change: off for
  someone who has never been here, so that a link makes no noise, and
  after that as they left it. What a visitor chose under the old
  button is not carried over. So the chant, the robe and what comes
  through a portal are heard only by someone who has pressed the
  loudspeaker, which a first-time visitor has not.
- **People who have joined in can talk** (22 December 2026): the
  shared voice chat, with a voice carrying twenty-four metres in a
  straight line, falling evenly from full close by to nothing at
  that distance. The owner chose it the same day, in place of the
  template's twelve, because the place is large and a listener is
  sent only the four nearest voices: from the middle of the Concourse
  it reaches the whole storey, and from a gallery it reaches the
  Concourse and the storeys overhead, and not the gallery opposite.
  It does not know the join where the tower comes round: someone on
  the top storey and someone on the lowest see each other one storey
  apart and hear each other as two storeys apart, at under half of
  full.
  The tower's sound is not turned down under voices: a place keeps
  its own loudness. Voices are turned down to it instead: the owner,
  with someone talking to him in the place, found them right at 65%
  of full beside the tower as it was, and that is the site's mix for
  a visitor who has touched nothing (22 December 2026;
  `SOUND_SETTINGS` in `src/85-voice.js`). For a day the tower was
  made louder to meet voices at full, since the shared code gave a
  site no way to turn them down; it was mended at his asking and the
  tower put back, because a place meant to be nearly silent should
  not be louder for everyone so that the few who are talking hear
  the right balance. The controls are drawn in the paper's colour and
  not the accent's, since nothing of this place is coloured.
- **No footsteps, and a chant.** The brief asked for footsteps and
  "probably no continuous background music". The first cut's
  footsteps did not work. The owner chose a robe and the building's
  answer to each tread in their place, and then, having heard it,
  the robe alone (the distant walker's steps stay), and asked for a chant "very
  background", swelling up the well, with "Flow, my tears" as its
  tune and recognisable as that (18 December 2026). It comes and
  goes, so there is still silence. He then found the opening alone
  "too repetitive" and asked for the whole song, a phrase at a time
  with the long silences between, and liked the agent's suggestion
  that the clock choose the phrase so that everybody hears the same
  one. The score it was read from is not in the repository. Tying its pitch to height was the
  agent's suggestion; `#chant=still` was how to hear it without, until 23 December 2026.
- **The sideways repeat is not walkable**, because the server would
  refuse the jump. If `wwwad-core` ever lets a place declare itself
  periodic, the broken bridges could be finished.
- **No shadows are cast.** Shade is which way a face looks, plus what
  the builder says is indoors. Real shadows would need a second pass
  over a great many copies.
- **wwwad-walk was kept.** The brief allowed replacing it. Everything
  wanted so far could be done by giving it more floors and adjusting
  the visitor's height afterwards.
