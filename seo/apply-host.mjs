// One config value for the canonical host.
// Change baseUrl in seo/site.config.json, run this, commit. Every absolute URL in the
// site (canonical, hreflang, og:url, og:image, JSON-LD, sitemap, robots) follows.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const cfg = JSON.parse(readFileSync(join(root, 'seo/site.config.json'), 'utf8'));
const base = cfg.baseUrl.replace(/\/+$/, '');
const from = (cfg.legacyHosts || []).map(h => h.replace(/\/+$/, '')).filter(h => h !== base);

const exts = new Set(['.html', '.xml', '.txt', '.webmanifest', '.js', '.json']);
const skipDirs = new Set(['.git', 'node_modules', 'seo', 'nilo-cars', 'nilo-courses', 'assets']);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (!skipDirs.has(name)) walk(p, out);
    } else if (exts.has(extname(name)) && name !== 'site.config.json') {
      out.push(p);
    }
  }
  return out;
}

let changed = 0, hits = 0;
for (const file of walk(root)) {
  const before = readFileSync(file, 'utf8');
  let after = before;
  for (const host of from) {
    const re = new RegExp(host.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    const n = (after.match(re) || []).length;
    if (n) { hits += n; after = after.replace(re, base); }
  }
  if (after !== before) { writeFileSync(file, after); changed++; }
}
console.log(JSON.stringify({ baseUrl: base, filesChanged: changed, urlsRewritten: hits }));
