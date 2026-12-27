// Post-deploy guard: paths that must not be served. Runs after every push.
//   node scripts/check-deploy.mjs [baseUrl]
// Prints "status content-type path" for each and exits 1 if any of them answers 200.
const base = (process.argv[2] || 'https://nilowave.pages.dev').replace(/\/$/, '');
// Build inputs that were once published as pages. They must stay 404.
const MUST_NOT_BE_200 = [
  '/_chrome/analytics', '/_chrome/ar-footer', '/_chrome/ar-header', '/_chrome/en-footer', '/_chrome/en-header',
  '/.chrome/analytics.part', '/.chrome/ar-footer.part', '/.chrome/ar-header.part', '/.chrome/en-footer.part', '/.chrome/en-header.part',
];
let failed = 0;
for (const path of MUST_NOT_BE_200) {
  const res = await fetch(base + path, { redirect: 'manual' });
  const ct = (res.headers.get('content-type') || '').split(';')[0];
  console.log(`${res.status} ${ct} ${path}`);
  if (res.status === 200) failed++;
}
if (failed) { console.error(`deploy guard: ${failed} path(s) still served`); process.exit(1); }
