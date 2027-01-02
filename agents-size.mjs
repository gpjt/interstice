// How long AGENTS.md may be: part of `npm run check`.
// Some coding agents load only the first part of a project's instructions (one of them the first 32,768 bytes) and say so once,
// in a warning that is easy to miss. Whatever lies past that is then not known to the agent at all: in December 2026 this file's
// rules about microphones, and its guide to putting a site on the web, were out of reach of such an agent for ten days, and nobody knew. So the file
// is kept short (AGENTS.md, "Keep this file short"), and this fails the check when it has grown past what every agent loads.
import fs from 'node:fs';
const LIMIT = 32768, ROOM = 26000, size = fs.statSync(new URL('AGENTS.md', import.meta.url)).size;
if (size > LIMIT) {
  console.error('AGENTS.md is ' + size + ' bytes. Some coding agents load only its first ' + LIMIT + ' and never see the rest. Move a part of it ' +
    'to a guide under docs/ and leave a line that points there (AGENTS.md, "Keep this file short").');
  process.exit(1);
}
if (size > ROOM) console.log('AGENTS.md is ' + size + ' bytes, and some coding agents load only its first ' + LIMIT + ': it is nearly full. Move a part of it to a guide under docs/.');
