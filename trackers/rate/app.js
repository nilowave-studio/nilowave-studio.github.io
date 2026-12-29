import { openStore } from '../_shared/store.js';
import { stamp, deviceId, visible } from '../_shared/merge.js';
import { syncOnce, supabaseTransport } from '../_shared/sync.js';
import { hourlyFromTarget, quoteNet, wonByCurrency, pipelineToTarget } from './logic.js';
import { CONFIG } from './config.js';
import { countAr, countEn } from '../_shared/format.js';
import '../_shared/form.js';
import { fmtMoney, parseNumber, attachNumberField } from '../_shared/format.js';

const $ = (s, r = document) => r.querySelector(s);
const device = deviceId();
const today = () => new Date().toISOString().slice(0, 10);
const SETTINGS_ID = 'settings';

const T = {
  ar: {
    title: 'حاسبة السعر وعرض السعر',
    sub: 'ابدأ من المبلغ اللي عايزه، وبعدها زوّد العمولة والضرايب',
    rateHead: 'السعر اللي محتاجه', target: 'صافي الشهر المطلوب', hours: 'ساعات قابلة للبيع في الشهر',
    taxPct: 'ضريبة الدخل ٪', currency: 'العملة',
    hourly: 'سعر الساعة', grossNeed: 'إجمالي قبل الضريبة', fromHours: '{n} ساعة في الشهر',
    client: 'العميل', project: 'المشروع', date: 'التاريخ', amount: 'قيمة العرض', cur: 'عملة العرض',
    feePct: 'عمولة المنصة ٪', qTaxPct: 'ضريبة ٪', fx: 'فرق الصرف', statusLabel: 'الحالة',
    sDraft: 'مسودة', sSent: 'مرسلة', sAccepted: 'مقبولة',
    save: 'احفظ', cancel: 'إلغاء', edit: 'عدّل', del: 'احذف', accept: 'اقبلها',
    won: 'مكسب', wonNet: 'الصافي', quotes: 'عروض', pipeline: 'الهدف', left: 'متبقي للهدف',
    pipelineLine: '{n} عرض إضافي بمتوسط {avg} ومعدل فوز {rate}٪',
    net: 'الصافي لك', gross: 'الإجمالي', fee: 'العمولة', tax: 'الضريبة',
    emptyTitle: 'لسه مفيش عروض', emptyHint: 'حدّد صافي الشهر اللي عايزه فوق، والملف يحسب لك سعر الساعة. وبعدها سجّل عروضك هنا.',
    export: 'صدّر CSV', saved: 'اتحفظ', deleted: 'اتحذف', accepted: 'اتقبلت',
    localOnly: 'محلي على الجهاز', lastSync: 'آخر مزامنة',
    foot: 'الملف بيشتغل على جهازك، والبيانات تفضل لك.', back: 'رجوع للموقع',
  },
  en: {
    title: 'Rate and quote calculator',
    sub: 'Start from the money you need, then add fees, tax and FX',
    rateHead: 'The rate you need', target: 'Target net per month', hours: 'Billable hours per month',
    taxPct: 'Income tax %', currency: 'Currency',
    hourly: 'Hourly rate', grossNeed: 'Gross before tax', fromHours: '{n} billable hours a month',
    client: 'Client', project: 'Project', date: 'Date', amount: 'Quote amount', cur: 'Quote currency',
    feePct: 'Platform fee %', qTaxPct: 'Tax %', fx: 'FX gain/loss', statusLabel: 'Status',
    sDraft: 'Draft', sSent: 'Sent', sAccepted: 'Accepted',
    save: 'Save', cancel: 'Cancel', edit: 'Edit', del: 'Delete', accept: 'Accept',
    won: 'Won', wonNet: 'Net', quotes: 'quotes', pipeline: 'Target', left: 'Left to target',
    pipelineLine: '{n} more quotes at {avg} average and a {rate}% win rate',
    net: 'Net to you', gross: 'Gross', fee: 'Fee', tax: 'Tax',
    emptyTitle: 'No quotes yet', emptyHint: 'Set the monthly net you need above and the tracker works out your hourly rate. Then log your quotes here.',
    export: 'Export CSV', saved: 'Saved', deleted: 'Deleted', accepted: 'Accepted',
    localOnly: 'On this device only', lastSync: 'Last sync',
    foot: 'Works on your device, and the data stays yours.', back: 'Back to the site',
  },
};

