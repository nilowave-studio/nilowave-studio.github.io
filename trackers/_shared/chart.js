// Monthly bars for the tracker headers. Plain divs, no library, works offline.

// The six months end at the last month that actually has data, not at today:
// a tracker you stopped logging in March should not open on four empty months.
export function lastDataMonth(rows) {
  let max = '';
  for (const r of rows) {
    const m = String((r && r.date) || '').slice(0, 7);
    if (/^\d{4}-\d{2}$/.test(m) && m > max) max = m;
  }
  return max;
}

export function monthlySeries(rows, valueOf, count = 6, anchor = '') {
  const base = anchor || lastDataMonth(rows) || new Date().toISOString().slice(0, 7);
  const [by, bm] = base.split('-').map(Number);
  const months = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(by, bm - 1 - i, 1);
    months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
  }
  const byMonth = Object.fromEntries(months.map((m) => [m, 0]));
  for (const r of rows) {
    const m = String((r && r.date) || '').slice(0, 7);
    if (m in byMonth) byMonth[m] += valueOf(r) || 0;
  }
  const max = Math.max(1, ...months.map((m) => Math.abs(byMonth[m])));
  return months.map((m, i) => ({
    month: m,
    value: Math.round(byMonth[m] * 100) / 100,
    share: Math.abs(byMonth[m]) / max,
    empty: !byMonth[m],
    now: i === months.length - 1,
  }));
}

// One fill for every column, the number under each bar, and an empty month
// is a zero column sitting on the baseline, labelled 0.
export function renderBars(el, series, fmt, labelOf) {
  if (!el) return;
  el.innerHTML = series.map((s) => `
    <div class="bar${s.empty ? ' zero' : ''}${s.now ? ' now' : ''}" title="${s.month}">
      <i style="height:${s.empty ? 0 : Math.round(s.share * 74) + 4}px"></i>
      <b>${fmt(s.value || 0)}</b>
      <span>${labelOf(s.month)}</span>
    </div>`).join('');
}
