/* Carries the Nilo Finishes price data from the app repo into the site copy.
 *
 * The site keeps its own copy of the app under nilo-finishes/ because it is
 * served from a second host (nilowave.pages.dev) and carries site-only edits:
 * the 12px type floor in the CSS, bidi isolates around dimension tokens in
 * Arabic names and descriptions, and text inputs with an inputmode instead of
 * number inputs. Those edits are NOT the app's and must survive every sync.
 *
 * What this script owns: the numbers and their review dates.
 *   js/data.js  - ITEMS: min, max, date, src, desc, name, est, and the version
 *   js/data2.js - PRICE_INDEX: general, asOf, cats
 *   sw.js       - the cache revision, so an installed client drops the old data
 *
 * Not synced, on purpose: every other file in the copy (app*.js, css, media,
 * index.html beyond its version token). The site copy carries its own edits
 * there - text inputs with an inputmode instead of number inputs, pages.dev
 * links, the 12px type floor - so a copy change in those files is ported by
 * hand, not overwritten.
 *
 * Everything else is a shape difference: same item count, same item order, same
 * fields, same lines. When the app adds, removes or restructures an item, this
 * script stops with exit 2 and says which line it choked on. It never guesses.
 *
 * Usage:
 *   node scripts/sync-app-data.mjs              sync in place (fetch the app repo)
 *   node scripts/sync-app-data.mjs --check      report drift, exit 1 if any, write nothing
 *   node scripts/sync-app-data.mjs --app ../nilo-finishes   read a local app checkout
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const RAW = 'https://raw.githubusercontent.com/nilowave-studio/nilo-finishes/main';
const SITE = 'nilo-finishes';
const BIDI = /[\u2066-\u2069\u200e\u200f]/g;
const LRI = '\u2066';
const PDI = '\u2069';

const args = process.argv.slice(2);
const check = args.includes('--check');
const appIdx = args.indexOf('--app');
const appDir = appIdx >= 0 ? args[appIdx + 1] : null;

const readSite = (p) => readFileSync(`${SITE}/${p}`, 'utf8');

async function readApp(p) {
  if (appDir) {
    const f = `${appDir}/${p}`;
    if (!existsSync(f)) fail(`app file not found: ${f}`);
    return readFileSync(f, 'utf8');
  }
  const res = await fetch(`${RAW}/${p}`, { headers: { 'cache-control': 'no-cache' } });
  if (!res.ok) fail(`could not fetch ${RAW}/${p}: HTTP ${res.status}`);
  return res.text();
}

const problems = [];
function fail(msg) {
  console.error(`sync-app-data: ${msg}`);
  process.exit(2);
}
const strip = (s) => s.replace(BIDI, '');

/* Bidi isolates the site added around a token stay around that token. */
function keepIsolates(siteLine, newLine) {
  const tokens = new Set();
  for (const m of siteLine.matchAll(/\u2066([^\u2069]+)\u2069/g)) tokens.add(m[1]);
  let out = newLine;
  for (const t of tokens) {
    if (!out.includes(t)) continue;
    const wrapped = LRI + t + PDI;
    if (out.includes(wrapped)) continue;
    out = out.replace(t, wrapped);
  }
  return out;
}

/* The key: value pairs a data.js line carries, in order. A line can hold several
   (unit + min + max + date + src sit on one line), so a line is not one field. */
const PAIR = /([A-Za-z_]+)\s*:\s*('(?:[^'\\]|\\.)*'|\[(?:[^\]\\]|\\.)*\]|[^,}]+)/g;
function pairs(line) {
  const out = [];
  PAIR.lastIndex = 0;
  let m;
  while ((m = PAIR.exec(line))) out.push({ key: m[1], value: m[2].trim() });
  return out;
}

const PRICE_FIELDS = new Set(['min', 'max', 'date', 'src', 'desc', 'name', 'est']);

