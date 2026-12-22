// Make the page: one HTML file, dist/index.html, which is the whole site.
//
// Into src/page.html, where it says /*__CODE__*/, go: wwwad-core's page code (the protocol client, the chat box, the
// visitors code, portal links, the pictures on the round buttons, voice chat and the sound controls: the last three in
// that order, since each needs the one before), the walking library from wwwad-walk, and then this site's own src/*.js
// in name order.
// There is no bundler and nothing is transformed: the files are joined end to end, so they share one scope, and a
// later file can use what an earlier one defines. The numbers at the front of their names set the order.
//
// The pictures in static/ are not put into the page: they stay files, served beside it. What goes into the page is the
// name place.json gives each folder of them and the address it is served at, so that the code can ask for a file by name
// (wwwadStatic, from wwwad-core). The page cannot ask a server for that list: it must work with no server at all.
import fs from 'node:fs';
import path from 'node:path';
import staticFiles from 'wwwad-core/scripts/static.cjs';
const root = path.dirname(new URL(import.meta.url).pathname);
const parts = fs.readdirSync(path.join(root, 'src')).filter((f) => f.endsWith('.js')).sort();
const shared = (...f) => fs.readFileSync(path.join(root, 'node_modules', ...f), 'utf8');
const client = [['wwwad-core', 'client', 'wwwad.js'], ['wwwad-core', 'client', 'wwwad-chat.js'], ['wwwad-core', 'client', 'wwwad-visitors.js'], ['wwwad-core', 'client', 'wwwad-links.js'], ['wwwad-core', 'client', 'wwwad-icons.js'], ['wwwad-core', 'client', 'wwwad-voice.js'], ['wwwad-core', 'client', 'wwwad-sound.js'], ['wwwad-walk', 'wwwad-walk.js']].map((f) => shared(...f)).join('\n');
const code = client + '\n' + staticFiles.source(path.join(root, 'place.json')) + '\n' + parts.map((f) => fs.readFileSync(path.join(root, 'src', f), 'utf8')).join('\n');
const page = fs.readFileSync(path.join(root, 'src', 'page.html'), 'utf8');
if (!page.includes('/*__CODE__*/')) throw new Error('src/page.html has lost its /*__CODE__*/ placeholder');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'app.mjs'), code);                 // the script by itself, for `node --check`
fs.writeFileSync(path.join(root, 'dist', 'index.html'), page.replace('/*__CODE__*/', () => code));
console.log(`built dist/index.html from ${parts.length} parts and the shared code, ${(code.length / 1024).toFixed(1)} KB of script`);
