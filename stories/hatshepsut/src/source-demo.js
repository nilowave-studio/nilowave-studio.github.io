/* ============================================================================
   source-demo.js — DEMO page source (offline, for the prototype + the video).
   Fills a .nw-sheet with the prototype's Arabic page. Swap for
   source-tiles.js on the live site; the paper layer does not change.
   ========================================================================== */
(function () {
  "use strict";

  var AR = "٠١٢٣٤٥٦٧٨٩";
  function arNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return AR.charAt(+d); });
  }

  function art(name) {
    return "assets/" + name + ".jpg";
  }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function fill(sheet, n) {
    if (n === 0) {                     /* inside-cover leaf */
      sheet.innerHTML = "";
      sheet.appendChild(el("div", "pg-halftitle",
        '<div class="hmark">◈</div><div class="hrule"></div><div class="hser">قصص مصرية</div>'));
      return Promise.resolve();
    }
    var page = (window.NW_CONTENT && window.NW_CONTENT.pages[n - 1]) || null;
    if (!page) return Promise.resolve();
    sheet.innerHTML = "";
    var root = el("div", "pg pg-" + page.kind);

    if (page.kind === "halftitle") {
      root.appendChild(el("div", "pg-halftitle",
        '<div class="hmark">◈</div><div class="hrule"></div><div class="hser">قصص مصرية</div>'));
    } else if (page.kind === "title") {
      root.appendChild(el("div", "kicker", "قصص مصرية · " + (window.NW_CONTENT.episode || "")));
      root.appendChild(el("h1", null, page.head + "<span>" + page.sub + "</span>"));
      root.appendChild(el("div", "rule"));
      root.appendChild(el("div", "ep", page.line));
      root.appendChild(el("div", "seal", "◈"));
    } else if (page.kind === "colophon") {
      root.appendChild(el("div", "pg-colophon",
        '<div class="cmark">◈</div>' +
        '<div class="crule"></div>' +
        '<div class="cline">' + page.line + '</div>' +
        '<div class="csub">' + page.sub + '</div>' +
        '<div class="crule"></div>' +
        '<div class="cbrand">' + page.mark + '</div>'));
    } else if (page.kind === "front") {
      root.appendChild(artEl(page.art, "50%"));
      root.appendChild(el("div", "pg-quote", page.quote));
    } else {
      if (page.art) root.appendChild(artEl(page.art, "24%"));
      var text = el("div", "pg-text");
      if (page.head) text.appendChild(el("h2", "pg-head", page.head));
      var body = el("p", "pg-body");
      var parts = String(page.body).split("\n");
      body.innerHTML = parts.map(function (t) { return "<p>" + t + "</p>"; }).join("");
      text.appendChild(body);
      root.appendChild(text);
      if (page.folio) root.appendChild(el("div", "pg-folio", arNum(page.folio)));
      if (page.kind === "end") {
        var t2 = root.querySelector(".pg-text");
        t2.appendChild(el("div", "orn", "◈ ◈ ◈"));
        if (page.endnote) t2.appendChild(el("div", "endnote", page.endnote));
      }
    }

    sheet.appendChild(root);
    return Promise.resolve();
  }

  function artEl(name, pos) {
    var a = el("div", "pg-art");
    a.style.backgroundImage = "url('" + art(name) + "')";
    if (pos) a.style.backgroundPosition = "center " + pos;
    return a;
  }

  window.NwDemoSource = { fill: fill };
})();
