#!/usr/bin/env python3
"""Put every page on the one header and the one footer.

The components live in .chrome/: en-header.part, en-footer.part,
ar-header.part, ar-footer.part. Each carries {{LANG_SWITCH}}, which this
script fills with the counterpart page in the other language. The footer's
rules live in assets/footer/footer.css, linked from every page; the old
per-page footer rules are removed so one stylesheet decides how the footer
looks. Run from the repository root: python3 scripts/unify-chrome.py [--check]
"""
import json
import re, sys, pathlib

ROOT = pathlib.Path('.')
# The chrome partials are embedded here on purpose: anything left in the repository is
# published by Cloudflare Pages, and these are build inputs, not pages. They used to live in
# _chrome/ and were served as 200 text/html.
CHROME_FILES = json.loads(r'''{"analytics": "<script type=\"module\" src=\"https://static.cloudflareinsights.com/beacon.min.js\" data-cf-beacon='{\"token\": \"5358fd3168ac44e5862691a6e0671831\"}'></script>\n", "ar-footer": "<footer>\n  <div class=\"f-pylon\" role=\"group\" aria-label=\"Cairo time and the Coptic date\">\n    <div class=\"f-sun\" aria-hidden=\"true\"></div>\n    <div class=\"f-clk\"><span class=\"f-hm\">--:--</span><span class=\"f-mer\"></span><span class=\"f-dt\"></span><span class=\"f-cop\"></span></div>\n  </div>\n  <div class=\"f-body\">\n    <a class=\"f-brand\" href=\"/ar/\">\n      <svg viewBox=\"0 0 48 48\" fill=\"none\" aria-hidden=\"true\">\n        <circle cx=\"24\" cy=\"20\" r=\"9\" fill=\"#c9a24b\"/>\n        <path d=\"M4 34c5-6 9-6 14 0s9 6 14 0 9-6 12 0\" stroke=\"#3f7d8c\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n        <path d=\"M4 41c5-6 9-6 14 0s9 6 14 0 9-6 12 0\" stroke=\"#c9a24b\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".65\"/>\n      </svg>\n      <span>Nilowave</span>\n    </a>\n    <p class=\"f-tag\">من أرض النيل إلى العالم</p>\n  <div class=\"social-icons\" aria-label=\"Nilowave on social media\">\n    <a href=\"https://www.instagram.com/nilowave.studio/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Nilowave on Instagram\" title=\"Instagram\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z\"/></svg></a>\n    <a href=\"https://www.tiktok.com/@nilowave.studio\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Nilowave on TikTok\" title=\"TikTok\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/></svg></a>\n    <a href=\"https://www.youtube.com/@Nilowave\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Nilowave on YouTube\" title=\"YouTube\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg></a>\n    <a href=\"https://www.pinterest.com/nilowave/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Nilowave on Pinterest\" title=\"Pinterest\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z\"/></svg></a>\n  </div>\n  <div class=\"store-links\" aria-label=\"Nilowave stores\">\n    <a href=\"https://nilowave.gumroad.com/\" target=\"_blank\" rel=\"noopener noreferrer\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0Zm-.007 5.12c4.48 0 5.995 3.025 6.064 4.744h-3.239c-.069-.962-.897-2.406-2.896-2.406-2.136 0-3.514 1.857-3.514 4.126 0 2.27 1.378 4.125 3.514 4.125 1.93 0 2.758-1.512 3.103-3.025h-3.103v-1.238h6.509v6.327h-2.855v-3.989c-.207 1.444-1.102 4.264-4.617 4.264-3.516 0-5.584-2.82-5.584-6.326 0-3.645 2.276-6.602 6.618-6.602z\"/></svg>Gumroad</a>\n    <a href=\"https://payhip.com/Nilowave\" target=\"_blank\" rel=\"noopener noreferrer\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M3.695 0A3.696 3.696 0 0 0 0 3.695v12.92A7.384 7.384 0 0 0 7.385 24h12.92A3.696 3.696 0 0 0 24 20.305V0H3.695zm11.653 5.604a3.88 3.88 0 0 1 .166 0 3.88 3.88 0 0 1 2.677 1.132 3.88 3.88 0 0 1 0 5.48l-.36.356c-1.826-1.825-3.648-3.656-5.476-5.482l.358-.354a3.88 3.88 0 0 1 2.635-1.132zm-6.627.125a3.88 3.88 0 0 1 2.566 1c2.068 2.062 4.127 4.133 6.192 6.199l-5.481 5.482-6.19-6.203C3.549 9.7 5.346 5.702 8.722 5.729zm-1.744 1.71a.464.464 0 0 0-.465.465v1.817c0 .256.208.463.465.463h1.816a.464.464 0 0 0 .463-.463l.008-1.817A.464.464 0 0 0 8.8 7.44H6.977z\"/></svg>Payhip</a>\n    <a href=\"https://ko-fi.com/nilowave\" target=\"_blank\" rel=\"noopener noreferrer\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M11.351 2.715c-2.7 0-4.986.025-6.83.26C2.078 3.285 0 5.154 0 8.61c0 3.506.182 6.13 1.585 8.493 1.584 2.701 4.233 4.182 7.662 4.182h.83c4.209 0 6.494-2.234 7.637-4a9.5 9.5 0 0 0 1.091-2.338C21.792 14.688 24 12.22 24 9.208v-.415c0-3.247-2.13-5.507-5.792-5.87-1.558-.156-2.65-.208-6.857-.208m0 1.947c4.208 0 5.09.052 6.571.182 2.624.311 4.13 1.584 4.13 4v.39c0 2.156-1.792 3.844-3.87 3.844h-.935l-.156.649c-.208 1.013-.597 1.818-1.039 2.546-.909 1.428-2.545 3.064-5.922 3.064h-.805c-2.571 0-4.831-.883-6.078-3.195-1.09-2-1.298-4.155-1.298-7.506 0-2.181.857-3.402 3.012-3.714 1.533-.233 3.559-.26 6.39-.26m6.547 2.287c-.416 0-.65.234-.65.546v2.935c0 .311.234.545.65.545 1.324 0 2.051-.754 2.051-2s-.727-2.026-2.052-2.026m-10.39.182c-1.818 0-3.013 1.48-3.013 3.142 0 1.533.858 2.857 1.949 3.897.727.701 1.87 1.429 2.649 1.896a1.47 1.47 0 0 0 1.507 0c.78-.467 1.922-1.195 2.623-1.896 1.117-1.039 1.974-2.364 1.974-3.897 0-1.662-1.247-3.142-3.039-3.142-1.065 0-1.792.545-2.338 1.298-.493-.753-1.246-1.298-2.312-1.298\"/></svg>Ko-fi</a>\n    <a href=\"/ar/club/\">الكلوب</a>\n    \n  </div>\n    <p class=\"f-copy\"><span class=\"f-mark\" style=\"display:inline-block;line-height:0;margin-inline-end:8px\"><svg class=\"twm\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" role=\"img\" aria-label=\"علامة ٥\" focusable=\"false\" style=\"vertical-align:-3px\"><defs><mask id=\"m5\"><rect width=\"24\" height=\"24\" fill=\"#fff\"/><g fill=\"none\" stroke=\"#000\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 5.6H12.4\"/><path d=\"M9.2 5.6V15\"/></g><text x=\"19\" y=\"21.3\" text-anchor=\"middle\" font-family=\"'IBM Plex Sans Arabic',Inter,system-ui,sans-serif\" font-size=\"6.6\" font-weight=\"700\" fill=\"#000\">٥</text></mask></defs><g fill=\"#C9A24B\" mask=\"url(#m5)\"><rect x=\"4.4\" y=\"1.6\" width=\"9.2\" height=\"19.2\" rx=\"1\"/><rect x=\"2.2\" y=\"3.4\" width=\"2.2\" height=\"2.2\" rx=\"0.6\"/><rect x=\"13.6\" y=\"3.4\" width=\"2.2\" height=\"2.2\" rx=\"0.6\"/><rect x=\"15\" y=\"15\" width=\"8\" height=\"8\" rx=\"2\"/></g></svg></span>© ٢٠٢٦ نايلو ويف · استوديو منتجات رقمية</p>\n<div class=\"f-badges\" aria-label=\"Where Nilowave is listed\">\n  <a class=\"f-badge-pill\" href=\"https://curlship.com/l/15704\" target=\"_blank\" rel=\"noopener\"><span class=\"f-badge-name\">CurlShip</span><span class=\"f-badge-listed\">Listed</span></a>\n  <a class=\"f-badge-pill\" href=\"https://www.tinylaunch.com/launch/40113-nilowave\" target=\"_blank\" rel=\"noopener\"><span class=\"f-badge-name\">TinyLaunch</span><span class=\"f-badge-listed\">Listed</span></a>\n</div>\n<style>\n.f-badges{display:flex;align-items:center;justify-content:center;gap:.7rem;flex-wrap:wrap;padding:1.1rem 1rem .3rem;max-width:min(1100px,92vw);margin:0 auto}\n.f-badges-lbl{font-size:.75rem;letter-spacing:.16em;text-transform:uppercase;color:#c9a24b;opacity:.85}\n.f-badges img{height:34px;width:auto;display:block;border-radius:6px}\n.f-badges img.f-badge-sm{height:22px;border-radius:3px}\n.f-badges a{opacity:.92;line-height:0}\n@media (max-width:600px){\n  .f-badges{flex-direction:row;gap:.45rem .5rem;padding-top:.85rem}\n  .f-badges-lbl{flex:0 0 100%;text-align:center;margin-bottom:.1rem}\n  .f-badges img{height:26px}\n  .f-badges img.f-badge-sm{height:17px}\n}\n@media (max-width:420px){.store-links{gap:.35rem!important}.store-links a{padding:.5rem .7rem!important;letter-spacing:.06em!important}}\n</style>\n\n  </div>\n  <nav class=\"f-apps f-policy\" aria-label=\"تطبيقات نايلو ويف\"><a href=\"/ar/room/\">الغرفة</a><a href=\"/ar/apps/nilo-cars/\">Nilo Cars</a><a href=\"/ar/apps/nilo-courses/\">Nilo Courses</a><a href=\"/ar/nilo-finishes/\">Nilo Finishes</a><a href=\"/ar/nilo-freelance/\">Nilo Freelance</a><a href=\"/products/nilo-freelance/\">دليل فيديو Nilo Freelance</a><a href=\"/ar/templates/\">القوالب</a></nav>\n  <p class=\"f-legal\">نايلو ويف استوديو مستقل يديره محمد عبد الرحيم، القاهرة، مصر · <a href=\"mailto:nilowave.studio@outlook.com\">⁦nilowave.studio@outlook.com⁩</a></p>\n  <nav class=\"f-policy\" aria-label=\"قانوني\"><a href=\"/ar/privacy/\">الخصوصية</a><a href=\"/ar/terms/\">الشروط</a><a href=\"/ar/refunds/\">الاسترداد</a><a href=\"/ar/cookies/\">ملفات تعريف الارتباط</a><a href=\"/ar/licence/\">الرخصة</a><a class=\"f-key\" href=\"/key/\" aria-label=\"The key\" title=\"The key\"><svg viewBox=\"0 0 24 24\" width=\"13\" height=\"13\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"8\" r=\"4\"/><path d=\"M11 11l8 8M16.5 15.5l2-2M14.5 13.5l2-2\"/></svg></a></nav>\n</footer>\n<script src=\"/assets/js/footer-glow.js?v=1\" defer></script>", "ar-header": "<header class=\"nv\">\n  <a class=\"brand\" href=\"/ar/\">\n    <svg viewBox=\"0 0 48 48\" fill=\"none\" aria-hidden=\"true\">\n      <circle cx=\"24\" cy=\"20\" r=\"9\" fill=\"#c9a24b\"/>\n      <path d=\"M4 34c5-6 9-6 14 0s9 6 14 0 9-6 12 0\" stroke=\"#3f7d8c\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <path d=\"M4 41c5-6 9-6 14 0s9 6 14 0 9-6 12 0\" stroke=\"#c9a24b\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".65\"/>\n    </svg>\n    <span>Nilowave</span>\n  </a>\n  <nav class=\"nv-links\" id=\"nv-links\" aria-label=\"القائمة الرئيسية\">\n    <a data-k=\"studio\" href=\"/ar/studio/\">الاستوديو</a>\n    <a data-k=\"products\" href=\"/ar/catalog/\">المنتجات</a>\n    <a data-k=\"tools\" href=\"/ar/tools/\">الأدوات المجانية</a>\n    <a data-k=\"courses\" href=\"/ar/course/\">الدورات</a>\n    <a data-k=\"stories\" href=\"/ar/stories/\">قصص مصرية</a>\n    <a data-k=\"museum\" href=\"/ar/museum/\">المتحف</a>\n    <a data-k=\"room\" href=\"/ar/room/\">ممشى المعبد</a>\n    <a data-k=\"updates\" href=\"/ar/updates/\">التحديثات</a>\n    <a data-k=\"founder\" href=\"/ar/#founder\">المؤسس</a>\n    <a class=\"lang\" href=\"{{LANG_SWITCH}}\" hreflang=\"en\">English</a>\n    <a class=\"cta\" href=\"https://nilowave.gumroad.com/\" target=\"_blank\" rel=\"noopener noreferrer\">المتجر</a>\n  </nav>\n  <button type=\"button\" class=\"nv-burger\" aria-expanded=\"false\" aria-controls=\"nv-links\" aria-label=\"القائمة\"><i></i><i></i><i></i></button>\n</header>", "en-footer": "<footer>\n  <div class=\"f-pylon\" role=\"group\" aria-label=\"Cairo time and the Coptic date\">\n    <div class=\"f-sun\" aria-hidden=\"true\"></div>\n    <div class=\"f-clk\"><span class=\"f-hm\">--:--</span><span class=\"f-mer\"></span><span class=\"f-dt\"></span><span class=\"f-cop\"></span></div>\n  </div>\n  <div class=\"f-body\">\n    <a class=\"f-brand\" href=\"/\">\n      <svg viewBox=\"0 0 48 48\" fill=\"none\" aria-hidden=\"true\">\n        <circle cx=\"24\" cy=\"20\" r=\"9\" fill=\"#c9a24b\"/>\n        <path d=\"M4 34c5-6 9-6 14 0s9 6 14 0 9-6 12 0\" stroke=\"#3f7d8c\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n        <path d=\"M4 41c5-6 9-6 14 0s9 6 14 0 9-6 12 0\" stroke=\"#c9a24b\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".65\"/>\n      </svg>\n      <span>Nilowave</span>\n    </a>\n    <p class=\"f-tag\">From the land of the Nile to the world</p>\n  <div class=\"social-icons\" aria-label=\"Nilowave on social media\">\n    <a href=\"https://www.instagram.com/nilowave.studio/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Nilowave on Instagram\" title=\"Instagram\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z\"/></svg></a>\n    <a href=\"https://www.tiktok.com/@nilowave.studio\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Nilowave on TikTok\" title=\"TikTok\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/></svg></a>\n    <a href=\"https://www.youtube.com/@Nilowave\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Nilowave on YouTube\" title=\"YouTube\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg></a>\n    <a href=\"https://www.pinterest.com/nilowave/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Nilowave on Pinterest\" title=\"Pinterest\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z\"/></svg></a>\n  </div>\n  <div class=\"store-links\" aria-label=\"Nilowave stores\">\n    <a href=\"https://nilowave.gumroad.com/\" target=\"_blank\" rel=\"noopener noreferrer\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0Zm-.007 5.12c4.48 0 5.995 3.025 6.064 4.744h-3.239c-.069-.962-.897-2.406-2.896-2.406-2.136 0-3.514 1.857-3.514 4.126 0 2.27 1.378 4.125 3.514 4.125 1.93 0 2.758-1.512 3.103-3.025h-3.103v-1.238h6.509v6.327h-2.855v-3.989c-.207 1.444-1.102 4.264-4.617 4.264-3.516 0-5.584-2.82-5.584-6.326 0-3.645 2.276-6.602 6.618-6.602z\"/></svg>Gumroad</a>\n    <a href=\"https://payhip.com/Nilowave\" target=\"_blank\" rel=\"noopener noreferrer\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M3.695 0A3.696 3.696 0 0 0 0 3.695v12.92A7.384 7.384 0 0 0 7.385 24h12.92A3.696 3.696 0 0 0 24 20.305V0H3.695zm11.653 5.604a3.88 3.88 0 0 1 .166 0 3.88 3.88 0 0 1 2.677 1.132 3.88 3.88 0 0 1 0 5.48l-.36.356c-1.826-1.825-3.648-3.656-5.476-5.482l.358-.354a3.88 3.88 0 0 1 2.635-1.132zm-6.627.125a3.88 3.88 0 0 1 2.566 1c2.068 2.062 4.127 4.133 6.192 6.199l-5.481 5.482-6.19-6.203C3.549 9.7 5.346 5.702 8.722 5.729zm-1.744 1.71a.464.464 0 0 0-.465.465v1.817c0 .256.208.463.465.463h1.816a.464.464 0 0 0 .463-.463l.008-1.817A.464.464 0 0 0 8.8 7.44H6.977z\"/></svg>Payhip</a>\n    <a href=\"https://ko-fi.com/nilowave\" target=\"_blank\" rel=\"noopener noreferrer\"><svg viewBox=\"0 0 24 24\" role=\"img\" aria-hidden=\"true\"><path d=\"M11.351 2.715c-2.7 0-4.986.025-6.83.26C2.078 3.285 0 5.154 0 8.61c0 3.506.182 6.13 1.585 8.493 1.584 2.701 4.233 4.182 7.662 4.182h.83c4.209 0 6.494-2.234 7.637-4a9.5 9.5 0 0 0 1.091-2.338C21.792 14.688 24 12.22 24 9.208v-.415c0-3.247-2.13-5.507-5.792-5.87-1.558-.156-2.65-.208-6.857-.208m0 1.947c4.208 0 5.09.052 6.571.182 2.624.311 4.13 1.584 4.13 4v.39c0 2.156-1.792 3.844-3.87 3.844h-.935l-.156.649c-.208 1.013-.597 1.818-1.039 2.546-.909 1.428-2.545 3.064-5.922 3.064h-.805c-2.571 0-4.831-.883-6.078-3.195-1.09-2-1.298-4.155-1.298-7.506 0-2.181.857-3.402 3.012-3.714 1.533-.233 3.559-.26 6.39-.26m6.547 2.287c-.416 0-.65.234-.65.546v2.935c0 .311.234.545.65.545 1.324 0 2.051-.754 2.051-2s-.727-2.026-2.052-2.026m-10.39.182c-1.818 0-3.013 1.48-3.013 3.142 0 1.533.858 2.857 1.949 3.897.727.701 1.87 1.429 2.649 1.896a1.47 1.47 0 0 0 1.507 0c.78-.467 1.922-1.195 2.623-1.896 1.117-1.039 1.974-2.364 1.974-3.897 0-1.662-1.247-3.142-3.039-3.142-1.065 0-1.792.545-2.338 1.298-.493-.753-1.246-1.298-2.312-1.298\"/></svg>Ko-fi</a>\n    <a href=\"/club/\">Club</a>\n    \n  </div>\n    <p class=\"f-copy\"><span class=\"f-mark\" style=\"display:inline-block;line-height:0;margin-inline-end:8px\"><svg class=\"twm\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" role=\"img\" aria-label=\"mark 5\" focusable=\"false\" style=\"vertical-align:-3px\"><defs><mask id=\"m5\"><rect width=\"24\" height=\"24\" fill=\"#fff\"/><g fill=\"none\" stroke=\"#000\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 5.6H12.4\"/><path d=\"M9.2 5.6V15\"/></g><text x=\"19\" y=\"21.3\" text-anchor=\"middle\" font-family=\"Noto Sans Arabic,Inter,system-ui,sans-serif\" font-size=\"6.6\" font-weight=\"700\" fill=\"#000\">5</text></mask></defs><g fill=\"#C9A24B\" mask=\"url(#m5)\"><rect x=\"4.4\" y=\"1.6\" width=\"9.2\" height=\"19.2\" rx=\"1\"/><rect x=\"2.2\" y=\"3.4\" width=\"2.2\" height=\"2.2\" rx=\"0.6\"/><rect x=\"13.6\" y=\"3.4\" width=\"2.2\" height=\"2.2\" rx=\"0.6\"/><rect x=\"15\" y=\"15\" width=\"8\" height=\"8\" rx=\"2\"/></g></svg></span>© 2026 Nilowave · A digital products studio</p>\n<div class=\"f-badges\" aria-label=\"Where Nilowave is listed\">\n  <a class=\"f-badge-pill\" href=\"https://curlship.com/l/15704\" target=\"_blank\" rel=\"noopener\"><span class=\"f-badge-name\">CurlShip</span><span class=\"f-badge-listed\">Listed</span></a>\n  <a class=\"f-badge-pill\" href=\"https://www.tinylaunch.com/launch/40113-nilowave\" target=\"_blank\" rel=\"noopener\"><span class=\"f-badge-name\">TinyLaunch</span><span class=\"f-badge-listed\">Listed</span></a>\n</div>\n<style>.f-badges{display:flex;align-items:center;justify-content:center;gap:.7rem;flex-wrap:wrap;padding:1.1rem 1rem .3rem;max-width:min(1100px,92vw);margin:0 auto}.f-badges-lbl{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#c9a24b;opacity:.85}.f-badges img{height:34px;width:auto;display:block;border-radius:6px}.f-badges img.f-badge-sm{height:22px;width:auto;border-radius:3px}.f-badges a{opacity:.92;line-height:0}@media(max-width:600px){.f-badges{flex-direction:row;gap:.45rem .5rem;padding-top:.85rem}.f-badges-lbl{flex:0 0 100%;text-align:center;margin-bottom:.1rem}.f-badges img{height:26px}.f-badges img.f-badge-sm{height:17px}}@media(max-width:420px){.store-links{gap:.35rem!important}.store-links a{padding:.5rem .7rem!important;letter-spacing:.06em!important}}\n</style>\n\n  </div>\n  <nav class=\"f-apps f-policy\" aria-label=\"Nilowave apps\"><a href=\"/room/\">The Room</a><a href=\"/apps/nilo-cars/\">Nilo Cars</a><a href=\"/apps/nilo-courses/\">Nilo Courses</a><a href=\"/ar/nilo-finishes/\">Nilo Finishes (Arabic)</a><a href=\"/en/nilo-freelance/\">Nilo Freelance</a><a href=\"/en/products/nilo-freelance/\">Nilo Freelance video guide</a></nav>\n  <p class=\"f-legal\">Nilowave is an independent studio operated by Mohamed AbdelRaheem, Cairo, Egypt · <a href=\"mailto:nilowave.studio@outlook.com\">nilowave.studio@outlook.com</a></p>\n  <nav class=\"f-policy\" aria-label=\"Legal\"><a href=\"/privacy/\">Privacy</a><a href=\"/terms/\">Terms</a><a href=\"/refunds/\">Refunds</a><a href=\"/cookies/\">Cookies</a><a href=\"/licence/\">Licence</a><a href=\"/trust/\">Trust</a><a class=\"f-key\" href=\"/key/\" aria-label=\"The key\" title=\"The key\"><svg viewBox=\"0 0 24 24\" width=\"13\" height=\"13\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"8\" r=\"4\"/><path d=\"M11 11l8 8M16.5 15.5l2-2M14.5 13.5l2-2\"/></svg></a></nav>\n</footer>\n<script src=\"/assets/js/footer-glow.js?v=1\" defer></script>", "en-header": "<header class=\"nv\">\n  <a class=\"brand\" href=\"/\">\n    <svg viewBox=\"0 0 48 48\" fill=\"none\" aria-hidden=\"true\">\n      <circle cx=\"24\" cy=\"20\" r=\"9\" fill=\"#c9a24b\"/>\n      <path d=\"M4 34c5-6 9-6 14 0s9 6 14 0 9-6 12 0\" stroke=\"#3f7d8c\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <path d=\"M4 41c5-6 9-6 14 0s9 6 14 0 9-6 12 0\" stroke=\"#c9a24b\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".65\"/>\n    </svg>\n    <span>Nilowave</span>\n  </a>\n  <nav class=\"nv-links\" id=\"nv-links\" aria-label=\"Main\">\n    <a data-k=\"studio\" href=\"/studio/\">Studio</a>\n    <a data-k=\"products\" href=\"/catalog/\">Products</a>\n    <a data-k=\"tools\" href=\"/tools/\">Free tools</a>\n    <a data-k=\"courses\" href=\"/course/\">Courses</a>\n    <a data-k=\"stories\" href=\"/en/stories/\">Egyptian Stories</a>\n    <a data-k=\"museum\" href=\"/museum/\">Museum</a>\n    <a data-k=\"room\" href=\"/room/\">The Room</a>\n    <a data-k=\"updates\" href=\"/updates/\">Updates</a>\n    <a data-k=\"founder\" href=\"/#founder\">Founder</a>\n    <a class=\"lang\" href=\"{{LANG_SWITCH}}\" hreflang=\"ar\">عربي</a>\n    <a class=\"cta\" href=\"https://nilowave.gumroad.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Shop</a>\n  </nav>\n  <button type=\"button\" class=\"nv-burger\" aria-expanded=\"false\" aria-controls=\"nv-links\" aria-label=\"Menu\"><i></i><i></i><i></i></button>\n</header>"}''')
CSS_LINK = '<link rel="stylesheet" href="/assets/footer/footer.css?v=3">'
SKIP = ('preview/', 'node_modules/', '.chrome/', '.git/')

