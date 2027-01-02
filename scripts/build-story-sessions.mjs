// Writes one static session file per story episode, so the reader never depends on a
// Worker. The site is published as static assets, so /api/stories/session answered 404
// on every Arabic story page; the tiles themselves were always public static files, so
// the geometry is all the reader needs and it can be a file like any other asset.
//
// The episode map in functions/api/stories/session.js stays the single source of truth:
// this script reads it and refuses if a written file drifts from it.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = join(root, 'functions/api/stories/session.js');
const OUT = join(root, 'stories/session');
const check = process.argv.includes('--check');

const src = readFileSync(SOURCE, 'utf8');
const block = src.match(/\/\*EPISODES-START\*\/([\s\S]*?)\/\*EPISODES-END\*\//);
if (!block) { console.error('story-sessions: episode map not found in ' + SOURCE); process.exit(1); }
const EPISODES = JSON.parse(block[1].replace(/^\s*const EPISODES =\s*/, '').replace(/;\s*$/, ''));

mkdirSync(OUT, { recursive: true });
const written = [];
const drift = [];
for (const [ep, rec] of Object.entries(EPISODES)) {
  const body = {
    ep,
    dir: rec.dir,
    prefix: '/stories/p/' + rec.dir,
    pages: rec.pages,
    cols: rec.cols,
    rows: rec.rows,
    w: rec.w,
    h: rec.h,
  };
  const text = JSON.stringify(body, null, 0) + '\n';
  const file = join(OUT, ep + '.json');
  let current = null;
  try { current = readFileSync(file, 'utf8'); } catch { /* first run */ }
  if (check) {
    if (current !== text) drift.push(ep);
  } else if (current !== text) {
    writeFileSync(file, text);
    written.push(ep);
  }
}
const stale = readdirSync(OUT).filter((f) => f.endsWith('.json') && !(f.replace(/\.json$/, '') in EPISODES));

if (check) {
  if (drift.length || stale.length) {
    console.error('story-sessions: out of date — run node scripts/build-story-sessions.mjs');
    for (const d of drift) console.error('  drift: ' + d);
    for (const s of stale) console.error('  no episode for: ' + s);
    process.exit(1);
  }
  console.log('story-sessions: ' + Object.keys(EPISODES).length + ' episodes in sync');
} else {
  console.log('story-sessions: wrote ' + written.length + ' of ' + Object.keys(EPISODES).length + (stale.length ? ', stale: ' + stale.join(',') : ''));
}
