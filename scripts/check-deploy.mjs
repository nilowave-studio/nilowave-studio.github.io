// Post-deploy guard: paths that must not be served. Runs after every push.
//   node scripts/check-deploy.mjs [baseUrl]
// Prints "status content-type path" for each and exits 1 if any of them answers 200.
const base = (process.argv[2] || 'https://nilowave.pages.dev').replace(/\/$/, '');
// Build inputs that were once published as pages. They must stay 404.
const MUST_NOT_BE_200 = [
  '/_chrome/analytics', '/_chrome/ar-footer', '/_chrome/ar-header', '/_chrome/en-footer', '/_chrome/en-header',
  '/.chrome/analytics.part', '/.chrome/ar-footer.part', '/.chrome/ar-header.part', '/.chrome/en-footer.part', '/.chrome/en-header.part',
];
// Six paths still answer 200 out of Cloudflare's edge cache: the URLs have no file extension, so
// the zone's default cache rule keeps them for 7 days. They are unlinked and not in the sitemap.
// The exemption ends on 2027-01-03; after that a 200 is a real failure again.
const CACHE_EXEMPT_UNTIL = Date.parse('2027-01-03T00:00:00+02:00');
const CACHE_EXEMPT = new Set([
  '/_chrome/ar-footer',
  '/.chrome/analytics.part', '/.chrome/ar-footer.part', '/.chrome/ar-header.part',
  '/.chrome/en-footer.part', '/.chrome/en-header.part',
]);
let failed = 0;
for (const path of MUST_NOT_BE_200) {
  const res = await fetch(base + path, { redirect: 'manual' });
  const ct = (res.headers.get('content-type') || '').split(';')[0];
  const exempt = res.status === 200 && Date.now() < CACHE_EXEMPT_UNTIL && CACHE_EXEMPT.has(path);
  console.log(`${res.status} ${ct} ${path}${exempt ? '   (known edge-cache entry, exempt until 2027-01-03)' : ''}`);
  if (res.status === 200 && !exempt) failed++;
}
if (failed) { console.error(`deploy guard: ${failed} path(s) still served`); process.exit(1); }