# Pages that are deliberately not site pages. The reason is written next to each
# one, so the number this script prints is real: a page missing the chrome is a
# bug, an entry on this list is a decision. Add here only with a reason.
EXCLUDE = {
    'ar/nilo-cars/':      'app shell: full-screen app with its own bar; a fixed site header would cover the app',
    'ar/nilo-courses/':   'app shell: full-screen app with its own bar; a fixed site header would cover the app',
    'nilo-finishes/':     'app shell: full-screen app with its own bar; a fixed site header would cover the app',
    'nilo-freelance/':    'app shell: full-screen app with its own bar; a fixed site header would cover the app',
    'trackers/':          'standalone noindex tools, each carrying its own back-to-site header',
    'design/':            'noindex internal design gallery',
    'invoice/ar.html':    'standalone invoice generator with its own header',
    'docs/guides/':       'print and export guides, not site pages',
    'tools/og/':          'share-image templates, not site pages',
    'key/nilowave-wedding-budget-lines.src.html': 'source fragment, not a page',
    'gate-preview.html':  'preview gate, not a site page',
    'offline.html':       'service-worker offline shell, no navigation on purpose',
}

def excluded(rel):
    """The reason this page is not a site page, or None."""
    for k, why in EXCLUDE.items():
        if rel == k or rel.startswith(k):
            return why
    return None
