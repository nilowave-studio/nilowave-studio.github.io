# Shared rate limit for the architect gate (D1)

`functions/api/architect-unlock.js` counts wrong and right attempts per IP in a D1 table when the binding `RL_DB` exists.
Without the binding it uses the old per-data-centre cache counter, so deploying the code first is safe.

One-time setup in Cloudflare:

1. Workers & Pages > D1 > Create database, name `nilowave-rl`.
2. In its console run:
   `CREATE TABLE IF NOT EXISTS rl (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL);`
3. Pages project `nilowave` > Settings > Bindings > Add > D1 database. Variable name `RL_DB`, database `nilowave-rl`. Add it for Production.
4. Retry the latest deployment.
