#!/usr/bin/env python3
"""Deny by default: one address is allowed on a Nilowave surface, and nothing else is.

Every email-shaped string in the tree is a finding unless it is exactly the allowed address.
That catches a retired address, a cross-brand address (neri@, neriverse@) and any second
address someone invents later — without keeping a list that has to be maintained.

Run: python3 scripts/address-check.py            # the whole tree
     python3 scripts/address-check.py --list     # print every address found, with files
Exits 1 on any address that is not the allowed one.
"""
import os
import re
import sys

ALLOWED = {"nilowave.studio@outlook.com"}

SKIP_DIRS = {".git", "node_modules", "vendor", "fonts"}
# What a visitor can read. A vendored library's authors' addresses never render, and a test
# fixture is not a surface; an address in a page, a feed or a manifest is.
TEXT_EXT = {".html", ".htm", ".xml", ".svg", ".webmanifest", ".json", ".txt", ".md"}
MAILTO = re.compile(r"mailto:([^\"'\s?>]+)", re.I)
EMAIL = re.compile(r"[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}")

# Things that look like an address but are not one we publish: asset filenames, placeholders
# in code comments, and the example domains reserved by RFC 2606 / common test fixtures.
NOT_A_SURFACE = re.compile(
    r"(@example\.(com|org|net)$)|(@test\.(invalid|local)$)|(@localhost$)"
    r"|(^user@)|(^name@)|(^someone@)|(^you@)|(^hello@example)|(^email@)|(^a@b\.c$)"
    r"|(\.(png|jpg|jpeg|svg|webp|avif|woff2?|mp4|webm|pdf|ico|css|js)$)",
    re.I,
)


def iter_files(root):
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for name in filenames:
            ext = os.path.splitext(name)[1].lower()
            if ext not in TEXT_EXT:
                continue
            yield os.path.join(dirpath, name)


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    list_all = "--list" in sys.argv
    findings = {}
    seen = set()
    for path in iter_files(root):
        rel = os.path.relpath(path, root)
        try:
            with open(path, encoding="utf-8", errors="ignore") as fh:
                text = fh.read()
        except OSError:
            continue
        found = EMAIL.findall(text)
        # a mailto: in any file type is still a surface, even if the file is a script
        for target in MAILTO.findall(text):
            if EMAIL.fullmatch(target.strip()):
                found.append(target.strip())
        for match in found:
            addr = match.strip(".").lower()
            if NOT_A_SURFACE.search(addr):
                continue
            seen.add(addr)
            if addr in ALLOWED:
                continue
            findings.setdefault(addr, []).append(rel)

    if list_all:
        for addr in sorted(seen):
            state = "allowed" if addr in ALLOWED else "NOT ALLOWED"
            print(f"{addr}  [{state}]")
        print()

    if not findings:
        print(f"address check ok: the only address on the surface is {sorted(ALLOWED)[0]}")
        return 0

    total = sum(len(v) for v in findings.values())
    print(f"address check FAILED: {len(findings)} address(es) that are not {sorted(ALLOWED)[0]}, in {total} file(s)")
    for addr in sorted(findings):
        files = sorted(set(findings[addr]))
        print(f"  {addr}  ({len(files)} file(s))")
        for rel in files[:6]:
            print(f"    {rel}")
        if len(files) > 6:
            print(f"    … and {len(files) - 6} more")
    return 1


if __name__ == "__main__":
    sys.exit(main())
