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
const INLINE = 'p, li, .desc, .lede, .pline, .kicker, blockquote, .alert'; // .alert is running text with links inside a sentence
// Pages that are knowingly below 44 and must stay visible in the report without failing the build.
// /room/ is closed by Mohamed's instruction; its own nav links and entry-lang are styled by its
// own sheet, so they are counted here and shown, not fixed.
const KNOWN = {
  '/room/': ['a.entry-lang'],
  '/ar/room/': ['a.entry-lang'],
};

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
  const hasBannerCss = await page.evaluate(() => Array.from(document.querySelectorAll('style'))
    .some((s) => s.textContent.includes('.nw-box{position:fixed')));
  if (hasBannerCss) await page.evaluate(() => {
    if (document.querySelector('.nw-box')) return;
    const d = document.createElement('div');
    d.className = 'nw-box nw-slim';
    d.setAttribute('data-tap-probe', '1');
    d.innerHTML = '<span class="nw-txt"><b>Install</b></span><span class="nw-row">' +
      '<button class="nw-g" type="button">\u00d7</button><button class="nw-b" type="button">Install</button></span>';
    document.body.appendChild(d);
  });
  const { small, inline, skipped } = await page.evaluate((INLINE) => {
    const small = [], inline = [], skipped = [];
    for (const e of document.querySelectorAll('a[href],button,summary,input,select,textarea,[role="button"]')) {
      // A checkbox inside its label is hit through the label, so the label is the target that has
      // to clear 44. Measuring the 18px drawn box instead would report a defect that is not there.
      let hit = e;
      if (/^(input|select|textarea)$/i.test(e.tagName) && e.closest('label')) hit = e.closest('label');
      let r = hit.getBoundingClientRect();
      // A control that is hidden until you scroll (the to-top button, for one) measures 0x0 and
      // would silently pass every check. Show it for the measurement, then put it back exactly.
      // A control hidden by an ancestor is not a target at this width: forcing its own
      // display back on measures a layout the page never shows, which reports desktop-only
      // navigation as a phone defect. The to-top button is hidden by its own rule, so it is
      // still forced below and still measured.
      let forced = false;
      let ancestorHidden = false;
      for (let x = hit.parentElement; x; x = x.parentElement) {
        const cx = getComputedStyle(x);
        if (cx.display === 'none' || cx.visibility === 'hidden') { ancestorHidden = true; break; }
      }
      if (ancestorHidden) { skipped.push({ sel: e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).trim().split(/\s+/).join('.') : ''), why: 'hidden by an ancestor at this width' }); continue; }
      if (!r.width || !r.height) {
        const prev = hit.getAttribute('style');
        hit.setAttribute('style', (prev ? prev + ';' : '') +
          'display:inline-flex!important;visibility:visible!important;opacity:1!important');
        r = hit.getBoundingClientRect();
        if (prev === null) hit.removeAttribute('style'); else hit.setAttribute('style', prev);
        forced = r.width > 0 && r.height > 0;
      }
      if (!r.width || !r.height) { skipped.push({ sel: e.tagName.toLowerCase() + (e.id ? '#' + e.id : ''), why: 'not measurable' }); continue; }
      const cs = getComputedStyle(e);
      if (cs.pointerEvents === 'none') { skipped.push({ sel: e.tagName.toLowerCase() + (e.id ? '#' + e.id : ''), why: 'pointer-events:none' }); continue; }
      if (r.height >= 44 && r.width >= 44) continue;
      const rec = { sel: e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).trim().split(/\s+/).join('.') : ''),
        w: +r.width.toFixed(1), h: +r.height.toFixed(1), text: (e.textContent || '').trim().slice(0, 24),
        via: hit === e ? '' : 'label', forced };
      (e.closest(INLINE) ? inline : small).push(rec);
    }
    return { small, inline, skipped };
  }, INLINE);
  await page.evaluate(() => { const n = document.querySelector('[data-tap-probe]'); if (n) n.remove(); });
  const allowed = KNOWN[path] || [];
  const known = small.filter((x) => allowed.some((a) => x.sel.includes(a)));
  const fresh = small.filter((x) => !known.includes(x));
  if (fresh.length) {
    failures += fresh.length;
    console.log('FAIL', path, fresh.length, 'control(s) under 44px');
    for (const s of fresh) console.log('   ', s.sel, s.w + 'x' + s.h, JSON.stringify(s.text), s.via ? '(through its label)' : '');
  } else if (known.length) {
    console.log('known', path, known.length, 'under 44px, allowed and visible:');
    for (const s of known) console.log('   ', s.sel, s.w + 'x' + s.h, JSON.stringify(s.text));
  } else {
    console.log('ok  ', path, inline.length ? `(${inline.length} inline text link(s) exempt)` : '');
  }
  await page.close();
}
await browser.close();
if (failures) { console.error('tap targets: ' + failures + ' under 44px'); process.exit(1); }
