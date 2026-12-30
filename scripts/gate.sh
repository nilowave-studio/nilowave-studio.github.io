#!/usr/bin/env bash
# One gate, every project. Runs every check that exists in the tree it is pointed at, refuses
# loudly on the first real problem, and says plainly what it refuses and why.
#
#   bash scripts/gate.sh            # this project
#   bash scripts/gate.sh /path/to/other/project
#
# A project opts into a check by having the script. That is the whole contract: nothing here
# knows the name of a page or a brand, so the same file works on the site, the store and the
# portal. A check that is present and fails stops the gate; a check that is absent is reported
# as "not in this project", never silently skipped.
set -uo pipefail

ROOT="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
cd "$ROOT" || { echo "gate: cannot enter $ROOT"; exit 1; }

fail=0
ran=0
skipped=()

say() { printf '%s\n' "$*"; }
pass() { say "ok    $1"; ran=$((ran+1)); }
bad() { say "FAIL  $1"; fail=1; ran=$((ran+1)); }

say "gate: $ROOT"
say ""

# ---- 0. the project's own manifest -------------------------------------------
# A project declares its checks in gate.checks at the root: one per line, "name|command".
# The gate runs exactly what is declared, and then prints every check it knows about
# globally that this project did not declare — silence has to be visible, or a project
# that has never heard of a check looks clean.
#
#   conflict-markers|grep -rq '^<<<<<<< ' --include=*.html . || exit 1
#   humanizer|python3 scripts/humanizer-gate.py
#
# The command's exit status is the verdict: 0 passes, anything else fails.
MANIFEST="$ROOT/gate.checks"
GLOBAL_CHECKS="conflict-markers address humanizer alternates structured-data asset-versions policy-dates generated-in-sync cited-promises preflight"
if [ -f "$MANIFEST" ]; then
  declare -a DECLARED=()
  while IFS= read -r line; do
    case "$line" in ''|'#'*) continue ;; esac
    name="${line%%|*}"
    cmd="${line#*|}"
    DECLARED+=("$name")
    if out="$(bash -c "$cmd" 2>&1)"; then pass "$name"; else say "$out" | tail -15; bad "$name"; fi
  done < "$MANIFEST"
  undeclared=""
  for g in $GLOBAL_CHECKS; do
    hit=0
    for d in "${DECLARED[@]:-}"; do [ "$d" = "$g" ] && hit=1; done
    [ $hit -eq 0 ] && undeclared="$undeclared $g"
  done
  if [ -n "$undeclared" ]; then say "not declared by this project:$undeclared"; fi
  say ""
  say "gate: $ran checks ran from gate.checks, $([ $fail -eq 0 ] && echo 'all passed' || echo 'FAILED')"
  exit $fail
fi

# ---- 1. things that are checked in place, no script needed --------------------
# conflict markers: a resolved merge that left them ships pages whose first bytes are <<<<<<<
markers="$(grep -rl '^<<<<<<< ' --include=*.html --include=*.js --include=*.json --include=*.css . 2>/dev/null | grep -v '^./.git/' | head -5)"
if [ -n "$markers" ]; then say "$markers"; bad "conflict markers in the tree"; else pass "no conflict markers"; fi

# a retired address printed on a page: the brand check, when the project has one
if [ -f scripts/address-check.py ]; then
  if out="$(python3 scripts/address-check.py 2>&1)"; then pass "address check"; else say "$out"; bad "address check"; fi
else skipped+=("address-check.py"); fi

# a page that cites another page's promise
if [ -f scripts/claim-check.py ]; then
  if out="$(python3 scripts/claim-check.py 2>&1)"; then pass "cited promises exist"; else say "$out"; bad "cited promises"; fi
else skipped+=("claim-check.py"); fi

# hreflang that points at the wrong translation
if [ -f scripts/alternates-check.py ]; then
  if out="$(python3 scripts/alternates-check.py 2>&1)"; then pass "alternates"; else say "$out"; bad "alternates"; fi
else skipped+=("alternates-check.py"); fi

# structured data that names another page
if [ -f scripts/jsonld-check.py ]; then
  if out="$(python3 scripts/jsonld-check.py 2>&1)"; then pass "structured data"; else say "$out"; bad "structured data"; fi
else skipped+=("jsonld-check.py"); fi

# English prose that has not passed the Humanizer gate
if [ -f scripts/humanizer-gate.py ]; then
  if out="$(python3 scripts/humanizer-gate.py 2>&1)"; then pass "humanizer gate"; else say "$out"; bad "humanizer gate"; fi
else skipped+=("humanizer-gate.py"); fi

# an asset reference whose ?v= is not the hash of the file it points at
if [ -f scripts/asset-versions.py ]; then
  if out="$(python3 scripts/asset-versions.py --check 2>&1)"; then pass "asset versions"; else say "$out"; bad "asset versions"; fi
else skipped+=("asset-versions.py"); fi

# a policy page edited without a new date
if [ -f scripts/policy-dates.py ]; then
  if out="$(python3 scripts/policy-dates.py --check 2>&1)"; then pass "policy dates"; else say "$out"; bad "policy dates"; fi
else skipped+=("policy-dates.py"); fi

# a generated file committed out of sync with its source
if [ -f build/mw/build.py ]; then
  if out="$(python3 build/mw/build.py --check 2>&1)"; then pass "generated middleware in sync"; else say "$out"; bad "generated middleware in sync"; fi
else skipped+=("build/mw/build.py"); fi

# ---- 2. the whole project's own preflight, if it has one ---------------------
if [ -f scripts/preflight.sh ]; then
  if out="$(bash scripts/preflight.sh 2>&1)"; then pass "project preflight"; else say "$out" | tail -25; bad "project preflight"; fi
else bad "project preflight: scripts/preflight.sh is missing, so nothing checked the tree before a push"; fi

say ""
if [ ${#skipped[@]} -gt 0 ]; then say "not in this project: ${skipped[*]}"; fi
say "gate: $ran checks ran, $([ $fail -eq 0 ] && echo 'all passed' || echo 'FAILED')"
exit $fail