CHECK = '--check' in sys.argv

def read(p): return p.read_text(encoding='utf-8')

# A link this script writes must not point at a 301: /ar/nilo-cars/ and friends
# have a stub file that _redirects sends to the real app page.
REDIRECTS = {}
try:
    for line in read(ROOT / '_redirects').splitlines():
        parts = line.split()
        if len(parts) >= 3 and parts[2].startswith('3') and '*' not in parts[0]:
            REDIRECTS[parts[0]] = parts[1]
except Exception:
    pass

def follow(u):
    for _ in range(5):
        if u not in REDIRECTS:
            break
        u = REDIRECTS[u]
    return u
def block(t, tag):
    m = re.search(r'<'+tag+r'\b[^>]*>.*?</'+tag+r'>', t, re.S | re.I)
    return m

def lang_of(rel):
    """The page's own language, not its folder: some Arabic pages sit outside ar/."""
    try:
        m = re.search(r'<html[^>]*lang="([a-zA-Z-]+)"', read(ROOT / rel)[:2000])
        if m and m.group(1).lower().startswith('ar'):
            return 'ar'
        if m and m.group(1).lower().startswith('en'):
            return 'en'
    except Exception:
        pass
    return 'ar' if rel.startswith('ar/') else 'en'

def url_of(rel):
    if rel.endswith('404.html'):
        d = rel[:-len('404.html')]            # a 404 page has no URL of its own: use its language home
        return '/' + d
    if rel.endswith('.html') and not rel.endswith('index.html'):
        return '/' + rel[:-len('.html')]      # Pages serves /ar/404 for ar/404.html
    d = rel.rsplit('/', 1)[0] if rel.endswith('index.html') else rel
    return '/' + (d + '/' if d else '')

