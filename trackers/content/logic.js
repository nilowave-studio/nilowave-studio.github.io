// Nilowave trackers — content pipeline arithmetic.
// Stages are fixed so the board means the same thing on every device.

export const STAGES = ['idea', 'script', 'filmed', 'edited', 'scheduled', 'published'];

export function stageCounts(items) {
  const out = Object.fromEntries(STAGES.map((s) => [s, 0]));
  for (const it of items) {
    const s = STAGES.includes(it.stage) ? it.stage : 'idea';
    out[s] += 1;
  }
  return out;
}

// What is due next: scheduled and published first by date, then the rest.
export function nextUp(items, today) {
  const withDate = items.filter((it) => it.publish);
  const overdue = withDate
    .filter((it) => it.stage !== 'published' && String(it.publish) < today)
    .sort((a, b) => String(a.publish).localeCompare(String(b.publish)));
  const upcoming = withDate
    .filter((it) => it.stage !== 'published' && String(it.publish) >= today)
    .sort((a, b) => String(a.publish).localeCompare(String(b.publish)));
  return [...overdue, ...upcoming];
}

// Revenue already earned, per currency, only from published pieces.
export function earnedByCurrency(items) {
  const out = {};
  for (const it of items) {
    if (it.stage !== 'published') continue;
    const amount = Number(it.revenue) || 0;
    if (!amount) continue;
    const c = it.currency || 'EGP';
    out[c] = Math.round(((out[c] || 0) + amount) * 100) / 100;
  }
  return out;
}

// How much of the pipeline is finished, as a whole number percentage.
export function doneShare(items) {
  if (!items.length) return 0;
  const published = items.filter((it) => it.stage === 'published').length;
  return Math.round((published / items.length) * 100);
}
