// Preflight: no page may scroll sideways on a phone.
// The 404 page proved why this needs its own check: the gate measured / and /catalog/ only,
// so a page whose body was a flex row (footer beside main) shipped a 720px-wide layout inside
// a 390px screen and every check stayed green.
//
//   node scripts/check-overflow.mjs                 # every page in build/ux-scope.txt, 390 and 320
//   node scripts/check-overflow.mjs /club/ /ar/     # just these
//
// Serves the tree over http on a free port so absolute /assets/ paths resolve, then measures
// document.scrollWidth against clientWidth after the page has settled.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const puppeteer = (await import('puppeteer-core').catch(
  () => import('/workspace/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js'))).default;

const WIDTHS = process.argv.includes('--320') ? [390, 320] : [390];
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon',
  '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain' };

const server = createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let f = join(root, p);
  try {
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    if (!existsSync(f)) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' });
    res.end(readFileSync(f));
  } catch { res.writeHead(500); res.end('error'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = 'http://127.0.0.1:' + server.address().port;

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
let pages = args;
if (!pages.length) {
  pages = readFileSync(join(root, 'build/ux-scope.txt'), 'utf8').split('\n')
    .map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
    .map((f) => '/' + f.replace(/^\.?\//, '').replace(/index\.html$/, ''));
}

const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--hide-scrollbars'] });
const fails = [];
const queue = [...pages];
const worker = async () => {
  const page = await browser.newPage();
  while (queue.length) {
    const path = queue.shift();
    for (const width of WIDTHS) {
      await page.setViewport({ width, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
      try {
        await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 20000 });
        await new Promise((r) => setTimeout(r, 220));
        const measure = () => page.evaluate(() => ({ s: document.documentElement.scrollWidth, c: document.documentElement.clientWidth }));
        let m;
        try { m = await measure(); }
        catch { await new Promise((r) => setTimeout(r, 600)); m = await measure(); } // the page redirected itself
        if (m.s > m.c + 1) {
          const worst = await page.evaluate(() => {
            const w = document.documentElement.clientWidth;
            let worst = null;
            document.querySelectorAll('body *').forEach((el) => {
              const r = el.getBoundingClientRect();
              if (r.width > 0 && r.right > w + 1) {
                const cs = getComputedStyle(el);
                if (cs.overflow !== 'hidden' && cs.overflowX !== 'hidden' && cs.position !== 'fixed') {
                  if (!worst || r.right > worst.right) worst = { right: Math.round(r.right), sel: el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).trim().split(/\s+/)[0] : '') };
                }
              }
            });
            return worst;
          });
          fails.push({ path, width, scrollW: m.s, clientW: m.c, worst });
        }
      } catch (e) { fails.push({ path, width, error: String(e).slice(0, 80) }); }
    }
  }
  await page.close();
};
await Promise.all(Array.from({ length: 8 }, worker));
await browser.close();
server.close();

for (const f of fails) {
  console.log(`FAIL ${f.path} @${f.width}  scrollWidth ${f.scrollW} vs ${f.clientW}` + (f.worst ? `  widest ${f.worst.sel} right=${f.worst.right}` : '') + (f.error ? '  ' + f.error : ''));
}
console.log(fails.length ? `overflow: ${fails.length} page/width pair(s) scroll sideways` : `overflow: ${pages.length} pages clean at ${WIDTHS.join(' and ')}`);
process.exit(fails.length ? 1 : 0);
