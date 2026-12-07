#!/usr/bin/env python3
"""Stamp every page with a build id derived from its own bytes.

The id is the first 10 hex characters of sha256 over the page with the build
meta line removed, so it is stable, it changes exactly when the page changes,
and anyone can recompute it:

    python3 scripts/stamp-build.py --check path/to/index.html

Why not a commit sha: a page cannot contain the sha of the commit that contains
it, so a repo-written commit stamp is always one commit wrong. This id names the
bytes it is stamped into, and nothing else.
"""
import hashlib
import re
import sys
import pathlib

META = re.compile(r'<meta name="build" content="[^"]*">\n?')
ID_LEN = 10


def body(path):
    return META.sub('', path.read_text(encoding='utf-8'))


def build_id(path):
    return hashlib.sha256(body(path).encode('utf-8')).hexdigest()[:ID_LEN]


def stamp(path):
    text = path.read_text(encoding='utf-8')
    m = META.search(text)
    if not m:
        return None
    new = '<meta name="build" content="%s">\n' % build_id(path)
    if m.group(0) == new:
        return False
    path.write_text(text[:m.start()] + new + text[m.end():], encoding='utf-8')
    return True


def main(argv):
    if len(argv) > 1 and argv[1] == '--check':
        bad = 0
        for p in [pathlib.Path(a) for a in argv[2:]]:
            text = p.read_text(encoding='utf-8')
            m = META.search(text)
            want = m.group(0).rstrip('\n') if m else ''
            got = '<meta name="build" content="%s">' % build_id(p)
            if want != got:
                print('%s: %s (recompute says %s)' % (p, want or 'no stamp', got))
                bad += 1
        return 1 if bad else 0
    changed = 0
    for p in sorted(pathlib.Path('.').rglob('index.html')):
        if stamp(p):
            changed += 1
    print('stamped %d pages' % changed)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
