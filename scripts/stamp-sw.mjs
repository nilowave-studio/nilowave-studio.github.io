/* Gives each app service worker a cache name derived from the build, so a deploy can
   never leave a device holding the previous cache under the previous name.

   Run before committing, after stamp-build.mjs:
     node scripts/stamp-sw.mjs            every app sw.js with the current short sha
     node scripts/stamp-sw.mjs nilo-cars  only these app directories

   The sw.js file bytes change on every build, which is also what makes the browser
   notice a new worker and install it. */
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const sha = execSync('git rev-parse --short HEAD').toString().trim();
const apps = process.argv.slice(2).length ? process.argv.slice(2) : ['nilo-freelance', 'nilo-finishes'];
let n = 0;
for (const app of apps) {
  const f = `${app}/sw.js`;
  if (!existsSync(f)) { console.error(`stamp-sw: no such file: ${f}`); process.exit(2); }
  const s = readFileSync(f, 'utf8');
  const next = s.replace(/const BUILD = '[^']*';/, `const BUILD = '${sha}';`);
  if (next === s && !s.includes("const BUILD = '" + sha + "'")) { console.error(`stamp-sw: no BUILD marker in ${f}`); process.exit(2); }
  writeFileSync(f, next);
  n++;
}
console.log(`stamp-sw: ${n} service worker(s) at ${sha}`);
