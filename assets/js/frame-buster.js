/* GitHub Pages cannot send frame-ancestors or X-Frame-Options, so every app page says it
   itself: if it is inside a frame, try to take the top window; if the browser blocks that,
   replace the page with one line and a way out. It touches nothing else: no service worker,
   no manifest, no local storage, no network. */
(function () {
  "use strict";
  if (window.top === window.self) return;
  try { window.top.location.replace(window.self.location.href); } catch (e) {}
  if (window.top === window.self) return;
  var go = function () {
    try {
      document.documentElement.innerHTML = "";
      var d = document.createElement("div");
      d.setAttribute("style", "font:16px/1.6 system-ui,sans-serif;padding:2rem;background:#0b1220;color:#efe6d2;min-height:100vh");
      var a = document.createElement("a");
      a.href = window.self.location.href;
      a.target = "_top";
      a.rel = "noopener";
      a.setAttribute("style", "color:#c9a24b");
      a.textContent = "Open this page";
      d.appendChild(document.createTextNode("This page does not run inside a frame. "));
      d.appendChild(a);
      document.body.appendChild(d);
    } catch (e) {}
  };
  if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
})();
