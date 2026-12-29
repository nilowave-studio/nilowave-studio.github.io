// One engine for the simple trackers (YouTube income, Etsy profit, rideshare).
// Each app supplies a config: its fields, how a row becomes a number, and its copy.
// Everything else — storage, sync, language, totals, export — is the same code.

import { openStore } from './store.js';
import { makeRow, stamp, deviceId, visible } from './merge.js';
import { syncOnce, supabaseTransport } from './sync.js';
import { fmtMoney, parseNumber, attachNumberField } from './format.js';
import { monthlySeries, renderBars } from './chart.js';
import './form.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date().toISOString().slice(0, 10);
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const EN_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export async function startApp(cfg) {
  const device = deviceId();
  const state = { lang: localStorage.getItem('nw.lang') || 'ar', rows: [], store: null, transport: null, lastSync: null, online: navigator.onLine, month: new Date().toISOString().slice(0, 7) };
  const t = (k) => (cfg.copy[state.lang] || cfg.copy.en)[k] || k;
  const money = (n, cur) => fmtMoney(n, cur || cfg.currency, state.lang);
  const dateLabel = (iso) => {
    if (!iso) return '';
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return iso;
    return `${d} ${(state.lang === 'ar' ? AR_MONTHS : EN_MONTHS)[m - 1]} ${y}`;
  };

  // ---- build the form from the config
  const form = $('#form');
  form.innerHTML = `<input type="hidden" id="editId">` + cfg.fields.map((f) => {
    if (f.type === 'select') {
      const opts = f.options.map((o) => `<option value="${o.value}">${esc(t(o.label))}</option>`).join('');
      return `<label><span data-field="${f.id}">${t(f.label)}</span><select id="${f.id}">${opts}</select></label>`;
    }
    if (f.type === 'date') {
      return `<label><span data-field="${f.id}">${t(f.label)}</span><span class="dwrap"><input id="${f.id}" type="date"${f.required ? ' required' : ''}><span class="dtext" id="${f.id}Text"></span></span></label>`;
    }
    if (f.type === 'number') {
      return `<label><span data-field="${f.id}">${t(f.label)}</span><input id="${f.id}" type="text" inputmode="decimal" autocomplete="off"${f.required ? ' required' : ''}></label>`;
    }
    return `<label${f.wide ? ' class="wide"' : ''}><span data-field="${f.id}">${t(f.label)}</span><input id="${f.id}" type="text" maxlength="${f.max || 100}" autocomplete="off"${f.required ? ' required' : ''}></label>`;
  }).join('') + `<div class="row wide"><button class="btn primary" type="submit" data-i18n="save">${t('save')}</button><button class="btn ghost" type="button" id="cancel" data-i18n="cancel">${t('cancel')}</button></div>`;

  async function boot() {
    state.store = await openStore(cfg.db);
    if (cfg.supabaseUrl) {
      state.transport = supabaseTransport({ url: cfg.supabaseUrl, anonKey: cfg.supabaseAnonKey, table: cfg.table, getToken: async () => (window.NWAuth && window.NWAuth.token) || '' });
    }
    await reload();
    wire();
    applyLang();
    resetForm();
    render();
    if (state.transport && navigator.onLine) syncQuietly();
    window.addEventListener('online', () => { state.online = true; paintStatus(); if (state.transport) syncQuietly(); });
    window.addEventListener('offline', () => { state.online = false; paintStatus(); });
  }

  async function reload() {
    state.rows = visible(await state.store.allRows())
      .sort((a, b) => String(b.payload.date || '').localeCompare(String(a.payload.date || '')));
    state.lastSync = await state.store.metaGet('last_sync');
  }
  async function syncQuietly() {
    try { await syncOnce({ store: state.store, transport: state.transport }); await reload(); render(); }
    catch (e) { state.online = false; paintStatus(); }
  }

  function wire() {
    $('#lang').addEventListener('click', () => {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      localStorage.setItem('nw.lang', state.lang);
      applyLang(); render(); paintDates();
    });
    form.addEventListener('submit', onSave);
    $('#cancel').addEventListener('click', resetForm);
    $('#export').addEventListener('click', exportCsv);
    $('#list').addEventListener('click', onListClick);
    $('#month').addEventListener('change', (e) => { state.month = e.target.value; render(); });
    cfg.fields.filter((f) => f.type === 'date').forEach((f) => {
      $('#' + f.id).addEventListener('change', paintDates);
      $('#' + f.id).addEventListener('input', paintDates);
    });
    cfg.fields.filter((f) => f.type === 'number').forEach((f) => attachNumberField($('#' + f.id), { decimals: f.decimals == null ? 2 : f.decimals }));
  }

  function applyLang() {
    const ar = state.lang === 'ar';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-field]').forEach((el) => { el.textContent = t(el.dataset.field); });
    $('#lang').textContent = ar ? 'EN' : 'ع';
    $('#back').setAttribute('aria-label', t('back'));
    const sel = $('#month');
    const keep = state.month;
    sel.innerHTML = monthOptions().map((m) => `<option value="${m}">${m}</option>`).join('') + `<option value="all">${t('all')}</option>`;
    sel.value = keep;
  }

  function monthOptions() {
    const set = new Set(state.rows.map((r) => String(r.payload.date || '').slice(0, 7)));
    set.add(new Date().toISOString().slice(0, 7));
    return [...set].filter(Boolean).sort().reverse();
  }

  function paintDates() {
    cfg.fields.filter((f) => f.type === 'date').forEach((f) => {
      const i = $('#' + f.id), o = $('#' + f.id + 'Text');
      if (i && o) o.textContent = dateLabel(i.value);
    });
  }

  function resetForm() {
    form.reset();
    $('#editId').value = '';
    cfg.fields.forEach((f) => {
      const el = $('#' + f.id);
      if (!el) return;
      if (f.type === 'date') el.value = f.id === 'date' ? today() : '';
      else if (f.type === 'number') el.value = f.def != null ? f.def : '0';
      else if (f.type === 'select') el.value = f.options[0].value;
    });
    paintDates();
  }

  function readRow() {
    const row = {};
    cfg.fields.forEach((f) => {
      const el = $('#' + f.id);
      if (!el) return;
      row[f.id] = f.type === 'number' ? parseNumber(el.value) : el.value.trim ? el.value.trim() : el.value;
    });
    return row;
  }

  async function onSave(e) {
    e.preventDefault();
    const payload = readRow();
    const need = cfg.fields.find((f) => f.required && !payload[f.id]);
    if (need) return;
    const id = $('#editId').value;
    const row = id ? stamp({ id, rev: 0, updated_at: '', device, deleted: false, payload }, device) : makeRow(payload, device);
    await state.store.putRow(row);
    await state.store.queue(row);
    resetForm();
    await reload(); applyLang(); render(); toast(t('saved'));
    if (state.transport && navigator.onLine) syncQuietly();
  }

  async function onListClick(e) {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const row = state.rows.find((r) => r.id === btn.dataset.id);
    if (!row) return;
    if (btn.dataset.act === 'del') {
      const dead = stamp({ ...row, deleted: true }, device);
      await state.store.putRow(dead); await state.store.queue(dead);
      await reload(); render(); toast(t('deleted'));
    }
    if (btn.dataset.act === 'edit') {
      $('#editId').value = row.id;
      cfg.fields.forEach((f) => { const el = $('#' + f.id); if (el) el.value = row.payload[f.id] == null ? '' : row.payload[f.id]; });
      paintDates();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (state.transport && navigator.onLine) syncQuietly();
  }

  function rowsInView() {
    if (state.month === 'all') return state.rows;
    return state.rows.filter((r) => String(r.payload.date || '').slice(0, 7) === state.month);
  }

  function render() {
    const view = rowsInView();
    const rows = view.map((r) => r.payload);

    // the number the page is about, then the six months behind it
    const heroEl = $('#hero');
    if (heroEl && cfg.hero) {
      const h = cfg.hero(rows, state.lang, money, t);
      // the hero says "this month"; when every month is shown it must say so
      const heroLabel = state.month === 'all'
        ? String(h.label).replace('هذا الشهر', 'الفترة').replace('الشهر', 'الفترة').replace(/this month/gi, 'all time').replace(/^month/i, 'all time')
        : h.label;
      const subHtml = Array.isArray(h.sub)
        ? h.sub.map((part) => (typeof part === 'string' ? esc(part) : `<bdi dir="${part.dir || 'rtl'}">${esc(part.text)}</bdi>`)).join(' · ')
        : esc(h.sub || '');
      heroEl.innerHTML = `
        <div>
          <div class="lab">${esc(heroLabel)}</div>
          <div class="val"><bdi dir="ltr">${esc(h.value)}</bdi></div>
          <div class="sub">${subHtml}</div>
        </div>
        ${h.delta ? `<div class="delta ${h.delta.cls || ''}">${esc(h.delta.text)}</div>` : ''}`;
    }
    const chartEl = $('#chart');
    if (chartEl && cfg.valueOf) {
      const series = monthlySeries(state.rows.map((r) => r.payload), cfg.valueOf, 6);
      const months = state.lang === 'ar' ? ['ينا','فبر','مار','أبر','ماي','يون','يول','أغس','سبت','أكت','نوف','ديس'] : ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      renderBars(chartEl, series, (v) => new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(v), (m) => months[Number(m.slice(5, 7)) - 1]);
    }
    $('#totals').innerHTML = cfg.totals(rows, state.lang, money, t).map((card) => `
      <div class="tcur">
        <div class="tcur-h">${esc(card.currency)}</div>
        ${card.rows.map((r, i) => `<div class="trow${i === card.rows.length - 1 ? ' net' : ''}"><span>${esc(r.label)}</span><b class="${r.cls || ''}"><bdi dir="${r.dir || 'ltr'}">${esc(r.value)}</bdi></b></div>`).join('')}
      </div>`).join('') || `<div class="tcur"><div class="tcur-h">${esc(cfg.currency)}</div><div class="trow"><span>${t('net')}</span><b><bdi dir="ltr">${money(0, cfg.currency)}</bdi></b></div></div>`;

    const maxVal = Math.max(1, ...rows.map((r) => Math.abs(cfg.valueOf ? cfg.valueOf(r) : 0)));
    $('#list').innerHTML = view.length ? view.map((r) => {
      const v = cfg.rowView(r.payload, state.lang, money, t, dateLabel);
      const share = Math.round((Math.abs(cfg.valueOf ? cfg.valueOf(r.payload) : 0) / maxVal) * 100);
      return `<li class="entry">
        <span class="e-dot ${esc(v.dot || '')}" aria-hidden="true"></span>
        <div class="e-main"><b>${esc(v.title)}</b><span class="e-bar" aria-hidden="true"><i style="width:${share}%"></i></span><div class="line2">${v.chips.map((c) => `<span class="chip ${esc(c.cls || '')}">${esc(c.text)}</span>`).join('')}<small>${esc(v.meta || '')}</small></div>${v.note ? `<small>${esc(v.note)}</small>` : ''}</div>
        <div class="e-amt ${esc(v.amtCls || '')}"><bdi dir="ltr">${esc(v.amount)}</bdi></div>
        <div class="e-act">
          <button class="btn small ghost" data-act="edit" data-id="${r.id}">${t('edit')}</button>
          <button class="btn small danger" data-act="del" data-id="${r.id}">${t('del')}</button>
        </div>
      </li>`;
    }).join('') : `<li class="entry example">
        <span class="e-dot" aria-hidden="true"></span>
        <div class="e-main"><b>${state.lang === 'ar' ? 'مثال' : 'Example'}</b><span class="ex-badge">${state.lang === 'ar' ? 'مثال' : 'Example'}</span>
          <div class="line2">${state.lang === 'ar' ? 'صف تجريبى — مش بياناتك' : 'A sample row — not your data'}</div></div>
        <div class="e-amt"><bdi dir="ltr">${money(0, cfg.currency)}</bdi></div>
      </li><li class="empty-state"><h2>${t('emptyTitle')}</h2><p>${t('emptyHint')}</p></li>`;
    paintStatus();
  }

  function paintStatus() {
    const pill = $('#status');
    let label = !state.transport ? t('localOnly') : (!state.online ? (state.lang === 'ar' ? 'أوفلاين' : 'offline') : (state.lang === 'ar' ? 'متزامن' : 'synced'));
    if (state.transport && state.lastSync) {
      const d = new Date(state.lastSync);
      label += ` · ${t('lastSync')} ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
    }
    pill.textContent = label;
    pill.className = 'pill ' + (!state.transport ? 'local' : state.online ? 'ok' : 'off');
  }

  function exportCsv() {
    const head = cfg.fields.map((f) => f.id);
    const body = rowsInView().map((r) => head.map((h) => csvCell(r.payload[h])).join(','));
    const csv = [head.join(',')].concat(body).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${cfg.db}-${state.month}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  const csvCell = (v) => { const s = String(v == null ? '' : v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  let toastTimer;
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 1800); }

  await boot();
  return { state, reload, render };
}
