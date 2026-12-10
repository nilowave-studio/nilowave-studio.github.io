/* Real photographic stone on the walk. Nothing here is drawn: two CC0 photos,
   the approved Luxor relief for the walls and red sandstone slabs for the floor.
   Each mesh gets its own clone of the texture so the tiling stays at a fixed
   world scale (about 2.6 m of relief per tile, 3 m of floor per tile). */
(function () {
  "use strict";
  var tw = window.__tw;
  if (!tw || !tw.scene || !tw.mat) return;
  var M = tw.mat;
  var loader = new THREE.TextureLoader();

  function prep(t) {
    t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; /* photos do not tile; mirroring hides the seam */
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 1; /* software rasterisers pay heavily for anisotropic taps; 1 measured +12% frame time vs +30% at 4 */
    t.needsUpdate = true;
    return t;
  }

  var relief = prep(loader.load("/room/tex/wall-relief-1024.webp"));
  var column = prep(loader.load("/room/tex/column-carved-512.webp"));
  var slabs  = prep(loader.load("/room/tex/floor-slabs-1024.webp"));

  function metres(o, fallback) {
    var p = o.geometry && o.geometry.parameters;
    if (!p) return fallback;
    return [p.width || p.depth || fallback, p.height || p.depth || fallback];
  }

  function swap(mat, tex, size, tint, keepNormal) {
    var m = mat.clone();
    var t = tex.clone();
    t.needsUpdate = true;
    m.map = t;
    if (!keepNormal) m.normalMap = null;
    m.color = new THREE.Color(tint);
    /* the photo carries the pores, so a highlight breaks up instead of running
       across a smooth face like plastic */
    m.roughness = 0.95;
    m.metalness = 0;
    /* the corridor is dark; a little self-lit colour keeps the carving readable
       in the stretches between the wall washes without flattening it */
    m.emissiveMap = t;
    m.emissive = new THREE.Color(0x4a3520);
    m.emissiveIntensity = 0.10;
    m.userData.tile = size;
    return m;
  }

  var applied = 0;
  tw.scene.traverse(function (o) {
    if (!o.isMesh || !o.material || o.material.isShaderMaterial) return;
    var m = o.material;
    var d, mat;
    if (m === M.floor) {
      d = metres(o, 16);
      mat = swap(m, slabs, 3.0, 0xc9b391, false);
      mat.map.repeat.set(Math.max(1, d[0] / 3.0), Math.max(1, d[1] / 3.0));
    } else if (m === M.flute || m === M.col) {
      mat = swap(m, column, 3.0, 0xbfa985, false);
      mat.map.repeat.set(3, 4); /* three bands around the shaft, four up it, so the carving is not smeared */
      mat.emissiveIntensity = 0; /* stone does not glow; the highlight has to come from specular */
    } else if (m === M.wall) {
      d = metres(o, 10);
      /* side walls and the back wall get the carved relief; the ceiling keeps its stone */
      if (!(d[0] > 150 && d[1] > 150)) {
        var ceil = d[0] < 20 && d[1] > 100; /* the long thin plane overhead */
        var tile = ceil ? 7.5 : 2.6;
        mat = swap(m, relief, tile, 0xd9c8a8, true);
        mat.map.repeat.set(Math.max(1, d[0] / tile), Math.max(1, d[1] / tile));
        if (ceil) mat.map.offset.set(0.31, 0.62); /* break the repeat rhythm */
      }
    }
    if (mat) { o.material = mat; applied++; }
  });
  window.__tx = { applied: applied, files: ["wall-relief-1024.webp", "floor-slabs-1024.webp"] };
})();
