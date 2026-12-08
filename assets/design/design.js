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
