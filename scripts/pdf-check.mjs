#!/usr/bin/env node
/* Last stage before any PDF ships: a shipped PDF must carry an honest title and
   an author from a known imprint, and no process leftovers. Exits non-zero on a
   leak so a dirty file cannot reach a push, a store upload or a customer.

   Usage: node scripts/pdf-check.mjs [file.pdf ...]
   With no arguments it walks the repo (skipping .git, node_modules, preview). */
import { execFileSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/* imprints allowed to sign a document; add a line here when a new one ships */
const IMPRINTS = ['Nilowave', 'Warakeet'];
const SKIP = new Set(['.git', 'node_modules', 'preview']);
/* a title that still looks like build output, not a product */
const INTERNAL = [/HeadlessChrome/i, /Skia\/PDF/i, /\.html?$/i, /\.m?js$/i, /supersedes/i, /build \d{4}-\d\d-\d\d/i];
const FORBIDDEN = ['Creator', 'Producer', 'Subject', 'Keywords', 'CreationDate', 'ModDate'];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.pdf$/i.test(name)) out.push(p);
  }
  return out;
}

const PY = `
import json,sys
from pypdf import PdfReader
r=PdfReader(sys.argv[1]); m=r.metadata or {}
print(json.dumps({k.lstrip('/'):str(v) for k,v in m.items()}))
`;

const files = process.argv.length > 2 ? process.argv.slice(2) : walk('.');
let bad = 0;
for (const f of files) {
  let meta;
  try { meta = JSON.parse(execFileSync('python3', ['-c', PY, f]).toString()); }
  catch (e) { console.log('DIRTY ' + f + ' -> unreadable PDF'); bad++; continue; }
  const title = (meta.Title || '').trim();
  const author = (meta.Author || '').trim();
  const problems = [];
  if (!title) problems.push('no Title');
  for (const re of INTERNAL) if (re.test(title)) problems.push('Title looks internal: ' + title);
  if (!author) problems.push('no Author');
  else if (!IMPRINTS.includes(author)) problems.push('Author "' + author + '" is not a known imprint (' + IMPRINTS.join(', ') + ')');
  for (const k of FORBIDDEN) if (k in meta) problems.push('has ' + k);
  if (problems.length) { bad++; console.log('DIRTY ' + f + '\n      -> ' + problems.join('; ')); }
  else console.log('ok    ' + f + '\n      -> "' + title + '" / ' + author);
}
console.log(`\n${files.length} PDF(s), ${bad} dirty`);
process.exit(bad ? 1 : 0);
