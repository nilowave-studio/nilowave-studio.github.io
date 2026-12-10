/* Plinths along both sides of the walk: a product on each, its real cover, its name
   on a copper plate. Reads the scene walk.js already built; changes nothing in it. */
(function () {
  "use strict";
  var tw = window.__tw;
  if (!tw || !tw.scene) return;
  var scene = tw.scene;

  var AR = document.documentElement.lang === "ar";
  var PLATE_FONT = AR ? "600 50px 'IBM Plex Sans Arabic', 'Noto Naskh Arabic', Georgia, serif"
                      : "600 50px Georgia, 'Times New Roman', serif";

  var PRODUCTS = [
    { img: "/assets/covers/nile-motifs-600.webp",                   en: "Nile Motifs",                 ar: "زخارف النيل" },
    { img: "/assets/covers/games-of-the-pharaohs-600.webp",         en: "Games of the Pharaohs",       ar: "ألعاب الفراعنة" },
    { img: "/assets/covers/architect-toolkit-for-claude-600.webp",  en: "Architect Toolkit for Claude", ar: "عدة المعماري لـ Claude" },
    { img: "/assets/covers/nilowave-architect-calculator-600.webp", en: "Architect Calculator",        ar: "حاسبة المعماري" },
    { img: "/assets/covers/freelancer-starter-pack-600.webp",       en: "Freelancer Starter Pack",     ar: "حزمة بداية الفريلانسر" },
    { img: "/assets/covers/etsy-seller-profit-tracker-600.webp",    en: "Etsy Seller Profit Tracker",  ar: "متتبع أرباح بائع Etsy" }
  ];

  var stoneMat = new THREE.MeshStandardMaterial({ color: 0x7a5a35, roughness: 0.95, metalness: 0 });
  /* real sandstone blocks on the plinths, so the lit band on a base reads as stone
     with grain, not a smooth blob of light */
  var stoneTex = new THREE.TextureLoader().load("/room//room/tex/door-stone-512.webp");
  stoneTex.wrapS = stoneTex.wrapT = THREE.MirroredRepeatWrapping;
  stoneTex.colorSpace = THREE.SRGBColorSpace;
  stoneTex.repeat.set(1.6, 1.6);
  stoneTex.anisotropy = 1;
  stoneMat.map = stoneTex;
  stoneMat.needsUpdate = true;
  var darkMat  = new THREE.MeshStandardMaterial({ color: 0x2a221a, roughness: 0.85, metalness: 0 });

  function plateTexture(name) {
    var c = document.createElement("canvas");
    c.width = 512; c.height = 96;
    var g = c.getContext("2d");
    var gr = g.createLinearGradient(0, 0, 0, 96);
    gr.addColorStop(0, "#8d6a33"); gr.addColorStop(0.55, "#6f5024"); gr.addColorStop(1, "#553c18");
    g.fillStyle = gr; g.fillRect(0, 0, 512, 96);
    g.strokeStyle = "rgba(246,226,186,.45)"; g.lineWidth = 3; g.strokeRect(5, 5, 502, 86);
    g.fillStyle = "#f6e6c6";
    g.font = PLATE_FONT;
    g.textAlign = "center"; g.textBaseline = "middle";
    var t = name, max = 476;
    while (g.measureText(t).width > max && t.length > 6) t = t.slice(0, -2);
    if (t !== name) t = t.replace(/[\s,]+$/, "") + "…";
    g.fillText(t, 256, 50);
    var tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  function build() {
  var loader = new THREE.TextureLoader();
  var loader2 = new THREE.TextureLoader();
  var Z0 = -9.5, STEP = 7; /* midway between the column rows (columns at z = -6 - 7i) */

  PRODUCTS.forEach(function (p, i) {
    var side = i % 2 === 0 ? -1 : 1;
    var z = Z0 - i * STEP;
    var x = side * 1.6; /* 2.3 clear of the nearest column base, 2.3 off the wall */

    var group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = side > 0 ? -0.93 : 0.93; /* face the walk and lean toward the arriving viewer */

    /* plinth */
    var body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.02, 1.2), stoneMat);
    body.position.y = 0.51; body.castShadow = true; body.receiveShadow = true;
    group.add(body);
    var cap = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.09, 1.34), stoneMat);
    cap.position.y = 1.065; group.add(cap);
    var foot = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.10, 1.34), darkMat);
    foot.position.y = 0.05; group.add(foot);

    /* the cover, standing on the plinth and tilted a little toward the walk */
    var mount = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 1.14),
      new THREE.MeshBasicMaterial({ color: 0x9d8a6c, toneMapped: false }));
    mount.position.set(0, 1.75, -0.055); mount.rotation.x = -0.08;
    group.add(mount);
    var card = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
    card.material.color.setRGB(1.5, 1.5, 1.5); /* the covers are dark navy; lift them so the art reads in a dark corridor */
    card.position.set(0, 1.75, -0.04); card.rotation.x = -0.08;
    group.add(card);
    loader.load(p.img, function (t) {
      t.colorSpace = THREE.SRGBColorSpace;
      card.material.map = t; card.material.needsUpdate = true;
      var a = t.image.width / t.image.height;
      if (a > 1) { card.scale.set(1, 1 / a, 1); mount.scale.set(1, 1 / a, 1); }
      else { card.scale.set(a, 1, 1); mount.scale.set(a, 1, 1); }
    });

    /* the name, on a copper plate on the plinth face */
    var plate = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 0.28),
      new THREE.MeshBasicMaterial({ map: plateTexture(AR ? p.ar : p.en), toneMapped: false }));
    plate.position.set(0, 0.72, 0.605);
    group.add(plate);

    scene.add(group);
  });
  window.__pl = { lang: AR ? "ar" : "en", count: PRODUCTS.length,
    names: PRODUCTS.map(function (p) { return AR ? p.ar : p.en; }) };
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  else build();
})();
