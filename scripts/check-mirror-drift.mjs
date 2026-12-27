/* Mirror drift guard.

   One repo serves two hosts: Cloudflare Pages at nilowave.pages.dev (the site) and
   GitHub Pages at nilowave-studio.github.io (a copy that is no longer the site).
   GitHub Pages has stopped republishing two app directories: a build reports "built"
   for the exact commit and every other path deploys, while /nilo-freelance/ and
   /nilo-finishes/ keep serving 19 and 20 December. A reader who lands on the old copy
   cannot tell it is old, which is the real problem - not the missing headers.

   This script makes the lag visible instead of silent: it compares the last commit
   that touched each directory in the repo with the Last-Modified the mirror returns,
   and fails when the mirror is more than a day behind.

   node scripts/check-mirror-drift.mjs [--max-days N] [--base URL]
   Exit 0 when every path is current, 1 when any path has drifted, 2 on a request error.
*/
import { execSync } from 'node:child_process';

const args = process.argv.slice(2);
const arg = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : dflt;
};
const MAX_DAYS = Number(arg('--max-days', '1'));
const BASE = arg('--base', 'https://nilowave-studio.github.io').replace(/\/$/, '');
const PATHS = ['/nilo-freelance/', '/nilo-finishes/'];
const DAY = 86400000;

const repoTime = (p) => {
  const dir = p.replace(/^\/|\/$/g, '');
  try {
    return new Date(execSync(`git log -1 --format=%cI -- ${dir}`, { encoding: 'utf8' }).trim());
  } catch {
    return null;
  }
};

let failed = 0;
for (const p of PATHS) {
  const repo = repoTime(p);
  let res;
  try {
    res = await fetch(BASE + p, { method: 'HEAD', redirect: 'manual' });
  } catch (e) {
    console.log(`ERROR ${p} ${e.message}`);
    process.exit(2);
  }
  const lm = res.headers.get('last-modified');
  const mirror = lm ? new Date(lm) : null;
  const lag = repo && mirror ? Math.round((repo - mirror) / DAY * 10) / 10 : null;
  const behind = lag !== null && lag > MAX_DAYS;
  if (behind) failed++;
  console.log(
    `${behind ? 'DRIFT' : 'ok   '} ${p.padEnd(18)} repo ${repo ? repo.toISOString().slice(0, 16) : 'unknown'}` +
    `  mirror ${mirror ? mirror.toISOString().slice(0, 16) : 'no last-modified'}` +
    `  lag ${lag === null ? '?' : lag + 'd'}  http ${res.status}`
  );
}
if (failed) {
  console.log(`\nmirror is behind on ${failed} path(s): GitHub Pages is not publishing ${PATHS.join(' and ')}.` +
    ' The mirror copy is old, not a backup. See "Known gap" in README.md.');
  process.exit(1);
}
console.log('\nmirror matches the repo on every checked path.');
