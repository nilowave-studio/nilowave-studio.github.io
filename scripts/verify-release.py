#!/usr/bin/env python3
"""Release checks for nilowave.pages.dev.

Run before any merge to main:

    python3 scripts/verify-release.py

1. Every local `src`/`href` in every page resolves to a file on disk. This is
   the check that would have caught the page-script rewrite that pointed 50+
   pages at files that did not exist.
2. Every page's build stamp names a commit on this branch (see
   scripts/stamp-build.mjs, which writes `git rev-parse --short HEAD`). The stamp
   is the build the page was last cut in, not a hash of its bytes, so editing a
   page does not invalidate it: a stamp passes when it equals HEAD or is an
   ancestor of HEAD. A stamp naming a commit this branch does not have means the
   page came in from another build.
3. Every page that carries a header also carries a non-empty og:title, so a
   shared link never falls back to the bare URL. The six pages that shipped
   without one were only caught by hand.
4. Every page loads assets/nav/nav.css with the same, newest ?v=. A page left on
   an older version keeps the old sheet in visitors' caches after a nav change,
   and a page with no ?v= cannot be busted at all.
5. If google-chrome is installed, five page types (both homepages, catalogue, a
   product, a tool) are loaded and two computed values of rules that live in
   assets/nav/nav.css are read back. This is the check that fails loudly when a
   shared rule reaches only the pages that link nav.css.

Exit code is non-zero if anything fails.
"""
import hashlib
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
META = re.compile(r'<meta name="build" content="[^"]*">\n?')
STAMP = re.compile(r'<meta name="build" content="([^"]*)">')
HEADER = re.compile(r'<header\b', re.I)
OG_TITLE = re.compile(r'<meta property="og:title" content="([^"]*)"')
NAV_CSS_REF = re.compile(r'nav\.css(\?v=(\d+))?["\']')
REF = re.compile(r'(?:src|href)="(/[^"#?]+\.(?:js|css|webp|png|jpg|jpeg|svg|woff2|json|webmanifest))(?:\?[^"]*)?"')

PROBE_PAGES = {
    'home-en': 'index.html',
    'home-ar': 'ar/index.html',
    'catalog': 'catalog/index.html',
    'product': 'products/arabic-rtl-starter/index.html',
    'tool': 'tools/nilometer/index.html',
}
PROBE = """<script>
window.addEventListener('load',function(){
 setTimeout(function(){
  var b=document.querySelector('header.nv .brand');
  var r={
   scrollPad:getComputedStyle(document.documentElement).scrollPaddingTop,
   brandTransition:b?getComputedStyle(b).transitionDuration:'',
   navSheet:[].some.call(document.styleSheets,function(s){return (s.href||'').indexOf('/assets/nav/nav.css')>-1;})
  };
  document.title='PROBE '+JSON.stringify(r);
 },900);
});
</script>"""


def pages():
    return sorted(p for p in ROOT.rglob('index.html') if '.git' not in p.parts)


def check_refs():
    bad = []
    for p in pages():
        text = p.read_text(encoding='utf-8')
        for ref in REF.findall(text):
            if not (ROOT / ref.lstrip('/')).exists():
                bad.append('%s -> %s' % (p.relative_to(ROOT), ref))
    return bad


def check_stamps():
    """Stamp = the commit the page was stamped at (scripts/stamp-build.mjs writes
    `git rev-parse --short HEAD`). Pass when it is HEAD or an ancestor of HEAD."""
    try:
        head = subprocess.run(
            ['git', 'rev-parse', '--short', 'HEAD'], cwd=str(ROOT),
            capture_output=True, text=True, check=True).stdout.strip()
        history = subprocess.run(
            ['git', 'rev-list', '--abbrev-commit', 'HEAD'], cwd=str(ROOT),
            capture_output=True, text=True, check=True).stdout.split()
    except (subprocess.CalledProcessError, OSError) as exc:
        return ['git could not read HEAD: %s' % exc]
    known = set(history)
    bad = []
    for p in pages():
        rel = p.relative_to(ROOT).as_posix()
        if rel.startswith('preview/'):
            continue  # stamp-build.mjs leaves preview/ alone
        text = p.read_text(encoding='utf-8')
        m = STAMP.search(text)
        if not m:
            bad.append('%s: no build stamp' % rel)
            continue
        stamp = m.group(1)
        if stamp not in known:
            bad.append('%s: stamp %s is not a commit on this branch (HEAD %s)' % (rel, stamp, head))
    return bad


def html_files():
    return sorted(p for p in ROOT.rglob('*.html') if '.git' not in p.parts)


def check_og_title():
    """A page with a header is a page people land on from a link: it needs an
    og:title, or the share card shows the bare URL."""
    bad = []
    for p in html_files():
        rel = p.relative_to(ROOT).as_posix()
        if rel.startswith('preview/'):
            continue
        text = p.read_text(encoding='utf-8')
        if not HEADER.search(text):
            continue
        m = OG_TITLE.search(text)
        if not m:
            bad.append('%s: has a header but no og:title' % rel)
        elif not m.group(1).strip():
            bad.append('%s: og:title is empty' % rel)
    return bad