def counterpart(rel, lang):
    """The other language's version of this page.

    The page's own <link rel="alternate" hreflang> is the source of truth: the
    switch has to land where the hreflang points, or the two disagree and one of
    them is wrong. Fall back to the folder rule for pages without one.
    """
    other = 'ar' if lang == 'en' else 'en'
    try:
        m = re.search(r'<link rel="alternate" hreflang="' + other + r'" href="([^"]+)"', read(ROOT / rel))
        if m:
            u = re.sub(r'^https?://[^/]+', '', m.group(1))
            if u.startswith('/') and 'index.html' not in u:
                return follow(u)
    except Exception:
        pass
    if lang == 'ar':
        cand = rel[3:] if rel.startswith('ar/') else None
        return follow(url_of(cand)) if (cand and (ROOT / cand).exists()) else '/'
    cand = 'ar/' + rel
    if (ROOT / cand).exists():
        return follow('/ar' + url_of(rel))
    app = 'ar/apps/' + rel                       # the apps live under ar/apps/, the old path 301s
    if (ROOT / app).exists():
        return follow('/ar/apps' + url_of(rel))
    return '/ar/'

def strip_footer_rules(t):
    """Drop .f-* / footer rules from every inline <style> so the shared sheet decides."""
    def clean(m):
        css = m.group(2)
        out, depth, buf, keep = [], 0, '', []
        i = 0
        while i < len(css):
            ch = css[i]
            buf += ch
            if ch == '{':
                depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 0:
                    sel = buf.split('{', 1)[0].strip()
                    body = buf
                    parts = [s.strip() for s in sel.split(',')]
                    if parts and all(p.startswith('.f-') or p.startswith('footer') or p.startswith('html[data-theme') and '.f-' in p for p in parts):
                        pass          # footer rule: drop
                    else:
                        out.append(body)
                    buf = ''
            i += 1
        new = ''.join(out)
        return m.group(1) + new + m.group(3)
    return re.sub(r'(<style[^>]*>)(.*?)(</style>)', clean, t, flags=re.S | re.I)

