// Nilowave trackers — the sync pass.
// One function, one pass: push what is queued, then pull what changed elsewhere.
// Safe to call on every open, on reconnect, and on a timer; nothing here blocks the UI.

import { mergePull } from './merge.js';

export async function syncOnce({ store, transport, now = new Date() }) {
  const result = { pushed: 0, rejected: 0, pulled: 0, conflicts: 0, at: now.toISOString() };

  // 1. Push. A rejected row keeps the server version and files the local one as a conflict.
  const pending = await store.takeOutbox(200);
  if (pending.length) {
    const answers = await transport.push(pending.map((p) => p.row));
    const accepted = new Set();
    for (const a of answers) {
      if (a.accepted) {
        accepted.add(a.id);
      } else {
        result.rejected += 1;
        await store.putRow(a.row);
        await store.putConflict({
          key: `${a.id}:${now.toISOString()}`,
          row_id: a.id,
          losing: a.losing,
          winning: a.row,
          seen_at: now.toISOString(),
        });
      }
      if (a.conflict) {
        result.conflicts += 1;
        await store.putConflict({
          key: `${a.id}:${now.toISOString()}:server`,
          row_id: a.id,
          losing: a.conflict,
          winning: a.row,
          seen_at: now.toISOString(),
        });
      }
    }
    // Drop only what the server actually answered; anything else stays queued.
    const answered = new Set(answers.map((a) => a.id));
    await store.dropOutbox(pending.filter((p) => answered.has(p.row.id)).map((p) => p.seq));
    result.pushed = accepted.size;
  }

  // 2. Pull. The cursor is the newest server timestamp already merged here.
  const cursor = (await store.metaGet('cursor')) || '1970-01-01T00:00:00.000Z';
  const pulled = await transport.pull(cursor);
  if (pulled.rows.length) {
    const local = await store.allRows();
    const merged = mergePull(local, pulled.rows);
    await store.putRows(merged.rows);
    for (const c of merged.conflicts) {
      result.conflicts += 1;
      await store.putConflict({
        key: `${c.id}:${now.toISOString()}:pull`,
        row_id: c.id,
        losing: c,
        winning: merged.rows.find((r) => r.id === c.id),
        seen_at: now.toISOString(),
      });
    }
    result.pulled = pulled.rows.length;
  }
  if (pulled.next) await store.metaSet('cursor', pulled.next);
  await store.metaSet('last_sync', result.at);
  return result;
}

// Supabase transport: PostgREST for reads, one RPC for writes so the server can
// arbitrate conflicts. The Clerk session token is the only credential.
export function supabaseTransport({ url, anonKey, getToken, table }) {
  const headers = async () => ({
    'content-type': 'application/json',
    apikey: anonKey,
    authorization: `Bearer ${await getToken()}`,
  });

  return {
    async push(rows) {
      const res = await fetch(`${url}/rest/v1/rpc/push_rows`, {
        method: 'POST',
        headers: await headers(),
        body: JSON.stringify({ p_table: table, p_rows: rows }),
      });
      if (!res.ok) throw new Error(`push failed: ${res.status} ${await res.text()}`);
      return res.json();
    },
    async pull(cursor) {
      const q = `${url}/rest/v1/${table}?select=id,rev,updated_at,device,deleted,payload`
        + `&updated_at=gt.${encodeURIComponent(cursor)}&order=updated_at.asc&limit=500`;
      const res = await fetch(q, { headers: await headers() });
      if (!res.ok) throw new Error(`pull failed: ${res.status} ${await res.text()}`);
      const rows = await res.json();
      const next = rows.length ? rows[rows.length - 1].updated_at : null;
      return { rows, next };
    },
  };
}
