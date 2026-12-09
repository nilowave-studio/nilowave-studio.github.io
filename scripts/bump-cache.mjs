/* Bumps the cache revision in every service worker on the site.
   Run before committing any change to the site or to the two apps: a new cache
   name is what makes an open tab drop the old files and take the new ones.
   The app version stays as the app names it; only the -rN build revision moves. */
import { readFileSync, writeFileSync } from 'node:fs';

const FILES = ['sw.js', 'nilo-finishes/sw.js', 'nilo-freelance/sw.js'];
let bumped = 0;

for (const file of FILES) {
  const src = readFileSync(file, 'utf8');
  const m = src.match(/const CACHE = '([^']+)';/);
  if (!m) {
    console.error(`no CACHE constant in ${file}`);
    process.exitCode = 1;
    continue;
  }
  const current = m[1];
  const base = current.replace(/-r\d+$/, '');
  const rev = Number((current.match(/-r(\d+)$/) || [null, 1])[1]) + 1;
  const next = `${base}-r${rev}`;
  writeFileSync(file, src.replace(m[0], `const CACHE = '${next}';`));
  console.log(`${file}: ${current} -> ${next}`);
  bumped += 1;
}

console.log(`bumped ${bumped} service worker cache${bumped === 1 ? '' : 's'}`);
