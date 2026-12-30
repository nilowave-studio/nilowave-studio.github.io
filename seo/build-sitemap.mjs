// Regenerate sitemap.xml and robots.txt from the pages that actually exist.
// Skips noindex pages, the 404/offline shells, redirect stubs and the app shells,
// all listed in seo/site.config.json.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execSync } from 'node:child_process';

const root = new URL('..', import.meta.url).pathname;
const cfg = JSON.parse(readFileSync(join(root, 'seo/site.config.json'), 'utf8'));
const base = cfg.baseUrl.replace(/\/+$/, '');
const excluded = new Set(cfg.excludeFromSitemap || []);
const skipDirs = new Set(['.git', 'node_modules', 'seo', 'assets', 'ar']);
// Root-level nilo-cars/ and nilo-courses/ are app source trees, not pages: they are
// dropped by the rel.startsWith('nilo-') check below, so /apps/nilo-cars/ stays in.

// A URL that _redirects answers with a redirect is not a page: listing it makes
// Search Console report "Page with redirect". Collect those source paths.
const redirected = new Set();
try {
  for (const line of readFileSync(join(root, '_redirects'), 'utf8').split('\n')) {
    const [from, to, status] = line.trim().split(/\s+/);
    if (!from || !to || !/^3\d\d$/.test(status || '') || from.includes('*')) continue;
    const norm = (p) => p.replace(/\/+$/, '').replace(/\/index\.html$/, '');
    // "/articles// /articles/" is a self-tidy, not a redirect away from a page.
    if (norm(from) === norm(to)) continue;
    redirected.add(norm(from));
  }
} catch {}
const isRedirected = (url) => redirected.has(url.slice(base.length).replace(/\/+$/, ''));

// A URL belongs in the sitemap only when the page names itself as canonical.
// An alias, a preview page or a template points somewhere else, and listing it
// makes Search Console report "Duplicate, submitted URL not selected as canonical".
const normUrl = (u) => u.replace(/^https?:\/\/[^/]+/i, '').replace(/\/+$/, '').replace(/\/index\.html$/i, '');
function canonicalOf(html) {
  const m = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)
         || html.match(/<link[^>]+href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
  return m ? m[1] : null;
}
const namesItself = (html, url) => { const c = canonicalOf(html); return c !== null && normUrl(c) === normUrl(url); };

// lastmod: the file's last commit that changed what a reader sees on the page.
// Two versions are compared with <head>, <style>, <script>, comments and tags
// stripped: a commit that leaves the same visible text is a design, metadata or
// asset change, not a content edit, and it does not count. A file with no content
// commit since it was created keeps its creation date.
const blobCache = new Map();
function blobAt(sha, rel) {
  const k = sha + ' ' + rel;
  if (blobCache.has(k)) return blobCache.get(k);
  let v = null;
  try { v = execSync(`git show ${sha}:${rel}`, { maxBuffer: 32 * 1024 * 1024 }).toString(); } catch {}
  blobCache.set(k, v);
  return v;
}
function visibleText(html) {
  if (html === null) return null;
  // The header and the footer are shared chrome: the same markup on every page. A
  // commit that only rewrites them changes nothing a reader came to this URL for, so
  // it must not restamp 180 pages with one timestamp. Page-specific content decides.
  return html.replace(/<head[\s\S]*?<\/head>/i, '')
    .replace(/<header[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function contentDate(rel) {
  let list;
  try { list = execSync(`git log --format=%H%x09%cI -- "${rel}"`).toString().trim().split('\n').filter(Boolean).map(l => l.split('\t')); }
  catch { return ''; }
  if (!list.length) return '';
  for (let i = 0; i < list.length - 1; i++) {
    if (visibleText(blobAt(list[i][0], rel)) !== visibleText(blobAt(list[i + 1][0], rel))) return list[i][1];
  }
  return list[list.length - 1][1]; // never changed since it was created
}

function lastmod(file) {
  const rel = relative(root, file).split('\\').join('/');
  try {
    if (execSync(`git diff --quiet -- "${rel}" || echo dirty`).toString().includes('dirty')) {
      const now = new Date();
      const off = -now.getTimezoneOffset();
      const pad = (n) => String(Math.floor(Math.abs(n))).padStart(2, '0');
      const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
      return `${local}${off >= 0 ? '+' : '-'}${pad(off / 60)}:${pad(off % 60)}`;
    }
    const d = contentDate(rel);
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/.test(d)) return d;
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
    // Fallback 1: any commit that touched the file (a brand new page has no content diff yet).
    const any = execSync(`git log -1 --format=%cI -- "${rel}"`).toString().trim();
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/.test(any)) return any;
  } catch {}
  // Fallback 2: the file's own mtime, in the site's timezone. A page must never ship without a lastmod.
  try {
    const st = statSync(file);
    const t = new Date(st.mtimeMs);
    const off = -t.getTimezoneOffset();
    const pad = (n) => String(Math.floor(Math.abs(n))).padStart(2, '0');
    const local = new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
    return `${local}${off >= 0 ? '+' : '-'}${pad(off / 60)}:${pad(off % 60)}`;
  } catch {}
  return '';
}

function walk(dir, out = [], depth = 0) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (!skipDirs.has(name)) walk(p, out, depth + 1);
    } else if (name.endsWith('.html')) {
      out.push(p);
    }
  }
  return out;
}

