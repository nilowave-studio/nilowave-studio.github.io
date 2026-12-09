# Attempt limit for the architect gate (D1)

`functions/api/architect-unlock.js` counts **wrong** codes only, per IP: 20 wrong tries per 5-minute
window and 200 per day. A correct code clears that connection's counters, so a buyer who finally
types the code right is never left half-locked. The code itself carries ~59.5 bits, so the limiter is
there to stop noise and abuse, not to protect the content — it can afford to be generous with a real
buyer on a shared carrier IP (Egyptian mobile networks put many people behind one address).

Counters live in D1 when the binding `RL_DB` exists, so the limit holds across Cloudflare data centres.
Without the binding (or if D1 errors) it falls back to the per-data-centre cache counter, and a broken
counter never turns into a 500 or a lockout.

One-time setup in Cloudflare:

1. Workers & Pages > D1 > Create database, name `nilowave-rl`.
2. In its console run:
   `CREATE TABLE IF NOT EXISTS rl (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL);`
3. Pages project `nilowave` > Settings > Bindings > Add > D1 database. Variable name `RL_DB`, database `nilowave-rl`. Add it for Production.
4. Retry the latest deployment.

The 429 response carries `retry_after_seconds` and a `Retry-After` header; the gate pages show the real
waiting time. The message promises nothing we cannot keep: no "email us" line until somebody actually
reads the published inbox.
