/* Shared per-IP rate limiter for Pages Functions.
   D1 when the RL_DB binding exists (shared across data centres, table rl:
   k TEXT PRIMARY KEY, n INTEGER, exp INTEGER); otherwise the per-data-centre
   cache, which is best effort. It exists to slow request floods, never to lock
   a real reader out: the limits below are far above what a person can produce. */
export function storeFor(env, request, windowSec) {
  if (env && env.RL_DB) {
    const db = env.RL_DB;
    return {
      async bump(k, exp) {
        const row = await db.prepare('INSERT INTO rl (k, n, exp) VALUES (?1, 1, ?2) ON CONFLICT(k) DO UPDATE SET n = n + 1 RETURNING n').bind(k, exp).first();
        return row && typeof row.n === 'number' ? row.n : 1;
      },
      async sweep(now) { await db.prepare('DELETE FROM rl WHERE exp < ?1').bind(now).run(); },
    };
  }
  const cache = caches.default;
  const req = k => new Request(new URL('/__rl/' + encodeURIComponent(k), request.url).toString());
  const peek = async k => {
    const seen = await cache.match(req(k));
    return seen ? (parseInt(await seen.text(), 10) || 0) : 0;
  };
  return {
    async bump(k) {
      const n = (await peek(k)) + 1;
      await cache.put(req(k), new Response(String(n), { headers: { 'Cache-Control': 'max-age=' + windowSec } }));
      return n;
    },
    async sweep() {},
  };
}

/* Returns { ok, retry, count }. ok:false means this request is over the limit. */
export async function limit(request, env, opts) {
  const name = opts.name;
  const max = opts.limit;
  const windowSec = opts.windowSec;
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const now = Math.floor(Date.now() / 1000);
  const start = now - (now % windowSec);
  const store = storeFor(env, request, windowSec);
  const count = await store.bump(name + ':' + ip + ':' + start, start + windowSec + 60);
  if (count > max) return { ok: false, retry: Math.max(1, start + windowSec - now), count };
  return { ok: true, retry: 0, count };
}
