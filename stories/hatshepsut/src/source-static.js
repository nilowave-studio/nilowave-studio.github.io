/* ============================================================================
   source-static.js — LIVE page source, no API.
   Pages are plain files: /stories/p/<ep>/NN.webp, with manifest.json next to them.
   The paper layer only needs fill(sheet, idx).

   Two beats, so the book never waits for the whole story:
   1. fill() paints the page's tiny blurred placeholder (inlined in the manifest)
      and resolves at once, so the book opens immediately.
   2. the real webp loads behind it and swaps in when it arrives.
   ========================================================================== */
(function () {
  "use strict";

  var manifests = {};

  function load(ep) {
    if (manifests[ep]) return manifests[ep];
    manifests[ep] = fetch("/stories/p/" + ep + "/manifest.json", { cache: "force-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("manifest " + r.status);
        return r.json();
      })
      .then(function (m) {
        if (!m || !m.pages || !m.pages.length) throw new Error("manifest empty");
        m.base = m.base || ("/stories/p/" + ep + "/");
        return m;
      });
    return manifests[ep];
  }

  function img(src, blur) {
    var i = new Image();
    i.decoding = "async";
    i.alt = "";
    i.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block" +
      (blur ? ";filter:blur(14px);transform:scale(1.06)" : "");
    i.src = src;
    return i;
  }

  /* i is an array index into man.pages */
  function prefetch(man, i) {
    var next = man.pages[i];
    if (!next || next.__got) return;
    next.__got = true;
    var i = new Image();
    i.decoding = "async";
    i.src = man.base + next.file;
  }

  function source(ep, man) {
    return {
      /* the paper layer numbers sheets like a bound book: sheet 0 is the
         inside-cover leaf, then sheet n carries page n. So the manifest's
         first entry is page 1, not sheet 0. */
      fill: function (sheet, idx) {
        if (idx === 0) {                       /* inside-cover leaf: bare endpaper */
          sheet.innerHTML = "";
          return Promise.resolve();
        }
        var pg = man.pages[idx - 1];
        if (!pg) { sheet.innerHTML = ""; return Promise.resolve(); }   /* past the last page */

        var thumb = pg.lqip ? img(pg.lqip, true) : null;
        sheet.innerHTML = "";
        if (thumb) sheet.appendChild(thumb);

        var real = img(man.base + pg.file, false);
        real.style.opacity = "0";
        real.style.transition = "opacity .35s ease";
        real.onload = function () {
          /* only if this sheet is still showing this page */
          if (sheet.contains(thumb) || !sheet.firstChild) {
            sheet.appendChild(real);
            requestAnimationFrame(function () { real.style.opacity = "1"; });
            if (thumb) {
              setTimeout(function () { if (thumb.parentNode) thumb.parentNode.removeChild(thumb); }, 400);
            }
          }
          prefetch(man, idx);
        };
        real.onerror = function () {
          if (thumb && thumb.parentNode) thumb.parentNode.removeChild(thumb);
          sheet.textContent = "";
        };

        /* resolve now: the placeholder is up, the page is on its way */
        return Promise.resolve();
      }
    };
  }

  window.NwStatic = { load: load, source: source };
})();
