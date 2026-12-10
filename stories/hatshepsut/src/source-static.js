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

  /* ---------------------------------------------------------------------------
     THE SPREAD DIRECTION - one word.
     "rtl" (default): the smaller page number sits on the RIGHT, the way an
     Arabic book is read. The spread (2,3) shows 2 on the right, 3 on its left.
     "ltr": the paper layer's own pairing (even page left, odd page right).
     Flip it back with one attribute on <html>, no other edit:
         <html data-spread-dir="ltr">
     Only the desktop spread layout is re-pointed; the phone layout is a plain
     1..N list and is never touched. No geometry changes and no change to how a
     page is painted: this only says which page each sheet shows.
     --------------------------------------------------------------------------- */
  var SPREAD_DIR = (document.documentElement.getAttribute("data-spread-dir") || "rtl").toLowerCase();
  var PHONE = "(max-width: 819px)";        /* the paper layer's own breakpoint */

  /* which page a sheet is currently showing, from its image file name */
  function pageOf(sheet) {
    var im = sheet.querySelector("img");
    if (!im) return 0;
    var m = /(\d+)\.webp(?:$|\?)/.exec(im.getAttribute("src") || "");
    return m ? parseInt(m[1], 10) : 0;
  }

  /* Empty a sheet without touching anything else living in it: flip.js puts its
     back face and its shadow in the same box, and wiping the sheet would delete
     them mid-turn (and throw on the next frame). */
  function clearImages(sheet) {
    var im = sheet.querySelectorAll("img");
    for (var i = 0; i < im.length; i++) if (im[i].parentNode) im[i].parentNode.removeChild(im[i]);
  }

  /* paint a page into a sheet with no placeholder beat (the page is already up) */
  function paintNow(sheet, page, man) {
    clearImages(sheet);
    var pg = page ? man.pages[page - 1] : null;
    if (!pg) return;
    var real = img(man.base + pg.file, false);
    real.style.opacity = "1";
    sheet.appendChild(real);
    prefetch(man, page);
  }

  /* Desktop, RTL: the layer pairs (odd | even) across a spread. Re-point every
     spread after the cover at (even | odd) so the smaller number is on the
     right. Images are MOVED between the two sheets, never re-fetched, so the
     swap cannot flash. Row 0 keeps endpaper | cover. */
  function syncSpreads(paper, man) {
    if (!paper || !paper.rowsEl || !man) return;
    if (SPREAD_DIR !== "rtl") return;
    if (paper.perRow !== 2) return;                     /* phone list: leave it alone */
    if (window.matchMedia(PHONE).matches) return;
    var rows = paper.rowsEl.children, N = man.pages.length;
    for (var r = 1; r < rows.length; r++) {
      var pair = rows[r].children;
      if (!pair || pair.length < 2) continue;
      var right = pair[0], left = pair[1];
      var wantR = 2 * r, wantL = 2 * r + 1;
      if (wantR > N) wantR = 0;
      if (wantL > N) wantL = 0;
      var haveR = pageOf(right), haveL = pageOf(left);
      if (haveR === wantR && haveL === wantL) continue;
      var a = right.querySelector("img"), b = left.querySelector("img");
      var mvR = (b && haveL === wantR) ? b : null;      /* left sheet holds the right page */
      var mvL = (a && haveR === wantL) ? a : null;
      if (mvR && mvR.parentNode) mvR.parentNode.removeChild(mvR);
      if (mvL && mvL.parentNode) mvL.parentNode.removeChild(mvL);
      /* the sheet being emptied must never get the moved image back */
      if (!wantR) clearImages(right);
      else if (mvR) { clearImages(right); right.appendChild(mvR); }
      else if (pageOf(right) !== wantR) paintNow(right, wantR, man);
      if (!wantL) clearImages(left);
      else if (mvL) { clearImages(left); left.appendChild(mvL); }
      else if (pageOf(left) !== wantL) paintNow(left, wantL, man);
    }
  }

  var hooked = false, tries = 0;
  function hookMount(man) {
    if (hooked || !window.NwPaper || !window.NwPaper.mount) return hooked;
    hooked = true;
    var orig = window.NwPaper.mount;
    window.NwPaper.mount = function (opts) {
      return orig.call(window.NwPaper, opts).then(function (paper) {
        syncSpreads(paper, man);
        [250, 800, 1600].forEach(function (d) {
          setTimeout(function () { syncSpreads(window.__paper, man); }, d);
        });
        return paper;
      });
    };
    var t;
    window.addEventListener("resize", function () {
      clearTimeout(t);
      t = setTimeout(function () { syncSpreads(window.__paper, man); }, 250);
    });
    return true;
  }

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
    if (!hookMount(man)) {                     /* NwPaper may still be loading */
      var iv = setInterval(function () { if (hookMount(man) || ++tries > 40) clearInterval(iv); }, 50);
    }
    return {
      /* the paper layer numbers sheets like a bound book: sheet 0 is the
         inside-cover leaf, then sheet n carries page n. So the manifest's
         first entry is page 1, not sheet 0. */
      fill: function (sheet, idx) {
        if (idx === 0) {                       /* inside-cover leaf: bare endpaper */
          clearImages(sheet);
          return Promise.resolve();
        }
        var pg = man.pages[idx - 1];
        if (!pg) { clearImages(sheet); return Promise.resolve(); }   /* past the last page */

        var thumb = pg.lqip ? img(pg.lqip, true) : null;
        clearImages(sheet);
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
