// Copy buttons for the two ready-to-paste briefs. No dependencies.
document.addEventListener('click', function (e) {
  var btn = e.target.closest('[data-copy]');
  if (!btn) return;
  var box = document.getElementById(btn.getAttribute('data-copy'));
  if (!box) return;
  var text = box.textContent;
  var done = function () {
    btn.textContent = 'اتنسخ';
    btn.setAttribute('data-done', '1');
    setTimeout(function () { btn.textContent = 'انسخ'; btn.removeAttribute('data-done'); }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function () { fallback(); });
  } else { fallback(); }
  function fallback() {
    var r = document.createRange();
    r.selectNodeContents(box);
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
    try { document.execCommand('copy'); done(); } catch (err) { btn.textContent = 'اختار وانسخ'; }
  }
});

// Phone widths: a wide reference table becomes a stack of labelled rows instead of
// a strip that scrolls sideways with its first column hidden. The label comes from
// the table's own header row, so no markup has to be repeated.
(function () {
  function label(t) {
    var rows = t.rows;
    if (!rows.length) return;
    var head = rows[0], cells = head.cells, i, j, r;
    if (!head.querySelector('th')) return;
    for (i = 1; i < rows.length; i++) {
      r = rows[i];
      for (j = 0; j < r.cells.length; j++) {
        if (cells[j] && !r.cells[j].hasAttribute('data-label')) {
          r.cells[j].setAttribute('data-label', cells[j].textContent.trim());
        }
      }
    }
    t.setAttribute('data-stacked', '1');
  }
  function run() {
    var ts = document.querySelectorAll('table');
    for (var i = 0; i < ts.length; i++) label(ts[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
