/* A small toolbar that comes to the text someone has just selected in an
   article: one action, copy the sentence with its source. It never takes focus
   by itself, never blocks the page, and disappears on Escape, on scroll or on
   a click anywhere else. With reduced motion it simply appears. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ar = (document.documentElement.lang || '').indexOf('ar') === 0;
  var bar, btn, live, lastText = '';

  function build() {
    bar = document.createElement('div');
    bar.setAttribute('role', 'toolbar');
    bar.setAttribute('aria-label', ar ? 'أدوات الاقتباس' : 'Quote tools');
    bar.style.cssText = 'position:fixed;z-index:9998;display:none;gap:6px;align-items:center;' +
      'padding:6px;border:1px solid rgba(201,162,75,.5);border-radius:10px;background:#0b1220;' +
      'box-shadow:0 10px 28px rgba(0,0,0,.45);direction:' + (ar ? 'rtl' : 'ltr');
    btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = ar ? 'انسخ الاقتباس' : 'Copy quote';
    btn.style.cssText = 'font:inherit;font-size:13px;line-height:1;padding:9px 12px;border:0;border-radius:7px;' +
      'background:#c9a24b;color:#16213a;cursor:pointer';
    live = document.createElement('span');
    live.setAttribute('aria-live', 'polite');
    live.style.cssText = 'font-size:12px;color:#e9e4d6;padding-inline-end:6px';
    bar.appendChild(btn);
    bar.appendChild(live);
    document.body.appendChild(bar);
    btn.addEventListener('click', copy);
  }

  function place(rect) {
    bar.style.display = 'flex';
    bar.style.left = '0px';
    bar.style.top = '0px';
    var bw = bar.offsetWidth, bh = bar.offsetHeight;
    var x = rect.left + rect.width / 2 - bw / 2;
    x = Math.max(8, Math.min(x, window.innerWidth - bw - 8));
    var y = rect.top - bh - 10;
    if (y < 8) y = Math.min(rect.bottom + 10, window.innerHeight - bh - 8);
    bar.style.left = Math.round(x) + 'px';
    bar.style.top = Math.round(y) + 'px';
    if (!reduce) {
      bar.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
        { duration: 160, easing: 'cubic-bezier(.16,1,.3,1)' });
    }
  }

  function hide() { if (bar) { bar.style.display = 'none'; live.textContent = ''; } }

  function copy() {
    var text = lastText;
    if (!text) return;
    var payload = '"' + text + '" — ' + document.title + ' — ' + location.href;
    function done() {
      live.textContent = ar ? 'تم النسخ' : 'Copied';
      setTimeout(hide, 1200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(payload).then(done, fallback);
    } else fallback();
    function fallback() {
      var t = document.createElement('textarea');
      t.value = payload; t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) { live.textContent = ar ? 'تعذّر النسخ' : 'Copy failed'; }
      t.remove();
    }
  }

  function fromSelection() {
    var sel = window.getSelection && window.getSelection();
    if (!sel || sel.isCollapsed) return hide();
    var text = String(sel).replace(/\s+/g, ' ').trim();
    if (text.length < 20) return hide();
    var node = sel.anchorNode;
    var el = node && (node.nodeType === 1 ? node : node.parentElement);
    if (!el || !el.closest('article')) return hide();
    lastText = text;
    var range = sel.getRangeAt(0);
    var rect = range.getBoundingClientRect();
    if (!rect.width && !rect.height) return hide();
    build();
    place(rect);
  }

  var t = 0;
  document.addEventListener('selectionchange', function () {
    clearTimeout(t);
    t = setTimeout(fromSelection, 90);
  });
  document.addEventListener('mousedown', function (e) { if (bar && !bar.contains(e.target)) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  window.addEventListener('scroll', hide, { passive: true });
})();
