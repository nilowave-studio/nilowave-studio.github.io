/* Makes sure every service worker on the site ships a cache name that differs from
   the one already published. Run it before committing anything that touches the
   site or the two apps: a tab that is already open only drops its old files when
   the cache name it sees changes. The app version stays as the app names it; only
   the -rN build revision moves. */
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const FILES = ['sw.js', 'nilo-finishes/sw.js', 'nilo-freelance/sw.js'];
const PATTERN = /const CACHE = '([^']+)';/;

const published = (file) => {
  try {
    const src = execSync(`git show HEAD:${file}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const m = src.match(PATTERN);
    return m ? m[1] : null;
  } catch {
    return null; // first publish of this file
  }
};

for (const file of FILES) {
  const src = readFileSync(file, 'utf8');
  const m = src.match(PATTERN);
  if (!m) {
    console.error(`no CACHE constant in ${file}`);
    process.exitCode = 1;
    continue;
  }
  const current = m[1];
  const live = published(file);
  if (current !== live) {
    console.log(`${file}: ${current} (differs from ${live ?? 'nothing published'}, kept)`);
    continue;
  }
  const base = current.replace(/-r\d+$/, '');
  const next = `${base}-r${Number((current.match(/-r(\d+)$/) || [null, 1])[1]) + 1}`;
  writeFileSync(file, src.replace(m[0], `const CACHE = '${next}';`));
  console.log(`${file}: ${current} -> ${next}`);
}
