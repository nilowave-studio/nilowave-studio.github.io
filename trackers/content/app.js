import { openStore } from '../_shared/store.js';
import { makeRow, stamp, deviceId, visible } from '../_shared/merge.js';
import { syncOnce, supabaseTransport } from '../_shared/sync.js';
import { STAGES, stageCounts, nextUp, earnedByCurrency, doneShare } from './logic.js';
import { CONFIG } from './config.js';
import '../_shared/form.js';
import { fmtMoney, parseNumber, attachNumberField } from '../_shared/format.js';

const $ = (s, r = document) => r.querySelector(s);
const device = deviceId();
const today = () => new Date().toISOString().slice(0, 10);

const T = {
  ar: {
    title: 'نظام المحتوى للمبدع', sub: 'التقويم وخط الإنتاج والإيرادات في ملف واحد',
    piece: 'العنوان', channel: 'القناة', stage: 'المرحلة', publish: 'تاريخ النشر',
    revenue: 'إيراد', currency: 'العملة', note: 'ملاحظة', blog: 'المدونة',
    st_idea: 'فكرة', st_script: 'سكريبت', st_filmed: 'مصوّر', st_edited: 'مونتاج', st_scheduled: 'مجدول', st_published: 'منشور',
    save: 'احفظ', cancel: 'إلغاء', edit: 'عدّل', del: 'احذف', next: 'التالي',
    done: 'خلص', earned: 'إيراد المنشور', published: 'منشور', pieces: 'قطعة',
    emptyTitle: 'لسه مفيش محتوى', emptyHint: 'أضف أول فكرة، وحرّكها مرحلة مرحلة لحد النشر. الإيراد بيتحسب من المنشور بس.',
    export: 'صدّر CSV', saved: 'اتحفظ', deleted: 'اتحذف', moved: 'اتحركت',
    localOnly: 'محلي على الجهاز', lastSync: 'آخر مزامنة',
    foot: 'الملف بيشتغل على جهازك، والبيانات تفضل لك.', back: 'رجوع للموقع',
  },
  en: {
    title: 'Creator content OS', sub: 'Calendar, pipeline and revenue in one place',
    piece: 'Title', channel: 'Channel', stage: 'Stage', publish: 'Publish date',
    revenue: 'Revenue', currency: 'Currency', note: 'Note', blog: 'Blog',
    st_idea: 'Idea', st_script: 'Script', st_filmed: 'Filmed', st_edited: 'Edited', st_scheduled: 'Scheduled', st_published: 'Published',
    save: 'Save', cancel: 'Cancel', edit: 'Edit', del: 'Delete', next: 'Next',
    done: 'Done', earned: 'Published revenue', published: 'Published', pieces: 'pieces',
    emptyTitle: 'No content yet', emptyHint: 'Add the first idea and move it stage by stage to published. Revenue counts only what is published.',
    export: 'Export CSV', saved: 'Saved', deleted: 'Deleted', moved: 'Moved',
    localOnly: 'On this device only', lastSync: 'Last sync',
    foot: 'Works on your device, and the data stays yours.', back: 'Back to the site',
  },
};

const state = { lang: 'ar', rows: [], store: null, transport: null, lastSync: null, online: navigator.onLine };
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
  state.store = await openStore('nw.content');
  if (CONFIG.supabaseUrl) {
    state.transport = supabaseTransport({ url: CONFIG.supabaseUrl, anonKey: CONFIG.supabaseAnonKey, table: CONFIG.table,
      getToken: async () => (window.NWAuth && window.NWAuth.token) || '' });
  }
  await reload(); wire(); applyLang(); paintDate(); render();
  if (state.transport && navigator.onLine) syncQuietly();
  window.addEventListener('online', () => { state.online = true; paintStatus(); if (state.transport) syncQuietly(); });
  window.addEventListener('offline', () => { state.online = false; paintStatus(); });
}

