#!/usr/bin/env python3
"""Generate the site's app directories from the standalone app repositories.

The standalone repo is the only source. This copies its shipped files into the site
folder and stamps the service worker cache with a hash of what it copied, so every
real content change produces a new cache name and an open tab picks the update up.

Usage:
  python3 scripts/sync_apps.py --app finishes --from /tmp/app-nilo-finishes
  python3 scripts/sync_apps.py --app freelance --from /tmp/app-nilo-freelance
  python3 scripts/sync_apps.py --all            # uses the default checkouts
"""
import argparse, hashlib, json, os, shutil, subprocess, sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_SRC = {
    "finishes": "/tmp/app-nilo-finishes",
    "freelance": "/tmp/app-nilo-freelance",
}
DEST = {
    "finishes": os.path.join(REPO, "nilo-finishes"),
    "freelance": os.path.join(REPO, "nilo-freelance"),
}
SKIP_TOP = {".git", ".github", "docs", "node_modules", ".gitignore"}
SKIP_NAMES = {"README.md", "README.ar.md", "CHANGELOG.md", "LICENSE", "LICENCE"}


def shipped(root):
    out = []
    for base, dirs, files in os.walk(root):
        dirs[:] = [d for d in dirs if d not in SKIP_TOP]
        for f in files:
            if f in SKIP_NAMES:
                continue
            p = os.path.join(base, f)
            rel = os.path.relpath(p, root)
            if rel in ("sw.js",):
                continue
            out.append(rel)
    return sorted(out)


def copy_app(name, src):
    dst = DEST[name]
    if not os.path.isdir(src):
        sys.exit("missing source checkout: " + src)
    for base, dirs, files in os.walk(src):
        dirs[:] = [d for d in dirs if d not in SKIP_TOP]
        relbase = os.path.relpath(base, src)
        target = dst if relbase == "." else os.path.join(dst, relbase)
        os.makedirs(target, exist_ok=True)
        for f in files:
            if f in SKIP_NAMES:
                continue
            shutil.copy2(os.path.join(base, f), os.path.join(target, f))
    return dst


def content_hash(root, rels):
    h = hashlib.sha256()
    for rel in rels:
        with open(os.path.join(root, rel), "rb") as fh:
            h.update(rel.encode())
            h.update(hashlib.sha256(fh.read()).digest())
    return h.hexdigest()[:12]


HOST_FROM = "https://nilowave-studio.github.io/"
HOST_TO = "https://nilowave.pages.dev/"


def rewrite_hosts(dst):
    """The standalone build points at its own github.io home; the site copy must not."""
    changed = 0
    for base, dirs, files in os.walk(dst):
        for f in files:
            if not f.endswith((".html", ".json", ".xml", ".webmanifest", ".js", ".txt")):
                continue
            path = os.path.join(base, f)
            with open(path, encoding="utf-8") as fh:
                text = fh.read()
            if "nilowave-studio.github.io" not in text:
                continue
            text = text.replace(HOST_FROM, HOST_TO).replace("nilowave-studio.github.io", "nilowave.pages.dev")
            open(path, "w", encoding="utf-8").write(text)
            changed += 1
    return changed


def stamp_sw(name, dst, digest, files):
    sw = os.path.join(dst, "sw.js")
    src_sw = open(sw, encoding="utf-8").read()
    cache = "%s-v%s" % (name, digest)
    import re
    out = re.sub(r"const CACHE = '[^']*';", "const CACHE = '%s';" % cache, src_sw, count=1)
    # a new worker takes over at once instead of waiting for every tab to close
    if "skipWaiting()" not in out.split("self.addEventListener('message'")[0]:
        out = out.replace(
            "self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });",
            "self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });")
    if "clients.claim()" not in out:
        out = out.replace("self.skipWaiting() });", "self.skipWaiting(); self.clients.claim(); });")
    open(sw, "w", encoding="utf-8").write(out)
    return cache


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--app", choices=sorted(DEFAULT_SRC))
    ap.add_argument("--source")
    ap.add_argument("--all", action="store_true")
    a = ap.parse_args()
    jobs = []
    if a.all:
        jobs = [(n, DEFAULT_SRC[n]) for n in sorted(DEFAULT_SRC)]
    else:
        jobs = [(a.app, a.source or DEFAULT_SRC[a.app])]
    report = {}
    for name, src in jobs:
        dst = copy_app(name, src)
        host_files = rewrite_hosts(dst)
        rels = shipped(dst)
        digest = content_hash(dst, rels)
        cache = stamp_sw(name, dst, digest, rels)
        rev = subprocess.run(["git", "-C", src, "rev-parse", "--short", "HEAD"],
                             capture_output=True, text=True).stdout.strip()
        report[name] = {"from": src, "repo_rev": rev, "cache": cache,
                        "files": len(rels), "host_rewrites": host_files,
                        "dest": os.path.relpath(dst, REPO)}
        print(json.dumps(report[name], ensure_ascii=False))
    open(os.path.join(REPO, "scripts", "sync-report.json"), "w").write(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
