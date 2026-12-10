/* Stamps every page with <meta name="build" content="<short sha>"> so any measurement
   can be tied to the exact build. Run before committing.

   Two modes:
     node scripts/stamp-build.mjs               every page in the tree
     node scripts/stamp-build.mjs a/ b/index.html   only these paths (or dirs)

   Use the second form for a scoped change: stamping the whole tree drags pages you
   never touched into the commit. */
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { globSync } from 'node:fs';
import { join } from 'node:path';

const sha = execSync('git rev-parse --short HEAD').toString().trim();
const args = process.argv.slice(2);
let files;
if (args.length) {
  files = [];
  for (const a of args) {
    let st;
    try { st = statSync(a); } catch { console.error(`stamp-build: no such path: ${a}`); process.exit(2); }
    if (st.isDirectory()) files.push(...globSync('**/index.html', { cwd: a }).map((p) => join(a, p)));
    else files.push(a);
  }
} else {
  files = globSync('**/index.html', { exclude: (p) => p.startsWith('preview/') || p.startsWith('node_modules/') });
}
let n = 0;
for (const f of files) {
  let s = readFileSync(f, 'utf8');
  const tag = `<meta name="build" content="${sha}">`;
  if (s.includes('<meta name="build"')) {
    s = s.replace(/<meta name="build"[^>]*>/, tag);
  } else {
    const m = s.match(/<meta charset="[^"]*">/i) || s.match(/<head>/i);
    if (!m) continue;
    s = s.replace(m[0], m[0] + '\n' + tag);
  }
  writeFileSync(f, s);
  n++;
}
console.log(`stamped ${n} pages with ${sha}`);