function mergeDataFile(name, appText, siteText) {
  const appLines = appText.split('\n');
  const siteLines = siteText.split('\n');
  if (appLines.length !== siteLines.length) {
    fail(`${name}: the app has ${appLines.length} lines, the site copy has ${siteLines.length} - the shape changed (an item was added, removed or restructured). Resolve by hand.`);
  }
  const out = [...siteLines];
  const changed = [];
  for (let i = 0; i < appLines.length; i++) {
    if (appLines[i] === siteLines[i]) continue;
    const isVersion = /^window\.NF_VERSION\s*=/.test(appLines[i]) || /^window\.NF_VERSION\s*=/.test(siteLines[i]);
    const fa = isVersion ? 'version' : null;
    if (!isVersion) {
      const ap = pairs(appLines[i]);
      const sp = pairs(siteLines[i]);
      const keysMatch = ap.length === sp.length && ap.every((p, k) => p.key === sp[k].key);
      if (!keysMatch || !ap.length) {
        fail(`${name}:${i + 1}: the app changed the shape of this line, not just a price. Resolve by hand.\n  app : ${appLines[i].trim()}\n  site: ${siteLines[i].trim()}`);
      }
      const differing = ap.filter((p, k) => p.value !== sp[k].value).map((p) => p.key);
      const owned = differing.filter((k) => PRICE_FIELDS.has(k));
      /* A field the site only wrapped in bidi isolates is not a real difference. */
      const foreign = differing.filter((k) => {
        if (PRICE_FIELDS.has(k)) return false;
        const a = ap.find((p) => p.key === k).value;
        const s = sp.find((p) => p.key === k).value;
        return strip(a) !== strip(s);
      });
      if (foreign.length) {
        fail(`${name}:${i + 1}: field(s) ${foreign.join(', ')} differ and this script does not own them. Resolve by hand.\n  app : ${appLines[i].trim()}\n  site: ${siteLines[i].trim()}`);
      }
      if (strip(appLines[i]) === strip(siteLines[i])) continue; // same words, site keeps its isolates
      out[i] = siteLines[i].includes(LRI) ? keepIsolates(siteLines[i], appLines[i]) : appLines[i];
      changed.push(`${name}:${i + 1} ${owned.join('+')}: ${sp.filter((p, k) => ap[k].value !== p.value).map((p) => p.value).join(', ').slice(0, 70)} -> ${ap.filter((p, k) => sp[k].value !== p.value).map((p) => p.value).join(', ').slice(0, 70)}`);
      continue;
    }
    if (fa === 'version') {
      const av = appLines[i].match(/'([^']+)'/);
      const sv = siteLines[i].match(/'([^']+)'/);
      if (!av || !sv) fail(`${name}:${i + 1}: could not read the version string`);
      const suffix = (sv[1].match(/\+[0-9a-f]+$/) || [''])[0];
      const next = `window.NF_VERSION = '${av[1].split('+')[0]}${suffix}';`;
      if (next !== siteLines[i]) {
        out[i] = next;
        changed.push(`${name}:${i + 1} version ${sv[1]} -> ${av[1].split('+')[0]}${suffix}`);
      }
      continue;
    }
  }
  return { text: out.join('\n'), changed };
}

/* The price index is one block, not a set of fields: it carries the base
   snapshot (BASE) the numbers are computed from. The app owns the block
   between its markers; the site copy gets it whole. Before the markers
   existed the site copy held the old hand-typed one-liner, so that shape is
   replaced once, automatically. */
const MARK = /\/\* ==== PRICE_INDEX START[\s\S]*?==== PRICE_INDEX END ==== \*\//;
function priceRegion(text, who) {
  const m = text.match(MARK);
  if (m) return { start: m.index, end: m.index + m[0].length, block: m[0], marked: true };
  const s = text.indexOf('const PRICE_INDEX = {');
  if (s < 0) return null;
  const e = text.indexOf('};', s);
  if (e < 0) fail(`${who}: PRICE_INDEX starts but never closes`);
  /* The legacy block carried its own comment lines above the const; they belong
     to the block, or replacing it leaves them stranded. */
  const before = text.slice(0, s);
  const lastOpen = before.lastIndexOf('/*');
  const lastClose = before.lastIndexOf('*/');
  const start = lastClose > lastOpen && before.slice(lastClose + 2).trim() === '' ? lastOpen : s;
  return { start, end: e + 3, block: text.slice(start, e + 3), marked: false };
}

