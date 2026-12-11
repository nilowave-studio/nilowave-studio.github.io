/* Minimal QR encoder: byte mode, error correction level M, versions 1-15. */
(function (root) {
  'use strict';
  var EC = {
    1: [10, 1, 16, 0, 0], 2: [16, 1, 28, 0, 0], 3: [26, 1, 44, 0, 0], 4: [18, 2, 32, 0, 0], 5: [24, 2, 43, 0, 0],
    6: [16, 4, 27, 0, 0], 7: [18, 4, 31, 0, 0], 8: [22, 2, 38, 2, 39], 9: [22, 3, 36, 2, 37], 10: [26, 4, 43, 1, 44],
    11: [30, 1, 50, 4, 51], 12: [22, 6, 36, 2, 37], 13: [22, 8, 37, 1, 38], 14: [24, 4, 40, 5, 41], 15: [24, 5, 41, 5, 42]
  };
  var ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50], 11: [6, 30, 54], 12: [6, 32, 58], 13: [6, 34, 62], 14: [6, 26, 46, 66], 15: [6, 26, 48, 70] };
  var EXP = new Array(512), LOG = new Array(256);
  (function () { var x = 1; for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; } for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255]; })();
  function mul(a, b) { return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]]; }
  function genPoly(n) {
    var p = [1];
    for (var i = 0; i < n; i++) {
      var q = p.concat([0]);
      for (var j = 0; j < p.length; j++) q[j + 1] ^= mul(p[j], EXP[i]);
      p = q;
    }
    return p;
  }
  function rs(data, ecLen) {
    var g = genPoly(ecLen), res = data.concat(new Array(ecLen).fill(0));
    for (var i = 0; i < data.length; i++) {
      var c = res[i]; if (c === 0) continue;
      for (var j = 0; j < g.length; j++) res[i + j] ^= mul(g[j], c);
    }
    return res.slice(data.length);
  }
  function utf8(str) {
    var out = [], s = encodeURIComponent(str);
    for (var i = 0; i < s.length; i++) {
      if (s[i] === '%') { out.push(parseInt(s.substr(i + 1, 2), 16)); i += 2; }
      else out.push(s.charCodeAt(i));
    }
    return out;
  }
  function encode(text) {
    var bytes = utf8(text), ver = 0, i;
    for (i = 1; i <= 15; i++) {
      var dataCw = EC[i][1] * EC[i][2] + EC[i][3] * EC[i][4];
      var need = 4 + (i < 10 ? 8 : 16) + bytes.length * 8;
      if (need <= dataCw * 8) { ver = i; break; }
    }
    if (!ver) return null;
    var totalData = EC[ver][1] * EC[ver][2] + EC[ver][3] * EC[ver][4];
    var bits = [];
    var push = function (v, n) { for (var b = n - 1; b >= 0; b--) bits.push((v >> b) & 1); };
    push(4, 4); push(bytes.length, ver < 10 ? 8 : 16);
    bytes.forEach(function (b) { push(b, 8); });
    var pad = totalData * 8 - bits.length;
    var t4 = Math.min(4, pad); push(0, t4); pad -= t4;
    while (pad > 0) { push(0xEC, 8); pad -= 8; if (pad > 0) { push(0x11, 8); pad -= 8; } }
    var dcw = [];
    for (var k = 0; k < bits.length; k += 8) { var v = 0; for (var m = 0; m < 8; m++) v = (v << 1) | bits[k + m]; dcw.push(v); }
    var ecLen = EC[ver][0], b1 = EC[ver][1], d1 = EC[ver][2], b2 = EC[ver][3], d2 = EC[ver][4];
    var blocks = [], p = 0;
    for (i = 0; i < b1; i++) { blocks.push(dcw.slice(p, p + d1)); p += d1; }
    for (i = 0; i < b2; i++) { blocks.push(dcw.slice(p, p + d2)); p += d2; }
    var ecs = blocks.map(function (b) { return rs(b, ecLen); });
    var out = [], maxD = Math.max(d1, d2);
    for (i = 0; i < maxD; i++) blocks.forEach(function (b) { if (i < b.length) out.push(b[i]); });
    for (i = 0; i < ecLen; i++) ecs.forEach(function (b) { out.push(b[i]); });
    return { ver: ver, cw: out, size: ver * 4 + 17 };
  }
  function buildMatrix(ver, size) {
    var M = [], R = [], r, c, i;
    for (r = 0; r < size; r++) { M.push(new Array(size).fill(null)); R.push(new Array(size).fill(0)); }
    function set(rr, cc, v) { if (rr >= 0 && rr < size && cc >= 0 && cc < size) { M[rr][cc] = v; R[rr][cc] = 1; } }
    [[0, 0], [0, size - 7], [size - 7, 0]].forEach(function (o) {
      for (r = -1; r <= 7; r++) for (c = -1; c <= 7; c++) {
        var rr = o[0] + r, cc = o[1] + c;
        if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
        var inRing = (r >= 0 && r <= 6 && (c === 0 || c === 6)) || (c >= 0 && c <= 6 && (r === 0 || r === 6));
        var inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        set(rr, cc, (inRing || inCore) ? 1 : 0);
      }
    });
    for (r = 8; r < size - 8; r++) { set(r, 6, r % 2 === 0 ? 1 : 0); set(6, r, r % 2 === 0 ? 1 : 0); }
    var A = ALIGN[ver];
    A.forEach(function (ar) {
      A.forEach(function (ac) {
        if ((ar === 6 && ac === 6) || (ar === 6 && ac === size - 7) || (ar === size - 7 && ac === 6)) return;
        for (var rr = -2; rr <= 2; rr++) for (var cc = -2; cc <= 2; cc++) {
          var ring = Math.max(Math.abs(rr), Math.abs(cc));
          set(ar + rr, ac + cc, ring === 1 ? 0 : 1);
        }
      });
    });
    for (i = 0; i < 9; i++) { if (M[8][i] === null) set(8, i, 0); if (M[i][8] === null) set(i, 8, 0); }
    for (i = 0; i < 8; i++) { if (M[8][size - 1 - i] === null) set(8, size - 1 - i, 0); if (M[size - 1 - i][8] === null) set(size - 1 - i, 8, 0); }
    set(size - 8, 8, 1);
    if (ver >= 7) {
      var rem = ver;
      for (i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1F25);
      var vb = (ver << 12) | rem;
      for (i = 0; i < 18; i++) {
        var bit = (vb >> i) & 1, a = Math.floor(i / 3), b = i % 3;
        set(size - 11 + b, a, bit); set(a, size - 11 + b, bit);
      }
    }
    return { M: M, R: R };
  }
  function placeData(M, size, cw) {
    var bits = [];
    cw.forEach(function (b) { for (var i = 7; i >= 0; i--) bits.push((b >> i) & 1); });
    var idx = 0, up = true;
    for (var col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (var k = 0; k < size; k++) {
        var row = up ? size - 1 - k : k;
        for (var d = 0; d < 2; d++) {
          var cc = col - d;
          if (M[row][cc] !== null) continue;
          M[row][cc] = idx < bits.length ? bits[idx] : 0; idx++;
        }
      }
      up = !up;
    }
    return M;
  }
  function maskFn(m, r, c) {
    switch (m) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  }
  function isData(r, c, size) {
    if (r === 6 || c === 6) return false;
    if (r < 9 && c < 9) return false;
    if (r < 9 && c >= size - 8) return false;
    if (r >= size - 8 && c < 9) return false;
    return true;
  }
  function formatBits(mask) {
    var data = (0 << 3) | mask, rem = data;
    for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
    return ((data << 10) | rem) ^ 0x5412;
  }
  function drawFormat(M, size, mask) {
    var fb = formatBits(mask), i;
    var bit = function (k) { return (fb >> k) & 1; };
    for (i = 0; i <= 5; i++) M[8][i] = bit(14 - i);
    M[8][7] = bit(8); M[8][8] = bit(7); M[7][8] = bit(6);
    for (i = 9; i <= 14; i++) M[14 - i][8] = bit(14 - i);
    for (i = 0; i <= 6; i++) M[size - 1 - i][8] = bit(14 - i);
    for (i = 7; i <= 14; i++) M[8][size - 15 + i] = bit(14 - i);
    M[size - 8][8] = 1;
    return M;
  }
  function penalty(M, size) {
    var p = 0, r, c, i, run, dark = 0;
    for (r = 0; r < size; r++) {
      run = 1;
      for (c = 1; c < size; c++) { if (M[r][c] === M[r][c - 1]) { run++; if (run === 5) p += 3; else if (run > 5) p += 1; } else run = 1; }
    }
    for (c = 0; c < size; c++) {
      run = 1;
      for (r = 1; r < size; r++) { if (M[r][c] === M[r - 1][c]) { run++; if (run === 5) p += 3; else if (run > 5) p += 1; } else run = 1; }
    }
    for (r = 0; r < size - 1; r++) for (c = 0; c < size - 1; c++) {
      var v = M[r][c];
      if (v === M[r][c + 1] && v === M[r + 1][c] && v === M[r + 1][c + 1]) p += 3;
    }
    var pat = [1, 0, 1, 1, 1, 0, 1];
    var seq = function (arr) {
      for (var k = 0; k + 6 < arr.length; k++) {
        var ok = true;
        for (var j = 0; j < 7; j++) if (arr[k + j] !== pat[j]) { ok = false; break; }
        if (!ok) continue;
        var before = arr.slice(Math.max(0, k - 4), k), after = arr.slice(k + 7, k + 11);
        if (before.length === 4 && before.every(function (x) { return x === 0; })) p += 40;
        else if (after.length === 4 && after.every(function (x) { return x === 0; })) p += 40;
      }
    };
    for (r = 0; r < size; r++) seq(M[r]);
    for (c = 0; c < size; c++) { var col = []; for (r = 0; r < size; r++) col.push(M[r][c]); seq(col); }
    for (r = 0; r < size; r++) for (c = 0; c < size; c++) if (M[r][c] === 1) dark++;
    p += Math.floor(Math.abs(dark * 100 / (size * size) - 50) / 5) * 10;
    return p;
  }
  function make(text) {
    var e = encode(text); if (!e) return null;
    var best = null, bestP = Infinity;
    for (var m = 0; m < 8; m++) {
      var B = buildMatrix(e.ver, e.size), M = B.M, R = B.R;
      placeData(M, e.size, e.cw);
      for (var r = 0; r < e.size; r++) for (var c = 0; c < e.size; c++) if (!R[r][c] && maskFn(m, r, c)) M[r][c] ^= 1;
      drawFormat(M, e.size, m);
      var p = penalty(M, e.size);
      if (p < bestP) { bestP = p; best = { ver: e.ver, size: e.size, mask: m, m: M }; }
    }
    return best;
  }
  root.NiloQR = { make: make };
})(typeof window !== 'undefined' ? window : global);
