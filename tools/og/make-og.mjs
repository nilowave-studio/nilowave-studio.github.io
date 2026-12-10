/* Renders a 1200x630 share card for one episode.
   Usage: node tools/og/make-og.mjs out.png '<query>' [en]
     node tools/og/make-og.mjs /tmp/og.png '?art=../reader/assets/art01.jpg&t1=حتشبسوت&t2=ورحلة بونت&ep=الحلقة الأولى'
     node tools/og/make-og.mjs /tmp/og-en.png '?art=../reader/assets/art01.jpg&t1=Hatshepsut&t2=The journey to Punt&ep=Episode one' en

   The handoff zip this came from shipped make-og.mjs against a `serve.mjs` and a
   /covers + /reader/fonts layout that were not in the zip, so this version builds
   its own render root under /tmp and serves it with node:http. Nothing is written
   into the site tree.

   Fonts: the Arabic card uses the site's own Amiri (stories/hatshepsut/fonts),
   the English card the site's Cormorant Garamond (assets/fonts), so the two cards
   stay one family and neither adds a font the site does not already ship. */
import { createServer } from 'node:http';
import { readFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { execSync } from 'node:child_process';
/* puppeteer-core is not a dependency of the site. Point OG_PUPPETEER at an
   installed copy, or install it next to this script. */
const puppeteer = (await import(process.env.OG_PUPPETEER || 'puppeteer-core')).default;

const ROOT = resolve(import.meta.dirname, '../..');
const RENDER = '/tmp/og-render';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.woff2': 'font/woff2', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png' };

const out = process.argv[2] || '/tmp/og.png';
const query = process.argv[3] || '';
const lang = (process.argv[4] || 'ar').toLowerCase();
const template = lang === 'en' ? 'og-template-en.html' : 'og-template.html';

function build() {
  mkdirSync(join(RENDER, 'covers'), { recursive: true });
  mkdirSync(join(RENDER, 'reader/fonts'), { recursive: true });
  mkdirSync(join(RENDER, 'reader/assets'), { recursive: true });
  for (const f of ['og-template.html', 'og-template-en.html', 'og-fill.js']) copyFileSync(join(ROOT, 'tools/og', f), join(RENDER, 'covers', f));
  const amiri = join(ROOT, 'stories/hatshepsut/fonts');
  if (existsSync(amiri)) execSync(`cp ${amiri}/* ${join(RENDER, 'reader/fonts')}/`);
  for (const f of ['cormorantgaramond-400-latin.woff2', 'cormorantgaramond-600-latin.woff2']) {
    const src = join(ROOT, 'assets/fonts', f);
    if (existsSync(src)) copyFileSync(src, join(RENDER, 'reader/fonts', f));
  }
  const art = join(ROOT, 'stories/hatshepsut/assets');
  if (existsSync(art)) execSync(`cp ${art}/art*.jpg ${join(RENDER, 'reader/assets')}/ 2>/dev/null || true`);
}

build();
const server = createServer((req, res) => {
  const p = join(RENDER, decodeURIComponent(req.url.split('?')[0]));
  let body;
  try { body = readFileSync(p); }
  catch { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
  res.end(body);
});
await new Promise(r => server.listen(8144, '127.0.0.1', r));

const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--force-device-scale-factor=1', '--hide-scrollbars', '--font-render-hinting=none'] });
const p = await b.newPage();
await p.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await p.goto(`http://127.0.0.1:8144/covers/${template}${query}`, { waitUntil: 'networkidle0' });
await p.waitForFunction('window.__ready===true');
await new Promise(r => setTimeout(r, 250));
await p.screenshot({ path: out });
await b.close();
server.close();
console.log('og', out, lang);
