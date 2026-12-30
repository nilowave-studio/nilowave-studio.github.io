#!/usr/bin/env node
// Build the site footer from ONE component into every page that carries it.
//
//   node scripts/build-footer.mjs                 # dry run: say what would change
//   node scripts/build-footer.mjs --write         # write every page
//   node scripts/build-footer.mjs --write --paths index.html,ar/index.html
//
// Source of truth: components/footer-en.html and components/footer-ar.html.
// The block is written between <!-- nf:start --> and <!-- nf:end -->, so the next
// run replaces exactly that span and nothing else on the page.

import { readFileSync, writeFileSync } from 'node:fs';
import { readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const args = process.argv.slice(2);
const write = args.includes('--write');
const pathsArg = args.indexOf('--paths');
const explicit = pathsArg >= 0 ? args[pathsArg + 1].split(',').map((s) => s.trim()).filter(Boolean) : null;

const en = readFileSync(join(ROOT, 'components/footer-en.html'), 'utf8').trim();
const ar = readFileSync(join(ROOT, 'components/footer-ar.html'), 'utf8').trim();

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === '.git' || name === 'components') continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (extname(name) === '.html') out.push(p);
  }
  return out;
}

const files = explicit ? explicit.map((p) => join(ROOT, p)) : walk(ROOT);
const START = '<!-- nf:start -->';
const END = '<!-- nf:end -->';
const rows = [];

for (const file of files) {
  let src;
  try { src = readFileSync(file, 'utf8'); } catch { continue; }
  /* a fragment has no <html>, so it is never a page: never write the component back into itself */
  if (!/<html[\s>]/i.test(src)) continue;
  const isAr = /<html[^>]*\blang="ar"/i.test(src);
  const block = isAr ? ar : en;

  let next = null;
  const a = src.indexOf(START);
  const b = src.indexOf(END);
  if (a >= 0 && b > a) {
    next = src.slice(0, a) + block + src.slice(b + END.length);
  } else {
    const m = /<footer\b[\s\S]*?<\/footer>/.exec(src);
    if (!m) continue;
    next = src.slice(0, m.index) + block + src.slice(m.index + m[0].length);
  }

  const changed = next !== src;
  rows.push({ file: file.slice(ROOT.length), lang: isAr ? 'ar' : 'en', changed });
  if (changed && write) writeFileSync(file, next, 'utf8');
}

const changed = rows.filter((r) => r.changed);
const same = rows.length - changed.length;
console.log(`${rows.length} pages carry a footer · ${changed.length} ${write ? 'rewritten' : 'would change'} · ${same} already current`);
if (!write) for (const r of changed.slice(0, 10)) console.log('  would change', r.file, r.lang);
