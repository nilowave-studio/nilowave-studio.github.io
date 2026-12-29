import { openStore } from '../_shared/store.js';
import { makeRow, stamp, deviceId, visible } from '../_shared/merge.js';
import { syncOnce, supabaseTransport } from '../_shared/sync.js';
import { CONFIG } from './config.js';
import { fmtMoney, parseNumber, attachNumberField } from '../_shared/format.js';
import '../_shared/form.js';

const $ = (s, r = document) => r.querySelector(s);
const device = deviceId();

const T = {
  ar: {
    title: 'ملف أموال الفريلانسر',
    sub: 'ما يبقى لك فعلًا، وراتب ثابت من دخل غير منتظم',
    add: 'أضف حركة', date: 'التاريخ', kind: 'النوع', income: 'داخل', expense: 'خارج',
    category: 'البند', amount: 'المبلغ', currency: 'العملة', note: 'ملاحظة',
    save: 'احفظ', cancel: 'إلغاء', del: 'احذف', edit: 'عدّل', empty: 'مفيش حركات في الشهر ده.',
    month: 'الشهر', in: 'داخل', out: 'خارج', net: 'الصافي', all: 'كل الشهور',
    export: 'صدّر CSV', localOnly: 'محلي على الجهاز', pending: 'في انتظار المزامنة',
    synced: 'متزامن', offline: 'أوفلاين', syncNow: 'زامن', never: 'لسه ما اتزامنش',
    conflicts: 'نسخ متعارضة محفوظة', saved: 'اتحفظ', deleted: 'اتحذف',
    emptyTitle: 'لسه مفيش حركات', exampleBadge: 'مثال', exampleCat: 'بقالة', exampleNote: 'مثال — مش بياناتك', emptyHint: 'ابدأ بأول حركة: دخل أو مصروف، واختار عملتها. كل حاجة بتتحفظ على جهازك.',
    emptyMonth: 'مفيش حركات في الشهر ده.',
    catsIn: { client: 'عميل', salary: 'راتب', other: 'أخرى' },
    catsOut: { tools: 'أدوات', rent: 'إيجار', transport: 'مواصلات', food: 'أكل', tax: 'ضرايب', other: 'أخرى' },
    lastSync: 'آخر مزامنة', back: 'رجوع للموقع',
  },
  en: {
    title: 'Freelancer money tracker',
    sub: 'What you actually keep, and a steady salary from uneven income',
    add: 'Add entry', date: 'Date', kind: 'Type', income: 'In', expense: 'Out',
    category: 'Category', amount: 'Amount', currency: 'Currency', note: 'Note',
    save: 'Save', cancel: 'Cancel', del: 'Delete', edit: 'Edit', empty: 'No entries this month.',
    month: 'Month', in: 'In', out: 'Out', net: 'Net', all: 'All months',
    export: 'Export CSV', localOnly: 'On this device only', pending: 'waiting to sync',
    synced: 'synced', offline: 'offline', syncNow: 'Sync', never: 'never synced',
    conflicts: 'saved conflicting versions', saved: 'Saved', deleted: 'Deleted',
    emptyTitle: 'Nothing here yet', exampleBadge: 'Example', exampleCat: 'Groceries', exampleNote: 'Example — not your data', emptyHint: 'Start with one entry, income or expense, and pick its currency. Everything is saved on your device.',
    emptyMonth: 'No entries this month.',
    catsIn: { client: 'Client', salary: 'Salary', other: 'Other' },
    catsOut: { tools: 'Tools', rent: 'Rent', transport: 'Transport', food: 'Food', tax: 'Tax', other: 'Other' },
    lastSync: 'Last sync', back: 'Back to the site',
  },
};

const state = { lang: 'ar', month: '', rows: [], store: null, transport: null, conflicts: 0, lastSync: null, online: navigator.onLine };

function t(k) { return T[state.lang][k]; }
// One numbering system everywhere: Latin digits in both languages, currency name
// and separators localised. Mixing Arabic-Indic digits with Latin ones was the bug.
function money(n, cur) { return fmtMoney(n, cur, state.lang); }
function signed(n, cur, kind) {
  const sign = kind === 'income' ? '+' : '−';
  return `<bdi dir="ltr">${sign}${money(Math.abs(n), cur)}</bdi>`;
}
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function dateLabel(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return state.lang === 'ar' ? `${d} ${AR_MONTHS[m - 1]} ${y}` : `${d} ${AR_MONTHS[m - 1]} ${y}`;
}
function paintDate() {
  const el = $('#dtext');
  if (el) el.textContent = dateLabel($('#date').value);
}
function monthOf(d) { return String(d || '').slice(0, 7); }

