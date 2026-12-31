/* Nilowave measurement: PostHog, and nothing of it loads until the visitor acts.
 *
 * The rule this file exists for: no third-party script is fetched before a real
 * interaction. Nothing here runs a network request on page load. The first
 * pointerdown, touch, key or wheel is what pulls the library in; a page
 * that is opened and never touched loads none of it.
 *
 * Four events, named once, never renamed:
 *   buy_click       a link that leads to a shop or a product checkout
 *   download_click  a file the visitor takes
 *   tool_use        a calculator or tool that the visitor actually operated
 *   pricing_view    a page that shows a price or a plan
 *
 * Persistence is memory: no cookie, no localStorage, nothing that survives the
 * tab. No cookieless mode and no opt-out, by instruction. There is no session
 * recording, no autocapture and no person profile, so no report built on this
 * may claim unique visitors - a reload is a new anonymous id.
 */
(function () {
  'use strict';

  var KEY = 'phc_oNvSYwuqHRWHp8BXDGhLekvCtLunLxrzFmPhZDZw2Nm7';
  var HOST = 'https://us.i.posthog.com';
  var ASSET = 'https://us-assets.i.posthog.com/static/array.js';

  var started = false;
  var ready = false;
  var queue = [];

  function send() {
    while (queue.length) {
      var item = queue.shift();
      try { window.posthog.capture(item[0], item[1]); } catch (e) { /* one lost event is not worth a broken page */ }
    }
  }

  function start() {
    if (started) return;
    started = true;
    var s = document.createElement('script');
    s.src = ASSET;
    s.async = true;
    s.onload = function () {
      if (!window.posthog || !window.posthog.init) return;
      window.posthog.init(KEY, {
        api_host: HOST,
        ui_host: 'https://us.posthog.com',
        persistence: 'memory',
        autocapture: false,
        capture_pageview: false,
        capture_pageleave: false,
        disable_session_recording: true,
        person_profiles: 'never',
        advanced_disable_decide: true,
        loaded: function () { ready = true; send(); }
      });
    };
    document.head.appendChild(s);
  }

  function track(name, props) {
    if (ready && window.posthog && window.posthog.capture) {
      try { window.posthog.capture(name, props); } catch (e) {}
      return;
    }
    queue.push([name, props]);
    start();
  }
  window.nwTrack = track;

  var path = location.pathname;
  var lang = /^\/ar\//.test(path) ? 'ar' : 'en';
  var host = location.hostname;

  function base() {
    return { page: path, lang: lang, host: host, title: (document.title || '').slice(0, 120) };
  }

  function props(extra) {
    var out = base();
    for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) out[k] = extra[k];
    return out;
  }

  /* ---- buy_click ---- */
  var SHOP = /(^|\/\/)([a-z0-9-]+\.)?(payhip\.com|gumroad\.com|ko-fi\.com|lemonsqueezy\.com|etsy\.com)\//i;
  var BUY_PATH = /\/(cart|checkout|buy)(\/|$)/i;

  /* ---- download_click ---- */
  var FILE = /\.(pdf|zip|csv|xlsx|xls|docx|epub|png|jpg|jpeg|svg|mp3|wav|json|txt)(\?|#|$)/i;

  document.addEventListener('click', function (ev) {
    var el = ev.target;
    if (!el || !el.closest) return;
    var link = el.closest('a,button,[role="button"]');
    if (!link) return;

    var href = link.getAttribute('href') || '';
    var label = (link.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    var dataBuy = link.hasAttribute('data-buy');
    var dataDl = link.hasAttribute('data-download');

    if (dataBuy || SHOP.test(href) || BUY_PATH.test(href)) {
      track('buy_click', props({ link: href, label: label, where: 'link' }));
      return;
    }
    if (dataDl || link.hasAttribute('download') || FILE.test(href)) {
      track('download_click', props({ file: href, label: label }));
    }
  }, true);

  /* ---- tool_use ---- */
  var isTool = /\/tools\/[^/]+\//.test(path) || !!document.querySelector('[data-tool]');
  if (isTool) {
    var used = false;
    var toolName = (path.match(/\/tools\/([^/]+)\//) || [])[1] || 'tool';
    var use = function (how) {
      if (used) return;
      used = true;
      track('tool_use', props({ tool: toolName, how: how }));
    };
    document.addEventListener('input', function (ev) {
      var t = ev.target;
      if (!t || !t.tagName) return;
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) use('input');
    }, true);
    document.addEventListener('change', function (ev) {
      var t = ev.target;
      if (!t || !t.tagName) return;
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) use('change');
    }, true);
    document.addEventListener('click', function (ev) {
      var el = ev.target;
      if (!el || !el.closest) return;
      var btn = el.closest('button,[role="button"],[data-calc]');
      if (btn && !/^https?:/i.test(btn.getAttribute('href') || 'x')) use('button');
    }, true);
  }

  /* ---- pricing_view ---- */
  /* Queued, not sent: this fires with the first real interaction like every other
     event, because loading the library at page load would put a third-party script
     on a page nobody has touched yet. */
  var isPricing = /(^|\/)(pricing|club)(\/|$)/.test(path) || /\bpricing\b/.test(path);

  /* The trigger. Passive, once, and the only thing that starts a download. */
  var touched = false;
  function firstTouch() {
    if (touched) return;
    touched = true;
    if (isPricing) track('pricing_view', props({}));
    else start();
  }
  var warm = { passive: true };
  ['pointerdown', 'touchstart', 'keydown', 'wheel', 'click'].forEach(function (type) {
    window.addEventListener(type, firstTouch, warm);
  });
})();
