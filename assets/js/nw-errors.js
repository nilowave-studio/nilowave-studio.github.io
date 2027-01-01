/* Local error capture. Nothing is sent anywhere: the last 20 errors are kept on the device so a
 * failure the reader hit can be read back and fixed. When the optional account service exists,
 * window.nwErrors.report() posts them to it, and only then.
 */
(function () {
  var KEY = 'nw-errors', MAX = 20;
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function save(list) { try { localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX))); } catch (e) {} }
  function record(kind, message, extra) {
    var list = load();
    list.push({ t: new Date().toISOString(), kind: kind, message: String(message || '').slice(0, 400), where: (location.pathname || ''), extra: extra || '' });
    save(list);
  }
  window.addEventListener('error', function (e) {
    record('error', e.message, (e.filename || '') + ':' + (e.lineno || 0));
  });
  window.addEventListener('unhandledrejection', function (e) {
    var r = e.reason;
    record('rejection', (r && (r.message || r)) || 'unknown');
  });
  window.nwErrors = {
    all: load,
    clear: function () { save([]); },
    report: function (endpoint) {
      var body = JSON.stringify({ app: location.pathname.split('/')[1] || 'site', errors: load() });
      try { navigator.sendBeacon(endpoint, new Blob([body], { type: 'application/json' })); return true; }
      catch (e) { return false; }
    }
  };
})();
