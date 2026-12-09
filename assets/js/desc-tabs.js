/* Language tabs for a product description that ships in two languages:
   one pane is shown at a time, so an English page never reads as half translated. */
(function () {
  'use strict';
  var lists = document.querySelectorAll('.desc-tabs');
  if (!lists.length) return;

  function panes(wrap) {
    return wrap.querySelectorAll('[data-pane]');
  }
  function select(btn) {
    var wrap = btn.closest('.desc-tabs-wrap');
    if (!wrap) return;
    var tabs = wrap.querySelectorAll('.desc-tabs [role="tab"]');
    var want = btn.getAttribute('data-pane');
    Array.prototype.forEach.call(tabs, function (b) {
      var on = b === btn;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    Array.prototype.forEach.call(panes(wrap), function (p) {
      p.hidden = p.getAttribute('data-pane') !== want;
    });
  }

  Array.prototype.forEach.call(lists, function (list) {
    var tabs = list.querySelectorAll('[role="tab"]');
    Array.prototype.forEach.call(tabs, function (b) {
      b.addEventListener('click', function () { select(b); });
      b.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        var all = Array.prototype.slice.call(tabs);
        var i = all.indexOf(b);
        var n = e.key === 'ArrowRight' ? (i + 1) % all.length : (i + all.length - 1) % all.length;
        all[n].focus();
        select(all[n]);
      });
    });
  });
})();
