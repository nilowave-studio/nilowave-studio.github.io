// Nilowave trackers — local store. IndexedDB is the member's copy of record on
// this device: every write lands here first and the network is only a meeting point.

const STORES = {
  rows: { keyPath: 'id' },
  outbox: { keyPath: 'seq', autoIncrement: true },
  conflicts: { keyPath: 'key' },
  meta: { keyPath: null },
};

export function openStore(dbName, version = 1) {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(dbName, version);
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const [name, opts] of Object.entries(STORES)) {
        if (!db.objectStoreNames.contains(name)) {
          if (opts.keyPath === null) db.createObjectStore(name);
          else db.createObjectStore(name, opts);
        }
      }
    };
    req.onsuccess = () => resolve(wrap(req.result));
    req.onerror = () => reject(req.error);
  });
}

function tx(db, store, mode, fn) {
  return new Promise((resolve, reject) => {
    const t = db.transaction(store, mode);
    const s = t.objectStore(store);
    let out;
    try { out = fn(s); } catch (e) { reject(e); return; }
    t.oncomplete = () => resolve(out && out.result !== undefined ? out.result : out);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
}

function wrap(db) {
  return {
    // rows
    putRow: (row) => tx(db, 'rows', 'readwrite', (s) => s.put(row)),
    putRows: (rows) => tx(db, 'rows', 'readwrite', (s) => { rows.forEach((r) => s.put(r)); }),
    getRow: (id) => tx(db, 'rows', 'readonly', (s) => s.get(id)),
    allRows: () => tx(db, 'rows', 'readonly', (s) => s.getAll()),
    // outbox: what still has to reach the server
    queue: (row) => tx(db, 'outbox', 'readwrite', (s) => s.add({ row, queued_at: new Date().toISOString() })),
    takeOutbox: (limit = 200) => tx(db, 'outbox', 'readonly', (s) => s.getAll(null, limit)),
    dropOutbox: (seqs) => tx(db, 'outbox', 'readwrite', (s) => { seqs.forEach((q) => s.delete(q)); }),
    // losing versions, kept for the member to look at
    putConflict: (c) => tx(db, 'conflicts', 'readwrite', (s) => s.put(c)),
    allConflicts: () => tx(db, 'conflicts', 'readonly', (s) => s.getAll()),
    // pull cursor and small facts (last sync, member id)
    metaGet: (k) => tx(db, 'meta', 'readonly', (s) => s.get(k)),
    metaSet: (k, v) => tx(db, 'meta', 'readwrite', (s) => s.put(v, k)),
    clear: () => tx(db, 'rows', 'readwrite', (s) => s.clear()),
    close: () => db.close(),
  };
}