async function boot() {
  state.lang = localStorage.getItem('nw.lang') || 'ar';
  state.month = new Date().toISOString().slice(0, 7);
  state.store = await openStore('nw.money');
  if (CONFIG.supabaseUrl) {
    state.transport = supabaseTransport({
      url: CONFIG.supabaseUrl, anonKey: CONFIG.supabaseAnonKey, table: CONFIG.table,
      getToken: async () => (window.NWAuth && window.NWAuth.token) || '',
    });
  }
  await reload();
  wire();
  paintDate();
  applyLang();
  render();
  // A sync pass on open is enough; the network is never on the critical path.
  if (state.transport && navigator.onLine) syncQuietly();
  window.addEventListener('online', () => { state.online = true; paintStatus(); if (state.transport) syncQuietly(); });
  window.addEventListener('offline', () => { state.online = false; paintStatus(); });
}

async function reload() {
  const all = await state.store.allRows();
  state.rows = visible(all).sort((a, b) => (b.payload.date || '').localeCompare(a.payload.date || ''));
  state.conflicts = (await state.store.allConflicts()).length;
  state.lastSync = await state.store.metaGet('last_sync');
}

async function syncQuietly() {
  try {
    const r = await syncOnce({ store: state.store, transport: state.transport });
    await reload(); render();
    return r;
  } catch (e) {
    // offline or signed out: the local copy stays authoritative and the pill says so
    state.online = false; paintStatus();
    return null;
  }
}

function wire() {
  $('#lang').addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('nw.lang', state.lang);
    applyLang(); render();
  });
  $('#month').addEventListener('change', (e) => { state.month = e.target.value; render(); });
  $('#form').addEventListener('submit', onSave);
  $('#cancel').addEventListener('click', () => $('#form').reset() || ($('#editId').value = ''));
  $('#kind').addEventListener('change', fillCats);
  $('#export').addEventListener('click', exportCsv);
  attachNumberField($('#amount'), { decimals: 2 });
  $('#date').addEventListener('change', paintDate);
  $('#date').addEventListener('input', paintDate);
  $('#list').addEventListener('click', onListClick);
}

function applyLang() {
  const ar = state.lang === 'ar';
  document.documentElement.lang = state.lang;
  document.documentElement.dir = ar ? 'rtl' : 'ltr';
  document.title = t('title');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $('#lang').textContent = ar ? 'EN' : 'ع';
  $('#back').setAttribute('aria-label', t('back'));
  fillCats();
}

function fillCats() {
  const kind = $('#kind').value || 'income';
  const cats = kind === 'income' ? T[state.lang].catsIn : T[state.lang].catsOut;
  const sel = $('#category');
  const keep = sel.value;
  sel.innerHTML = Object.entries(cats).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
  if (keep && cats[keep]) sel.value = keep;
}

async function onSave(e) {
  e.preventDefault();
  const id = $('#editId').value;
  const payload = {
    date: $('#date').value,
    kind: $('#kind').value,
    category: $('#category').value,
    amount: parseNumber($('#amount').value),
    currency: $('#currency').value.trim().toUpperCase() || 'EGP',
    note: $('#note').value.trim(),
  };
  if (!payload.date || !(payload.amount > 0)) return;
  let row;
  if (id) {
    row = stamp({ id, payload, rev: 0, updated_at: '', device }, device);
  } else {
    row = makeRow(payload, device);
  }
  await state.store.putRow(row);
  await state.store.queue(row);
  $('#form').reset(); $('#editId').value = '';
  await reload(); render();
  toast(t('saved'));
  if (state.transport && navigator.onLine) syncQuietly();
}

