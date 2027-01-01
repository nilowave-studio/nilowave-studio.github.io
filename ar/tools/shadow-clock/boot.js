/* Boot the clock only when the browser can make a WebGL context.
   The page runs under a strict CSP (script-src 'self'), so this has to be a real file, not an
   inline block: an inline loader is silently blocked and then nothing loads at all.
   With WebGL: clock.js runs exactly as before. Without it: a still plate of the same court,
   and the readouts the page fills itself keep working. */
(function () {
  var canvas = document.getElementById('gl');
  var gl = null;
  try { var probe = document.createElement('canvas'); gl = probe.getContext('webgl2') || probe.getContext('webgl'); }
  catch (e) { gl = null; }
  if (gl) { import('./clock.js?v=4'); return; }
  console.warn('shadow-clock: no WebGL context, showing the static plate');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;
  var w = canvas.clientWidth || window.innerWidth || 390;
  var h = canvas.clientHeight || window.innerHeight || 844;
  canvas.width = w; canvas.height = h;
  var sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#101a30'); sky.addColorStop(0.62, '#22334c'); sky.addColorStop(1, '#6b5a3a');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  var sun = ctx.createRadialGradient(w * 0.72, h * 0.26, 4, w * 0.72, h * 0.26, Math.max(w, h) * 0.32);
  sun.addColorStop(0, 'rgba(232,200,118,.95)'); sun.addColorStop(1, 'rgba(232,200,118,0)');
  ctx.fillStyle = sun; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#2a2418'; ctx.fillRect(w * 0.30, h * 0.30, w * 0.045, h * 0.46);
  ctx.fillStyle = '#0d1626'; ctx.fillRect(0, h * 0.76, w, h * 0.24);
  ctx.strokeStyle = 'rgba(201,162,75,.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(w * 0.345, h * 0.76); ctx.lineTo(w * 0.80, h * 0.90); ctx.stroke();
})();
