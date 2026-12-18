#!/usr/bin/env node
/* Type-floor guard.

   The site keeps every piece of readable text at 12px or above. That rule was
   broken for months by labels written at 10px, 10.5px and 11px, and by relative
   sizes that landed under 12px at phone widths — 102 declarations in one night.
   This script fails the build if a declaration can render below the floor, so
   the next one is caught before it ships.

   It reads the source, not the rendered page: no browser, no network, no
   dependencies. A relative size passes only when it carries a max() floor.

   Run: node scripts/check-type-floor.mjs
   Exits 0 when clean, 1 with a list of offenders. */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
// preview/ holds design previews that are not the published site; they are
// reachable by direct link only and are not held to the site's floor.
const SKIP_DIRS = new Set(['node_modules', '.git', '.github', 'vendor', 'fonts', 'downloads', 'preview']);
const FLOOR = 12;

// Only files that reach a browser as a page or a stylesheet.
const EXT = /\.(html|css)$/i;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (EXT.test(name)) out.push(full);
  }
  return out;
}

// Files listed here are exempt, each with its reason in the allow file.
const ALLOW = new Set(
  readFileSync(new URL('./type-floor-allow.txt', import.meta.url), 'utf8')
    .split('\n')
    .map((l) => l.split('#')[0].trim())
    .filter(Boolean)
);

const offenders = [];

function note(file, line, value, why) {
  offenders.push({ file: relative(ROOT, file), line, value, why });
}

// font-size:11px | font-size: 10.5px | font-size:clamp(11px,2vw,14px)
const PX = /font-size:\s*([0-9]*\.?[0-9]+)px/gi;
const CLAMP_PX = /font-size:\s*clamp\(\s*([0-9]*\.?[0-9]+)px/gi;
// font-size:.66rem — under 0.75rem is under 12px on a 16px root
const REM = /font-size:\s*(0?\.[0-9]+)rem/gi;
// font-size:.85em — relative to a parent we cannot see; needs a max() floor
const EM = /font-size:\s*(0?\.[0-9]+)em/gi;

const isFloored = (text, index) => {
  // Look back for max( on the same declaration.
  const start = text.lastIndexOf(';', index);
  const from = start === -1 ? 0 : start;
  return /max\(/.test(text.slice(from, index));
};

for (const file of walk(ROOT)) {
  if (ALLOW.has(relative(ROOT, file))) continue;
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const lineOf = (index) => text.slice(0, index).split('\n').length;

  for (const m of text.matchAll(PX)) {
    if (Number(m[1]) < FLOOR) note(file, lineOf(m.index), m[0], 'px below the floor');
  }
  for (const m of text.matchAll(CLAMP_PX)) {
    if (Number(m[1]) < FLOOR) note(file, lineOf(m.index), m[0], 'clamp minimum below the floor');
  }
  for (const m of text.matchAll(REM)) {
    if (Number(m[1]) < 0.75 && !isFloored(text, m.index)) note(file, lineOf(m.index), m[0], 'rem under 0.75 without a max() floor');
  }
  for (const m of text.matchAll(EM)) {
    if (!isFloored(text, m.index)) note(file, lineOf(m.index), m[0], 'relative em without a max() floor');
  }
  void lines;
}

if (!offenders.length) {
  console.log(`type floor ok: every size found is ${FLOOR}px or above, or carries a max() floor`);
  process.exit(0);
}

console.error(`type floor: ${offenders.length} declaration(s) can render below ${FLOOR}px\n`);
const byFile = new Map();
for (const o of offenders) {
  if (!byFile.has(o.file)) byFile.set(o.file, []);
  byFile.get(o.file).push(o);
}
for (const [file, list] of byFile) {
  console.error(`${file}`);
  for (const o of list.slice(0, 8)) console.error(`  ${o.line}: ${o.value}   (${o.why})`);
  if (list.length > 8) console.error(`  … and ${list.length - 8} more`);
}
process.exit(1);
