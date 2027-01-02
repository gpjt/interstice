# Putting the site on the internet

How to run this site on a machine of your own, at a name of your own,
with Google sign-in so that you choose who may join in.

The general account is wwwad-core's `docs/DEPLOY.md`
(`node_modules/wwwad-core/docs/DEPLOY.md` after `npm install`, or
[on GitHub](https://github.com/gpjt/wwwad-core/blob/main/docs/DEPLOY.md)):
what a deployed site is and what the web server in front of it must do.
This note is its steps with this site's names: it is called
`interstice`, is at `interstice.gpjt.dev`, and listens on port 8780.
To put it somewhere else, change the address throughout, here and in
`deploy/nginx.conf`, and the port if the machine already uses it.

Status, as of 18 December 2026.

- **Tried:** this site, added by the steps from "Installing" on to a
  machine that already ran sites of this kind: Arch Linux, a web
  server in front of nginx providing `https`, nginx serving the
  pictures, and the Google lines copied from another site's settings
  (step 3's second way). The page, sign-in with Google from a desktop,
  and one visitor seeing another all worked, and the pictures showed
  in the portals. On a phone the site loaded, and sign-in and chat
  worked. The check of the static files from outside (`static.cjs
  check`, under "Checking it") said `ok`: the file the same as the one
  in the repository, not sent twice when asked for again, and part of
  it could be asked for, which the site's own server never allows.
  (That was the check as it then was. It has been reworded since, with
  the shared code of 18 December 2026, and the new one has not been
  run against the deployed site.) The commands under "Is the
  machine already set up?" were run there first. The short form under
  "Updating" (a pull and a build, with no restart) was run once, for a
  change to the page alone, and a reload showed the change.
- **Not tried:** "Setting up the machine" on a new machine; its Debian
  and Ubuntu lines; the certificate in step 5; step 3's first way (the
  prompts), on this site; the site's own server sending the pictures,
  on a deployed machine; the long form under "Updating", with its
  restart; bots. If a tool's step fails, the
  tool's own documentation is the authority.
**Is the machine already set up?** If it already runs a World-wide WAD
site, skip "Setting up the machine, once" and start at "Installing":
the user, the settings folder and nginx's part are all there. Two
things to watch for there. Choose a port that nothing else on the
machine uses, as "Installing" says. And if `/etc/wwwad/allowed.txt`
exists, the other sites are using it as their list of who may join
in, and this site will share it; to give this one a list of its own,
use another file name wherever step 3 has that one. If the machine
runs nginx for other things and no site of this kind, read the note on
nginx in "Setting up the machine" before running anything there.

To see what such a machine has, before changing anything. These only
read, and print no secret: ports, public addresses and the names of
files.

```
id wwwad
node --version; npm --version; uv --version; git --version; nginx -v
ls -l /opt/ /etc/nginx/wwwad/
grep -H -E 'listen|server_name|proxy_pass|location|alias' /etc/nginx/wwwad/*.conf
sudo sh -c 'ls -l /etc/wwwad/; grep -H -E "^(PORT|WWWAD_PUBLIC_URL|WWWAD_ALLOWED_EMAILS|WWWAD_BLOCKED_EMAILS|WWWAD_ALLOWED_BOTS|WWWAD_SERVE_STATIC)=" /etc/wwwad/*.env'
systemctl list-units --type=service --state=running | grep -i 'wad'
sudo nginx -T 2>/dev/null | grep -E '^\s*(include|listen)' | sort | uniq -c
```

The `sudo sh -c` matters: `/etc/wwwad/` is closed to ordinary users,
so `sudo grep ... /etc/wwwad/*.env` finds nothing (the shell looks for
the files before `sudo` runs). If nginx listens on port 80 only,
something in front of it provides `https`, and step 5 ends after the
site's file. A `location /static/` with an `alias` in another site's
file, and `WWWAD_SERVE_STATIC=no` in its settings, say that nginx
serves that site's static files: ask the owner whether this one is to
be the same.

## What you need

- A Linux machine that the internet can reach on ports 80 and 443, on
  which you can use `sudo`. A small virtual server is plenty.
- A name for the site whose DNS you control, pointed at that machine:
  `interstice.gpjt.dev`.
- A Google account, to make the sign-in client.

## What it is

| | |
|---|---|
| Address | `https://interstice.gpjt.dev` |
| Folder | `/opt/interstice` |
| Service | `interstice`, from `deploy/interstice.service` |
| Port | 8780, on `127.0.0.1` (need not be the one `npm run serve` uses on your own machine) |
| Settings | `/etc/wwwad/interstice.env` |
| Who may join in | those listed in `/etc/wwwad/allowed.txt`; or, once the site is opened, everyone but those in `/etc/wwwad/blocked.txt` ("Opening the site to everyone") |
| nginx | `/etc/nginx/wwwad/interstice.conf`, from `deploy/nginx.conf` |
| Files beside the page | `/opt/interstice/static/pictures` and `/opt/interstice/static/sounds`, at `/static/pictures/` and `/static/sounds/`, served by nginx |

One process serves the page, the WebSocket and sign-in. It is
wwwad-core's server, which `npm ci` fetches at the commit
`package.json` names. nginx stands in front of it, and serves the
pictures in `static/` itself ("The pictures, and other files beside
the page", below, says why and what the other way is). `https` is
nginx's to provide, or another web server's in front of it.

## Setting up the machine, once

It needs `git`, Node 22 or later, `uv` and nginx. On Debian or Ubuntu:

```
sudo apt update
sudo apt install -y git nginx curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
curl -LsSf https://astral.sh/uv/install.sh | sudo env UV_INSTALL_DIR=/usr/local/bin sh
```

On Arch Linux:

```
sudo pacman -S --needed git nginx nodejs npm uv
sudo systemctl enable --now nginx
```

A user for the server to run as, and a folder for settings. The user's
home must not be under `/home`, which the service is not allowed to
see:

```
sudo useradd --system --create-home --home-dir /var/lib/wwwad --shell /usr/sbin/nologin wwwad
sudo mkdir /etc/wwwad
```

(On Arch the shell is `/usr/bin/nologin`.)

nginx, set up to pass requests on as the server needs (the `Host`
header unchanged, the WebSocket upgrade, long timeouts). **This
replaces nginx's whole configuration, so do it only on an nginx that
serves nothing else.** The first line keeps the configuration that was
there, and does nothing if a copy has been kept already:

```
[ -e /etc/nginx/nginx.conf.orig ] || sudo cp /etc/nginx/nginx.conf /etc/nginx/nginx.conf.orig
sudo curl -fsS -o /etc/nginx/nginx.conf https://raw.githubusercontent.com/gpjt/wwwad-core/main/deploy/nginx.conf
sudo mkdir -p /etc/nginx/wwwad
sudo nginx -t && sudo systemctl reload nginx
```

On Debian and Ubuntu, change that file's `user` line first, as the file
itself says.

If this machine's nginx already serves other things, leave its
configuration alone. wwwad-core's `docs/DEPLOY.md` says what to add to
it ("Setting up the machine, once", at the end). That way has not been
tried.

## Installing

The site's server needs a port to itself. This guide uses 8780. Check
that nothing on the machine has it:

```
ss -ltn | grep -w 8780 || echo "port 8780 is free"
```

If something does, choose another, and use it for `PORT=` in step 3
and in `deploy/nginx.conf`.

1. **The code, the page and the server.**

   ```
   sudo git clone https://github.com/gpjt/interstice.git /opt/interstice
   sudo chown -R wwwad:wwwad /opt/interstice
   sudo -u wwwad -H bash -c "cd /opt/interstice && npm ci --omit=dev && uv sync --project node_modules/wwwad-core/server --no-dev && npm run build"
   ```

2. **Google sign-in.** Follow wwwad-core's `docs/SIGN-IN-SETUP.md`,
   Part 2 ("a deployed site"):
   `node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`, or
   [on GitHub](https://github.com/gpjt/wwwad-core/blob/main/docs/SIGN-IN-SETUP.md).
   It walks through Google's console and ends with a client ID and a
   client secret. The redirect address to give Google is:

   ```
   https://interstice.gpjt.dev/auth/google/callback
   ```

3. **Settings.** The secrets are typed or pasted at prompts that do
   not show them, straight into the file. They are never put in the
   repository, and never given to a coding agent.

   **Run these three blocks one at a time**, answering each prompt
   before going on. Pasted together, a prompt can take the line after
   it as its answer. First the client ID:

   ```
   read -r -p "Google client ID: " CID
   ```

   Then the client secret, which is not shown as you paste it:

   ```
   read -rs -p "Google client secret: " CSECRET && echo
   ```

   Then write the file, in the same terminal:

   ```
   F=/etc/wwwad/interstice.env
   echo "PORT=8780" | sudo tee $F > /dev/null
   echo "WWWAD_PUBLIC_URL=https://interstice.gpjt.dev" | sudo tee -a $F > /dev/null
   echo "WWWAD_GOOGLE_CLIENT_ID=$CID" | sudo tee -a $F > /dev/null
   echo "WWWAD_GOOGLE_CLIENT_SECRET=$CSECRET" | sudo tee -a $F > /dev/null
   echo "WWWAD_SESSION_SECRET=$(python3 -c 'import secrets; print(secrets.token_urlsafe(32))')" | sudo tee -a $F > /dev/null
   echo "WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt" | sudo tee -a $F > /dev/null
   echo "WWWAD_SERVE_STATIC=no" | sudo tee -a $F > /dev/null
   unset CID CSECRET
   sudo chown root:wwwad /etc/wwwad/interstice.env
   sudo chmod 640 /etc/wwwad/interstice.env
   ```

   To see that the client ID went in whole, without showing anything:

   ```
   sudo grep -c 'apps.googleusercontent.com$' /etc/wwwad/interstice.env
   ```

   It should print `1`. If it prints `0`, a prompt took the wrong
   thing. Remove the file and do this step again:

   ```
   sudo rm /etc/wwwad/interstice.env
   ```

   **If another site on the machine already uses the same Google
   client**, there is nothing to type: its two lines can be copied
   from that site's settings without being shown. In place of the
   three blocks above (with that site's name for `palazzo`):

   ```
   sudo -v
   ```

   ```
   F=/etc/wwwad/interstice.env
   echo "PORT=8780" | sudo tee $F > /dev/null
   echo "WWWAD_PUBLIC_URL=https://interstice.gpjt.dev" | sudo tee -a $F > /dev/null
   sudo grep -E '^WWWAD_GOOGLE_CLIENT_(ID|SECRET)=' /etc/wwwad/palazzo.env | sudo tee -a $F > /dev/null
   echo "WWWAD_SESSION_SECRET=$(python3 -c 'import secrets; print(secrets.token_urlsafe(32))')" | sudo tee -a $F > /dev/null
   echo "WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt" | sudo tee -a $F > /dev/null
   echo "WWWAD_SERVE_STATIC=no" | sudo tee -a $F > /dev/null
   sudo chown root:wwwad $F
   sudo chmod 640 $F
   ```

   The session secret is new: each site has its own. To see what went
   in, by name only:

   ```
   sudo sh -c 'cut -d= -f1 /etc/wwwad/interstice.env; grep -c "apps.googleusercontent.com$" /etc/wwwad/interstice.env; ls -l /etc/wwwad/interstice.env'
   ```

   It should print seven names (`PORT`, `WWWAD_PUBLIC_URL`,
   `WWWAD_GOOGLE_CLIENT_ID`, `WWWAD_GOOGLE_CLIENT_SECRET`,
   `WWWAD_SESSION_SECRET`, `WWWAD_ALLOWED_EMAILS`,
   `WWWAD_SERVE_STATIC`), then `1`, then the file as `-rw-r-----` and
   `root wwwad`.

   Then the people who may join in, one Google account's address to a
   line, starting with your own. (Where the list is shared with other
   sites and is already there, leave it be.) The server reads this file again
   whenever it changes:

   ```
   sudoedit /etc/wwwad/allowed.txt
   sudo chown root:wwwad /etc/wwwad/allowed.txt
   sudo chmod 640 /etc/wwwad/allowed.txt
   ```

4. **The service.**

   ```
   sudo cp /opt/interstice/deploy/interstice.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl enable --now interstice
   ```

   Give the server a few seconds, then read its log. `systemctl` comes
   back as soon as the server has been started, before it has written
   anything: read in the same breath, the log stops at "Started".

   ```
   sudo journalctl -u interstice -n 20 --no-pager
   ```

   The log should say `listening on http://127.0.0.1:8780/` and should
   not carry a warning that no sign-in is set up. It should also say
   that `/static/pictures/ is not served from here (WWWAD_SERVE_STATIC
   is no)`: nginx is to serve the pictures, from step 5 on.

5. **nginx, and `https`.** First the site's file:

   ```
   sudo cp /opt/interstice/deploy/nginx.conf /etc/nginx/wwwad/interstice.conf
   sudo nginx -t && sudo systemctl reload nginx
   ```

   Then `https`. If another web server in front of this nginx provides
   it, which is the arrangement this guide was tried in, see that it
   does so for this site's name, and leave out the rest of this step.

   Otherwise nginx provides it, with a certificate from Let's Encrypt.
   certbot fetches one, and edits the site's file to use it and to
   send `http` on to `https`. None of this has been tried. certbot
   comes from the system's packages. On Debian or Ubuntu:

   ```
   sudo apt install -y certbot python3-certbot-nginx
   ```

   On Arch Linux:

   ```
   sudo pacman -S --needed certbot certbot-nginx
   ```

   Then, on either:

   ```
   sudo certbot --nginx -d interstice.gpjt.dev
   ```

## Checking it

From the inside outwards, so that a failure says which part is at
fault. On the machine, the site's own server:

```
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8780/
```

Then nginx, asked for the site by name:

```
curl -s -o /dev/null -w '%{http_code}\n' -H 'Host: interstice.gpjt.dev' http://127.0.0.1/
```

Each should print `200`. If the first does not, look at the service
and its log (step 4); if only the second does not, at the site's nginx
file (step 5). (Where certbot has set nginx to send `http` on to
`https`, the second should print `301` instead. That has not been
tried.)

A picture, asked of nginx under the site's name:

```
curl -s -o /dev/null -D - -H 'Host: interstice.gpjt.dev' http://127.0.0.1/static/pictures/amagasa.jpg | grep -i -E '^HTTP|^content-type|^accept-ranges'
```

It should print `200`, `image/jpeg` and `Accept-Ranges: bytes`, which
says that nginx read the file itself. `Accept-Ranges: none`, or a 404,
says the request was passed on to the site's server: the block is
missing from the site's nginx file. A 403 says the user nginx runs as
may not read the folder.

And the same picture asked of the site's own server, which should
refuse it:

```
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8780/static/pictures/amagasa.jpg
```

It should print `404`. If it prints `200`, `WWWAD_SERVE_STATIC=no` is
not in the settings, or the server has not been restarted since it
was put there.

Then from anywhere, the site as the world sees it:

```
curl -s -o /dev/null -D - https://interstice.gpjt.dev/ | head -5
curl -s -o /dev/null -D - https://interstice.gpjt.dev/auth/google/login | grep -i '^location' | grep -o 'redirect_uri=[^&]*'
```

The first should answer `200` with `text/html`. The second should
print this, which is the address you gave Google in step 2 with `%3A`
for its colon and `%2F` for each slash:

```
redirect_uri=https%3A%2F%2Finterstice.gpjt.dev%2Fauth%2Fgoogle%2Fcallback
```

If it starts `http%3A`, `WWWAD_PUBLIC_URL` is not reaching the server:
look at the settings file of step 3. If it prints nothing, the server
has no sign-in settings, and its log says so as it starts. (The
command shows only that one part of the address the server sends
people to. The rest carries your client ID, which nobody helping you
needs to see.)

And the files beside the page, as the world gets them. On the machine,
where the files are to compare with:

```
sudo -u wwwad -H bash -c "cd /opt/interstice && node node_modules/wwwad-core/scripts/static.cjs check https://interstice.gpjt.dev"
```

It asks the site for a file from each folder and should say `ok` for
each, with its type and size. Then it gives the name the reply is
signed with, which is the outermost web server's and so, where another
stands in front of nginx, not the one that read the file; and whether
part of the file can be asked for, which is what tells who read it. A
web server that read the file itself allows that, as nginx does here;
the site's own server sends a file whole or not at all.

Then in a browser:

1. The page loads and you are standing on a bridge in a tower drawn
   in ink, facing an armillary sphere. Across the bridge beyond it,
   two arches hold pictures in colour: a lake in sunshine on the
   left, a street in the rain on the right. If they are plain sheets
   of moving colour, the pictures are not arriving: the check above
   says what the site answers for one. The lettering on the plaques
   over the arches is in an old printer's typeface if Google Fonts
   can be reached from where you are, and in a plain serif if not.
2. "Sign in with Google", then "Join in": choose a name and a colour.
3. Open the site in a second browser, or on a phone, sign in and join
   in there too, and see yourself; say something. Until that second
   browser has joined in it is only watching, and a watcher is shown
   everyone with a number for a name and a colour picked at random:
   your own colour will look wrong from there, and is meant to.
4. Walk into the portal, and press Back to return.
5. On a phone: walk, look, and open the chat.

If signing in fails, `docs/SIGN-IN-SETUP.md` has a section on what goes
wrong. The server's own account of it is in:

```
sudo journalctl -u interstice -n 50
```

## Updating

```
sudo -u wwwad -H bash -c "cd /opt/interstice && git pull && npm ci --omit=dev && uv sync --project node_modules/wwwad-core/server --no-dev && npm run build"
sudo systemctl restart interstice
```

`npm ci` empties `node_modules`, which takes the server's Python
environment with it; that is why `uv sync` runs every time, and why the
service is restarted. **Never run `npm ci` here without the other
two.** A site left with no environment runs on from what its server
has in memory, looks well, and cannot start again after a restart or
a reboot: three sites were left so around 1 January 2027. A restart
drops everyone for a few seconds; pages reconnect by themselves.

When only the page or the files in `static/` have changed
(`package.json` and `place.json` untouched), this is enough, with no
restart:

```
sudo -u wwwad -H bash -c "cd /opt/interstice && git pull && npm run build"
```

Which of the two it is goes by those two files and nothing else. A
commit that moves a shared library's pin changes `package.json`, so
it is the first, whatever the move was for. The build guards this:
it refuses, writing nothing, when `node_modules` does not hold the
commits `package.json` names (run the first update), and it prints a
`NOTE` when the server has no environment to run from (run the
`uv sync` part of the first, now, before the service next restarts).

## Opening the site to everyone

Until 30 December 2026 only the people listed in
`/etc/wwwad/allowed.txt` could join in. Since `wwwad-core` `55b4e5f`
a site's owner may turn that round: a list of those kept out, and
anyone else with a Google account may join in (core's
`docs/SIGN-IN-SETUP.md`, "The site's list of emails"). **Nothing
opens by itself, and whether to open is the owner's choice**: the site
goes on with its list of friends until these lines are run.

**Update the site first** ("Updating", above): a server older than
that commit, given the new setting, does not start.

```
sudo touch /etc/wwwad/blocked.txt
sudo chown root:wwwad /etc/wwwad/blocked.txt
sudo chmod 640 /etc/wwwad/blocked.txt
sudo sed -i 's|^WWWAD_ALLOWED_EMAILS=.*|WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt|' /etc/wwwad/interstice.env
sudo systemctl restart interstice
```

The file may be empty and must exist; where another site on the
machine already names it, the first three lines change nothing and
the two share one list. A site has one list or the other: with both
settings, or with neither, its server does not start. The log says
which it has, each time it starts:

```
sudo journalctl -u interstice -n 30 --no-pager | grep -i 'join in'
```

It should read `anyone with a Google account may join in, but for
those listed in /etc/wwwad/blocked.txt`. **Give the service a few
seconds after the restart before asking**: run at once, this prints
nothing new, because the server has not yet started (found on 30
December 2026). Then try it with a Google account that was never on
the list of friends.

What it means:

- A stranger can do whatever a friend can: be seen, chat, and speak,
  since this site has voice.
- At most 50 people can have joined in at once, and 150 more be
  watching (`MAX_PEOPLE` and `MAX_WATCHERS` in the server).
- The list is all the moderation there is. To keep someone out, find
  the address behind the name they chose, in the log's line for each
  arrival, and add it to the file on a line of its own:

  ```
  sudo journalctl -u interstice --since "2 hours ago" --no-pager | grep arrived
  ```

  ```
  sudoedit /etc/wwwad/blocked.txt
  ```

  **What the first prints is other people's addresses: read it, and
  paste it nowhere, a conversation with an agent included.** They are
  a watcher from their next connection on; to put them out at once,
  restart the service. It is a low fence: someone kept out can make
  another Google account.
- The log of an open site holds strangers' addresses.

To shut it again:

```
sudo sed -i 's|^WWWAD_BLOCKED_EMAILS=.*|WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt|' /etc/wwwad/interstice.env
sudo systemctl restart interstice
```

## The pictures, and other files beside the page

**nginx serves them here, not the site's server.** That was the
owner's choice for this machine (December 2026), where nginx is in
front of every site and can read the site's folder. It takes two
things, which go together:

- a `location` block for each folder in `deploy/nginx.conf`
  (`/static/pictures/` and `/static/sounds/`), which has nginx read
  the files from the folder under `/opt/interstice/static`;
- `WWWAD_SERVE_STATIC=no` in the site's settings (step 3), which tells
  the site's server to leave them alone. Asked for one on its own
  port, it says 404.

The user nginx runs as must be able to read that folder and pass
through `/opt/interstice` to reach it.

Adding a picture is a `git pull` on the machine, with no restart and
no reload. Adding a folder to the list in `place.json` needs a block
for it in the site's nginx file as well, and a reload: on the machine,
this prints the blocks for every folder listed, with the right paths:

```
sudo -u wwwad -H bash -c "cd /opt/interstice && node node_modules/wwwad-core/scripts/static.cjs nginx"
```

`deploy/nginx.conf` in the repository is kept with a block for every
folder, so after a pull that added one (as `static/sounds` was added,
18 December 2026) it is the site's file again and a reload. The
site's server is restarted too, since it reads `place.json` as it
starts:

```
sudo cp /opt/interstice/deploy/nginx.conf /etc/nginx/wwwad/interstice.conf
sudo nginx -t && sudo systemctl reload nginx
sudo systemctl restart interstice
```

The copy and the reload were run on the owner's machine for
`static/sounds` (19 December 2026), some time after the pull, and the
check under "Checking it" then said `ok` for a file from each folder.
The owner then heard the lute at the portal on the deployed site.
Until they were, the page got a 404 for the lute and that portal was
silent, with nothing else amiss. Whether the restart matters where
nginx serves the files was not established.

Everything in a listed folder is sent to anyone who asks.

**The other way** is for the site's own server to send them, which
needs nothing set up: leave the `WWWAD_SERVE_STATIC` line out of the
settings and the `location /static/...` blocks out of the nginx
file. It is the only way where no web server in front can read the
site's folder. The server sends a file whole and gives it ten seconds
to go, which suits pictures and small models and not big files.
wwwad-core's `docs/STATIC.md` has the whole account
(`node_modules/wwwad-core/docs/STATIC.md`), with the order to change
from one way to the other on a site that is running, so that no file
is missing in between.

Which way is the owner's decision, and depends on what is in front of
the site: ask before choosing.

## Voice

`place.json` turns voice chat on (`"voice": {"radius": 24}`);
wwwad-core's `docs/VOICE.md` (`node_modules/wwwad-core/docs/VOICE.md`)
is the owner's guide, with what it costs in traffic and what each
setting does. To turn it off, take that entry out of `place.json` in
the repository and update: the microphone goes, the loudspeaker stays
for the tower's own sound, and the server hands out no voice
connections.

It comes with the update above, in full: the shared code is newer
(`npm ci`), and so is the server's (`uv sync` and the restart). The
shorter update, with no restart, is not enough for it.

A page that listens or speaks opens a second WebSocket, at `/voice`,
beside the ordinary one at `/ws`. `location /` in `deploy/nginx.conf`
covers both, and how a WebSocket is passed on is set once for every
site on the machine, so nginx needs nothing more. (Sites built on
wwwad-core have run voice behind nginx set up this way since December
2026. This site has not yet been deployed with voice: when it has,
say here what was seen.)

After the restart the service's log should say that voice is on:

```
sudo journalctl -u interstice -n 30 --no-pager | grep -i voice
```

It should read `voice is on: heard within 24 m, at most 4 voices to a
listener`. Then, in two browsers signed in as two people, standing
near each other, both joined in:

1. Each has a loudspeaker and a microphone at the top right, the
   microphone with a line through it.
2. In both, press the loudspeaker. In one, press the microphone and
   say yes when the browser asks. Speak: the other should hear it.
   Use headphones on at least one if they are in the same room.
3. Walk one of them away: the voice should fade, and be gone by
   twenty-four metres, which is further than the middle of the
   Concourse is from any gallery.

Someone who has not joined in has the loudspeaker, for the tower's
own sound, and no microphone: that is as it should be, since only
people who have joined in can speak or hear.

**If the sound and a microphone are on and nothing is heard**, open
the browser's developer tools on the listening page, on its Network
tab, filtered to WebSockets (`WS`), and press the loudspeaker off and
on. There should be a second connection, to `/voice?ticket=...`, that
stays open. If it fails or closes at once, the trouble is between the
browser and the site's server, and `/voice` not being passed on as a
WebSocket is the first thing to suspect. If it stays open, the
trouble is in the page.

## Bots

A bot is a separate program that joins in as a visitor: a character
that stands or walks somewhere and answers when spoken to
(wwwad-core's `docs/BOTS.md`). Nothing about a bot is kept in this
repository. Your part, as the site's owner, is a list of the bots you
let in, one `Name: key` line each, and a setting that names it:

```
sudo touch /etc/wwwad/interstice-bots.txt
sudo chown root:wwwad /etc/wwwad/interstice-bots.txt
sudo chmod 640 /etc/wwwad/interstice-bots.txt
echo "WWWAD_ALLOWED_BOTS=/etc/wwwad/interstice-bots.txt" | sudo tee -a /etc/wwwad/interstice.env > /dev/null
sudo systemctl restart interstice
```

A bot's own instructions say how to add its line.

## Taking it down

```
sudo systemctl disable --now interstice
sudo rm /etc/systemd/system/interstice.service /etc/nginx/wwwad/interstice.conf
sudo systemctl daemon-reload
sudo nginx -t && sudo systemctl reload nginx
```

The folder `/opt/interstice` and the settings in `/etc/wwwad/` are left
for you to remove.
