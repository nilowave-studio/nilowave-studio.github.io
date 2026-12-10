#!/usr/bin/env node
/* Last stage before any PDF ships: every PDF in the tree must carry an honest
   title and no process leftovers. Run after the build; exits non-zero on a leak
   so a dirty file cannot reach a push, a store upload or a customer. */
import { execFileSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SKIP = new Set(['.git', 'node_modules', 'preview']);
const BAD = [/HeadlessChrome/i, /Skia\/PDF/i, /\.html?$/i, /\.m?js$/i, /supersedes/i, /build \d{4}-\d\d-\d\d/i];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (/\.pdf$/i.test(name)) out.push(p);
  }
  return out;
}

const py = `
import json,sys
from pypdf import PdfReader
r=PdfReader(sys.argv[1]); m=r.metadata or {}
print(json.dumps({k.lstrip('/'):str(v) for k,v in m.items()}))
`;
const files = walk('.');
let bad = 0;
for (const f of files) {
  const meta = JSON.parse(execFileSync('python3', ['-c', py, f]).toString());
  const title = meta.Title || '';
  const problems = [];
  if (!title.trim()) problems.push('no Title');
  for (const [k, v] of Object.entries(meta)) {
    if (k === 'Title' || k === 'Author') continue;
    if (['Creator', 'Producer', 'Subject', 'Keywords', 'CreationDate', 'ModDate'].includes(k)) problems.push(k);
  }
  for (const re of BAD) if (re.test(title)) problems.push('Title looks internal: ' + title);
  if (meta.Author !== 'Nilowave') problems.push('Author is ' + (meta.Author || 'missing'));
  if (problems.length) { bad++; console.log('DIRTY ' + f + ' -> ' + problems.join('; ')); }
  else console.log('ok    ' + f + ' -> ' + title);
}
console.log(`\n${files.length} PDF(s), ${bad} dirty`);
process.exit(bad ? 1 : 0);
