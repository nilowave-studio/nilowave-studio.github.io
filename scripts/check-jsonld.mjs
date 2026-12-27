/* Structured-data guard.

   Every <script type="application/ld+json"> block in the tree must parse as JSON. A single
   broken block does not break the page for a reader, which is exactly why it survives: search
   engines drop the whole entity in silence. A bulk edit of a schema field (sameAs, offers,
   author) is the usual way one gets broken, so this runs over every page, not a sample.

   node scripts/check-jsonld.mjs [--require-github]
   Exit 0 when every block parses, 1 when any block fails, 2 when no blocks were found.
*/
import { globSync } from 'node:fs';
import { readFileSync } from 'node:fs';

const REQUIRE_GITHUB = process.argv.includes('--require-github');
const GH = 'https://github.com/nilowave-studio';
const files = globSync('**/*.html', { exclude: (p) => p.startsWith('node_modules/') });

let blocks = 0;
let bad = 0;
let missingGithub = 0;
const problems = [];

for (const f of files) {
  const src = readFileSync(f, 'utf8');
  if (!src.includes('ld+json')) continue;
  const re = /<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(src))) {
    blocks++;
    let data;
    try {
      data = JSON.parse(m[1]);
    } catch (e) {
      bad++;
      const line = src.slice(0, m.index).split('\n').length;
      problems.push(`${f}:${line} ${e.message}`);
      continue;
    }
    if (REQUIRE_GITHUB) {
      const objs = Array.isArray(data) ? data : [data];
      for (const o of objs) {
        if (!o || typeof o !== 'object') continue;
        for (const key of ['sameAs']) {
          if (Array.isArray(o[key]) && !o[key].includes(GH)) {
            missingGithub++;
            problems.push(`${f} sameAs without ${GH}`);
          }
        }
        for (const k of Object.keys(o)) {
          const v = o[k];
          if (v && typeof v === 'object' && Array.isArray(v.sameAs) && !v.sameAs.includes(GH)) {
            missingGithub++;
            problems.push(`${f} ${k}.sameAs without ${GH}`);
          }
        }
      }
    }
  }
}

if (!blocks) {
  console.error('check-jsonld: no ld+json blocks found');
  process.exit(2);
}
console.log(`check-jsonld: ${blocks} blocks in ${files.length} pages, ${bad} invalid` +
  (REQUIRE_GITHUB ? `, ${missingGithub} sameAs without the GitHub organisation` : ''));
for (const p of problems.slice(0, 20)) console.log('  ' + p);
if (problems.length > 20) console.log(`  ... ${problems.length - 20} more`);
process.exit(bad || missingGithub ? 1 : 0);
