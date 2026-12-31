#!/usr/bin/env python3
"""The UX and unslop rules as a gate, not as notes.

Six rules, each one measurable in the tree:
  1. tabular-nums on a number that changes
  2. one icon scale
  3. no arbitrary italics
  4. an empty state wherever a list can be empty
  5. no "not X, it's Y" construction
  6. no surplus em dash

A page that breaks a rule does not ship. The output names the page, the rule and the
offending string, so the fix is obvious.
"""
import re, sys, pathlib

ROOT = pathlib.Path('.')
SCOPE = pathlib.Path('build/ux-scope.txt')  # one page per line; absent means every page
SKIP_DIRS = ('preview/', '_gen/', 'docs/', 'components/', 'tools/og/', 'node_modules/', '.git/')
NUMERIC_SEL = re.compile(r'(num|count|price|stat|timer|clock|amount|total|rate|score|ver|date|time)', re.I)
ICON_SCALE = {13, 14, 16, 18, 20, 22, 24, 32, 40, 44, 48}
ICON_RANGE = (12, 56)  # below is a dot, above is an illustration, not an icon
NOT_JUST = [
    re.compile(r"\bnot just\b", re.I), re.compile(r"\bnot only\b", re.I),
    re.compile(r"\bisn'?t just\b", re.I), re.compile(r"\bmore than just\b", re.I),
    re.compile(r"ليس (فقط|مجرد)"), re.compile(r"مش (بس|مجرد)"), re.compile(r"أكثر من مجرد"),
]
# An <em> or <i> is not italic by itself: the rule looks for text that is actually set in
# italic, which means an inline font-style or a stylesheet rule that reaches the element.
ITALIC_HTML = re.compile(r'<(em|i|span|p|div|strong|b)\b([^>]*)>(.*?)</\1>', re.S | re.I)
ITALIC_RULE = re.compile(r'([^{}]+)\{([^{}]*font-style:\s*italic[^{}]*)\}')
ITALIC_SKIP = ('blockquote', 'cite', '.quote', 'q ')
SVG_SIZE = re.compile(r'<svg[^>]*\bwidth="(\d+)"[^>]*\bheight="(\d+)"', re.I)
TAG = re.compile(r'<[^>]+>')
SKIP_BLOCK = re.compile(r'<(script|style|noscript|svg)\b[\s\S]*?</\1>', re.I)


def visible(html):
    body = SKIP_BLOCK.sub(' ', html)
    return re.sub(r'\s+', ' ', TAG.sub(' ', body))


def scope():
    if SCOPE.exists():
        return {l.strip() for l in SCOPE.read_text().splitlines() if l.strip() and not l.startswith('#')}
    return None


def pages():
    only = scope()
    for p in sorted(ROOT.rglob('*.html')):
        s = str(p).replace('\\', '/')
        if s.startswith('./'):
            s = s[2:]
        if any(s.startswith(d) for d in SKIP_DIRS):
            continue
        if only is not None and s not in only:
            continue
        yield s, p


def main():
    fails = []
    css = ''.join(p.read_text(encoding='utf-8', errors='surrogateescape')
                  for p in ROOT.rglob('*.css') if 'node_modules' not in str(p))
    italic_sels = {}
    for sel, body in ITALIC_RULE.findall(css):
        if '@font-face' in sel or 'font-face' in body:
            continue
        italic_sels[sel.strip()] = body
    if 'tabular-nums' not in css:
        fails.append(('css', 'tabular-nums', 'no tabular-nums anywhere in the stylesheets'))
    for sel, body in re.findall(r'([^{}]+)\{([^{}]*)\}', css):
        s = sel.strip()
        if NUMERIC_SEL.search(s) and re.search(r'font-size|font-family', body) and 'font-variant-numeric' not in body:
            fails.append(('css', 'tabular-nums', s.split('\n')[0][:70] + ' styles a number and does not set tabular-nums'))
    for path, p in pages():
        html = p.read_text(encoding='utf-8', errors='surrogateescape')
        text = visible(html)
        words = max(len(text.split()), 1)
        lang = (re.search(r'<html[^>]*lang="([^"]+)"', html) or [None, ''])[1].lower()
        dashes = text.count('—') if lang.startswith('en') else 0
        if dashes > max(1, words // 500):
            fails.append((path, 'em dash', f'{dashes} in {words} words'))
        for rx in NOT_JUST:
            for m in rx.finditer(text):
                fails.append((path, 'not X, it is Y', text[max(0, m.start() - 40):m.end() + 40].strip()))
                break
        lang = (re.search(r'<html[^>]*lang="([^"]+)"', html) or [None, ''])[1]
        for m in ITALIC_HTML.finditer(html):
            attrs, inner = m.group(2), re.sub(r'<[^>]+>', '', m.group(3)).strip()
            if len(inner) < 2:
                continue
            inline = 'font-style' in attrs and 'italic' in attrs
            classes = set(re.findall(r'class="([^"]+)"', attrs)[0].split()) if 'class="' in attrs else set()
            reached = any((('.' + c) in sel and 'font-style' in body) for sel in italic_sels for body in [italic_sels[sel]]
                          for c in classes) if classes else False
            if (inline or reached) and not any(k in (m.group(0)[:80]) for k in ITALIC_SKIP):
                fails.append((path, 'arbitrary italic', f'<{m.group(1)}> {inner[:40]}'))
                break
        sizes = {int(w) for w, h in SVG_SIZE.findall(html) if w == h}
        odd = sorted(s for s in sizes if ICON_RANGE[0] <= s <= ICON_RANGE[1] and s not in ICON_SCALE)
        if odd:
            fails.append((path, 'icon scale', f'svg sizes outside the scale: {odd}'))
        # pv-cart is a hieroglyph cartouche on the home page, not a shopping cart
        if re.search(r'data-list|id="search-results"|class="[^"]*\bresults\b|id="cart-items"|class="[^"]*cart-items', html):
            if not re.search(r'class="[^"]*empty|data-empty|لا يوجد|Nothing (here|yet)|nothing yet', html, re.I):
                fails.append((path, 'empty state', 'a list can be empty and the page has no empty state'))
    show_all = '--all' in sys.argv
    if fails:
        by_rule = {}
        for f in fails:
            by_rule.setdefault(f[1], []).append(f)
        for rule, items in sorted(by_rule.items(), key=lambda kv: -len(kv[1])):
            print(f'{rule}: {len(items)}')
            for path, _, detail in (items if show_all else items[:6]):
                print(f'   {path} :: {detail}')
        print(f'ux gate: {len(fails)} problem(s)')
        return 1
    print('ux gate: six rules, no problems')
    return 0


sys.exit(main())
