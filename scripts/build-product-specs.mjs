#!/usr/bin/env node
/* Writes the Format / Language line into every product page.
 *
 * The value is not authored here: it is read from assets/data/catalog.json,
 * where scripts/build-catalog.mjs stores the spec line printed on each catalog
 * card. One source, so a card and its page can never disagree.
 *
 *   node scripts/build-product-specs.mjs          rewrite the product pages
 *   node scripts/build-product-specs.mjs --check  exit 1 if a page is stale
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const check = process.argv.includes('--check');
const data = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/catalog.json'), 'utf8'));

const STYLE = 'margin:.45rem 0 .1rem;font-size:.76rem;letter-spacing:.09em;text-transform:uppercase;color:#93a1b8';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const problems = [];
let written = 0, skipped = 0;

for (const e of data.entries) {
  if (!e.slug || !e.slug.startsWith('/products/')) continue;
  for (const [lang, href, spec] of [['en', e.href_en, e.spec_en], ['ar', e.href_ar, e.spec_ar]]) {
    if (!spec) { skipped++; continue; }
    const rel = href ? href.replace(/^https?:\/\/nilowave\.pages\.dev/, '') : (lang === 'ar' ? '/ar' + e.slug + '/' : e.slug + '/');
    const file = path.join(root, rel.replace(/^\//, ''), 'index.html');
    if (!fs.existsSync(file)) { problems.push(`missing page: ${rel}`); continue; }
    let html = fs.readFileSync(file, 'utf8');
    const before = html;
    const line = `<p class="pspec" style="${STYLE}">${esc(spec)}</p>`;
    if (/<p class="pspec"[^>]*>[\s\S]*?<\/p>/.test(html)) {
      html = html.replace(/<p class="pspec"[^>]*>[\s\S]*?<\/p>/, line);
    } else if (html.includes('<span class="pprice">')) {
      html = html.replace('<span class="pprice">', line + '\n      <span class="pprice">');
    } else {
      problems.push(`no price anchor: ${rel}`);
      continue;
    }
    if (check) {
      if (html !== before) problems.push(`stale spec line: ${rel}`);
    } else if (html !== before) {
      fs.writeFileSync(file, html);
      written++;
    }
  }
}

console.log(`spec lines: ${written} written, ${skipped} pages left without one (no spec on the card)`);
if (problems.length) { console.error(problems.slice(0, 10).join('\n')); process.exit(1); }