const files = [];
// English/root tree
for (const name of readdirSync(root)) {
  const p = join(root, name);
  if (!statSync(p).isDirectory() || name === 'ar') continue;
  if (name === 'assets' || name.startsWith('.')) continue;
  if (statSync(p).isDirectory()) walk(p, files);
}
files.push(join(root, 'index.html'));
// Arabic tree
walk(join(root, 'ar'), files);

const urls = new Map();
for (const file of files) {
  const rel = relative(root, file).split('\\').join('/');
  if (excluded.has(rel)) continue;
  if (rel.startsWith('nilo-')) continue;
  const html = readFileSync(file, 'utf8');
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) continue;
  let url;
  if (rel.endsWith('index.html')) {
    const dir = rel.slice(0, -'index.html'.length);
    url = base + '/' + dir;
  } else {
    url = base + '/' + rel.replace(/\.html$/, '');
  }
  if (isRedirected(url)) continue;
  if (!namesItself(html, url)) continue;
  urls.set(url, file);
}

const APP_SHELLS = ['nilo-cars/index.html', 'nilo-courses/index.html', 'nilo-finishes/index.html', 'nilo-freelance/index.html', 'en/nilo-cars/index.html', 'en/nilo-courses/index.html', 'ar/nilo-cars/index.html', 'ar/nilo-courses/index.html', 'ar/nilo-finishes/index.html', 'ar/nilo-freelance/index.html'];
for (const rel of APP_SHELLS) {
  try {
    const html = readFileSync(join(root, rel), 'utf8');
    if (!/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) {
      const u = base + '/' + rel.replace(/index\.html$/, '');
      if (!isRedirected(u) && namesItself(html, u)) urls.set(u, join(root, rel));
    }
  } catch {}
}

const list = Array.from(urls.keys()).sort((a, b) => a.length - b.length || a.localeCompare(b));
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + list.map(u => {
      const lm = lastmod(urls.get(u));
      return '  <url><loc>' + u + '</loc>' + (lm ? '<lastmod>' + lm + '</lastmod>' : '') + '</url>';
    }).join('\n')
  + '\n</urlset>\n';
const missing = list.filter(u => !/<lastmod>/.test(xml.split('<loc>' + u + '</loc>')[1].split('</url>')[0]));
if (missing.length) {
  console.error('SITEMAP: ' + missing.length + ' URL(s) without lastmod: ' + missing.join(', '));
  process.exitCode = 1;
}
writeFileSync(join(root, 'sitemap.xml'), xml);

// robots.txt is hand-maintained (per-bot rules). Only create it when missing; never
// overwrite it, and make sure it points at the sitemap.
try {
  const cur = readFileSync(join(root, 'robots.txt'), 'utf8');
  if (!/^Sitemap:\s*\S+/mi.test(cur)) {
    writeFileSync(join(root, 'robots.txt'), cur.replace(/\s*$/, '\n') + '\nSitemap: ' + base + '/sitemap.xml\n');
  }
} catch {
  writeFileSync(join(root, 'robots.txt'),
    'User-agent: *\nAllow: /\nDisallow: /404.html\nDisallow: /offline.html\n\nSitemap: ' + base + '/sitemap.xml\n');
}

console.log(JSON.stringify({ urls: list.length, sample: list.slice(0, 3), last: list.slice(-3) }));
