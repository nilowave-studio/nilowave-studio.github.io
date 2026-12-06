/* Nilowave - catalog card previews (item 5). One shared file; every scene is SVG + CSS. */
(function () {
  var G = '#C9A24B', N = '#3F7D8C', M = '#93A1B8', INK = '#0F1830';
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { return function () { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }; }
  function frame(inner) {
    return '<rect x="26" y="38" width="148" height="124" rx="10" fill="#101a32"/>' +
      '<path d="M26 58h148" stroke="' + G + '" stroke-opacity=".22"/>' +
      '<circle cx="38" cy="48" r="2.6" fill="' + G + '"/><circle cx="47" cy="48" r="2.6" fill="' + G + '" fill-opacity=".5"/><circle cx="56" cy="48" r="2.6" fill="' + G + '" fill-opacity=".28"/>' + inner;
  }
  function bar(x, y, w, d, cls) {
    return '<rect class="' + (cls || 'a-row') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="6" rx="3" fill="' + M + '" fill-opacity=".5" style="animation-delay:' + d + 's"/>';
  }
  var SCENES = {
    sheet: function (r) {
      var acc = r() < 0.5 ? G : N;
      var n = 4 + (r() < 0.45 ? 1 : 0);
      var rows = '', ys = [70, 82, 94, 106, 118], i;
      for (i = 0; i < n; i++) rows += bar(38, ys[i], 66 + Math.floor(r() * 58), 0.05 + i * 0.06);
      var pts = '', x = 40, y = 150, k;
      for (k = 0; k < 5; k++) { x += 22; y -= Math.floor(r() * 16) - 6; if (y < 126) y = 126; if (y > 154) y = 154; pts += ' L' + x + ' ' + y; }
      var last = pts.split(' L')[pts.split(' L').length - 1].split(' ');
      return frame(
        '<rect x="38" y="62" width="124" height="5" rx="2.5" fill="' + acc + '" fill-opacity=".55" class="a-fade" style="animation-delay:.02s"/>' + rows +
        '<rect x="38" y="' + (70 + (r() < 0.5 ? 24 : 12)) + '" width="' + (22 + Math.floor(r() * 22)) + '" height="6" rx="3" fill="' + acc + '" fill-opacity=".7" class="a-fade" style="animation-delay:.3s"/>' +
        '<path class="a-draw" d="M40 150' + pts + '" fill="none" stroke="' + acc + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:.35s"/>' +
        '<circle class="a-dot" cx="' + last[0] + '" cy="' + last[1] + '" r="3.4" fill="' + acc + '" style="animation-delay:.5s"/>'
      );
    },
    skills: function (r) {
      var card = function (x, rot, d, extra) {
        return '<g transform="translate(' + x + ',50) rotate(' + rot + ' 36 44)"><g class="a-pop" style="animation-delay:' + d + 's">' +
          '<rect width="72" height="88" rx="9" fill="' + INK + '" stroke="' + G + '" stroke-opacity=".5"/>' + (extra || '') + '</g></g>';
      };
      var lines = '<rect x="10" y="14" width="30" height="5" rx="2.5" fill="' + G + '" fill-opacity=".75"/>' +
        '<rect x="10" y="26" width="52" height="4" rx="2" fill="' + M + '" fill-opacity=".45"/>' +
        '<rect x="10" y="35" width="44" height="4" rx="2" fill="' + M + '" fill-opacity=".35"/>' +
        '<rect x="10" y="44" width="50" height="4" rx="2" fill="' + M + '" fill-opacity=".25"/>' +
        '<circle cx="56" cy="72" r="9" fill="' + G + '" fill-opacity=".16" stroke="' + G + '" stroke-opacity=".8"/>' +
        '<path d="M52 72l3 3 5-6" fill="none" stroke="' + G + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
      var a1 = -8 - Math.floor(r() * 7), a3 = 8 + Math.floor(r() * 7);
      return card(44, a1, 0.02) + card(64, 0, 0.1, lines) + card(84, a3, 0.18);
    },
    slides: function () {
      var slide = function (x, t, d) {
        return '<g class="a-deck" style="animation-delay:' + d + 's"><g transform="translate(' + x + ',64)">' +
          '<rect width="132" height="92" rx="7" fill="' + INK + '" stroke="' + G + '" stroke-opacity=".45"/>' +
          '<rect x="10" y="10" width="48" height="6" rx="3" fill="' + G + '" fill-opacity=".8"/>' +
          '<rect x="10" y="24" width="76" height="4" rx="2" fill="' + M + '" fill-opacity=".45"/>' +
          '<rect x="10" y="33" width="64" height="4" rx="2" fill="' + M + '" fill-opacity=".35"/>' +
          '<rect x="10" y="52" width="18" height="26" rx="3" fill="' + G + '" fill-opacity=".55"/>' +
          '<rect x="33" y="60" width="18" height="18" rx="3" fill="' + G + '" fill-opacity=".4"/>' +
          '<rect x="56" y="46" width="18" height="32" rx="3" fill="' + N + '" fill-opacity=".6"/>' +
          '<rect x="79" y="66" width="18" height="12" rx="3" fill="' + M + '" fill-opacity=".4"/>' +
          (t ? '<rect x="10" y="84" width="24" height="3" rx="1.5" fill="' + G + '" fill-opacity=".7"/>' : '') +
          '</g></g>';
      };
      return '<defs><clipPath id="pvc1"><rect x="30" y="60" width="140" height="98" rx="6"/></clipPath></defs>' +
        '<rect x="26" y="38" width="148" height="124" rx="10" fill="' + INK + '" stroke="' + G + '" stroke-opacity=".38"/>' +
        '<circle cx="38" cy="48" r="2.6" fill="' + G + '"/><circle cx="47" cy="48" r="2.6" fill="' + G + '" fill-opacity=".5"/><circle cx="56" cy="48" r="2.6" fill="' + G + '" fill-opacity=".28"/>' +
        '<g clip-path="url(#pvc1)">' + slide(30, 1, 0) + slide(170, 0, 0.03) + '</g>';
    },
    code: function (r) {
      var acc = r() < 0.5 ? G : N;
      var lines = [[40, 24 + Math.floor(r() * 22), 0], [46, 30 + Math.floor(r() * 34), 1], [46, 26 + Math.floor(r() * 24), 2], [52, 34 + Math.floor(r() * 34), 3], [52, 28 + Math.floor(r() * 26), 4], [40, 20 + Math.floor(r() * 24), 5]];
      var s = '';
      for (var i = 0; i < lines.length; i++) {
        s += '<rect class="a-row" x="' + lines[i][0] + '" y="' + (72 + i * 11) + '" width="' + lines[i][1] + '" height="4" rx="2" fill="' + (i === 1 || i === 3 ? acc : M) + '" fill-opacity="' + (i === 1 || i === 3 ? '.65' : '.4') + '" style="animation-delay:' + (0.04 * i) + 's"/>';
      }
      return frame(s +
        '<rect class="a-fade" x="118" y="120" width="34" height="14" rx="7" fill="' + G + '" fill-opacity=".16" stroke="' + G + '" stroke-opacity=".6" style="animation-delay:.32s"/>' +
        '<rect class="a-blink" x="126" y="126" width="18" height="3" rx="1.5" fill="' + G + '" style="animation-delay:.3s"/>');
    },
    plan: function () {
      return frame(
        '<g stroke="' + G + '" fill="none" stroke-linecap="round">' +
        '<rect class="a-draw" x="48" y="66" width="104" height="76" rx="3" stroke-width="1.6" stroke-opacity=".9" style="animation-delay:.02s"/>' +
        '<path class="a-draw" d="M48 106h44M92 66v40" stroke-width="1.2" stroke-opacity=".55" style="animation-delay:.3s"/>' +
        '<path class="a-draw" d="M100 106h52M100 106v36" stroke-width="1.2" stroke-opacity=".55" style="animation-delay:.4s"/>' +
        '</g>' +
        '<path class="a-fade" d="M48 152h104M48 149v6M152 149v6" stroke="' + N + '" stroke-width="1.2" stroke-opacity=".85" style="animation-delay:.5s"/>' +
        '<text class="a-txt" x="100" y="147" text-anchor="middle" fill="' + N + '" font-family="Inter,sans-serif" font-size="8" font-weight="600" style="animation-delay:.55s">4.20 m</text>' +
        '<circle class="a-dot" cx="92" cy="106" r="3" fill="' + G + '" style="animation-delay:.62s"/>');
    },
    video: function () {
      var clips = [[38, 0], [82, 0.08], [126, 0.16]], s = '';
      for (var i = 0; i < clips.length; i++) {
        s += '<rect class="a-pop" x="' + clips[i][0] + '" y="74" width="40" height="22" rx="4" fill="' + (i === 1 ? G : N) + '" fill-opacity="' + (i === 1 ? '.55' : '.45') + '" stroke="' + (i === 1 ? G : N) + '" stroke-opacity=".8" style="animation-delay:' + clips[i][1] + 's"/>';
      }
      var w = '';
      for (var j = 0; j < 12; j++) {
        var h = 4 + ((j * 7) % 14);
        w += '<rect class="a-bar" x="' + (40 + j * 10) + '" y="' + (140 - h) + '" width="5" height="' + h + '" rx="2" fill="' + M + '" fill-opacity=".55" style="animation-delay:' + (0.05 * j) + 's;transform-origin:center bottom"/>';
      }
      return frame(s + '<path d="M38 104h128" stroke="' + M + '" stroke-opacity=".3"/>' +
        '<g class="a-sweep" style="animation-delay:.2s"><path d="M42 68v84" stroke="' + G + '" stroke-width="1.6" stroke-opacity=".9"/><circle cx="42" cy="68" r="3" fill="' + G + '"/></g>' + w);
    },
    social: function () {
      var tile = function (x, y, d) {
        return '<g class="a-pop" style="animation-delay:' + d + 's"><rect x="' + x + '" y="' + y + '" width="56" height="46" rx="6" fill="' + INK + '" stroke="' + G + '" stroke-opacity=".45"/>' +
          '<rect x="' + (x + 7) + '" y="' + (y + 8) + '" width="26" height="4" rx="2" fill="' + G + '" fill-opacity=".7"/>' +
          '<rect x="' + (x + 7) + '" y="' + (y + 17) + '" width="40" height="3" rx="1.5" fill="' + M + '" fill-opacity=".4"/>' +
          '<rect x="' + (x + 7) + '" y="' + (y + 24) + '" width="34" height="3" rx="1.5" fill="' + M + '" fill-opacity=".3"/>' +
          '<path d="M' + (x + 9) + ' ' + (y + 38) + 'c0-3 2-5 5-5s5 2 5 5c0 3-5 6-5 6s-5-3-5-6z" fill="' + G + '" fill-opacity=".75"/>' +
          '<rect x="' + (x + 24) + '" y="' + (y + 36) + '" width="14" height="3" rx="1.5" fill="' + M + '" fill-opacity=".45"/></g>';
      };
      return frame(tile(40, 64, 0.02) + tile(102, 64, 0.12) + tile(40, 116, 0.22) + tile(102, 116, 0.32));
    },
    pages: function (r) {
      var lines = '', ys = [78, 88, 98, 108];
      for (var i = 0; i < 4; i++) lines += '<rect class="a-row" x="42" y="' + ys[i] + '" width="' + (44 + Math.floor(r() * 22) - i * 4) + '" height="4" rx="2" fill="' + M + '" fill-opacity=".45" style="animation-delay:' + (0.08 * i) + 's"/>';
      return frame(
        '<path d="M100 64v76" stroke="' + G + '" stroke-opacity=".45"/>' +
        '<rect class="a-fade" x="34" y="64" width="66" height="76" rx="4" fill="#111c34" stroke="' + G + '" stroke-opacity=".3" style="animation-delay:.02s"/>' +
        '<rect class="a-fade" x="100" y="64" width="66" height="76" rx="4" fill="#111c34" stroke="' + G + '" stroke-opacity=".3" style="animation-delay:.06s"/>' +
        '<rect class="a-fade" x="42" y="70" width="34" height="5" rx="2.5" fill="' + G + '" fill-opacity=".8" style="animation-delay:.1s"/>' + lines +
        '<g class="a-flip" style="animation-delay:.3s"><path d="M166 64v26l-8-6-8 6V64z" fill="' + G + '" fill-opacity=".85"/></g>' +
        '<rect class="a-fade" x="108" y="76" width="44" height="4" rx="2" fill="' + M + '" fill-opacity=".4" style="animation-delay:.2s"/>' +
        '<rect class="a-fade" x="108" y="86" width="36" height="4" rx="2" fill="' + M + '" fill-opacity=".3" style="animation-delay:.26s"/>' +
        '<rect class="a-fade" x="108" y="96" width="42" height="4" rx="2" fill="' + M + '" fill-opacity=".3" style="animation-delay:.32s"/>');
    },
    motifs: function () {
      return frame(
        '<g fill="none" stroke="' + G + '" stroke-linecap="round">' +
        '<path class="a-draw" d="M100 68c-18 0-30 12-30 26s12 26 30 26 30-12 30-26-12-26-30-26z" stroke-width="1.6" stroke-opacity=".8" style="animation-delay:.02s"/>' +
        '<path class="a-draw" d="M100 76c-12 0-20 8-20 18s8 18 20 18 20-8 20-18-8-18-20-18z" stroke-width="1.3" stroke-opacity=".6" style="animation-delay:.16s"/>' +
        '<path class="a-draw" d="M100 84c-6 0-10 4-10 10s4 10 10 10 10-4 10-10-4-10-10-10z" stroke-width="1.2" stroke-opacity=".45" style="animation-delay:.3s"/>' +
        '<path class="a-draw" d="M100 94v34M86 128h28" stroke-width="1.4" stroke-opacity=".7" style="animation-delay:.42s"/>' +
        '</g>' +
        '<circle class="a-dot" cx="100" cy="94" r="3.2" fill="' + G + '" style="animation-delay:.55s"/>' +
        '<rect class="a-fade" x="40" y="136" width="18" height="18" rx="3" fill="' + N + '" fill-opacity=".35" stroke="' + N + '" stroke-opacity=".6" style="animation-delay:.6s"/>' +
        '<rect class="a-fade" x="142" y="136" width="18" height="18" rx="3" fill="' + N + '" fill-opacity=".35" stroke="' + N + '" stroke-opacity=".6" style="animation-delay:.66s"/>');
    },
    games: function () {
      var t = '';
      for (var r = 0; r < 2; r++) for (var c = 0; c < 2; c++) {
        t += '<rect x="' + (56 + c * 46) + '" y="' + (62 + r * 46) + '" width="40" height="40" rx="6" fill="' + INK + '" stroke="' + G + '" stroke-opacity=".45"/>';
      }
      return frame(t +
        '<g class="a-hop" style="animation-delay:.1s"><circle cx="76" cy="82" r="9" fill="' + G + '" fill-opacity=".9"/><circle cx="76" cy="82" r="14" fill="none" stroke="' + G + '" stroke-opacity=".35"/></g>' +
        '<g class="a-fade" style="animation-delay:.5s"><rect x="102" y="108" width="40" height="40" rx="6" fill="' + N + '" fill-opacity=".28" stroke="' + N + '" stroke-opacity=".7"/></g>');
    }
  };
  var MAP = {
    'claude-skills-kit': 'skills', 'arabic-claude-skills': 'skills', 'architect-toolkit-for-claude': 'skills',
    'architect-bundle': 'plan', 'nilowave-architect-calculator': 'plan',
    'etsy-seller-profit-tracker': 'sheet', 'youtube-creator-income-tracker': 'sheet', 'rideshare-driver-tracker': 'sheet',
    'wedding-budget-planner': 'sheet', 'budget-pricing-kit': 'sheet', 'creator-content-os': 'sheet',
    'freelancer-starter-pack': 'sheet', 'freelance-rate-quote-calculator': 'sheet',
    'freelancer-invoice-payment-tracker': 'sheet', 'global-freelancer-money-tracker': 'sheet',
    'cv-cover-letter-pack': 'pages', 'claude-workbook': 'pages', 'claude-workbook-ar': 'pages',
    'arabic-social-media-kit': 'social', 'nile-motifs': 'motifs', 'games-of-the-pharaohs': 'games',
    'arabic-rtl-starter': 'code', 'arabic-presentation-templates': 'slides',
    'video-editor-asset-pack': 'video', 'video-skills-library-ar': 'skills', 'video-skills-library-en': 'skills',
    'video-skills-library-sample-ar': 'skills', 'video-skills-library-sample-en': 'skills'
  };
  function slug(href) {
    var p = (href || '').split('#')[0].split('?')[0].replace(/\/+$/, '').split('/');
    return p[p.length - 1];
  }
  function build(card) {
    if (card.getAttribute('data-pv-ready')) return;
    var img = card.querySelector('.pimg img');
    if (!img) return;
    var kind = MAP[slug(card.getAttribute('href'))];
    if (!kind || !SCENES[kind]) return;
    var host = card.querySelector('.pimg');
    var span = document.createElement('span');
    span.className = 'pv';
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = '<svg class="pv-svg" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" focusable="false">' + SCENES[kind](rng(hash(slug(card.getAttribute('href'))))) + '</svg>';
    host.appendChild(span);
    card.setAttribute('data-pv-ready', kind);
  }
  function start() {
    if (location.search.indexOf('mode=panel') > -1) document.body.classList.add('pv-panel');
    var cards = [].slice.call(document.querySelectorAll('.pcard'));
    cards.forEach(build);
    if (!('IntersectionObserver' in window)) { cards.forEach(function (c) { c.classList.add('pv-live'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) e.target.classList.add('pv-live');
        else e.target.classList.remove('pv-live');
      });
    }, { threshold: 0.35 });
    cards.forEach(function (c) { if (c.hasAttribute('data-pv-ready')) io.observe(c); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