async function onListClick(e) {
  const btn = e.target.closest('button[data-act]');
  if (!btn) return;
  const id = btn.dataset.id;
  const row = state.rows.find((r) => r.id === id);
  if (!row) return;
  if (btn.dataset.act === 'del') {
    const dead = stamp({ ...row, deleted: true }, device);
    await state.store.putRow(dead);
    await state.store.queue(dead);
    await reload(); render(); toast(t('deleted'));
    if (state.transport && navigator.onLine) syncQuietly();
  }
  if (btn.dataset.act === 'edit') {
    $('#editId').value = row.id;
    $('#date').value = row.payload.date;
    $('#kind').value = row.payload.kind;
    fillCats();
    $('#category').value = row.payload.category;
    $('#amount').value = row.payload.amount;
    $('#currency').value = row.payload.currency;
    $('#note').value = row.payload.note || '';
    paintDate();
    $('#date').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function inMonth(r) {
  if (state.month === 'all') return true;
  return monthOf(r.payload.date) === state.month;
}

function totals(rows) {
  const by = {};
  for (const r of rows) {
    const c = r.payload.currency || 'EGP';
    by[c] = by[c] || { in: 0, out: 0 };
    by[c][r.payload.kind === 'income' ? 'in' : 'out'] += Number(r.payload.amount) || 0;
  }
  return by;
}

function paintMonths() {
  const months = new Set(state.rows.map((r) => monthOf(r.payload.date)));
  months.add(new Date().toISOString().slice(0, 7));
  const list = [...months].filter(Boolean).sort().reverse();
  const sel = $('#month');
  sel.innerHTML = list.map((m) => `<option value="${m}">${m}</option>`).join('')
    + `<option value="all">${t('all')}</option>`;
  sel.value = state.month;
}

function render() {
  paintMonths();
  const rows = state.rows.filter(inMonth);
  const by = totals(rows);
  const entries = Object.entries(by);
  $('#totals').innerHTML = (entries.length ? entries : [['EGP', { in: 0, out: 0 }]]).map(([c, v]) => `
    <div class="tcur">
      <div class="tcur-h">${esc(c)}</div>
      <div class="trow"><span>${t('in')}</span><b class="pos"><bdi dir="ltr">${money(v.in, c)}</bdi></b></div>
      <div class="trow"><span>${t('out')}</span><b class="neg"><bdi dir="ltr">${money(v.out, c)}</bdi></b></div>
      <div class="trow net"><span>${t('net')}</span><b><bdi dir="ltr">${money(v.in - v.out, c)}</bdi></b></div>
    </div>`).join('');

  $('#list').innerHTML = rows.length ? rows.map((r) => {
    const p = r.payload;
    const cats = p.kind === 'income' ? T[state.lang].catsIn : T[state.lang].catsOut;
    return `<li class="entry ${p.kind}">
      <span class="e-dot" aria-hidden="true"></span>
      <div class="e-main">
        <b>${esc(cats[p.category] || p.category)}</b>
      </div>
      <div class="e-amt ${p.kind}">${signed(Number(p.amount) || 0, p.currency || 'EGP', p.kind)}</div>
      <div class="e-act">
        <button class="btn small ghost" data-act="edit" data-id="${r.id}">${t('edit')}</button>
        <button class="btn small danger" data-act="del" data-id="${r.id}">${t('del')}</button>
      </div>
      <div class="e-meta"><span class="d" dir="ltr">${esc(p.date)}</span>${p.note ? ' · ' + esc(p.note) : ''}</div>
    </li>`;
  }).join('') : `<li class="entry example">
      <span class="e-dot" aria-hidden="true"></span>
      <div class="e-main"><b>${t('exampleCat')}</b><span class="ex-badge">${t('exampleBadge')}</span></div>
      <div class="e-amt out">${signed(-450, 'EGP', 'expense')}</div>
      <div class="e-act"><button class="btn small ghost" disabled>${t('edit')}</button></div>
      <div class="e-meta"><span class="d" dir="ltr">2026-01-15</span> · ${t('exampleNote')}</div>
    </li><li class="empty-state">${
    state.rows.length
      ? `<h2>${t('emptyMonth')}</h2>`
      : `<h2>${t('emptyTitle')}</h2><p>${t('emptyHint')}</p>`
  }</li>`;

  $('#conflicts').textContent = state.conflicts ? `${state.conflicts} ${t('conflicts')}` : '';
  paintStatus();
}

function paintStatus() {
  const pill = $('#status');
  let label = !state.transport ? t('localOnly') : (!state.online ? t('offline') : t('synced'));
  if (state.transport && state.lastSync) {
    const d = new Date(state.lastSync);
    label += ` · ${t('lastSync')} ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
  }
  pill.textContent = label;
  pill.className = 'pill ' + (!state.transport ? 'local' : state.online ? 'ok' : 'off');
}

function exportCsv() {
  const rows = state.rows.filter(inMonth);
  const head = ['date', 'kind', 'category', 'amount', 'currency', 'note'];
  const csv = [head.join(',')].concat(rows.map((r) => head.map((h) => csvCell(r.payload[h])).join(','))).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `money-${state.month}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

function csvCell(v) {
  const s = String(v == null ? '' : v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

$('#date').value = new Date().toISOString().slice(0, 10);
boot();
