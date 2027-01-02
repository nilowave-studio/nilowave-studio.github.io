/* NwTiles — draws a story page from tiles onto a canvas.
   No <img> of a whole page exists anywhere: the reader only ever holds fragments.
   The tiles are public static files; the session token marks the reader's session
   only and is not enforced on the images. */
(function (global) {
  "use strict";
  var sessions = {};
  var cache = {};
  var order = [];

  function arNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".charAt(+d); });
  }

  function hex4() {
    var a = new Uint8Array(4), i;
    if (global.crypto && global.crypto.getRandomValues) global.crypto.getRandomValues(a);
    else for (i = 0; i < 4; i++) a[i] = Math.floor(Math.random() * 256);
    var out = "";
    for (i = 0; i < 4; i++) out += ("0" + a[i].toString(16)).slice(-2);
    return out;
  }

  function cairoClock() {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit", hour12: false
      }).format(new Date());
    } catch (e) { return ""; }
  }

  /* The episode geometry is a static file: /stories/session/<ep>.json. It used to come
     from /api/stories/session, which the static deployment answered 404 on every Arabic
     story page. The tiles are public static files, so nothing here needs a Worker; the
     session id and the clock are made in the page, which is where they are painted. */
  function getSession(ep, force) {
    var s = sessions[ep];
    if (!force && s && s.at && Date.now() - s.at < 3600000) return Promise.resolve(s);
    return fetch("/stories/session/" + encodeURIComponent(ep) + ".json", {
      credentials: "same-origin"
    }).then(function (r) {
      if (!r.ok) throw new Error("session " + r.status);
      return r.json();
    }).then(function (j) {
      j.sid = hex4();
      j.clock = cairoClock();
      j.at = Date.now();
      sessions[ep] = j;
      return j;
    });
  }

  function tileUrl(s, page, r, c) {
    return s.prefix + "/" + page + "-" + r + "-" + c + ".webp";
  }

  function loadImage(url) {
    return new Promise(function (res, rej) {
      var im = new Image();
      im.decoding = "async";
      im.onload = function () { res(im); };
      im.onerror = function () { rej(new Error("tile")); };
      im.src = url;
    });
  }

  function drawTile(ctx, im, s, r, c) {
    var x0 = Math.round(c * s.w / s.cols), x1 = Math.round((c + 1) * s.w / s.cols);
    var y0 = Math.round(r * s.h / s.rows), y1 = Math.round((r + 1) * s.h / s.rows);
    ctx.drawImage(im, x0, y0, x1 - x0, y1 - y0);
  }

  function build(ep, page, onProgress) {
    var key = ep + ":" + page;
    if (cache[key]) return cache[key];
    var job = getSession(ep).then(function (s) {
      var cv = document.createElement("canvas");
      cv.width = s.w; cv.height = s.h;
      var ctx = cv.getContext("2d");
      ctx.fillStyle = "#0c1522";
      ctx.fillRect(0, 0, cv.width, cv.height);
      var cells = [];
      for (var r = 0; r < s.rows; r++) for (var c = 0; c < s.cols; c++) cells.push([r, c]);
      var done = 0, total = cells.length, failed = 0;
      var chain = Promise.resolve();
      cells.forEach(function (rc) {
        chain = chain.then(function () {
          return loadImage(tileUrl(s, page, rc[0], rc[1])).then(function (im) {
            drawTile(ctx, im, s, rc[0], rc[1]);
          }).catch(function () { failed++; }).then(function () {
            done++;
            if (onProgress) onProgress(done, total);
          });
        });
      });
      return chain.then(function () {
        if (failed && failed === total) throw new Error("tiles blocked");
        return { canvas: cv, session: s, failed: failed };
      });
    });
    cache[key] = job;
    order.push(key);
    while (order.length > 5) { var old = order.shift(); delete cache[old]; }
    return job;
  }

  function paint(canvas, pageCanvas, opts) {
    opts = opts || {};
    var dpr = Math.min(2, global.devicePixelRatio || 1);
    var boxW = canvas.clientWidth, boxH = canvas.clientHeight;
    if (!boxW || !boxH || !pageCanvas) return null;
    var scale = Math.min(boxW / pageCanvas.width, boxH / pageCanvas.height);
    var w = Math.round(pageCanvas.width * scale * dpr), h = Math.round(pageCanvas.height * scale * dpr);
    canvas.width = Math.round(boxW * dpr);
    canvas.height = Math.round(boxH * dpr);
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0c1522";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    var dx = Math.round((canvas.width - w) / 2), dy = Math.round((canvas.height - h) / 2);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(pageCanvas, dx, dy, w, h);
    return { x: dx, y: dy, w: w, h: h };
  }

  function clear(canvas) {
    var ctx = canvas.getContext("2d");
    canvas.width = 1; canvas.height = 1;
    ctx.clearRect(0, 0, 1, 1);
  }

  global.NwTiles = { session: getSession, page: build, paint: paint, clear: clear, arNum: arNum };
})(window);
