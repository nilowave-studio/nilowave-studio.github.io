/* Nefer Studio — the hall behind the first screen.
   Built in code: papyrus-bundle columns, carved stone, niches with a piece in each,
   a real doorway onto dunes and sky, sand and dust in the air, one warm key light. */
(function () {
  'use strict';
  var canvas = document.getElementById('nf-canvas');
  if (!canvas || !window.THREE) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;

  var scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x140d07, 0.018);
  var camera = new THREE.PerspectiveCamera(46, 1, 0.1, 300);
  var narrow = window.innerWidth < 700;
  var basePos = new THREE.Vector3(0, 1.92, 17.5);
  var baseLook = new THREE.Vector3(0, narrow ? 0.55 : 1.46, -26);
  camera.position.copy(basePos);
  camera.lookAt(baseLook);

  /* ---------- textures ---------- */
  function tex(w, h, draw) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(c);
    if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  function grit(ctx, w, h, n, a) {
    for (var i = 0; i < n; i++) {
      var g = 190 + Math.random() * 60;
      ctx.fillStyle = 'rgba(' + (g | 0) + ',' + ((g * 0.9) | 0) + ',' + ((g * 0.74) | 0) + ',' + (Math.random() * a) + ')';
      ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
  }

  /* sandstone with coursing and chisel marks */
  var stoneMap = tex(512, 512, function (ctx, w, h) {
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#8d6f4a'); g.addColorStop(0.5, '#9a7b52'); g.addColorStop(1, '#7d6140');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (var y = 0; y < h; y += 58) {
      ctx.fillStyle = 'rgba(52,36,18,.55)'; ctx.fillRect(0, y, w, 2);
      var off = (y / 58) % 2 ? 0 : 46;
      for (var x = off; x < w; x += 92) { ctx.fillStyle = 'rgba(52,36,18,.34)'; ctx.fillRect(x, y, 2, 58); }
    }
    grit(ctx, w, h, 5200, 0.34);
    for (var i = 0; i < 90; i++) {
      ctx.strokeStyle = 'rgba(44,30,14,' + (0.05 + Math.random() * 0.10) + ')';
      ctx.lineWidth = 1; ctx.beginPath();
      var sx = Math.random() * w, sy = Math.random() * h;
      ctx.moveTo(sx, sy); ctx.lineTo(sx + (Math.random() - 0.5) * 70, sy + Math.random() * 46); ctx.stroke();
    }
  });
  stoneMap.repeat.set(2, 2);

  /* carved relief, used as a bump: bands, block borders, cartouche outlines, kheker frieze.
     All of it is non-semantic carving — no invented inscription. */
  var stoneBump = tex(512, 512, function (ctx, w, h) {
    ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, w, h);
    function carved(x, y, ww, hh, deep) {
      ctx.fillStyle = 'rgba(0,0,0,' + deep + ')'; ctx.fillRect(x, y, ww, hh);
      ctx.fillStyle = 'rgba(255,255,255,.30)'; ctx.fillRect(x, y + hh, ww, 2);
      ctx.fillStyle = 'rgba(0,0,0,.30)'; ctx.fillRect(x + ww, y, 2, hh);
    }
    for (var row = 0; row < 4; row++) {
      var y = 24 + row * 122;
      carved(14, y, w - 28, 3, 0.42);
      carved(14, y + 104, w - 28, 3, 0.42);
      for (var i = 0; i < 9; i++) {
        var x = 24 + i * 52;
        if (i % 3 === 0) { carved(x, y + 22, 30, 62, 0.34); carved(x + 6, y + 34, 18, 12, 0.5); }
        else if (i % 3 === 1) { carved(x, y + 30, 34, 14, 0.38); carved(x, y + 56, 34, 14, 0.38); }
        else { carved(x + 8, y + 18, 20, 72, 0.3); }
      }
    }
    /* kheker frieze band across the top */
    for (var k = 0; k < 16; k++) {
      var kx = 6 + k * 32;
      carved(kx, 4, 20, 12, 0.5);
      carved(kx + 4, 16, 12, 6, 0.45);
    }
  });
  stoneBump.repeat.set(2, 2);

  var sandMap = tex(512, 512, function (ctx, w, h) {
    ctx.fillStyle = '#a8875a'; ctx.fillRect(0, 0, w, h);
    for (var y = 0; y < h; y += 6) {
      ctx.strokeStyle = 'rgba(' + (y % 12 ? '126,96,58' : '186,156,110') + ',.28)';
      ctx.lineWidth = 1.5; ctx.beginPath();
      for (var x = 0; x < w; x += 6) ctx.lineTo(x, y + Math.sin(x * 0.05 + y) * 2.4);
      ctx.stroke();
    }
    grit(ctx, w, h, 6000, 0.3);
  });
  sandMap.repeat.set(6, 24);

  var skyMap = tex(512, 512, function (ctx, w, h) {
    var sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#1d3350'); sky.addColorStop(0.34, '#7d6a52');
    sky.addColorStop(0.52, '#e0a55f'); sky.addColorStop(0.62, '#f6d59a');
    sky.addColorStop(0.78, '#c99a63'); sky.addColorStop(1, '#8d6435');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    var sun = ctx.createRadialGradient(w * 0.52, h * 0.60, 4, w * 0.52, h * 0.60, h * 0.34);
    sun.addColorStop(0, 'rgba(255,250,232,1)'); sun.addColorStop(0.3, 'rgba(255,232,178,.55)');
    sun.addColorStop(1, 'rgba(255,220,160,0)');
    ctx.fillStyle = sun; ctx.fillRect(0, 0, w, h);
    function dune(base, amp, col, ph) {
      ctx.beginPath(); ctx.moveTo(0, h);
      for (var x = 0; x <= w; x += 3) ctx.lineTo(x, base + Math.sin((x / w) * Math.PI * 2 + ph) * amp + Math.sin(x * 0.03 + ph) * amp * 0.4);
      ctx.lineTo(w, h); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    }
    dune(h * 0.74, 20, 'rgba(196,150,92,.85)', 0.7);
    dune(h * 0.83, 14, 'rgba(158,112,60,.95)', 2.4);
    dune(h * 0.92, 10, 'rgba(118,80,40,1)', 4.1);
  });

  /* winged sun on the lintel above the door — a real Egyptian motif, drawn plainly */
  var lintelMap = tex(512, 128, function (ctx, w, h) {
    ctx.fillStyle = '#8a6b45'; ctx.fillRect(0, 0, w, h);
    grit(ctx, w, h, 1200, 0.3);
    var cx = w / 2, cy = h * 0.5;
    ctx.fillStyle = '#d8b264';
    ctx.beginPath(); ctx.arc(cx, cy, 17, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a6b45'; ctx.lineWidth = 2; ctx.stroke();
    for (var s = -1; s <= 1; s += 2) {
      for (var f = 0; f < 3; f++) {
        ctx.beginPath();
        ctx.moveTo(cx + s * (18 + f * 26), cy - 12 + f * 3);
        ctx.quadraticCurveTo(cx + s * (54 + f * 30), cy - 22 + f * 8, cx + s * (78 + f * 26), cy + 2 + f * 12);
        ctx.quadraticCurveTo(cx + s * (50 + f * 26), cy - 2 + f * 10, cx + s * (18 + f * 26), cy + 4 + f * 2);
        ctx.closePath();
        ctx.fillStyle = f === 0 ? '#d8b264' : 'rgba(216,178,100,' + (0.9 - f * 0.2) + ')';
        ctx.fill();
      }
    }
    ctx.fillStyle = 'rgba(58,40,20,.55)'; ctx.fillRect(0, h - 6, w, 6);
  });

  /* ---------- materials ---------- */
  function matFor(rx, ry, color, bumpScale) {
    var m = stoneMap.clone(); m.needsUpdate = true; m.wrapS = m.wrapT = THREE.RepeatWrapping; m.repeat.set(rx, ry);
    var b = stoneBump.clone(); b.needsUpdate = true; b.wrapS = b.wrapT = THREE.RepeatWrapping; b.repeat.set(rx, ry);
    return new THREE.MeshStandardMaterial({ map: m, bumpMap: b, bumpScale: bumpScale,
      roughness: 0.9, metalness: 0, color: color });
  }
  var stoneMat = matFor(11, 1.4, 0xe2d0ae, 1.8);
  var columnMat = matFor(3, 3, 0xe8d6b4, 0.7);
  var sandMat = new THREE.MeshStandardMaterial({ map: sandMap, color: 0xd8c19b, roughness: 1, metalness: 0 });
  var goldMat = new THREE.MeshStandardMaterial({
    color: 0xC9A24B, roughness: 0.36, metalness: 0.72, emissive: 0x3a2506, emissiveIntensity: 0.8
  });

  var braziers = [];
  var HALF = 5.6, WALL_H = 8.0, PITCH = 6.4, BAYS = 9;

  /* ---------- floor ---------- */
  var floor = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2 + 2, 150, 1, 1), sandMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -50);
  scene.add(floor);

  /* ---------- walls, niches, columns, architrave ---------- */
  for (var side = -1; side <= 1; side += 2) {
    var wall = new THREE.Mesh(new THREE.PlaneGeometry(150, WALL_H), stoneMat);
    wall.rotation.y = side * Math.PI / 2;
    wall.position.set(side * HALF, WALL_H / 2, -50);
    scene.add(wall);

    var ceil = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2 + 2, 150),
      new THREE.MeshStandardMaterial({ color: 0x3a2c1b, roughness: 1 }));
    ceil.rotation.set(Math.PI / 2, 0, 0);
    ceil.position.set(0, WALL_H, -50);
    scene.add(ceil);

    for (var b = 0; b < BAYS; b++) {
      var z = -1.5 - b * PITCH;

      /* niche: a protruding frame around a deeper back, with a piece inside */
      var frame = new THREE.Group();
      var jambGeo = new THREE.BoxGeometry(0.5, 3.1, 0.26);
      [-1, 1].forEach(function (k) {
        var j = new THREE.Mesh(jambGeo, columnMat);
        j.position.set(-side * 0.24, 2.95, k * 0.95);
        frame.add(j);
      });
      var lintel = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.3, 2.16), columnMat);
      lintel.position.set(-side * 0.24, 4.6, 0);
      frame.add(lintel);
      var sill = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.22, 2.16), columnMat);
      sill.position.set(-side * 0.24, 1.4, 0);
      frame.add(sill);

      var back = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.9), matFor(1.4, 2, 0x8a6f4c, 0.8));
      back.position.set(-side * 0.02, 3.0, 0);
      back.rotation.y = -side * Math.PI / 2;
      frame.add(back);

      if (b < 6) {
        var piece = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.5, 1.12), goldMat);
        piece.position.set(-side * 0.16, 2.95, 0);
        piece.rotation.y = -side * 0.34;   /* turned a little toward the corridor */
        frame.add(piece);
        var nl = new THREE.PointLight(0xffcf95, 0.85, 3.4, 2);
        nl.position.set(-side * 0.62, 4.1, 0);
        frame.add(nl);
      }
      frame.position.set(side * HALF, 0, z);
      scene.add(frame);

      /* the column between this bay and the next */
      var col = papyrusColumn();
      col.position.set(side * (HALF - 1.05), 0, z - PITCH / 2);
      scene.add(col);
    }

    /* architrave with the kheker frieze running above the columns */
    var arch = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.25, 150), matFor(40, 1, 0xf2e2c2, 1.3));
    arch.position.set(side * (HALF - 1.05), WALL_H - 0.62, -50);
    scene.add(arch);
  }

  /* a papyrus-bundle column: lathe profile, fluting, open capital, abacus */
  function papyrusColumn() {
    var g = new THREE.Group();
    var pts = [];
    pts.push(new THREE.Vector2(0.001, 0));
    pts.push(new THREE.Vector2(0.74, 0));
    pts.push(new THREE.Vector2(0.70, 0.28));
    pts.push(new THREE.Vector2(0.58, 0.5));
    for (var y = 0.6; y < 4.9; y += 0.6) {
      var t = (y - 0.6) / 4.3;
      pts.push(new THREE.Vector2(0.58 - t * 0.06, y));
    }
    /* open papyrus capital: flares out, then a lip */
    for (var c = 0; c <= 14; c++) {
      var u = c / 14;
      /* bell that swells, then closes in again under the abacus */
      var r = 0.52 + Math.sin(u * Math.PI * 0.62) * 0.72 - Math.pow(u, 3.4) * 0.22;
      pts.push(new THREE.Vector2(r, 4.9 + u * 1.42));
    }
    pts.push(new THREE.Vector2(1.06, 6.36));
    pts.push(new THREE.Vector2(1.12, 6.46));
    pts.push(new THREE.Vector2(1.05, 6.55));
    var lathe = new THREE.Mesh(new THREE.LatheGeometry(pts, 26), columnMat);
    g.add(lathe);

    var abacus = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.32, 1.75), matFor(1.5, 1.5, 0xe6d2ae, 0.9));
    abacus.position.y = 6.66;
    g.add(abacus);

    var base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.3, 24), columnMat);
    base.position.y = 0.15;
    g.add(base);
    return g;
  }

  /* ---------- the doorway at the end: a real opening onto dunes and sky ---------- */
  var DW = 4.8, DH = 7.0, DZ = -64, WALLW = HALF * 2 + 2;
  var endWallMat = matFor(9, 2, 0xdcc9a6, 1.3);
  function slab(w, h, d, x, y, z, mat) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    scene.add(m);
    return m;
  }
  slab(WALLW, WALL_H, 1.2, 0, WALL_H / 2, DZ, endWallMat);          /* the wall */
  /* carve the opening by placing the sky in front of the wall, framed by a stone doorcase */
  var sky = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH),
    new THREE.MeshBasicMaterial({ map: skyMap, fog: false }));
  sky.position.set(0, DH / 2, DZ + 0.75);
  scene.add(sky);
  /* doorcase: jambs and lintel standing proud of the wall, hiding the seam */
  slab(0.9, DH + 1.1, 0.9, -DW / 2 - 0.45, (DH + 1.1) / 2, DZ + 0.85, endWallMat);
  slab(0.9, DH + 1.1, 0.9, DW / 2 + 0.45, (DH + 1.1) / 2, DZ + 0.85, endWallMat);
  var lin = slab(DW + 1.8, 1.0, 0.9, 0, DH + 0.5, DZ + 0.85,
    new THREE.MeshStandardMaterial({ map: lintelMap, roughness: 0.9 }));
  lin.material.map.wrapS = THREE.ClampToEdgeWrapping;

  /* dunes outside, in front of the sky */
  function duneShape(x, y, z, sx, sy, sz, col) {
    var d = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 10),
      new THREE.MeshBasicMaterial({ color: col, fog: false }));
    d.scale.set(sx, sy, sz);
    d.position.set(x, y, z);
    scene.add(d);
    return d;
  }
  duneShape(-5, -0.4, DZ + 0.2, 9, 1.7, 3, 0xc39a63);
  duneShape(5.5, -0.5, DZ + 0.1, 8, 1.4, 3, 0xb08a55);
  duneShape(0.6, -0.7, DZ - 0.4, 7, 1.1, 2.6, 0x9c7846);

  /* ---------- light ---------- */
  scene.add(new THREE.AmbientLight(0x4a3a26, 1.15));
  scene.add(new THREE.HemisphereLight(0x33465c, 0x8a6634, 0.95));
  var key = new THREE.DirectionalLight(0xffdca8, 1.7);
  key.position.set(0.4, 5.2, DZ + 2);
  key.target.position.set(0, 1.1, 12);
  scene.add(key); scene.add(key.target);
  var doorGlow = new THREE.PointLight(0xffcf8f, 4.5, 90, 2);
  doorGlow.position.set(0, 3.4, DZ + 1.6);
  scene.add(doorGlow);
  var endWash = new THREE.PointLight(0xffc98c, 4.2, 40, 2);
  endWash.position.set(0, 4.6, DZ + 7);
  scene.add(endWash);
  var rim = new THREE.DirectionalLight(0x7fb0c4, 0.5);
  rim.position.set(2, 3.2, 26);
  rim.target.position.set(0, 1.6, -30);
  scene.add(rim); scene.add(rim.target);
  /* raking light down the left wall so the carving reads */
  var rake = new THREE.DirectionalLight(0xffd9a0, 0.85);
  rake.position.set(-7, 6.4, -6);
  rake.target.position.set(2, 1.6, -34);
  scene.add(rake); scene.add(rake.target);

  /* washes along both walls so the carved stone is not lost in the dark */
  for (var wz = -2; wz > -52; wz -= 8) {
    [-1, 1].forEach(function (sgn) {
      var wl = new THREE.PointLight(0xffc78e, 1.15, 15, 2);
      wl.position.set(sgn * (HALF - 1.4), 4.3, wz);
      scene.add(wl);
    });
  }
  var pool = new THREE.SpotLight(0xffe0b0, 2.6, 44, 0.55, 1, 1.1);
  pool.position.set(0, WALL_H - 0.4, -12);
  pool.target.position.set(0, 0, -16);
  scene.add(pool); scene.add(pool.target);

  [-3.2, -16.4, -29.6].forEach(function (z, i) {
    var bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.18, 0.34, 12),
      new THREE.MeshStandardMaterial({ color: 0x5e401e, roughness: 0.5, metalness: 0.55 }));
    bowl.position.set(i % 2 ? 2.1 : -2.1, 1.0, z);
    scene.add(bowl);
    var flame = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xffb977, transparent: true, opacity: 0.9, fog: false }));
    flame.position.set(bowl.position.x, 1.26, z);
    scene.add(flame);
    var l = new THREE.PointLight(0xff9c4a, 2.0, 12, 2);
    l.position.set(bowl.position.x, 1.45, z);
    l.userData = { flame: flame, seed: i * 2.3 };
    scene.add(l);
    braziers.push(l);
  });

  /* ---------- air ---------- */
  function motes(count, spread, yTop, size, color, opacity, zFrom, zTo) {
    var pos = new Float32Array(count * 3), seed = new Float32Array(count);
    for (var i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = Math.random() * yTop;
      pos[i * 3 + 2] = zFrom - Math.random() * (zFrom - zTo);
      seed[i] = Math.random() * Math.PI * 2;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var m = new THREE.PointsMaterial({ color: color, size: size, transparent: true, opacity: opacity,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    var p = new THREE.Points(geo, m);
    p.userData.seed = seed;
    scene.add(p);
    return p;
  }
  var dust = motes(1100, 11, WALL_H - 0.4, 0.035, 0xffe6bd, 0.5, 18, -62);
  var sand = motes(320, 12, 1.6, 0.08, 0xe8c48f, 0.42, 18, -60);

  /* ---------- frame ---------- */
  function resize() {
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  var mx = 0, my = 0, tmx = 0, tmy = 0;
  window.addEventListener('pointermove', function (e) {
    tmx = (e.clientX / window.innerWidth - 0.5) * 2;
    tmy = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  var clock = new THREE.Clock(), frames = 0, acc = 0, dropped = false;
  function tick() {
    requestAnimationFrame(tick);
    var dt = Math.min(clock.getDelta(), 0.05);
    var t = clock.elapsedTime;
    var t0 = performance.now();

    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
    if (!reduce) {
      camera.position.x = basePos.x + mx * 0.5 + Math.sin(t * 0.16) * 0.05;
      camera.position.y = basePos.y - my * 0.18 + Math.sin(t * 0.29) * 0.02;
      camera.position.z = basePos.z + Math.sin(t * 0.08) * 0.3;
      camera.lookAt(baseLook.x + mx * 0.8, baseLook.y - my * 0.45, baseLook.z);

      var p = dust.geometry.attributes.position, s = dust.userData.seed;
      for (var i = 0; i < p.count; i++) {
        var y = p.getY(i) + dt * 0.05;
        if (y > WALL_H) y = 0.05;
        p.setY(i, y);
        p.setX(i, p.getX(i) + Math.sin(t * 0.45 + s[i]) * dt * 0.04);
      }
      p.needsUpdate = true;

      var q = sand.geometry.attributes.position, s2 = sand.userData.seed;
      for (var j = 0; j < q.count; j++) {
        var z2 = q.getZ(j) + dt * (0.8 + (j % 5) * 0.22);
        if (z2 > 18) z2 = -58;
        q.setZ(j, z2);
        q.setY(j, 0.12 + Math.abs(Math.sin(t * 0.7 + s2[j])) * 0.85);
      }
      q.needsUpdate = true;

      braziers.forEach(function (l) {
        l.intensity = 1.75 + Math.sin(t * 7.1 + l.userData.seed) * 0.2 + Math.sin(t * 2.9 + l.userData.seed) * 0.12;
        l.userData.flame.scale.setScalar(0.9 + Math.sin(t * 8.5 + l.userData.seed) * 0.12);
      });
      doorGlow.intensity = 4.3 + Math.sin(t * 0.9) * 0.35;
    }
    renderer.render(scene, camera);

    acc += performance.now() - t0; frames++;
    if (!dropped && frames === 40) {
      if (acc / frames > 26) { renderer.setPixelRatio(1); dropped = true; }
      frames = 0; acc = 0;
    }
  }
  tick();
  window.__nf = { scene: scene, camera: camera, renderer: renderer };
})();
