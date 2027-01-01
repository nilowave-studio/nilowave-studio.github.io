#!/usr/bin/env python3
"""A page that carries the shared footer must link the shared footer stylesheet.

The footer component is generated into pages as markup with nf-* classes. Those
classes only mean anything when /assets/footer/footer.css is on the page: without
it the wordmark renders at its intrinsic size and the social icons fall back to a
black fill. Partial files under components/ are snippets, not pages, and are skipped.
"""
import pathlib, sys

ROOT = pathlib.Path('.')
problems = []
for p in sorted(ROOT.rglob('*.html')):
    s = str(p).replace('\\', '/')
    if s.startswith('./'):
        s = s[2:]
    if s.startswith('components/') or s.startswith('node_modules/'):
        continue
    t = p.read_text(encoding='utf-8', errors='surrogateescape')
    carries = ('nf-social' in t) or ('nf-brand' in t) or ('nf-word' in t) or ('class="nf ' in t)
    if carries and 'href="/assets/footer/footer.css' not in t:
        problems.append(s)

if problems:
    print('pages with the nf footer and no footer.css link:')
    for s in problems:
        print('  ' + s)
    sys.exit(1)
print('footer css: every page that carries the footer links it')
