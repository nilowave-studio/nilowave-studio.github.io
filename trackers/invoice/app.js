import { openStore } from '../_shared/store.js';
import { makeRow, stamp, deviceId, visible } from '../_shared/merge.js';
import { syncOnce, supabaseTransport } from '../_shared/sync.js';
import { invoiceStatus, owedByCurrency, chaseOrder, netOfFx } from './logic.js';
import { CONFIG } from './config.js';
import { countAr, countEn } from '../_shared/format.js';
import '../_shared/form.js';
import { fmtMoney, parseNumber, attachNumberField } from '../_shared/format.js';

const $ = (s, r = document) => r.querySelector(s);
const device = deviceId();
const today = () => new Date().toISOString().slice(0, 10);

const T = {
  ar: {
    title: 'ملف الفواتير والمدفوعات',
    sub: 'مين مدين لك، وكم تأخّر، وكم كلّفك فرق الصرف',
    client: 'العميل', number: 'رقم الفاتورة', issued: 'تاريخ الإصدار', due: 'تاريخ الاستحقاق',
    amount: 'المبلغ', currency: 'العملة', paid: 'المدفوع', fx: 'فرق الصرف', note: 'ملاحظة',
    save: 'احفظ', cancel: 'إلغاء', edit: 'عدّل', del: 'احذف', settle: 'خلّصها',
    filter: 'اعرض', fOpen: 'المفتوحة', fAll: 'الكل', fPaid: 'المدفوعة',
    outstanding: 'مستحق', late: 'متأخر', count: 'فواتير', lateCount: 'متأخرة',
    stateOpen: 'مفتوحة', stateLate: 'متأخرة', statePartial: 'جزئي', statePaid: 'مدفوعة',
    daysLate: 'متأخرة {n} يوم', dueOn: 'الاستحقاق {d}', noDue: 'من غير تاريخ استحقاق',
    emptyTitle: 'لسه مفيش فواتير', emptyHint: 'أضف أول فاتورة: العميل والمبلغ وتاريخ الاستحقاق، والملف يحسب لك المستحق والمتأخر.',
    emptyFilter: 'مفيش فواتير في العرض ده.',
    export: 'صدّر CSV', saved: 'اتحفظ', deleted: 'اتحذف', settled: 'اتقفلت',
    conflicts: 'نسخ متعارضة محفوظة', localOnly: 'محلي على الجهاز', lastSync: 'آخر مزامنة',
    foot: 'الملف بيشتغل على جهازك، والبيانات تفضل لك.', back: 'رجوع للموقع',
  },
  en: {
    title: 'Invoice and payment tracker',
    sub: 'Who owes you, how late, and what the exchange rate cost',
    client: 'Client', number: 'Invoice no.', issued: 'Issued', due: 'Due',
    amount: 'Amount', currency: 'Currency', paid: 'Paid', fx: 'FX gain/loss', note: 'Note',
    save: 'Save', cancel: 'Cancel', edit: 'Edit', del: 'Delete', settle: 'Mark paid',
    filter: 'Show', fOpen: 'Open', fAll: 'All', fPaid: 'Paid',
    outstanding: 'Owed', late: 'Late', count: 'invoices', lateCount: 'late',
    stateOpen: 'Open', stateLate: 'Late', statePartial: 'Part paid', statePaid: 'Paid',
    daysLate: '{n} days late', dueOn: 'Due {d}', noDue: 'No due date',
    emptyTitle: 'No invoices yet', emptyHint: 'Add the first one: client, amount, due date. The tracker works out what is owed and what is late.',
    emptyFilter: 'No invoices in this view.',
    export: 'Export CSV', saved: 'Saved', deleted: 'Deleted', settled: 'Marked paid',
    conflicts: 'saved conflicting versions', localOnly: 'On this device only', lastSync: 'Last sync',
    foot: 'Works on your device, and the data stays yours.', back: 'Back to the site',
  },
};

const state = { lang: 'ar', filter: 'open', rows: [], store: null, transport: null, conflicts: 0, lastSync: null, online: navigator.onLine };

