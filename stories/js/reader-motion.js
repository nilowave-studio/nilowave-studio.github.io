/* NwMotion — the two things the reader does between pages.
   The lamp: a stone ring around a sun that fills with light while a page is being
   fetched, instead of a line of text over an empty stage.
   The leaf: when the page arrives, the page that is leaving turns away on its
   spine like a stone leaf, with the light seam running down the hinge and the
   arriving page brightening underneath it.
   Both are pure transform/opacity. Nothing here runs for a reader who asked for
   reduced motion: the page simply changes, exactly as it did before. */
(function (global) {
  "use strict";
  var reduce = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)");
  var RTL = (document.documentElement.getAttribute("dir") || "").toLowerCase() === "rtl";

  /* ---------------- the lamp ---------------- */
  function lamp(stage) {
    if (!stage) return { show: function () {}, progress: function () {}, wait: function () {}, hide: function () {} };
    var el = stage.querySelector(".rd-load");
    if (!el) {
      el = document.createElement("div");
      el.className = "rd-load";
      el.setAttribute("aria-hidden", "true");
      el.innerHTML =
        '<span class="rd-lamp">' +
          '<span class="rd-lamp-ticks"></span>' +
          '<span class="rd-lamp-ring"></span>' +
          '<span class="rd-lamp-core"></span>' +
          '<span class="rd-lamp-rays"></span>' +
        '</span>' +
        '<span class="rd-lamp-t"></span>';
      stage.appendChild(el);
    }
    var t = el.querySelector(".rd-lamp-t");
    var hideTimer = null;
    function setP(p) {
      p = Math.max(0, Math.min(100, p || 0));
      el.style.setProperty("--p", String(p));
    }
    return {
      show: function (p, text) {
        clearTimeout(hideTimer);
        el.classList.remove("is-done", "is-wait");
        el.classList.add("on");
        setP(p);
        if (text != null) t.textContent = text;
      },
      wait: function (text) {
        el.classList.add("is-wait");
        if (text != null) t.textContent = text;
      },
      progress: function (p, text) {
        setP(p);
        if (text != null) t.textContent = text;
      },
      hide: function () {
        el.classList.add("is-done");
        hideTimer = setTimeout(function () {
          el.classList.remove("on", "is-done", "is-wait");
        }, 260);
      }
    };
  }

  /* ---------------- the leaf ---------------- */
  /* A copy of what is on screen right now, ready to be turned over the page that
     replaces it. Taken before the new page is drawn, or the copy would be of the
     new page. */
  function snap(el) {
    if (!el) return null;
    if (el.tagName === "CANVAS") {
      var c = document.createElement("canvas");
      c.width = el.width; c.height = el.height;
      try { c.getContext("2d").drawImage(el, 0, 0); } catch (e) { return null; }
      return c;
    }
    /* An <img> copy would ask the network for the same file again; drawing the
       already-decoded bitmap into a canvas costs nothing and looks identical. */
    if (el.tagName === "IMG" && el.naturalWidth) {
      var cv = document.createElement("canvas");
      cv.width = el.naturalWidth; cv.height = el.naturalHeight;
      try { cv.getContext("2d").drawImage(el, 0, 0); return cv; } catch (e) { /* fall through */ }
    }
    var im = document.createElement("img");
    im.alt = "";
    im.src = el.currentSrc || el.src || "";
    return im;
  }

  function turn(stage, face, incoming, dir) {
    if (!stage || !face) return 0;
    if (reduce && reduce.matches) return 0;
    var rect = (incoming || face).getBoundingClientRect();
    var s = stage.getBoundingClientRect();
    var w = rect.width, h = rect.height;
    if (!w || !h) return 0;

    var leaf = document.createElement("div");
    leaf.className = "rd-leaf" + (RTL ? " is-rtl" : "");
    leaf.style.left = (rect.left - s.left) + "px";
    leaf.style.top = (rect.top - s.top) + "px";
    leaf.style.width = w + "px";
    leaf.style.height = h + "px";

    var faceBox = document.createElement("div");
    faceBox.className = "rd-leaf-face";
    if (face.tagName === "CANVAS") {
      face.style.width = "100%"; face.style.height = "100%";
      faceBox.appendChild(face);
    } else {
      faceBox.style.backgroundImage = 'url("' + face.src + '")';
    }
    leaf.appendChild(faceBox);
    var back = document.createElement("div");
    back.className = "rd-leaf-back";
    leaf.appendChild(back);
    var seam = document.createElement("div");
    seam.className = "rd-leaf-seam";
    leaf.appendChild(seam);
    stage.appendChild(leaf);

    /* The spine is the edge the leaf is bound on: the left edge when the page
       reads left to right, the right edge when it reads right to left. A leaf
       going forward turns away from the reader; a leaf going back turns back. */
    var hinge = RTL ? "right center" : "left center";
    leaf.style.transformOrigin = hinge;
    var forward = dir !== "prev";
    var sign = RTL ? 1 : -1;
    var angle = sign * (forward ? 1 : -1) * 84;

    var DUR = 560;
    var t0 = performance.now();
    var raf = 0;
    function frame(now) {
      var a = Math.min(1, (now - t0) / DUR);
      var e = 1 - Math.pow(1 - a, 3);
      leaf.style.transform = "rotateY(" + (angle * e).toFixed(2) + "deg)";
      seam.style.opacity = String(Math.min(1, Math.sin(Math.PI * Math.min(a, 0.94)) * 1.6).toFixed(3));
      back.style.opacity = a > 0.4 ? "1" : "0";
      if (incoming) {
        incoming.style.transform = "scale(" + (0.968 + 0.032 * e).toFixed(4) + ")";
        incoming.style.filter = "brightness(" + (0.8 + 0.2 * e).toFixed(3) + ")";
      }
      if (a < 1) { raf = requestAnimationFrame(frame); return; }
      cancelAnimationFrame(raf);
      if (leaf.parentNode) leaf.parentNode.removeChild(leaf);
      if (incoming) { incoming.style.transform = ""; incoming.style.filter = ""; }
    }
    raf = requestAnimationFrame(frame);
    return DUR;
  }

  global.NwMotion = {
    lamp: lamp,
    snap: snap,
    turn: turn,
    reduced: function () { return !!(reduce && reduce.matches); }
  };
})(window);
