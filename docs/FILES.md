# Pictures, models and sounds

This is one of the guides that `AGENTS.md` points to: read it before
working on what it covers. The rules in `AGENTS.md` hold here too.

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
