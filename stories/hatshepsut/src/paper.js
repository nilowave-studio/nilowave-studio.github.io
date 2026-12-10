/* ============================================================================
   paper.js — the PAPER LAYER driver (source-agnostic)
   Owns: the closed volume, the cover flip, the spread, the scroll motion,
   the progress rail. Owns nothing about where page images come from.

   A page source is any object with:
       fill(sheetEl, pageIndex, totalPages) -> Promise
   See source-demo.js (local Arabic pages) and source-tiles.js (live NwTiles).

   Modes
   -----
   interactive (default) : loads, opens by itself, then scrolls natively
                           (wheel / trackpad / touch / arrows).
   capture (?capture=1)  : no auto timing; a fixed timeline is exposed as
                           window.__seek(ms) so the video is frame-exact.
   ========================================================================== */
(function () {
  "use strict";

  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var Q = new URLSearchParams(location.search);
  var OV = {
    bh: parseFloat(Q.get("bh")) || 0,
    rx0: Q.get("rx0") !== null ? parseFloat(Q.get("rx0")) : 43.5,
    shift: Q.get("shift") !== null ? parseFloat(Q.get("shift")) : 0.030
  };
  var smooth = function (x) { return x * x * (3 - 2 * x); };

  /* timeline, ms */
  var T = { load: 2200, flip: 2200, settle: 1500, scroll: 15600, tail: 1900 };
  T.flipEnd = T.load + T.flip;
  T.scrollStart = T.flipEnd + T.settle * 0.55;
  T.scrollEnd = T.scrollStart + T.scroll;
  T.end = T.scrollEnd + T.tail;

  function NwPaper(opts) {
    this.stage = opts.stage;
    this.source = opts.source;
    this.pages = opts.pages || 1;
    this.capture = !!opts.capture;
    this.rowsEl = opts.rowsEl;
    this.viewportEl = opts.viewportEl;
    this.rowCount = 0;
    this.rowH = 0;
    this.bw = 0;
    this.bh = 0;
    this.built = false;
  }

  NwPaper.prototype.mount = function () {
    var self = this;
    return this.build().then(function () {
      self.measure();
      window.addEventListener("resize", function () { self.measure(); });
      if (self.capture) {
        self.apply(0);
        self.placeRibbon();
        self.apply(0);
      } else {
        self.interactive();
      }
      return self;
    });
  };

  /* ---- layout: rows of sheets, filled by the page source ---------------- */
  NwPaper.prototype.build = function () {
    var self = this;
    var perRow = window.matchMedia("(max-width: 819px)").matches ? 1 : 2;
    var N = this.pages;
    /* a bound book: sheet 0 is the inside-cover leaf, then p1 sits on the
       right of the first spread and every later spread pairs even | odd */
    var sheets = perRow === 1 ? N : N + 1;
    var rows = Math.ceil(sheets / perRow);
    this.rowCount = rows;
    this.perRow = perRow;
    var jobs = [];
    var pageAt = function (r, c) {
      if (perRow === 1) return r + 1;
      if (r === 0) return c === 0 ? 1 : 0;
      return c === 0 ? 2 * r + 1 : 2 * r;
    };
    for (var r = 0; r < rows; r++) {
      var row = document.createElement("div");
      row.className = "nw-row";
      for (var c = 0; c < perRow; c++) {
        var n = pageAt(r, c);
        var sheet = document.createElement("div");
        sheet.className = "nw-sheet";
        sheet.setAttribute("data-page", String(n));
        row.appendChild(sheet);
        if (n >= 0 && n <= N && this.source) {
          jobs.push(this.source.fill(sheet, n, N));
        }
      }
      this.rowsEl.appendChild(row);
    }
    this.built = true;
    return Promise.all(jobs).catch(function (e) {
      console.warn("[paper] a page failed to fill", e);
    });
  };

  NwPaper.prototype.measure = function () {
    var book = this.stage.querySelector(".nw-book");
    this.bw = book.offsetWidth;
    this.bh = book.offsetHeight;
    this.rowH = this.viewportEl.clientHeight;
    this.stage.style.setProperty("--k", (this.stage.clientHeight / 768).toFixed(4));
    this.rowsEl.style.setProperty("--rowh", this.rowH + "px");
    if (this.capture) this.apply(this._t || 0);
  };

  /* the ribbon hangs off the closed volume, so it is placed from the
     cover's projected box (surface coordinates, not the book's 3D plane) */
  NwPaper.prototype.placeRibbon = function () {
    var cov = this.stage.querySelector(".nw-cover");
    if (!cov) return;
    var r = cov.getBoundingClientRect(), st = this.stage.getBoundingClientRect();
    var s = this.stage.style;
    s.setProperty("--rib-x", (r.left - st.left + r.width * 0.555).toFixed(1) + "px");
    s.setProperty("--rib-y", (r.bottom - st.top - 7).toFixed(1) + "px");
    s.setProperty("--rib-h", (r.height * 0.125).toFixed(1) + "px");
    s.setProperty("--rib-w", Math.max(7, r.width * 0.019).toFixed(1) + "px");
  };

  /* ---- the one function that sets every animated property -------------- */
  NwPaper.prototype.apply = function (t) {
    this._t = t;
    var open = smooth(clamp((t - T.load) / T.flip, 0, 1));
    var settle = smooth(clamp((t - T.flipEnd) / T.settle, 0, 1));

    /* reading tilt: dramatic while closed, calmer once it settles open */
    var m = this.perRow === 1 ? 0.82 : 1;      /* calmer tilt on a phone */
    /* closed: tilted on the table. reading: flat, square to the screen. */
    var rx = OV.rx0 * (1 - settle) * m;
    var rz = -2.5 * (1 - settle) * m;
    var shift = this.perRow === 1 ? 0 : -(this.stage.clientWidth * 0.029) * (1 - open);
    var scale = 1 - 0.08 * settle;
    var liftY = -54 + 66 * settle;

    /* scroll: dwell on each spread, then pull to the next */
    var n = Math.max(1, this.rowCount - 1);
    var sp = clamp((t - T.scrollStart) / T.scroll, 0, 1);
    var seg = sp * n;
    var i = Math.floor(seg), f = seg - i;
    var local = smooth(clamp((f - 0.26) / 0.48, 0, 1));
    var scroll = (i + local) * this.rowH;

    var loadP = clamp(t / T.load, 0, 1);
    var rail = 0.055 * loadP + 0.945 * (scroll / (n * this.rowH || 1));

    var s = this.stage.style;
    if (OV.bh) {
      s.setProperty("--bh", OV.bh + "px");
      s.setProperty("--bw", (OV.bh * 1.4804).toFixed(1) + "px");
      this.bw = OV.bh * 1.4804; this.bh = OV.bh;
    }
    s.setProperty("--open", open.toFixed(4));
    s.setProperty("--flip", clamp(open * 2, 0, 1).toFixed(4));
    s.setProperty("--rx", rx.toFixed(2) + "deg");
    s.setProperty("--rz", rz.toFixed(2) + "deg");
    s.setProperty("--shift", shift.toFixed(2) + "px");
    s.setProperty("--scale", scale.toFixed(4));
    s.setProperty("--tilt-y", liftY.toFixed(2) + "px");
    /* the surface drifts a hair against the book so it reads as depth */
    s.setProperty("--par-x", (shift * -0.03).toFixed(2) + "px");
    s.setProperty("--par-y", (settle * 1.5).toFixed(2) + "px");
    s.setProperty("--scroll", (-scroll).toFixed(2) + "px");
    s.setProperty("--rail", clamp(rail, 0, 1).toFixed(4));
    s.setProperty("--openshade", Math.sin(Math.PI * clamp((t - T.load) / T.flip, 0, 1)).toFixed(3));

    /* light breathing on the table, very small */
    var breathe = 1 + 0.06 * Math.sin(t / 1450);
    s.setProperty("--light", breathe.toFixed(3));
    if (this.hazeEl) this.hazeEl.style.opacity = (0.72 + 0.22 * breathe / 1.06).toFixed(3);

    /* the ribbon belongs to the closed volume only */
    s.setProperty("--rib-on", (1 - clamp(open * 2.2, 0, 1)).toFixed(3));
    /* the label follows the phase; the caption takes over once reading */
    if (this.labelEl) {
      var flipP = clamp((t - T.load) / T.flip, 0, 1);
      this.labelEl.textContent = flipP < 0.5 ? "جارٍ فتح الكتاب" : "";
    }
    s.setProperty("--cap-on", open > 0.9 ? "1" : "0");

    if (this.capture) {
      this.rowsEl.style.transform = "translate3d(0," + (-scroll).toFixed(2) + "px,0)";
    }
  };

  /* ---- interactive: opens itself, then native scrolling ----------------- */
  NwPaper.prototype.interactive = function () {
    var self = this;
    this.stage.classList.add("is-interactive");
    this.rowsEl.style.transform = "none";
    this.viewportEl.style.overflowY = "auto";
    this.viewportEl.style.scrollBehavior = "smooth";

    var started = 0;
    var setRail = function () {
      var max = self.viewportEl.scrollHeight - self.viewportEl.clientHeight;
      var p = max > 0 ? self.viewportEl.scrollTop / max : 0;
      self.stage.style.setProperty("--rail", (0.055 + 0.945 * p).toFixed(4));
      var settle = smooth(clamp(p * 4, 0, 1));
      self.stage.style.setProperty("--rx", (OV.rx0 * (1 - settle)).toFixed(2) + "deg");
      self.stage.style.setProperty("--rz", (-7 * (1 - settle)).toFixed(2) + "deg");
      /* on a phone the page is the text size, so it never shrinks below the
         full width of the screen; on a desktop the 84% rest is the design */
      var rest = window.matchMedia("(max-width: 819px)").matches ? 1 : 0.84;
      self.stage.style.setProperty("--scale", (rest + (1 - rest) * settle).toFixed(4));
      self.stage.style.setProperty("--tilt-y", (26 * settle).toFixed(2) + "px");
    };

    var open = function () {
      if (started) return;
      started = Date.now();
      self.stage.style.setProperty("--open", "1");
      self.stage.style.setProperty("--flip", "1");
      self.stage.style.setProperty("--shift", "0px");
      self.stage.style.setProperty("--openshade", "0.55");
      self.stage.style.setProperty("--rail", "0.055");
      setTimeout(function () { self.stage.style.setProperty("--openshade", "0"); }, 900);
      setTimeout(function () {
        self.stage.style.setProperty("--rx", "0deg");
        self.stage.style.setProperty("--rz", "0deg");
        self.stage.style.setProperty("--scale", "1");
        self.stage.style.setProperty("--tilt-y", "26px");
      }, 1500);
    };

    self.open = open;   /* the page's own cue can open the book too */
    this.stage.style.setProperty("--open", "0");
    setTimeout(open, 1600);
    this.viewportEl.addEventListener("scroll", setRail, { passive: true });
    this.stage.addEventListener("wheel", open, { passive: true, once: true });
    this.stage.addEventListener("touchstart", open, { passive: true, once: true });
    this.stage.addEventListener("keydown", open, { once: true });
  };

  /* ---- capture: frame-exact seek --------------------------------------- */
  NwPaper.prototype.seek = function (ms) { this.apply(ms); };

  window.NwPaper = {
    mount: function (opts) {
      var p = new NwPaper(opts);
      window.__paper = p;
      window.__seek = function (ms) { p.seek(ms); };
      window.__timeline = T;
      return p.mount();
    },
    timeline: T
  };
})();
