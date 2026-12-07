#!/usr/bin/env python3
"""Release checks for nilowave.pages.dev.

Run before any merge to main:

    python3 scripts/verify-release.py

1. Every local `src`/`href` in every page resolves to a file on disk. This is
   the check that would have caught the page-script rewrite that pointed 50+
   pages at files that did not exist.
2. Every page's build stamp matches a hash of its own bytes (see
   scripts/stamp-build.py).
3. If google-chrome is installed, five page types (both homepages, catalogue, a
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
    bad = []
    for p in pages():
        text = p.read_text(encoding='utf-8')
        m = STAMP.search(text)
        if not m:
            continue
        got = hashlib.sha256(META.sub('', text).encode('utf-8')).hexdigest()[:10]
        if got != m.group(1):
            bad.append('%s: stamp %s, bytes hash %s' % (p.relative_to(ROOT), m.group(1), got))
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


def main():
    failed = False
    for label, fn in (('asset references', check_refs), ('build stamps', check_stamps)):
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
