/* Fills the share card from the query string. An external file, never inline:
   the site's CSP allows no inline script.

   ?art=<image url>  ?series=<line above the title>  ?t1=<first title line>
   ?t2=<second title line>  ?ep=<episode line>

   Every field falls back to what the template already prints, so a template
   renders on its own with no query at all. */
(function () {
  var q = new URLSearchParams(location.search);
  function set(id, value) { var el = document.getElementById(id); if (el && value) el.textContent = value; }
  document.querySelector(".og").style.setProperty("--art", 'url("' + (q.get("art") || "/ar/stories/hatshepsut/assets/art01.jpg") + '")');
  set("series", q.get("series"));
  set("t1", q.get("t1"));
  set("t2", q.get("t2"));
  set("ep", q.get("ep"));
  window.__ready = true;
})();
