// Preflight: every control on a page must offer a 44x44 hit area.
// Inline links inside running text are exempt (WCAG 2.5.8 keeps that exception), and they are
// reported separately so they are visible without failing the build.
//
//   node scripts/check-tap-targets.mjs https://nilowave.pages.dev/ /catalog/ /products/nile-field-notebook/
//
// Exits 1 when any control is under 44px in either dimension.
// puppeteer-core lives in the builder's node_modules, not in this repo; fall back to the
// absolute path when the bare specifier does not resolve.
const puppeteer = (await import('puppeteer-core').catch(
  () => import('/workspace/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js'))).default;

const args = process.argv.slice(2);
const base = /^https?:/.test(args[0] || '') ? args.shift() : 'http://127.0.0.1:8771';
const paths = args.length ? args : ['/'];
const INLINE = 'p, li, .desc, .lede, .pline, .kicker, blockquote';

const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--hide-scrollbars'] });
let failures = 0;
for (const path of paths) {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await page.goto(base + path, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const H = document.documentElement.scrollHeight;
    for (let y = 0; y < H; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); }
    window.scrollTo(0, 0);
  });
  await new Promise(r => setTimeout(r, 500));
  // The app-install banner only appears when the browser offers an install prompt, so its two
  // buttons are invisible to a normal page load. install.js injects their CSS on load, so put the
  // markup in for the measurement and take it out again.
  await page.evaluate(() => {
    if (document.querySelector('.nw-box')) return;
    const d = document.createElement('div');
    d.className = 'nw-box nw-slim';
    d.setAttribute('data-tap-probe', '1');
    d.innerHTML = '<span class="nw-txt"><b>Install</b></span><span class="nw-row">' +
      '<button class="nw-g" type="button">\u00d7</button><button class="nw-b" type="button">Install</button></span>';
    document.body.appendChild(d);
  });
  const { small, inline } = await page.evaluate((INLINE) => {
    const small = [], inline = [];
    for (const e of document.querySelectorAll('a[href],button,summary,input,select,textarea,[role="button"]')) {
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const cs = getComputedStyle(e);
      if (cs.visibility === 'hidden' || cs.display === 'none' || cs.pointerEvents === 'none') continue;
      if (r.height >= 44 && r.width >= 44) continue;
      const rec = { sel: e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).trim().split(/\s+/).join('.') : ''),
        w: +r.width.toFixed(1), h: +r.height.toFixed(1), text: (e.textContent || '').trim().slice(0, 24) };
      (e.closest(INLINE) ? inline : small).push(rec);
    }
    return { small, inline };
  }, INLINE);
  await page.evaluate(() => { const n = document.querySelector('[data-tap-probe]'); if (n) n.remove(); });
  if (small.length) {
    failures += small.length;
    console.log('FAIL', path, small.length, 'control(s) under 44px');
    for (const s of small) console.log('   ', s.sel, s.w + 'x' + s.h, JSON.stringify(s.text));
  } else {
    console.log('ok  ', path, inline.length ? `(${inline.length} inline text link(s) exempt)` : '');
  }
  await page.close();
}
await browser.close();
if (failures) { console.error('tap targets: ' + failures + ' under 44px'); process.exit(1); }
