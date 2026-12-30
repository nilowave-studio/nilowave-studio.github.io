#!/usr/bin/env python3
"""Refuse to publish English page copy that has not passed the Humanizer gate.

The gate is a step, not a habit: a string a page will render in English must be marked as
passed in build/humanizer.json before the build goes out. The script cannot rewrite anything —
it only refuses, the same way the alternate check refuses a broken hreflang.

Marking happens after the real pass, and only for the strings that pass:

    python3 scripts/humanizer-gate.py                    check what this tree would publish
    python3 scripts/humanizer-gate.py --all              check every string in scope, not only new ones
    python3 scripts/humanizer-gate.py --list             list unmarked strings, page by page
    python3 scripts/humanizer-gate.py --mark PAGE [...]  mark the page's current strings as passed

Scope lives in build/humanizer-scope.txt: a page nobody has scoped is not gated, so the check
can start with the pages written after the gate existed and grow without blocking the site.

Dropping the real Humanizer prompt in later changes nothing here: the pass happens outside this
script, and this script records that it happened.
"""
import glob, hashlib, io, json, os, re, sys
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
DATA = 'build/humanizer.json'
SCOPE = 'build/humanizer-scope.txt'
MIN_LEN = 20          # shorter than this is a label, not prose

SKIP_BLOCK = re.compile(r'<(script|style|noscript|svg)\b[\s\S]*?</\1>', re.I)
TAG = re.compile(r'<[^>]+>')
WS = re.compile(r'\s+')


def norm(s):
    return WS.sub(' ', s).strip()


def strings(html):
    body = SKIP_BLOCK.sub(' ', html)
    # the head carries prose a visitor reads in a result or a share card
    head = re.findall(r'<meta (?:name="description"|property="og:title"|property="og:description"|name="twitter:title"|name="twitter:description") content="([^"]*)"', html)
    text = TAG.sub('\n', body)
    out = [norm(x) for x in head] + [norm(x) for x in text.split('\n')]
    return [x for x in out if len(x) >= MIN_LEN and re.search(r'[A-Za-z]', x)]


def h(s):
    return hashlib.sha256(s.encode('utf-8')).hexdigest()[:16]


def load():
    if os.path.exists(DATA):
        return json.load(io.open(DATA, encoding='utf-8'))
    return {'passed': {}, 'note': 'sha256-16 of the normalised string -> when and how it passed'}


def scope():
    if not os.path.exists(SCOPE):
        return []
    out = []
    for line in io.open(SCOPE, encoding='utf-8'):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        out.extend(sorted(glob.glob(line)))
    return out


def baseline(path):
    """The strings this page already publishes: the copy on origin/main.

    The gate is about publishing new English, not about debt that predates it: a stylesheet fix
    must not be blocked by prose somebody wrote before the gate existed.
    """
    import subprocess
    try:
        out = subprocess.run(['git', 'show', 'origin/main:' + path], capture_output=True,
                             text=True, timeout=20)
    except Exception:
        return None
    if out.returncode != 0:
        return set()
    return {h(t) for t in strings(out.stdout)}


def check(verbose, everything=False):
    db = load()
    passed = db.get('passed', {})
    pages = scope()
    missing, total, new = [], 0, 0
    for p in pages:
        s = io.open(p, encoding='utf-8').read()
        base = None if everything else baseline(p)
        for text in strings(s):
            total += 1
            if h(text) in passed:
                continue
            if base is not None and h(text) in base:
                continue
            new += 1
            missing.append((p, text))
    if missing:
        if verbose:
            for p, t in missing:
                print('UNMARKED %s :: %s' % (p, t[:90]))
        print('humanizer gate: %d new strings of %d on %d scoped pages have not passed' % (len(missing), total, len(pages)))
        return 1
    print('humanizer gate: no new English strings on %d scoped pages (%d checked)' % (len(pages), total))
    return 0


def mark(pages, reason=None):
    db = load()
    passed = db.setdefault('passed', {})
    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    n = 0
    for p in pages:
        s = io.open(p, encoding='utf-8').read()
        for text in strings(s):
            k = h(text)
            if k in passed:
                continue
            rec = {'text': text[:120], 'at': now, 'by': 'humanizer pass'}
            if reason:
                rec['reason'] = reason
            passed[k] = rec
            n += 1
    io.open(DATA, 'w', encoding='utf-8').write(json.dumps(db, ensure_ascii=False, indent=1, sort_keys=True) + '\n')
    print('marked %d strings as passed%s' % (n, (' - ' + reason) if reason else ''))
    return 0


def main():
    args = sys.argv[1:]
    if '--list' in args:
        return check(True, everything='--all' in args)
    reason = None
    if '--reason' in args:
        reason = args[args.index('--reason') + 1]
    if '--mark' in args:
        pages = [a for a in args if not a.startswith('--') and a != reason]
        return mark(pages, reason)
    return check(False, everything='--all' in args)


if __name__ == '__main__':
    sys.exit(main())
