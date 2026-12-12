#!/usr/bin/env python3
"""Build /preview/motion/ : the home page plus Lenis + GSAP ScrollTrigger.

    python3 scripts/build-motion-preview.py

Preview only. The live pages are untouched; this file exists so the preview can be
rebuilt after the home page changes instead of drifting from it.
"""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'index.html'
OUT = ROOT / 'preview' / 'motion' / 'index.html'

html = SRC.read_text(encoding='utf-8')

head_add = (
    '<meta name="robots" content="noindex, nofollow, noarchive">\n'
    '<link rel="stylesheet" href="/assets/vendor/lenis.css">\n'
    '<style>\n'
    '.hero{position:relative}\n'
    '.mv-water{position:absolute;inset:0;pointer-events:none;z-index:2}\n'
    '</style>\n'
)
if '<meta name="robots"' not in html:
    html = html.replace('</head>', head_add + '</head>', 1)

body_add = (
    '<script src="/assets/vendor/gsap.min.js"></script>\n'
    '<script src="/assets/vendor/ScrollTrigger.min.js"></script>\n'
    '<script src="/assets/vendor/lenis.min.js"></script>\n'
    '<script src="/assets/js/preview-motion.js"></script>\n'
)
html = html.replace('</body>', body_add + '</body>', 1)
html = html.replace('<title>', '<title>[preview] ', 1)

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(html, encoding='utf-8')
print('wrote %s (%d bytes)' % (OUT.relative_to(ROOT), len(html)))
