// YouTube income — what each stream actually brings in.
export const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
export const SOURCES = ['ads', 'sponsor', 'affiliate', 'membership', 'other'];

export function bySource(rows) {
  const out = {};
  for (const r of rows) {
    const s = SOURCES.includes(r.source) ? r.source : 'other';
    const c = r.currency || 'EGP';
    out[c] = out[c] || {};
    out[c][s] = round2((out[c][s] || 0) + (Number(r.amount) || 0));
  }
  return out;
}

export function totalByCurrency(rows) {
  const out = {};
  for (const r of rows) {
    const c = r.currency || 'EGP';
    out[c] = round2((out[c] || 0) + (Number(r.amount) || 0));
  }
  return out;
}

// Revenue per published video, biggest first; rows without a video are grouped under "other".
export function byVideo(rows) {
  const out = {};
  for (const r of rows) {
    const k = (r.video || '').trim() || '—';
    out[k] = round2((out[k] || 0) + (Number(r.amount) || 0));
  }
  return Object.entries(out).sort((a, b) => b[1] - a[1]);
}

export function inMonth(rows, month) {
  return rows.filter((r) => String(r.date || '').slice(0, 7) === month);
}
