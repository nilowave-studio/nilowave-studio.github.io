/* Nilo sunset scroll for nilowave.pages.dev. As the visitor scrolls, a soft
   sunset gradient warms the page and a gold sun lowers toward the Nile.
   Canvas 2D overlay, no dependencies. rAF only while scrolling.
   Guards: prefers-reduced-motion, weak devices, ?sunset=force to bypass. */
(function () {
  'use strict';
  var force = /[?&]sunset=force/.test(location.search);
  if (!force) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var hc = navigator.hardwareConcurrency || 4, dm = navigator.deviceMemory || 4;
    if (hc <= 2 || dm <= 2) return;
  }
  var canvas = document.getElementById('nilo-sunset');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;
  var DPR = Math.min(window.devicePixelRatio || 1, 1.25);
  var W = 0, H = 0, raf = 0, p = 0, pTarget = 0;

  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    draw();
  }

  function progress() {
    var el = document.scrollingElement || document.documentElement;
    var max = el.scrollHeight - el.clientHeight;
    return max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0;
  }

  function lerp(a, b, t) { return a + (b - a) * t; }
  function mix(c1, c2, t) {
    return [Math.round(lerp(c1[0], c2[0], t)), Math.round(lerp(c1[1], c2[1], t)), Math.round(lerp(c1[2], c2[2], t))];
  }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')'; }

  var NAVY = [11, 18, 32], DUSK = [64, 34, 52], EMBER = [201, 118, 59], GOLD = [201, 162, 75];

  function draw() {
    raf = 0;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (p <= 0.001) return;
    // sky tint: transparent navy -> dusk -> ember horizon as you scroll
    var warm = Math.min(1, p * 1.15);
    var top = mix(NAVY, DUSK, warm);
    var bot = mix(DUSK, EMBER, Math.max(0, (p - 0.35) / 0.65));
    var aTop = 0.10 * warm, aBot = 0.22 * warm;
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, rgba(top, aTop));
    g.addColorStop(0.62, rgba(top, aTop * 0.7));
    g.addColorStop(1, rgba(bot, aBot));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // sun: sinks from upper sky toward the Nile (bottom of viewport)
    var sunX = W * 0.72;
    var sunY = lerp(H * 0.16, H * 0.94, Math.pow(p, 1.12));
    var sunR = Math.min(W, H) * lerp(0.075, 0.105, p);
    var glow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR * 3.4);
    var glowA = lerp(0.16, 0.34, p);
    glow.addColorStop(0, rgba(GOLD, glowA));
    glow.addColorStop(0.45, rgba(mix(GOLD, EMBER, 0.5), glowA * 0.5));
    glow.addColorStop(1, rgba(EMBER, 0));
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(sunX, sunY, sunR * 3.4, 0, Math.PI * 2); ctx.fill();
    var disc = ctx.createRadialGradient(sunX, sunY - sunR * 0.25, sunR * 0.1, sunX, sunY, sunR);
    disc.addColorStop(0, rgba([240, 214, 150], 0.60));
    disc.addColorStop(1, rgba(mix(GOLD, EMBER, p), 0.52));
    ctx.fillStyle = disc;
    ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2); ctx.fill();
    // Nile shimmer: a thin gold band at the horizon under the sun, late in the scroll
    if (p > 0.55) {
      var nileA = (p - 0.55) / 0.45 * 0.20;
      var ny = H * 0.94;
      var band = ctx.createLinearGradient(0, ny - 8, 0, ny + 26);
      band.addColorStop(0, rgba(GOLD, 0));
      band.addColorStop(0.4, rgba(GOLD, nileA));
      band.addColorStop(1, rgba(GOLD, 0));
      ctx.fillStyle = band;
      ctx.fillRect(0, ny - 8, W, 34);
    }
  }

  function onScroll() {
    pTarget = progress();
    if (!raf) raf = requestAnimationFrame(function () { p = pTarget; draw(); });
  }
  addEventListener('scroll', onScroll, {passive: true});
  addEventListener('resize', resize, {passive: true});
  resize();
})();