def main():
    comps = {l: (CHROME_FILES[f'{l}-header'], CHROME_FILES[f'{l}-footer']) for l in ('en', 'ar')}
    pages = [p for p in ROOT.rglob('*.html') if not any(s in str(p).replace('\\', '/') for s in SKIP)]
    pages += [ROOT / '404.html'] if (ROOT / '404.html').exists() else []
    pages = sorted(set(pages))
    kept, dropped = [], {}
    for p in pages:
        rel = str(p).replace('\\', '/')
        if rel.startswith('./'): rel = rel[2:]
        why = excluded(rel)
        if why: dropped[rel] = why
        else: kept.append(p)
    pages = kept
    changed = 0
    for p in sorted(pages):
        rel = str(p).replace('\\', '/')
        if rel.startswith('./'): rel = rel[2:]
        lang = lang_of(rel)
        t = read(p); orig = t
        h, f = comps[lang]
        h = h.replace('{{LANG_SWITCH}}', counterpart(rel, lang))
        f = f.replace('{{LANG_SWITCH}}', counterpart(rel, lang))
        mf = block(t, 'footer')
        if mf: t = t[:mf.start()] + f + t[mf.end():]
        else: t = t.replace('</body>', f + '\n</body>', 1)
        mh = block(t, 'header')
        if mh: t = t[:mh.start()] + h + t[mh.end():]
        else:
            mb = re.search(r'<body\b[^>]*>', t, re.I)
            if mb: t = t[:mb.end()] + '\n' + h + t[mb.end():]
        # CSS extraction is a separate, verified pass; this one swaps markup only.
        if CSS_LINK not in t:
            mh2 = re.search(r'<link rel="stylesheet" href="/assets/nav/nav\.css[^"]*">', t)
            if mh2: t = t[:mh2.end()] + '\n' + CSS_LINK + t[mh2.end():]
            else:
                mh3 = re.search(r'</head>', t, re.I)
                if mh3: t = t[:mh3.start()] + CSS_LINK + '\n' + t[mh3.start():]
        # the analytics beacon belongs to the template, not to twenty hand edits
        if 'data-cf-beacon' not in t:
            beacon = CHROME_FILES['analytics']
            t = t.replace('</body>', beacon + '</body>', 1)
        if t != orig:
            changed += 1
            if not CHECK: p.write_text(t, encoding='utf-8')
    keys = sorted({k for k in EXCLUDE if any(str(d).replace('\\', '/').lstrip('./') == k or str(d).replace('\\', '/').lstrip('./').startswith(k) for d in dropped)})
    print(('would change ' if CHECK else 'changed ') + str(changed) + ' of ' + str(len(pages))
          + ' site pages; ' + str(len(dropped)) + ' excluded by name (' + ', '.join(keys) + ')')

main()
