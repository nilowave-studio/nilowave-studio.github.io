// Nilowave trackers — conflict rules for offline-first sync.
// Pure functions, no DOM, no IndexedDB. Tested in /tmp/merge.test.mjs.
//
// Model: the device is the source of truth for what the member sees; the server
// is the meeting point. Every row carries an envelope:
//   id          client-generated, never reused
//   rev         bumped on every local edit
//   updated_at  ISO timestamp from the writing device
//   device      device id, used only to break exact timestamp ties
//   deleted     tombstone flag, so a delete travels like any other edit
//   payload     the tracker's own fields, opaque to the sync layer
//
// A push is accepted when the incoming row is newer than the stored one.
// When it is not, the server keeps its version and the client keeps the losing
// copy in a local `conflicts` store. Nothing is dropped silently.

export const ENVELOPE = ['id', 'rev', 'updated_at', 'device', 'deleted', 'payload'];

export function deviceId() {
  const k = 'nw.device';
  let v = null;
  try { v = localStorage.getItem(k); } catch (e) { v = null; }
  if (!v) {
    v = 'dev-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    try { localStorage.setItem(k, v); } catch (e) { /* private mode: id stays per-session */ }
  }
  return v;
}

// UUIDv7-style id: time ordered, generated on the device so an offline create
// can never collide with anything made on another device.
export function newId(now = Date.now()) {
  const t = now.toString(16).padStart(12, '0');
  const r = () => Math.random().toString(16).slice(2, 10).padEnd(8, '0');
  return `${t.slice(0, 8)}-${t.slice(8, 12)}-7${r().slice(0, 3)}-${r().slice(0, 4)}-${r().slice(0, 12)}`;
}

export function stamp(row, device, now = new Date()) {
  return {
    ...row,
    rev: (row.rev || 0) + 1,
    updated_at: now.toISOString(),
    device: device,
    deleted: !!row.deleted,
  };
}

export function makeRow(payload, device, now = new Date()) {
  return stamp({ id: newId(now.getTime()), payload: payload || {}, deleted: false }, device, now);
}

// > 0 when a is newer than b.
export function newer(a, b) {
  const ta = String(a.updated_at || '');
  const tb = String(b.updated_at || '');
  if (ta !== tb) return ta > tb ? 1 : -1;
  const da = String(a.device || '');
  const db = String(b.device || '');
  if (da !== db) return da > db ? 1 : -1;
  return (a.rev || 0) - (b.rev || 0);
}

// Decide a push against the stored row. Returns what the client should keep.
export function resolvePush(incoming, stored) {
  if (!stored) return { accept: true, keep: incoming, conflict: null };
  if (newer(incoming, stored) > 0) {
    return { accept: true, keep: incoming, conflict: stored };
  }
  return { accept: false, keep: stored, conflict: incoming };
}

// Merge a pull batch into local rows. Remote rows win only when newer.
export function mergePull(localRows, remoteRows) {
  const byId = new Map(localRows.map((r) => [r.id, r]));
  const conflicts = [];
  for (const remote of remoteRows) {
    const local = byId.get(remote.id);
    if (!local) { byId.set(remote.id, remote); continue; }
    if (newer(remote, local) > 0) {
      conflicts.push(local);
      byId.set(remote.id, remote);
    } else if (newer(local, remote) > 0) {
      // local edit is newer: it stays, and it is still queued for push
      conflicts.push(remote);
    }
  }
  return { rows: [...byId.values()], conflicts };
}

export function visible(rows) {
  return rows.filter((r) => !r.deleted);
}
