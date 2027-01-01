/* "What's new in this version": a dated changelog the reader can open from the footer.
 *
 * The entries live in the page as <script type="application/json" id="nw-changelog">, so the
 * panel works offline and needs no request. Nothing is invented: an app with no recorded
 * history starts at 1.0.0 with one line, and every later release appends its own line.
 *
 *   {"app":"Nilo Cars","version":"1.0.0","date":"2027-01-01","items":["First documented release."]}
 */
(function () {
  var el = document.getElementById('nw-changelog');
  if (!el) return;
  var data;
  try { data = JSON.parse(el.textContent); } catch (e) { return; }
  if (!data || !data.version) return;

  function humanDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return iso || '';
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    var ar = document.documentElement.lang === 'ar';
    try {
      return d.toLocaleDateString(ar ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    } catch (e) { return iso; }
  }

  var label = document.documentElement.lang === 'ar' ? 'الجديد في النسخة' : "What's new";
  var heading = document.documentElement.lang === 'ar'
    ? data.app + ' · النسخة ' + data.version
    : data.app + ' · version ' + data.version;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nw-wn-btn';
  btn.textContent = label + ' · ' + data.version;
  btn.setAttribute('aria-haspopup', 'dialog');

  var dlg = document.createElement('dialog');
  dlg.className = 'nw-wn';
  dlg.tabIndex = -1;
  dlg.setAttribute('aria-label', heading);
  var items = (data.items || []).map(function (t) {
    var li = document.createElement('li');
    li.textContent = t;
    return li;
  });
  var ul = document.createElement('ul');
  items.forEach(function (li) { ul.appendChild(li); });

  var h = document.createElement('h2');
  h.textContent = heading;
  var when = document.createElement('p');
  when.className = 'nw-wn-date';
  when.textContent = humanDate(data.date);
  when.setAttribute('datetime', data.date);

  var close = document.createElement('button');
  close.type = 'button';
  close.className = 'nw-wn-close';
  close.textContent = document.documentElement.lang === 'ar' ? 'إغلاق' : 'Close';
  close.addEventListener('click', function () { dlg.close(); });

  dlg.appendChild(h);
  dlg.appendChild(when);
  dlg.appendChild(ul);
  dlg.appendChild(close);
  document.body.appendChild(dlg);

  btn.addEventListener('click', function () {
    if (typeof dlg.showModal === 'function') {
      dlg.showModal();
      dlg.focus(); // focus the panel, not the Close button: a ring on open reads as a broken button
    } else dlg.setAttribute('open', '');
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  var legal = document.querySelector('footer .nf-legal') || document.querySelector('footer .nf-main');
  if (legal) legal.appendChild(btn);
})();
