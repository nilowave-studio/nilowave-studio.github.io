/* Stamps every page with <meta name="build" content="<short sha>"> so any measurement
   can be tied to the exact build. Run before committing: node scripts/stamp-build.mjs */
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { globSync } from 'node:fs';
const sha = execSync('git rev-parse --short HEAD').toString().trim();
const files = globSync('**/index.html', { exclude: (p) => p.startsWith('preview/') || p.startsWith('node_modules/') });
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
