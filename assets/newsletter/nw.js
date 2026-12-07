/* Nilowave newsletter — single source for the subscribe endpoint. */
(function () {
  var NW = {
    endpoint: 'https://buttondown.com/api/emails/embed-subscribe/nilowave'
  };
  window.NW_NEWSLETTER = NW;

  function wire() {
    var forms = document.querySelectorAll('form[data-nw-form]');
    for (var i = 0; i < forms.length; i++) {
      var f = forms[i];
      f.setAttribute('action', NW.endpoint);
      f.setAttribute('method', 'post');
      f.setAttribute('target', '_blank');
      f.setAttribute('rel', 'noopener');
      if (f.getAttribute('data-nw-wired') === '1') continue;
      f.setAttribute('data-nw-wired', '1');
      f.addEventListener('submit', function (e) {
        var input = this.querySelector('input[type=email]');
        var note = this.parentNode.querySelector('.nw-note');
        if (!input || !input.value || input.value.indexOf('@') < 1) {
          e.preventDefault();
          if (note) { note.textContent = note.getAttribute('data-invalid') || ''; note.className = 'nw-note nw-note-err'; }
          if (input) input.focus();
          return;
        }
        if (note) { note.textContent = note.getAttribute('data-sent') || ''; note.className = 'nw-note nw-note-ok'; }
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
