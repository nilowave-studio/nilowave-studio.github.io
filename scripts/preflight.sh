#!/usr/bin/env bash
# The project's own preflight: the checks that must be green before anything is pushed.
# gate.sh runs this file when it exists and FAILS when it does not, so a missing preflight
# is visible instead of silently skipped. Every check prints its own verdict; the first
# failure stops the run with a non-zero exit.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
fail=0
step() { printf '%s\n' "preflight: $*"; }
ok()   { printf '%s\n' "  ok    $*"; }
bad()  { printf '%s\n' "  FAIL  $*"; fail=1; }

step "conflict markers"
if grep -rq '^<<<<<<< ' --include=*.html --include=*.js --include=*.json --include=*.css --exclude-dir=.git .; then bad "conflict markers in the tree"; else ok "no conflict markers"; fi

step "humanizer"
if out="$(python3 scripts/humanizer-gate.py 2>&1)"; then ok "$out"; else printf '%s\n' "$out" | tail -10; bad "humanizer gate"; fi

step "brand"
if out="$(python3 scripts/brand-check.py 2>&1)"; then ok "$out"; else printf '%s\n' "$out" | tail -10; bad "brand check"; fi

step "address"
if out="$(python3 scripts/address-check.py 2>&1)"; then ok "$out"; else printf '%s\n' "$out" | tail -10; bad "address check"; fi

step "type floor"
if out="$(node scripts/check-type-floor.mjs 2>&1)"; then ok "$out"; else printf '%s\n' "$out" | tail -10; bad "type floor"; fi

step "structured data"
if out="$(node scripts/check-jsonld.mjs --require-github 2>&1)"; then ok "$out"; else printf '%s\n' "$out" | tail -10; bad "structured data"; fi

printf '%s\n' "preflight: $([ $fail -eq 0 ] && echo 'all passed' || echo 'FAILED')"
exit $fail
