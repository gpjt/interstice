# The place

What this site is, and why it is built as it is. Keep it up to date as
the place changes: it is what the next person, or the next agent, reads
to learn what was meant.

## What it is

A walled courtyard, twenty metres square, open to a plain sky. At the
north end a terrace a metre and a half up, reached by a flight of
steps. A yellow wall and a blue pillar to walk round. In the east wall,
a doorway of moving colour with a picture of a street in the rain in
it: a portal to Amagasa Street.

Everything is a flat colour but that one picture. That is by decision:
this is a template, and anything with a look of its own would have to
be torn out before the place could become something else. Each of the
four walls is a different colour so that a visitor always knows which
way they are facing.

The picture is there as the example of a file served beside the page
(a "static file"). To be rid of it, remove the `picture(...)` call in
`src/60-portal.js`, the file, and the two specs `test/door*.json` with
their line in `package.json`; the doorway is then the sheet of light it
is whenever the picture has not arrived.

## Places

| Name | Where | In the menu |
|---|---|---|
| Courtyard | the middle of the yard, facing the steps | yes; where visitors start |
| Terrace | on the terrace, looking back down | yes |
| Far corner | the south-west corner, looking across | yes |
| Amagasa door | just inside the portal | no: it is where a portal from the street would put people |

## How it is built

- The page draws the scene with three.js, from boxes and one cylinder
  (`src/20-build.js`, `src/40-scene.js`).
- Walking is the shared library `wwwad-walk`. It is given a list of
  colliders and a list of floors and knows nothing else about the
  scene.
- Seeing other people, their names, sign-in and chat are the shared
  code in `wwwad-core`, and so is the server. This site supplies how a
  visitor is drawn: a plain figure in their own colour.
- The steps are drawn as ten steps and walked as one slope.
- The picture in the doorway is `static/pictures/amagasa-street.jpg`,
  320 by 440, the shape of the doorway less a rim of 0.1 m. It is not
  in the page: the page asks for it once the place is up, and the
  doorway is drawn without it until it comes. It was made on 17
  December 2026 from Amagasa Street's own scene, in that site's
  repository (`gpjt/amagasa`), with:

  ```
  npm run build
  npm run shot -- '{"w":320,"h":440,"shots":[{"out":"shots/portal_view_for_template.jpg","ui":0,"walk":[0.8,30],"yaw":0,"pitch":14,"t":4}]}'
  ```

  and copied here. Nothing remakes it when the street changes.
- Under the steps and the terrace there is no floor, which is what
  keeps people out from under them.

## What has and has not been checked

Fill this in as you go: what the tests cover, what you looked at in
pictures, what has been tried on a real phone, and what nobody has
checked.

- The template's tests passed when it was made (December 2026), in
  headless Chromium at a desktop and a phone size.
- The picture in the doorway (17 December 2026): looked at in pictures
  from in front, close to and from one side, with the file and without
  it; the tests assert both states. Opened straight from disk, with no
  web server, the page starts and the doorway has no picture (seen in
  headless Chromium). It has not been seen on a deployed site, on a
  real phone or on a real graphics card.
- Nothing here has been tried on a real phone or a real graphics card
  by the template's authors beyond one test deployment.

## Decisions

Write down choices that someone might otherwise undo by accident: why a
wall is where it is, why a place is left out of the menu.

- The portal's place is left out of the Places menu so that portals are
  found by walking.
- The doorway's light shows as a rim round its picture, and is all
  there is until the picture has come: a visitor on a slow connection
  is in the courtyard at once, and the doorway reads as a way out
  either way.
