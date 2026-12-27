// Post-deploy guard: paths that must not be served. Runs after every push.
//   node scripts/check-deploy.mjs [baseUrl]
// Prints "status content-type path" for each and exits 1 if any of them answers 200.
//
// The guard measures the ORIGIN, not Cloudflare's edge. An extensionless URL sits in the zone
// cache for up to 7 days, so a deleted build input keeps answering 200 from the edge while the
// origin has nothing: a bare request reported two live paths that were not published anywhere.
// Every request therefore carries a cache-buster and Cache-Control: no-cache, and the exemption
// list that used to excuse six such paths is gone - with the guard reading the origin, none of
// them needs excusing (measured 27 Dec 2026: all ten paths 404 at the origin, four of them still
// 200 on the bare URL).
const base = (process.argv[2] || 'https://nilowave.pages.dev').replace(/\/$/, '');
// Build inputs that were once published as pages. They must stay 404.
const MUST_NOT_BE_200 = [
  '/_chrome/analytics', '/_chrome/ar-footer', '/_chrome/ar-header', '/_chrome/en-footer', '/_chrome/en-header',
  '/.chrome/analytics.part', '/.chrome/ar-footer.part', '/.chrome/ar-header.part', '/.chrome/en-footer.part', '/.chrome/en-header.part',
];
let failed = 0;
for (const path of MUST_NOT_BE_200) {
  const url = `${base}${path}?cb=${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  const res = await fetch(url, {
    redirect: 'manual',
    headers: { 'cache-control': 'no-cache', pragma: 'no-cache' },
  });
  const ct = (res.headers.get('content-type') || '').split(';')[0];
  console.log(`${res.status} ${ct} ${path}`);
  if (res.status === 200) failed++;
}
console.log(failed ? `deploy guard: ${failed} path(s) still served at the origin` : `deploy guard: ${MUST_NOT_BE_200.length} paths checked at the origin, none served`);
if (failed) process.exit(1);
