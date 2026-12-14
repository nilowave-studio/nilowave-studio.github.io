/* The six plinths along the walk. Each product stands in a lit niche: its real cover
   framed in gold, its name on a copper plate, a warm spill behind it. Point at a cover
   and the product card names it; click or tap the cover and the product page opens.
   Reads the scene walk.js already built and changes nothing in it. */
(function () {
  "use strict";
  var tw = window.__tw;
  if (!tw || !tw.scene) return;
  var scene = tw.scene, camera = tw.camera, renderer = tw.renderer;
  var AR = document.documentElement.lang === "ar";

  var PRODUCTS = [
    {
      slug: "nile-motifs",
      img: "/assets/covers/room/nile-motifs-1200.webp",
      name: AR ? "زخارف النيل" : "Nile Motifs",
      line: AR ? "٢٢ زخرفة أصلية و٦ أنماط متكررة، بصيغة SVG وPNG بدقة ٢٠٤٨ بكسل."
               : "22 original ornaments and 6 repeating patterns, as SVG and 2048 px PNG.",
    },
    {
      slug: "games-of-the-pharaohs",
      img: "/assets/covers/room/games-of-the-pharaohs-1200.webp",
      name: AR ? "ألعاب الفراعنة" : "Games of the Pharaohs",
      line: AR ? "أربع ألعاب مصرية قديمة، اطبع وقصّ والعب في نحو عشر دقائق."
               : "Four Egyptian games rebuilt for a kitchen table. Print, cut and play in ten minutes.",
    },
    {
      slug: "architect-toolkit-for-claude",
      img: "/assets/covers/room/architect-toolkit-for-claude-1200.webp",
      name: AR ? "عدة المعماري" : "Architect Toolkit for Claude",
      line: AR ? "ثلاث مهام مكتبية متكررة في خطوات واضحة، فلا تبدأ من نص فارغ."
               : "Three recurring office tasks structured, so you never start from an empty prompt.",
    },
    {
      slug: "nilowave-architect-calculator",
      img: "/assets/covers/room/nilowave-architect-calculator-1200.webp",
      name: AR ? "حاسبة المعماري" : "Architect Calculator",
      line: AR ? "بداية عملية لأرقام المشروع المبكرة، بالعربية والإنجليزية."
               : "A practical starting point for early project numbers, in English and Arabic.",
    },
    {
      slug: "freelancer-starter-pack",
      img: "/assets/covers/room/freelancer-starter-pack-1200.webp",
      name: AR ? "حزمة بداية الفريلانسر" : "Freelancer Starter Pack",
      line: AR ? "ثلاثة قوالب إكسل: تتبع الدخل والفواتير وسعر يغطيك."
               : "Three Excel templates: income, invoice follow-up, and a rate that covers you.",
    },
    {
      slug: "etsy-seller-profit-tracker",
      img: "/assets/covers/room/etsy-seller-profit-tracker-1200.webp",
      name: AR ? "متتبع أرباح البائع" : "Etsy Seller Profit Tracker",
      line: AR ? "ربحك الحقيقي لكل طلب ومنتج وشهر، بعد رسوم Etsy والشحن."
               : "Real profit on every order, product and month, after Etsy fees and shipping.",
    }
  ];

  /* price and link are not written here: they come from the one generated data file */
  var DATA = null;
  fetch("/assets/data/products.json", { cache: "force-cache" })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      DATA = {};
      (d.products || []).forEach(function (p) { DATA[p.slug] = p; });
    })
    .catch(function () { DATA = {}; });

  function rowFor(p) { return DATA && DATA[p.slug] ? DATA[p.slug] : null; }
  function hrefFor(p) {
    var r = rowFor(p);
    if (r) return AR ? r.href_ar : r.href_en;
    return (AR ? "/ar/products/" : "/products/") + p.slug + "/";
  }

  var PLATE_FONT = AR ? "600 44px 'IBM Plex Sans Arabic','Noto Naskh Arabic',Georgia,serif"
                      : "600 44px Georgia,'Times New Roman',serif";
  var FONT_MAX = 44, FONT_MIN = 30;

  var stoneTex = new THREE.TextureLoader().load("/room/tex/door-stone-512.webp");
  stoneTex.wrapS = stoneTex.wrapT = THREE.MirroredRepeatWrapping;
  stoneTex.colorSpace = THREE.SRGBColorSpace;
  stoneTex.repeat.set(1.6, 1.6);
  stoneTex.anisotropy = 8;
  var stoneMat = new THREE.MeshStandardMaterial({ color: 0x7a5a35, roughness: 0.95, metalness: 0, map: stoneTex });
  var darkMat = new THREE.MeshStandardMaterial({ color: 0x2a221a, roughness: 0.85, metalness: 0 });
  /* roughness near 1 keeps the gold a metal but spreads its highlight: at 0.34 the bar
     under the niche light clipped to pure white at close range, which reads as a light
     leak, not metal. Colour and the warm light behind are untouched. */
  var goldMat = new THREE.MeshStandardMaterial({ color: 0xc9a24b, roughness: 0.95, metalness: 0.85,
    emissive: 0x2a1c07, emissiveIntensity: 1 });
  var goldHot = goldMat.clone();
  goldHot.emissive = new THREE.Color(0x5a3d0f);
  goldHot.emissiveIntensity = 1.12;

  /* a soft round light spill, so a cover reads as a lit display and not a flat print */
  function spillTexture() {
    var c = document.createElement("canvas"); c.width = c.height = 256;
    var g = c.getContext("2d");
    var gr = g.createRadialGradient(128, 128, 6, 128, 128, 128);
    gr.addColorStop(0, "rgba(255,208,138,.62)");
    gr.addColorStop(0.45, "rgba(240,186,104,.22)");
    gr.addColorStop(1, "rgba(228,172,92,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  var spillMat = new THREE.MeshBasicMaterial({ map: spillTexture(), transparent: true,
    opacity: 0.20, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });

  function plateTexture(name) {
    var W = 512, H = 144;
    var c = document.createElement("canvas"); c.width = W; c.height = H;
    var g = c.getContext("2d");
    var gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, "#8d6a33"); gr.addColorStop(0.55, "#6f5024"); gr.addColorStop(1, "#553c18");
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(246,226,186,.45)"; g.lineWidth = 3; g.strokeRect(5, 5, W - 10, H - 10);
    g.fillStyle = "#f6e6c6"; g.textAlign = "center"; g.textBaseline = "middle";
    /* fit the whole name: shrink the type, then wrap to two lines, never cut it */
    var size = FONT_MAX, lines = [name];
    function layout(px) {
      g.font = PLATE_FONT.replace(/^\d+px/, px + "px");
      var words = name.split(/\s+/), out = [], cur = "";
      for (var i = 0; i < words.length; i++) {
        var t = cur ? cur + " " + words[i] : words[i];
        if (g.measureText(t).width > W - 46 && cur) { out.push(cur); cur = words[i]; }
        else cur = t;
      }
      if (cur) out.push(cur);
      return out;
    }
    while (size >= FONT_MIN) {
      lines = layout(size);
      if (lines.length <= 2) break;
      size -= 2;
    }
    if (lines.length === 1) g.fillText(lines[0], W / 2, H / 2 + 2);
    else {
      g.fillText(lines[0], W / 2, H / 2 - size * 0.62);
      g.fillText(lines[1], W / 2, H / 2 + size * 0.62);
    }
    var tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 8;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  var covers = [];
  var frames = [];
  var maxAniso = renderer.capabilities.getMaxAnisotropy();

  function build() {
    var loader = new THREE.TextureLoader();
    var Z0 = -9.5, STEP = 7;

    PRODUCTS.forEach(function (p, i) {
      var side = i % 2 === 0 ? -1 : 1;
      var z = Z0 - i * STEP;
      var x = side * 1.6;

      var group = new THREE.Group();
      group.position.set(x, 0, z);
      group.rotation.y = side > 0 ? -0.93 : 0.93;

      /* plinth */
      var body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.02, 1.2), stoneMat);
      body.position.y = 0.51; body.castShadow = true; body.receiveShadow = true;
      group.add(body);
      var cap = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.09, 1.34), stoneMat);
      cap.position.y = 1.065; group.add(cap);
      var foot = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.10, 1.34), darkMat);
      foot.position.y = 0.05; group.add(foot);

      /* the niche the cover stands in: a dark stone back, a gold frame, a warm spill */
      var back = new THREE.Mesh(new THREE.BoxGeometry(1.28, 1.28, 0.06), darkMat);
      back.position.set(0, 1.80, -0.085); back.rotation.x = -0.06; group.add(back);

      var frame = new THREE.Group();
      var OUT = 1.22, BAR = 0.07, DEPTH = 0.06;
      var bars = [
        [OUT, BAR, 0, (OUT - BAR) / 2],
        [OUT, BAR, 0, -(OUT - BAR) / 2],
        [BAR, OUT - BAR * 2, (OUT - BAR) / 2, 0],
        [BAR, OUT - BAR * 2, -(OUT - BAR) / 2, 0]
      ];
      bars.forEach(function (b) {
        var m = new THREE.Mesh(new THREE.BoxGeometry(b[0], b[1], DEPTH), goldMat);
        m.position.set(b[2], b[3], 0);
        frame.add(m);
      });
      frame.position.set(0, 1.80, -0.03); frame.rotation.x = -0.06; group.add(frame);

      var spill = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 1.95), spillMat);
      spill.position.set(0, 1.80, -0.07); spill.rotation.x = -0.06; group.add(spill);

      var cover = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 1.04),
        new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
      cover.material.color.setRGB(1.12, 1.12, 1.12); /* a small lift; 1.5 clipped the art */
      cover.position.set(0, 1.80, -0.005); cover.rotation.x = -0.06;
      cover.userData.i = i;
      group.add(cover);
      covers.push(cover);

      loader.load(p.img, function (t) {
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = maxAniso;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        t.magFilter = THREE.LinearFilter;
        t.generateMipmaps = true;
        cover.material.map = t; cover.material.needsUpdate = true;
        var a = t.image.width / t.image.height;
        if (a > 1) cover.scale.set(1, 1 / a, 1);
        else if (a < 1) cover.scale.set(a, 1, 1);
      });

      var plate = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 0.32),
        new THREE.MeshBasicMaterial({ map: plateTexture(p.name), toneMapped: false }));
      plate.position.set(0, 0.72, 0.605);
      group.add(plate);

      group.userData.frame = frame;
      frames.push(frame);
      scene.add(group);
    });

    window.__pl = { lang: AR ? "ar" : "en", count: PRODUCTS.length,
      names: PRODUCTS.map(function (p) { return p.name; }) };
    window.__plPick = pick;
    window.__plOpen = open;
  }

  /* ---------- pointer: hover names the product, click opens it ---------- */
  var ray = new THREE.Raycaster();
  var ndc = new THREE.Vector2();
  var card = document.getElementById("pw-card");
  var cardK = card && card.querySelector(".pw-k");
  var cardN = card && card.querySelector(".pw-n");
  var cardD = card && card.querySelector(".pw-d");
  var cardP = card && card.querySelector(".pw-p");
  var cardA = card && card.querySelector(".pw-a");
  var hovered = -1;

  function pick(cx, cy) {
    var r = renderer.domElement.getBoundingClientRect();
    ndc.x = ((cx - r.left) / r.width) * 2 - 1;
    ndc.y = -((cy - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ndc, camera);
    var hits = ray.intersectObjects(covers, false);
    return hits.length ? hits[0].object.userData.i : -1;
  }

  function open(i) {
    if (i < 0) return;
    location.href = hrefFor(PRODUCTS[i]);
  }

  function show(i) {
    if (i === hovered) return;
    if (hovered >= 0 && frames[hovered]) {
      frames[hovered].children.forEach(function (m) { m.material = goldMat; });
    }
    hovered = i;
    if (i < 0) {
      if (card) { card.classList.remove("on"); card.setAttribute("aria-hidden", "true"); }
      renderer.domElement.style.cursor = "";
      return;
    }
    var p = PRODUCTS[i];
    if (frames[i]) frames[i].children.forEach(function (m) { m.material = goldHot; });
    renderer.domElement.style.cursor = "pointer";
    if (!card) return;
    cardK.textContent = AR ? "ممشى المعبد" : "Temple walk";
    cardN.textContent = p.name;
    cardD.textContent = p.line;
    var row = rowFor(p);
    if (row && row.price) {
      cardP.textContent = "$" + row.price;
      cardP.style.display = "";
    } else {
      cardP.textContent = "";
      cardP.style.display = "none";
    }
    cardA.textContent = AR ? "افتح المنتج" : "Open the product";
    cardA.setAttribute("href", hrefFor(p));
    card.classList.add("on");
    card.setAttribute("aria-hidden", "false");
    hintTick();
  }

  renderer.domElement.addEventListener("pointermove", function (e) {
    show(pick(e.clientX, e.clientY));
  }, { passive: true });
  renderer.domElement.addEventListener("pointerleave", function () { show(-1); });
  renderer.domElement.addEventListener("click", function (e) {
    var i = pick(e.clientX, e.clientY);
    if (i >= 0) { e.preventDefault(); open(i); }
  });

  /* a quiet line saying the covers open, shown only while you are among them */
  var hintEl = document.getElementById("pw-hint");
  function hintTick() {
    if (!hintEl) return;
    var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var p = (window.scrollY || 0) / docH;
    hintEl.classList.toggle("on", p > 0.10 && p < 0.86 && hovered < 0);
  }
  window.addEventListener("scroll", hintTick, { passive: true });
  hintTick();

  /* the focus pull follows the plinth you are walking past, not the far portal,
     so the covers and the plates are sharp when you are beside them */
  var PLINTH_Z = [0, 1, 2, 3, 4, 5].map(function (i) { return -9.5 - i * 7; });
  function focusFor(cz) {
    var best = 1e9;
    for (var i = 0; i < PLINTH_Z.length; i++) {
      var d = cz - PLINTH_Z[i];
      if (d > -1.2 && d < best) best = d;
    }
    if (best === 1e9) best = Math.abs(cz + 50);
    return Math.max(2.2, Math.min(best, 26));
  }
  window.__focusFor = focusFor;

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  else build();
})();