def check_nav_version():
    """Every page must load nav.css with one and the same ?v=: the newest one in
    the tree. Bumping the version means bumping every page; this lists the pages
    left behind, and any page that loads the sheet with no ?v= at all."""
    refs = {}
    for p in html_files():
        rel = p.relative_to(ROOT).as_posix()
        if rel.startswith('preview/'):
            continue
        for m in NAV_CSS_REF.finditer(p.read_text(encoding='utf-8')):
            refs.setdefault(rel, []).append(m.group(2))
    versions = [int(v) for vs in refs.values() for v in vs if v]
    if not versions:
        return []
    newest = max(versions)
    bad = []
    for rel, vs in sorted(refs.items()):
        if None in vs:
            bad.append('%s: loads nav.css with no ?v=, so a nav change never reaches it' % rel)
        stale = sorted({v for v in vs if v and int(v) != newest})
        if stale:
            bad.append('%s: nav.css?v=%s, newest in the tree is v=%d' % (rel, ','.join(stale), newest))
    return bad


def check_nav_css():
    chrome = shutil.which('google-chrome') or shutil.which('chromium')
    if not chrome:
        return None, 'google-chrome not installed, skipped'
    server = subprocess.Popen(
        [sys.executable, '-m', 'http.server', '8765', '--bind', '127.0.0.1'],
        cwd=str(ROOT), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    bad = []
    try:
        import time
        time.sleep(1.5)
        with tempfile.TemporaryDirectory() as tmp:
            for name, rel in PROBE_PAGES.items():
                src = ROOT / rel
                if not src.exists():
                    bad.append('%s: missing page %s' % (name, rel))
                    continue
                probe = pathlib.Path(tmp) / ('probe-%s.html' % name)
                probe.write_text(src.read_text(encoding='utf-8').replace('</body>', PROBE + '</body>'), encoding='utf-8')
                shutil.copy(probe, ROOT / ('__probe-%s.html' % name))
                try:
                    dom = subprocess.run(
                        [chrome, '--headless=new', '--disable-gpu', '--no-sandbox',
                         '--virtual-time-budget=6000', '--dump-dom',
                         'http://127.0.0.1:8765/__probe-%s.html' % name],
                        capture_output=True, text=True, timeout=60).stdout
                finally:
                    (ROOT / ('__probe-%s.html' % name)).unlink(missing_ok=True)
                m = re.search(r'<title>PROBE (\{.*?\})</title>', dom)
                if not m:
                    bad.append('%s: probe did not run' % name)
                    continue
                import json
                r = json.loads(m.group(1))
                if r['scrollPad'] != '84px':
                    bad.append('%s: html scroll-padding-top is %r, nav.css says 84px' % (name, r['scrollPad']))
                if not r['navSheet']:
                    bad.append('%s: /assets/nav/nav.css is not loaded' % name)
                if r['brandTransition'] in ('', '0s'):
                    bad.append('%s: header brand transition is %r' % (name, r['brandTransition']))
    finally:
        server.terminate()
    return bad, 'checked %d page types' % len(PROBE_PAGES)



APP_DIRS = ('nilo-finishes', 'nilo-freelance')
APP_SKIP = {'.git', 'node_modules'}


def check_apps():
    """The two app folders are builds of their own repos. Two things must hold or
    the build stops here: no retired host anywhere in them (the apps are published
    at nilowave.pages.dev, and a share link or canonical naming the github.io
    mirror sends people to the mirror), and every path an app's sw.js precaches
    exists on disk (caches.addAll rejects on one missing file, so the worker never
    installs and updates stop arriving)."""
    bad = []
    for app in APP_DIRS:
        if not os.path.isdir(app):
            continue
        for root, dirs, files in os.walk(app):
            dirs[:] = [d for d in dirs if d not in APP_SKIP]
            for name in files:
                path = os.path.join(root, name)
                if os.path.splitext(name)[1].lower() in ('.mp4', '.pdf', '.woff2', '.woff', '.ttf',
                                                         '.png', '.jpg', '.jpeg', '.webp', '.ico', '.gif', '.zip'):
                    continue
                try:
                    text = open(path, encoding='utf-8', errors='ignore').read()
                except OSError:
                    continue
                if 'nilowave-studio.github.io' in text:
                    bad.append('%s: retired host nilowave-studio.github.io' % path)
        sw = os.path.join(app, 'sw.js')
        if not os.path.isfile(sw):
            bad.append('%s: no sw.js' % app)
            continue
        src = open(sw, encoding='utf-8').read()
        m = re.search(r"const FILES = \[(.*?)\];", src, re.S)
        if not m:
            bad.append('%s: sw.js has no FILES list' % app)
            continue
        for listed in re.findall(r"'([^']+)'", m.group(1)):
            if listed == './':
                continue
            if not os.path.exists(os.path.join(app, listed)):
                bad.append('%s: sw.js precaches %s, not on disk' % (app, listed))
    return bad


def main():
    failed = False
    for label, fn in (('asset references', check_refs), ('build stamps', check_stamps),
                      ('og:title on pages with a header', check_og_title),
                      ('nav.css version', check_nav_version),
                      ('app builds', check_apps)):
        bad = fn()
        if bad:
            failed = True
            print('FAIL %s (%d)' % (label, len(bad)))
            for line in bad[:20]:
                print('  ' + line)
        else:
            print('ok   %s' % label)
    bad, note = check_nav_css()
    if bad is None:
        print('skip nav.css computed values (%s)' % note)
    elif bad:
        failed = True
        print('FAIL nav.css computed values')
        for line in bad:
            print('  ' + line)
    else:
        print('ok   nav.css computed values (%s)' % note)
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main())
