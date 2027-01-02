# Helping the owner put the site on the web

This is one of the guides that `AGENTS.md` points to: read it before
working on what it covers. The rules in `AGENTS.md` hold here too.

**This site is on the web already**, on a machine of the owner's,
by `docs/DEPLOY.md`: he deploys by hand, and "Updating" there has
the two updates. `AGENTS.md`, "Rules", says when the commands are
given to him and which update it is. What follows is for putting a
site up afresh.

**Whether a running server has sign-in set up** can be asked of it
(with its own address in place of this one), before the owner is
told that people can sign in (`AGENTS.md`, "Rules"):

```
node -e "const ws = new WebSocket('ws://127.0.0.1:8780/ws'); ws.onmessage = (e) => { console.log('sign-in is set up:', JSON.parse(e.data).sign_in); ws.close(); }; ws.onerror = () => console.log('no server answered there');"
```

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