function mergeIndex(appText, siteText) {
  const ar = priceRegion(appText, 'app js/data2.js');
  const sr = priceRegion(siteText, 'site js/data2.js');
  if (!ar) fail('app js/data2.js has no PRICE_INDEX block');
  if (!sr) fail('site js/data2.js has no PRICE_INDEX block');
  if (!ar.marked) fail('app js/data2.js PRICE_INDEX is missing its START/END markers - add them before syncing');

  const changed = [];
  let outText = siteText;
  if (ar.block !== sr.block) {
    outText = siteText.slice(0, sr.start) + ar.block + siteText.slice(sr.end);
    changed.push(`js/data2.js: PRICE_INDEX block replaced (${sr.marked ? 'marked block' : 'legacy hand-typed block'} -> base ${(ar.block.match(/baseDate: '([^']+)'/) || [])[1] || '?'})`);
  }

  /* Everything outside the block must still match line for line. */
  const lines = (t) => t.split('\n').map((l) => l.trim()).filter(Boolean);
  const appRest = lines(appText.slice(0, ar.start) + appText.slice(ar.end));
  const siteRest = lines(outText.slice(0, sr.start) + outText.slice(sr.end + (ar.block.length - (sr.end - sr.start))));
  if (appRest.length !== siteRest.length) {
    fail(`js/data2.js: the file changed outside PRICE_INDEX (${appRest.length} vs ${siteRest.length} content lines). Resolve by hand.`);
  }
  for (let i = 0; i < appRest.length; i++) {
    if (appRest[i] !== siteRest[i]) {
      fail(`js/data2.js: line outside PRICE_INDEX differs.\n  app : ${appRest[i].trim().slice(0, 120)}\n  site: ${siteRest[i].trim().slice(0, 120)}`);
    }
  }
  return { text: outText, changed };
}

function bumpCache(siteText, version) {
  const m = siteText.match(/const CACHE = '([^']+)';/);
  if (!m) fail('sw.js: no CACHE constant');
  const current = m[1];
  const rev = /-r(\d+)$/.exec(current);
  const nextRev = rev ? `-r${Number(rev[1]) + 1}` : '-r2';
  /* The version in the cache name follows the app's version, the -rN revision
     is the site's own build counter. Either way the name must change. */
  const next = `nilo-finishes-v${version}${nextRev}`;
  if (next === current) fail('sw.js: the cache name would not change');
  return { text: siteText.replace(m[0], `const CACHE = '${next}';`), from: current, to: next };
}

const appData = await readApp('js/data.js');
const appData2 = await readApp('js/data2.js');
const siteData = readSite('js/data.js');
const siteData2 = readSite('js/data2.js');
const siteSw = readSite('sw.js');

const d1 = mergeDataFile('js/data.js', appData, siteData);
const d2 = mergeIndex(appData2, siteData2);
const changed = [...d1.changed, ...d2.changed];

if (!changed.length) {
  console.log('sync-app-data: in sync - the site copy already carries the app\'s prices and review dates.');
  process.exit(0);
}

console.log(`sync-app-data: ${changed.length} change(s)`);
for (const c of changed) console.log('  ' + c);

if (check) {
  console.error('sync-app-data: --check found drift; nothing written.');
  process.exit(1);
}

const appVersion = (appData.match(/window\.NF_VERSION = '([^']+)'/) || [])[1];
if (!appVersion) fail('js/data.js: no NF_VERSION in the app');
const sw = bumpCache(siteSw, appVersion.split('+')[0]);
console.log(`  sw.js cache: ${sw.from} -> ${sw.to}`);
writeFileSync(`${SITE}/js/data.js`, d1.text);
writeFileSync(`${SITE}/js/data2.js`, d2.text);
writeFileSync(`${SITE}/sw.js`, sw.text);

/* The page's asset busters carry the app version, so a browser holding the old
   data.js asks for a new URL. Only that exact version token is replaced - the
   page's other query strings (a site-side css revision, for one) stay as they are. */
{
  const pagePath = `${SITE}/index.html`;
  const page = readFileSync(pagePath, 'utf8');
  const siteVer = (siteData.match(/window\.NF_VERSION = '([^']+)'/) || [])[1];
  const nextVer = (d1.text.match(/window\.NF_VERSION = '([^']+)'/) || [])[1];
  if (siteVer && nextVer && siteVer !== nextVer && page.includes(siteVer)) {
    writeFileSync(pagePath, page.split(siteVer).join(nextVer));
    console.log(`  index.html: asset version ${siteVer} -> ${nextVer}`);
  }
}

console.log('sync-app-data: written. Review the diff before committing.');