const state = { lang: 'ar', rows: [], settings: { target: 0, hours: 0, taxPct: 0, currency: 'EGP' }, store: null, transport: null, lastSync: null, online: navigator.onLine };

const t = (k) => T[state.lang][k];
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const EN_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function money(n, cur) { return fmtMoney(n, cur || 'EGP', state.lang); }
function dateLabel(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${(state.lang === 'ar' ? AR_MONTHS : EN_MONTHS)[m - 1]} ${y}`;
}

async function boot() {
  state.lang = localStorage.getItem('nw.lang') || 'ar';
  state.store = await openStore('nw.rate');
  if (CONFIG.supabaseUrl) {
    state.transport = supabaseTransport({ url: CONFIG.supabaseUrl, anonKey: CONFIG.supabaseAnonKey, table: CONFIG.table,
      getToken: async () => (window.NWAuth && window.NWAuth.token) || '' });
  }
  await reload();
  wire();
  applyLang();
  paintDate();
  render();
  if (state.transport && navigator.onLine) syncQuietly();
  window.addEventListener('online', () => { state.online = true; paintStatus(); if (state.transport) syncQuietly(); });
  window.addEventListener('offline', () => { state.online = false; paintStatus(); });
}

async function reload() {
  const all = visible(await state.store.allRows());
  const settingsRow = all.find((r) => r.id === SETTINGS_ID);
  if (settingsRow) state.settings = { ...state.settings, ...settingsRow.payload };
  state.rows = all.filter((r) => r.id !== SETTINGS_ID)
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
    applyLang(); render(); paintDate();
  });
  ['#target', '#hours', '#taxPct', '#currency'].forEach((sel) => {
    $(sel).addEventListener('change', saveSettings);
    $(sel).addEventListener('input', () => { readSettings(); renderRate(); });
  });
  attachNumberField($('#target'), { decimals: 0 });
  attachNumberField($('#hours'), { decimals: 0 });
  attachNumberField($('#taxPct'), { decimals: 1 });
  attachNumberField($('#amount'));
  attachNumberField($('#feePct'), { decimals: 1 });
  attachNumberField($('#qTaxPct'), { decimals: 1 });
  attachNumberField($('#fx'));
  $('#form').addEventListener('submit', onSave);
  $('#cancel').addEventListener('click', resetForm);
  ['#amount', '#feePct', '#qTaxPct', '#fx', '#qcur'].forEach((sel) => $(sel).addEventListener('input', paintPreview));
  $('#date').addEventListener('change', paintDate);
  $('#date').addEventListener('input', paintDate);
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
  $('#target').value = state.settings.target || '';
  $('#hours').value = state.settings.hours || '';
  $('#taxPct').value = state.settings.taxPct || 0;
  $('#currency').value = state.settings.currency || 'EGP';
}

function readSettings() {
  state.settings = {
    target: parseNumber($('#target').value),
    hours: parseNumber($('#hours').value),
    taxPct: parseNumber($('#taxPct').value),
    currency: ($('#currency').value || 'EGP').toUpperCase(),
  };
}
async function saveSettings() {
  readSettings();
  const row = stamp({ id: SETTINGS_ID, rev: 0, updated_at: '', device, deleted: false, payload: state.settings }, device);
  await state.store.putRow(row);
  await state.store.queue(row);
  renderRate();
  if (state.transport && navigator.onLine) syncQuietly();
}

function renderRate() {
  const s = state.settings;
  const hourly = hourlyFromTarget(s);
  const gross = s.hours > 0 ? Math.round(hourly * s.hours * 100) / 100 : 0;
  $('#rateOut').innerHTML = `
    <div class="cell hero"><span>${t('hourly')}</span><b><bdi dir="ltr">${hourly ? money(hourly, s.currency) : '—'}</bdi></b></div>
    <div class="cell"><span>${t('grossNeed')}</span><b><bdi dir="ltr">${gross ? money(gross, s.currency) : '—'}</bdi></b></div>
    <div class="cell"><span>${t('hours')}</span><b>${s.hours || '—'}</b></div>`;
  $('#rateHint').textContent = s.hours ? t('fromHours').replace('{n}', s.hours) : '';
}

function paintPreview() {
  const n = quoteNet({
    amount: parseNumber($('#amount').value),
    feePct: parseNumber($('#feePct').value),
    taxPct: parseNumber($('#qTaxPct').value),
    fx: parseNumber($('#fx').value),
  });
  const cur = ($('#qcur').value || 'EGP').toUpperCase();
  $('#preview').textContent = $('#amount').value
    ? `${t('net')}: ${money(n.net, cur)}`
    : '';
}

function paintDate() {
  const el = $('#dateText');
  if (el) el.textContent = dateLabel($('#date').value);
}

function resetForm() {
  $('#form').reset();
  $('#editId').value = '';
  $('#feePct').value = '0';
  $('#qTaxPct').value = '0';
  $('#fx').value = '0';
  $('#date').value = today();
  $('#preview').textContent = '';
  paintDate();
}

async function onSave(e) {
  e.preventDefault();
  const id = $('#editId').value;
  const payload = {
    client: $('#client').value.trim(),
    project: $('#project').value.trim(),
    date: $('#date').value,
    amount: parseNumber($('#amount').value),
    currency: ($('#qcur').value || 'EGP').toUpperCase(),
    feePct: parseNumber($('#feePct').value),
    taxPct: parseNumber($('#qTaxPct').value),
    fx: parseNumber($('#fx').value),
    status: $('#statusSel').value,
  };
  if (!payload.client || !payload.date || !(payload.amount > 0)) return;
  const row = id
    ? stamp({ id, rev: 0, updated_at: '', device, deleted: false, payload })
    : stamp({ id: `q-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`, rev: 0, updated_at: '', device, deleted: false, payload }, device);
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
  if (btn.dataset.act === 'del') {
    const dead = stamp({ ...row, deleted: true }, device);
    await state.store.putRow(dead); await state.store.queue(dead);
    await reload(); render(); toast(t('deleted'));
  }
  if (btn.dataset.act === 'accept') {
    const next = stamp({ ...row, payload: { ...row.payload, status: 'accepted' } }, device);
    await state.store.putRow(next); await state.store.queue(next);
    await reload(); render(); toast(t('accepted'));
  }
  if (btn.dataset.act === 'edit') {
    const p = row.payload;
    $('#editId').value = row.id;
    $('#client').value = p.client || '';
    $('#project').value = p.project || '';
    $('#date').value = p.date || today();
    $('#amount').value = p.amount || '';
    $('#qcur').value = p.currency || 'EGP';
    $('#feePct').value = p.feePct || 0;
    $('#qTaxPct').value = p.taxPct || 0;
    $('#fx').value = p.fx || 0;
    $('#statusSel').value = p.status || 'draft';
    paintDate(); paintPreview();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  if (state.transport && navigator.onLine) syncQuietly();
}

function render() {
  renderRate();
  const won = wonByCurrency(state.rows.map((r) => r.payload));
  const entries = Object.entries(won);
  const accepted = entries.reduce((sum, [, v]) => sum + v.net, 0);
  const avg = state.rows.length
    ? state.rows.reduce((s, r) => s + (Number(r.payload.amount) || 0), 0) / state.rows.length
    : 0;
  const winRate = state.rows.length
    ? Math.round((state.rows.filter((r) => r.payload.status === 'accepted').length / state.rows.length) * 100)
    : 0;
  const pipe = pipelineToTarget({ target: state.settings.target, acceptedNet: accepted, winRate: (winRate || 100) / 100, averageQuote: avg });

  $('#totals').innerHTML = (entries.length ? entries : []).map(([c, v]) => `
    <div class="tcur">
      <div class="tcur-h">${esc(c)}</div>
      <div class="trow"><span>${t('won')}</span><b class="pos"><bdi dir="ltr">${money(v.gross, c)}</bdi></b></div>
      <div class="trow"><span>${t('wonNet')}</span><b><bdi dir="ltr">${money(v.net, c)}</bdi></b></div>
      <div class="trow net"><span>${t('quotes')}</span><b dir="auto">${state.lang === 'ar' ? countAr(v.count, 'عرض واحد', 'عروض', 'عرض') : countEn(v.count, 'one quote', 'quotes')}</b></div>
    </div>`).join('')
    + `<div class="tcur"><div class="tcur-h">${t('pipeline')}</div>
        <div class="trow"><span>${t('left')}</span><b><bdi dir="ltr">${money(pipe.left, state.settings.currency || 'EGP')}</bdi></b></div>
        <div class="trow net"><span>${t('quotes')}</span><b dir="auto">${pipe.quotes === null ? '—' : (state.lang === 'ar' ? countAr(pipe.quotes, 'عرض واحد', 'عروض', 'عرض') : countEn(pipe.quotes, 'one quote', 'quotes'))}</b></div>
      </div>`;

  $('#list').innerHTML = state.rows.length ? state.rows.map((r) => {
    const p = r.payload;
    const n = quoteNet(p);
    const chip = { draft: t('sDraft'), sent: t('sSent'), accepted: t('sAccepted') }[p.status] || t('sDraft');
    return `<li class="entry">
      <span class="e-dot ${esc(p.status)}" aria-hidden="true"></span>
      <div class="e-main">
        <b>${esc(p.client)}${p.project ? ' · ' + esc(p.project) : ''}</b>
        <div class="line2"><span class="chip ${esc(p.status)}">${chip}</span><small>${dateLabel(p.date)}</small>
          ${p.feePct || p.taxPct ? `<small>${t('fee')} ${p.feePct || 0}% · ${t('tax')} ${p.taxPct || 0}%</small>` : ''}</div>
      </div>
      <div class="e-amt ${p.status === 'accepted' ? 'income' : ''}"><bdi dir="ltr">${money(n.net, p.currency)}</bdi></div>
      <div class="e-act">
        ${p.status !== 'accepted' ? `<button class="btn small settle" data-act="accept" data-id="${r.id}">${t('accept')}</button>` : ''}
        <button class="btn small ghost" data-act="edit" data-id="${r.id}">${t('edit')}</button>
        <button class="btn small danger" data-act="del" data-id="${r.id}">${t('del')}</button>
      </div>
    </li>`;
  }).join('') : `<li class="entry example">
        <span class="e-dot" aria-hidden="true"></span>
        <div class="e-main"><b>${state.lang === 'ar' ? 'عرض لعميل' : 'A client quote'}</b><span class="ex-badge">${state.lang === 'ar' ? 'مثال' : 'Example'}</span>
          <div class="line2">${state.lang === 'ar' ? 'صف تجريبى — مش بياناتك' : 'A sample row — not your data'}</div></div>
        <div class="e-amt"><bdi dir="ltr">${money(0, state.settings.currency || 'EGP')}</bdi></div>
      </li><li class="empty-state"><h2>${t('emptyTitle')}</h2><p>${t('emptyHint')}</p></li>`;

  paintStatus();
}

function paintStatus() {
  const pill = $('#status');
  let label = !state.transport ? t('localOnly')
    : (!state.online ? (state.lang === 'ar' ? 'أوفلاين' : 'offline') : (state.lang === 'ar' ? 'متزامن' : 'synced'));
  if (state.transport && state.lastSync) {
    const d = new Date(state.lastSync);
    label += ` · ${t('lastSync')} ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
  }
  pill.textContent = label;
  pill.className = 'pill ' + (!state.transport ? 'local' : state.online ? 'ok' : 'off');
}

function exportCsv() {
  const head = ['date', 'client', 'project', 'amount', 'currency', 'feePct', 'taxPct', 'fx', 'net', 'status'];
  const body = state.rows.map((r) => {
    const p = r.payload; const n = quoteNet(p);
    return [p.date, p.client, p.project, p.amount, p.currency, p.feePct, p.taxPct, p.fx, n.net, p.status].map(csvCell).join(',');
  });
  const csv = [head.join(',')].concat(body).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `quotes-${today()}.csv`;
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

$('#date').value = today();
boot();
