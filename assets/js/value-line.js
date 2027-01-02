/* Copy the month line. No framework, no inline script: the page's CSP allows
   same-origin files only, and the line has to stay selectable when JS is off. */
(function () {
  function label(btn, text) {
    var old = btn.getAttribute('data-label') || btn.textContent;
    btn.setAttribute('data-label', old);
    btn.textContent = text;
    btn.setAttribute('data-done', '1');
    setTimeout(function () {
      btn.textContent = old;
      btn.removeAttribute('data-done');
    }, 1600);
  }

  function fallback(node, btn) {
    var r = document.createRange();
    r.selectNodeContents(node);
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    label(btn, ok ? 'اتنسخ' : 'محدد');
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-copy]');
    if (!btn) return;
    var node = document.getElementById(btn.getAttribute('data-copy'));
    if (!node) return;
    var text = node.textContent.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        label(btn, 'اتنسخ');
      }, function () {
        fallback(node, btn);
      });
    } else {
      fallback(node, btn);
    }
  });
})();