const t = (k) => T[state.lang][k];
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const EN_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function money(n, cur) { return fmtMoney(n, cur, state.lang); }
function dateLabel(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${(state.lang === 'ar' ? AR_MONTHS : EN_MONTHS)[m - 1]} ${y}`;
}
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function boot() {
  state.lang = localStorage.getItem('nw.lang') || 'ar';
  state.store = await openStore('nw.invoice');
  if (CONFIG.supabaseUrl) {
    state.transport = supabaseTransport({ url: CONFIG.supabaseUrl, anonKey: CONFIG.supabaseAnonKey, table: CONFIG.table,
      getToken: async () => (window.NWAuth && window.NWAuth.token) || '' });
  }
  await reload();
  wire();
  applyLang();
  paintDates();
  render();
  if (state.transport && navigator.onLine) syncQuietly();
  window.addEventListener('online', () => { state.online = true; paintStatus(); if (state.transport) syncQuietly(); });
  window.addEventListener('offline', () => { state.online = false; paintStatus(); });
}

async function reload() {
  const all = await state.store.allRows();
  state.rows = visible(all).sort((a, b) => String(b.payload.issued || '').localeCompare(String(a.payload.issued || '')));
  state.conflicts = (await state.store.allConflicts()).length;
  state.lastSync = await state.store.metaGet('last_sync');
}

async function syncQuietly() {
  try {
    await syncOnce({ store: state.store, transport: state.transport });
    await reload(); render();
  } catch (e) { state.online = false; paintStatus(); }
}

function wire() {
  $('#lang').addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('nw.lang', state.lang);
    applyLang(); render(); paintDates();
  });
  $('#filter').addEventListener('change', (e) => { state.filter = e.target.value; render(); });
  $('#form').addEventListener('submit', onSave);
  $('#cancel').addEventListener('click', () => { resetForm(); });
  ['#issued', '#due'].forEach((sel) => { $(sel).addEventListener('change', paintDates); $(sel).addEventListener('input', paintDates); });
  attachNumberField($('#amount')); attachNumberField($('#paid')); attachNumberField($('#fx'));
  $('#export').addEventListener('click', exportCsv);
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
}

function resetForm() {
  $('#form').reset();
  $('#editId').value = '';
  $('#paid').value = '0.00';
  $('#fx').value = '0.00';
  $('#issued').value = today();
  $('#due').value = '';
  paintDates();
}

function paintDates() {
  const set = (input, out) => { const i = $(input), o = $(out); if (i && o) o.textContent = dateLabel(i.value); };
  set('#issued', '#issuedText');
  set('#due', '#dueText');
}

async function onSave(e) {
  e.preventDefault();
  const id = $('#editId').value;
  const payload = {
    client: $('#client').value.trim(),
    number: $('#number').value.trim(),
    issued: $('#issued').value,
    due: $('#due').value,
    amount: parseNumber($('#amount').value),
    currency: ($('#currency').value.trim().toUpperCase() || 'EGP'),
    paid: parseNumber($('#paid').value),
    fx: parseNumber($('#fx').value),
    note: $('#note').value.trim(),
  };
  if (!payload.client || !payload.issued || !(payload.amount > 0)) return;
  const row = id ? stamp({ id, payload, rev: 0, updated_at: '', device }, device) : makeRow(payload, device);
  await state.store.putRow(row);
  await state.store.queue(row);
  resetForm();
  await reload(); render(); toast(t('saved'));
  if (state.transport && navigator.onLine) syncQuietly();
}

async function onListClick(e) {
  const btn = e.target.closest('button[data-act]');
  if (!btn) return;
  const row = state.rows.find((r) => r.id === btn.dataset.id);
  if (!row) return;
  const act = btn.dataset.act;

  if (act === 'del') {
    const dead = stamp({ ...row, deleted: true }, device);
    await state.store.putRow(dead); await state.store.queue(dead);
    await reload(); render(); toast(t('deleted'));
  }
  if (act === 'settle') {
    const next = stamp({ ...row, payload: { ...row.payload, paid: Number(row.payload.amount) || 0, settled: today() } }, device);
    await state.store.putRow(next); await state.store.queue(next);
    await reload(); render(); toast(t('settled'));
  }
  if (act === 'edit') {
    const p = row.payload;
    $('#editId').value = row.id;
    $('#client').value = p.client || '';
    $('#number').value = p.number || '';
    $('#issued').value = p.issued || '';
    $('#due').value = p.due || '';
    $('#amount').value = p.amount || '';
    $('#currency').value = p.currency || 'EGP';
    $('#paid').value = p.paid || 0;
    $('#fx').value = p.fx || 0;
    $('#note').value = p.note || '';
    paintDates();
    $('#client').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  if (state.transport && navigator.onLine) syncQuietly();
}

function shown() {
  const all = state.rows;
  if (state.filter === 'all') return all;
  if (state.filter === 'paid') return all.filter((r) => invoiceStatus(r.payload, today()).state === 'paid');
  return all.filter((r) => invoiceStatus(r.payload, today()).outstanding > 0);
}

function latePhrase(late, count) {
  if (!late) return 'مفيش متأخر';
  if (late === 1) return count > 1 ? `فاتورة واحدة متأخرة من ${count}` : 'فاتورة واحدة متأخرة';
  return count > late ? `${late} فواتير متأخرة من ${count}` : `${late} فواتير متأخرة`;
}
function latePhraseEn(late, count) {
  if (!late) return 'nothing late';
  if (late === 1) return count > 1 ? `one late invoice of ${count}` : 'one late invoice';
  return count > late ? `${late} late invoices of ${count}` : `${late} late invoices`;
}

function render() {
  const rows = shown();
  const by = owedByCurrency(rows.map((r) => r.payload), today());
  const entries = Object.entries(by).filter(([, v]) => v.outstanding > 0 || state.filter === 'paid');

  $('#totals').innerHTML = (entries.length ? entries : []).map(([c, v]) => `
    <div class="tcur">
      <div class="tcur-h">${esc(c)}</div>
      <div class="trow"><span>${t('outstanding')}</span><b class="pos"><bdi dir="ltr">${money(v.outstanding, c)}</bdi></b></div>
      <div class="trow"><span>${t('late')}</span><b class="neg"><bdi dir="ltr">${money(v.late, c)}</bdi></b></div>
      <div class="trow net"><span>${t('count')}</span><b dir="auto">${state.lang === 'ar' ? latePhrase(v.lateCount, v.count) : latePhraseEn(v.lateCount, v.count)}</b></div>
    </div>`).join('') || `<div class="tcur"><div class="tcur-h">${esc(state.lang === 'ar' ? 'مستحق' : 'Owed')}</div>
      <div class="trow"><span>${t('outstanding')}</span><b class="pos"><bdi dir="ltr">${money(0, 'EGP')}</bdi></b></div></div>`;

  $('#list').innerHTML = rows.length ? rows.map((r) => {
    const p = r.payload;
    const s = invoiceStatus(p, today());
    const chip = { open: t('stateOpen'), late: t('stateLate'), partial: t('statePartial'), paid: t('statePaid') }[s.state];
    const dueLine = p.due ? t('dueOn').replace('{d}', dateLabel(p.due)) : t('noDue');
    const lateLine = s.state !== 'paid' && s.lateDays > 0 ? ` · <span class="late-txt">${t('daysLate').replace('{n}', s.lateDays)}</span>` : '';
    return `<li class="entry">
      <span class="e-dot ${s.outstanding === 0 ? 'paid' : s.lateDays > 0 ? 'late' : s.state === 'partial' ? 'partial' : 'open'}" aria-hidden="true"></span>
      <div class="e-main">
        <b>${esc(p.client)}${p.number ? ' · ' + esc(p.number) : ''}</b>
        <div class="line2"><span class="chip ${s.state}">${chip}</span><small>${dueLine}${lateLine}</small></div>
        ${p.note ? `<small>${esc(p.note)}</small>` : ''}
      </div>
      <div class="e-amt ${s.outstanding === 0 ? 'pos' : s.lateDays > 0 ? 'neg' : s.state === 'partial' ? 'warn' : ''}"><bdi dir="ltr">${money(s.outstanding === 0 ? s.total : s.outstanding, p.currency || 'EGP')}</bdi></div>
      <div class="e-act">
        ${s.outstanding > 0 ? `<button class="btn small settle" data-act="settle" data-id="${r.id}">${t('settle')}</button>` : ''}
        <button class="btn small ghost" data-act="edit" data-id="${r.id}">${t('edit')}</button>
        <button class="btn small danger" data-act="del" data-id="${r.id}">${t('del')}</button>
      </div>
    </li>`;
  }).join('') : `<li class="entry example">
      <span class="e-dot" aria-hidden="true"></span>
      <div class="e-main"><b>${state.lang === 'ar' ? 'مثال' : 'Example'}</b><span class="ex-badge">${state.lang === 'ar' ? 'مثال' : 'Example'}</span>
        <div class="line2">${state.lang === 'ar' ? 'فاتورة تجريبية — مش بياناتك' : 'A sample invoice — not your data'}</div></div>
      <div class="e-amt"><bdi dir="ltr">EGP 0.00</bdi></div>
    </li><li class="empty-state">${
    state.rows.length ? `<h2>${t('emptyFilter')}</h2>` : `<h2>${t('emptyTitle')}</h2><p>${t('emptyHint')}</p>`
  }</li>`;

  $('#conflicts').textContent = state.conflicts ? `${state.conflicts} ${t('conflicts')}` : '';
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
  const rows = shown();
  const head = ['client', 'number', 'issued', 'due', 'amount', 'currency', 'paid', 'outstanding', 'fx', 'note'];
  const body = rows.map((r) => {
    const s = invoiceStatus(r.payload, today());
    const p = r.payload;
    return [p.client, p.number, p.issued, p.due, p.amount, p.currency, p.paid, s.outstanding, p.fx, p.note].map(csvCell).join(',');
  });
  const csv = [head.join(',')].concat(body).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `invoices-${today()}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function csvCell(v) {
  const s = String(v == null ? '' : v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

$('#issued').value = today();
$('#due').value = '';
boot();
