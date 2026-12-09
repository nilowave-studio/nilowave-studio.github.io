/* English story reader: the Arabic page stays on the canvas, the English text for that
   same page sits underneath it. Page N of the images carries text block N-1, because
   image 1 is the cover. The sources block is a final step with no image. */
(function () {
  "use strict";
  var EP = document.body.getAttribute("data-ep") || "";
  var stage = document.getElementById("rd-stage");
  var canvas = document.getElementById("rd-canvas");
  var blank = document.getElementById("rd-blank");
  var msg = document.getElementById("rd-msg");
  var btnPrev = document.getElementById("rd-prev");
  var btnNext = document.getElementById("rd-next");
  var countEl = document.getElementById("rd-count");
  var panel = document.getElementById("rd-enp");
  var kicker = document.getElementById("rd-enp-k");
  var body = document.getElementById("rd-enp-body");
  var main = document.getElementById("rd-main");

  var data = null;
  var total = 0;
  var page = 1;
  var current = null;
  var busy = false;
  var label = "";

  function say(t) {
    if (!msg) return;
    msg.textContent = t || "";
    msg.classList.toggle("on", !!t);
  }

  function lastStep() { return total + 1; }

  function setCount() {
    if (!total) { countEl.textContent = ""; return; }
    if (page === lastStep()) countEl.textContent = "Sources";
    else countEl.textContent = "Page " + page + " of " + total;
    btnPrev.disabled = page <= 1;
    btnNext.disabled = page >= lastStep();
  }

  function paintPanel() {
    if (!data) return;
    kicker.textContent = page === 1
      ? "Egyptian Stories"
      : page === lastStep()
        ? "Appendix"
        : "English text · the page above is the Arabic edition";
    body.textContent = "";

    if (page === 1) {
      var h = document.createElement("p");
      h.className = "rd-enp-cover";
      h.textContent = data.title;
      var e = document.createElement("p");
      e.className = "rd-enp-ep";
      e.textContent = data.episode;
      var n = document.createElement("p");
      n.className = "rd-enp-note";
      n.textContent = "The cover shown is the Arabic edition. Turn the page and the English text for that page appears here.";
      body.appendChild(h);
      body.appendChild(e);
      body.appendChild(n);
      return;
    }

    if (page === lastStep()) {
      var src = data.sources || {};
      var t = document.createElement("p");
      t.className = "rd-enp-txt";
      t.textContent = src.intro || "";
      body.appendChild(t);
      if (src.items && src.items.length) {
        var ol = document.createElement("ol");
        src.items.forEach(function (x) {
          var li = document.createElement("li");
          li.textContent = x;
          ol.appendChild(li);
        });
        body.appendChild(ol);
      }
      if (src.notes) {
        var nt = document.createElement("p");
        nt.className = "rd-enp-note";
        nt.textContent = src.notes;
        body.appendChild(nt);
      }
      return;
    }

    var pg = data.pages[page - 1];
    var p = document.createElement("p");
    p.className = "rd-enp-txt";
    p.textContent = (pg && pg.text) || "";
    body.appendChild(p);
  }

  function render() {
    if (!current || blank.classList.contains("on")) return;
    NwTiles.paint(canvas, current, { label: label });
  }

  function showSources() {
    main.classList.add("no-page");
    paintPanel();
    setCount();
    panel.scrollTop = 0;
  }

  function show(n) {
    if (busy || !total || n < 1 || n > lastStep()) return;
    page = n;
    setCount();
    if (n === lastStep()) {
      main.classList.add("no-page");
      paintPanel();
      panel.scrollTop = 0;
      return;
    }
    main.classList.remove("no-page");
    busy = true;
    paintPanel();
    panel.scrollTop = 0;
    say("Loading the page…");
    NwTiles.page(EP, page, function (done, all) {
      if (done < all) say("Loading the page… " + Math.round((done / all) * 100) + "%");
    }).then(function (res) {
      current = res.canvas;
      label = "nilowave · " + (res.session.sid || "") + " · " + (res.session.clock || "");
      say("");
      render();
      busy = false;
      if (page < total) NwTiles.page(EP, page + 1).catch(function () {});
    }).catch(function () {
      say("The page could not load. Try refreshing.");
      busy = false;
    });
  }

  function wipe() {
    NwTiles.clear(canvas);
    blank.classList.add("on");
    say("");
  }
  function restore() {
    blank.classList.remove("on");
    render();
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) wipe(); else restore();
  });
  window.addEventListener("blur", wipe);
  window.addEventListener("focus", function () {
    if (!document.hidden) restore();
  });

  btnPrev.addEventListener("click", function () { show(page - 1); });
  btnNext.addEventListener("click", function () { show(page + 1); });
  document.addEventListener("keydown", function (e) {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === "ArrowLeft") show(page - 1);
    if (e.key === "ArrowRight") show(page + 1);
  });

  var sx = 0, sy = 0, tracking = false;
  stage.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true;
  }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (!tracking) return;
    tracking = false;
    var t = e.changedTouches[0];
    var dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    if (dx < 0) show(page + 1); else show(page - 1);
  }, { passive: true });

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(render, 120);
  });

  ["contextmenu", "dragstart"].forEach(function (ev) {
    canvas.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false });
  });

  fetch("/stories/data/" + EP + "-en.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("data"); return r.json(); })
    .then(function (d) {
      data = d;
      return NwTiles.session(EP);
    })
    .then(function (s) {
      total = s.pages || 0;
      if (!total) throw new Error("pages");
      setCount();
      show(1);
    })
    .catch(function () {
      say("The reader could not start. Refresh the page.");
    });
})();
