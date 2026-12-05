/* Nilowave - event bridge.
   Inline event handlers were replaced with data attributes so the site can run
   under a Content-Security-Policy without 'unsafe-inline' in script-src.
   data-click / data-change / data-input call a global function, with an
   optional data-arg. data-nosubmit stops a form navigating. data-copy-prev
   copies the text of the element before the button. */
(function () {
  function run(el, name) {
    var fn = window[name];
    if (typeof fn !== 'function') return;
    var arg = el.getAttribute('data-arg');
    if (arg === null) fn.call(el);
    else fn.call(el, arg);
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-click],[data-copy-prev]') : null;
    if (!el) return;
    if (el.hasAttribute('data-copy-prev')) {
      var prev = el.previousElementSibling;
      if (prev && navigator.clipboard) navigator.clipboard.writeText(prev.textContent);
      return;
    }
    run(el, el.getAttribute('data-click'));
  });

  ['change', 'input'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      var el = e.target.closest ? e.target.closest('[data-' + type + ']') : null;
      if (el) run(el, el.getAttribute('data-' + type));
    });
  });

  document.addEventListener('submit', function (e) {
    if (e.target && e.target.closest && e.target.closest('form[data-nosubmit]')) e.preventDefault();
  }, true);
})();
