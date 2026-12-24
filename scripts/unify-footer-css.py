#!/usr/bin/env python3
"""One stylesheet for the one footer.

Every page except the two home pages (whose bytes must not move) loses the
.f-* / footer rules from its inline <style> blocks and links
/assets/footer/footer.css instead. Run from the repository root.
"""
import re, pathlib

ROOT = pathlib.Path('.')
CSS_LINK = '<link rel="stylesheet" href="/assets/footer/footer.css?v=1">'
KEEP = {'index.html', 'ar/index.html'}

def is_footer_rule(sel):
    parts = [p.strip() for p in sel.split(',')]
    def one(p):
        return p.startswith('.f-') or p.startswith('footer') or (p.startswith('html[data-theme') and '.f-' in p) \
            or (p.startswith('body.') and '.f-' in p) or (p.startswith('[dir') and '.f-' in p)
    return bool(parts) and all(one(p) for p in parts)

def strip_block(css):
    out, depth, buf = [], 0, ''
    for ch in css:
        buf += ch
        if ch == '{':
            depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0:
                sel = buf.split('{', 1)[0].strip()
                if not (is_footer_rule(sel) and '@' not in sel):
                    out.append(buf)
                buf = ''
    return ''.join(out)

changed = 0
for p in sorted(ROOT.rglob('index.html')):
    s = str(p).replace('\\', '/')
    if s.startswith('./'): s = s[2:]
    if s in KEEP or 'preview/' in s:
        continue
    t = p.read_text(encoding='utf-8'); orig = t
    def clean(m):
        new = strip_block(m.group(2))
        return m.group(1) + new + m.group(3)
    t = re.sub(r'(<style[^>]*>)(.*?)(</style>)', clean, t, flags=re.S | re.I)
    if CSS_LINK not in t:
        m = re.search(r'<link rel="stylesheet" href="/assets/nav/nav\.css[^"]*">', t)
        if m: t = t[:m.end()] + '\n' + CSS_LINK + t[m.end():]
        else:
            m = re.search(r'</head>', t, re.I)
            if m: t = t[:m.start()] + CSS_LINK + '\n' + t[m.start():]
    if t != orig:
        p.write_text(t, encoding='utf-8'); changed += 1
print('footer css moved out of', changed, 'pages')
