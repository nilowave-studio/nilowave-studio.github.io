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

function mergeIndex(appText, siteText) {
  const al = appText.split('\n');
  const sl = siteText.split('\n');
  if (al.length !== sl.length) fail(`js/data2.js: line count changed (${al.length} app vs ${sl.length} site). Resolve by hand.`);
  const out = [...sl];
  const changed = [];
  for (let i = 0; i < al.length; i++) {
    if (al[i] === sl[i]) continue;
    if (!/^const PRICE_INDEX = \{/.test(al[i]) || !/^const PRICE_INDEX = \{/.test(sl[i])) {
      fail(`js/data2.js:${i + 1}: a line outside PRICE_INDEX changed.\n  app : ${al[i].trim().slice(0, 120)}\n  site: ${sl[i].trim().slice(0, 120)}`);
    }
    const grab = (line, key) => {
      const m = line.match(new RegExp(key + ":\\s*([^,}]+)"));
      return m ? m[1].trim() : null;
    };
    for (const key of ['general', 'asOf', 'cats']) {
      const a = grab(al[i], key);
      const s = grab(sl[i], key);
      if (a === null) fail(`js/data2.js:${i + 1}: PRICE_INDEX has no "${key}" in the app`);
      if (a !== s) {
        out[i] = out[i].replace(new RegExp('(' + key + ':\\s*)[^,}]+'), `$1${a}`);
        changed.push(`js/data2.js:${i + 1} ${key}: ${s} -> ${a}`);
      }
    }
  }
  return { text: out.join('\n'), changed };
}

function bumpCache(siteText) {
  const m = siteText.match(/const CACHE = '([^']+)';/);
  if (!m) fail('sw.js: no CACHE constant');
  const current = m[1];
  const next = /-r\d+$/.test(current)
    ? current.replace(/-r(\d+)$/, (_, n) => `-r${Number(n) + 1}`)
    : `${current}-r2`;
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

const sw = bumpCache(siteSw);
console.log(`  sw.js cache: ${sw.from} -> ${sw.to}`);
writeFileSync(`${SITE}/js/data.js`, d1.text);
writeFileSync(`${SITE}/js/data2.js`, d2.text);
writeFileSync(`${SITE}/sw.js`, sw.text);

console.log('sync-app-data: written. Review the diff before committing.');
