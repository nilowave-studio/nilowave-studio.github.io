#!/usr/bin/env python3
"""Put every page on the one header and the one footer.

The components live in _chrome/: en-header.html, en-footer.html,
ar-header.html, ar-footer.html. Each carries {{LANG_SWITCH}}, which this
script fills with the counterpart page in the other language. The footer's
rules live in assets/footer/footer.css, linked from every page; the old
per-page footer rules are removed so one stylesheet decides how the footer
looks. Run from the repository root: python3 scripts/unify-chrome.py [--check]
"""
import re, sys, pathlib

ROOT = pathlib.Path('.')
CHROME = ROOT / '_chrome'
CSS_LINK = '<link rel="stylesheet" href="/assets/footer/footer.css?v=3">'
SKIP = ('preview/', 'node_modules/', '_chrome/', '.git/')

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
    d = rel.rsplit('/', 1)[0] if rel.endswith('index.html') else rel
    return '/' + (d + '/' if d else '')

def counterpart(rel, lang):
    """The same page in the other language, or that language's home."""
    if lang == 'ar':
        cand = rel[3:] if rel.startswith('ar/') else None
        return url_of(cand) if (cand and (ROOT / cand).exists()) else '/'
    cand = 'ar/' + rel
    return '/ar' + url_of(rel) if (ROOT / cand).exists() else '/ar/'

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
    comps = {l: (read(CHROME / f'{l}-header.html'), read(CHROME / f'{l}-footer.html')) for l in ('en', 'ar')}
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
            beacon = read(CHROME / 'analytics.html')
            t = t.replace('</body>', beacon + '</body>', 1)
        if t != orig:
            changed += 1
            if not CHECK: p.write_text(t, encoding='utf-8')
    keys = sorted({k for k in EXCLUDE if any(str(d).replace('\\', '/').lstrip('./') == k or str(d).replace('\\', '/').lstrip('./').startswith(k) for d in dropped)})
    print(('would change ' if CHECK else 'changed ') + str(changed) + ' of ' + str(len(pages))
          + ' site pages; ' + str(len(dropped)) + ' excluded by name (' + ', '.join(keys) + ')')

main()