async function reload() {
  state.rows = visible(await state.store.allRows())
    .sort((a, b) => String(a.payload.publish || '9999').localeCompare(String(b.payload.publish || '9999')));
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
  attachNumberField($('#revenue'));
  $('#form').addEventListener('submit', onSave);
  $('#cancel').addEventListener('click', resetForm);
  $('#publish').addEventListener('change', paintDate);
  $('#publish').addEventListener('input', paintDate);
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

function paintDate() {
  const el = $('#publishText');
  if (el) el.textContent = dateLabel($('#publish').value);
}

function resetForm() {
  $('#form').reset();
  $('#editId').value = '';
  $('#revenue').value = '0';
  paintDate();
}

async function onSave(e) {
  e.preventDefault();
  const id = $('#editId').value;
  const payload = {
    title: $('#title').value.trim(),
    channel: $('#channel').value,
    stage: $('#stage').value,
    publish: $('#publish').value,
    revenue: parseNumber($('#revenue').value),
    currency: ($('#currency').value || 'EGP').toUpperCase(),
    note: $('#note').value.trim(),
  };
  if (!payload.title) return;
  const row = id ? stamp({ id, rev: 0, updated_at: '', device, deleted: false, payload }, device) : makeRow(payload, device);
  await state.store.putRow(row); await state.store.queue(row);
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
  if (btn.dataset.act === 'next') {
    const i = STAGES.indexOf(row.payload.stage);
    const nextStage = STAGES[Math.min(i + 1, STAGES.length - 1)];
    const next = stamp({ ...row, payload: { ...row.payload, stage: nextStage } }, device);
    await state.store.putRow(next); await state.store.queue(next);
    await reload(); render(); toast(t('moved'));
  }
  if (btn.dataset.act === 'edit') {
    const p = row.payload;
    $('#editId').value = row.id;
    $('#title').value = p.title || '';
    $('#channel').value = p.channel || 'youtube';
    $('#stage').value = p.stage || 'idea';
    $('#publish').value = p.publish || '';
    $('#revenue').value = p.revenue || 0;
    $('#currency').value = p.currency || 'EGP';
    $('#note').value = p.note || '';
    paintDate();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  if (state.transport && navigator.onLine) syncQuietly();
}

function render() {
  const items = state.rows.map((r) => r.payload);
  const counts = stageCounts(items);
  $('#board').innerHTML = STAGES.map((s) => `
    <div class="stage ${s === 'published' ? 'done' : ''}">
      <b>${counts[s]}</b><span>${t('st_' + s)}</span>
    </div>`).join('');

  const earned = Object.entries(earnedByCurrency(items));
  $('#totals').innerHTML = earned.length
    ? earned.map(([c, v]) => `<div class="tcur"><div class="tcur-h">${esc(c)}</div>
        <div class="trow"><span>${t('earned')}</span><b class="pos"><bdi dir="ltr">${money(v, c)}</bdi></b></div>
        <div class="trow net"><span>${t('done')}</span><b>${doneShare(items)}%</b></div></div>`).join('')
    : `<div class="tcur"><div class="tcur-h">${t('earned')}</div>
       <div class="trow"><span>${t('done')}</span><b>${doneShare(items)}%</b></div></div>`;

  const byPayload = new Map(state.rows.map((r) => [r.payload, r]));
  // published pieces keep their place in the list; nextUp only returns what is
  // still to come, so they are added back here, newest first
  const published = items
    .filter((it) => it.stage === 'published' && it.publish)
    .sort((a, b) => String(b.publish).localeCompare(String(a.publish)));
  const order = [...nextUp(items, today()), ...items.filter((it) => !it.publish), ...published];
  $('#list').innerHTML = order.length ? order.map((p) => {
    const row = byPayload.get(p);
    const idx = STAGES.indexOf(p.stage);
    const canAdvance = idx >= 0 && idx < STAGES.length - 1;
    return `<li class="entry">
      <span class="e-dot ${esc(p.stage)}" aria-hidden="true"></span>
      <div class="e-main">
        <b>${esc(p.title)}</b>
        <div class="line2"><span class="chip ${esc(p.stage)}">${t('st_' + (p.stage || 'idea'))}</span>
          <small>${esc(p.channel)}${p.publish ? ' · ' + dateLabel(p.publish) : ''}</small>
          ${p.revenue ? `<small>${money(Number(p.revenue), p.currency)}</small>` : ''}</div>
      </div>
      <div class="e-amt ${p.stage === 'published' ? 'income' : ''}">${p.revenue ? `<bdi dir="ltr">${money(Number(p.revenue), p.currency)}</bdi>` : ''}</div>
      <div class="e-act">
        ${canAdvance ? `<button class="btn small settle" data-act="next" data-id="${row ? row.id : ''}">${t('next')}</button>` : ''}
        <button class="btn small ghost" data-act="edit" data-id="${row ? row.id : ''}">${t('edit')}</button>
        <button class="btn small danger" data-act="del" data-id="${row ? row.id : ''}">${t('del')}</button>
      </div>
    </li>`;
  }).join('') : `<li class="entry example">
        <span class="e-dot" aria-hidden="true"></span>
        <div class="e-main"><b>${state.lang === 'ar' ? 'فكرة فيديو' : 'A video idea'}</b><span class="ex-badge">${state.lang === 'ar' ? 'مثال' : 'Example'}</span>
          <div class="line2">${state.lang === 'ar' ? 'صف تجريبى — مش بياناتك' : 'A sample row — not your data'}</div></div>
        <div class="e-amt"><bdi dir="ltr">${money(0, ($('#currency')?.value || 'EGP').toUpperCase())}</bdi></div>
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
  const head = ['title', 'channel', 'stage', 'publish', 'revenue', 'currency', 'note'];
  const body = state.rows.map((r) => head.map((h) => csvCell(r.payload[h])).join(','));
  const csv = [head.join(',')].concat(body).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `content-${today()}.csv`;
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

boot();
