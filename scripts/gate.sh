#!/usr/bin/env bash
# One gate, every project. Runs every check that exists in the tree it is pointed at, refuses
# loudly on the first real problem, and says plainly what it refuses and why.
#
#   bash scripts/gate.sh            # this project
#   bash scripts/gate.sh /path/to/other/project
#
# A project declares its checks in `gate.manifest` at its root, one per line:
#
#   name<TAB>command
#
# A line whose name starts with `~` is advisory: it runs, prints, and does not fail the gate.
# Lines starting with # are comments. With a manifest, the gate runs exactly what is declared,
# then names every check it knows about globally that this project has not declared — silence
# is not the same as passing.
#
# Without a manifest the older contract still holds: a project opts in by having the script,
# and an absent script is reported as "not in this project", never silently skipped.
set -uo pipefail

ROOT="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
cd "$ROOT" || { echo "gate: cannot enter $ROOT"; exit 1; }

fail=0
ran=0
skipped=()
undeclared=()

say() { printf '%s\n' "$*"; }
pass() { say "ok    $1"; ran=$((ran+1)); }
warn() { say "warn  $1"; ran=$((ran+1)); }
bad()  { say "FAIL  $1"; fail=1; ran=$((ran+1)); }

say "gate: $ROOT"
say ""

# ---- 1. things that are checked in place, no script needed --------------------
# conflict markers: a resolved merge that left them ships pages whose first bytes are <<<<<<<
markers="$(grep -rl '^<<<<<<< ' --include=*.html --include=*.js --include=*.json --include=*.css . 2>/dev/null | grep -v '^./.git/' | head -5)"
if [ -n "$markers" ]; then say "$markers"; bad "conflict markers in the tree"; else pass "no conflict markers"; fi

# the checks this gate knows by name, and the script each one lives in
GLOBAL_NAMES=(address-check claim-check alternates jsonld humanizer asset-versions policy-dates mw-build preflight)
GLOBAL_SCRIPTS=(scripts/address-check.py scripts/claim-check.py scripts/alternates-check.py scripts/jsonld-check.py scripts/humanizer-gate.py scripts/asset-versions.py scripts/policy-dates.py build/mw/build.py scripts/preflight.sh)

# ---- 2. the project's own manifest, when it has one ---------------------------
if [ -f gate.manifest ]; then
  say ""
  say "manifest: gate.manifest"
  manifest_commands=""
  while IFS= read -r line || [ -n "$line" ]; do
    case "$line" in ''|'#'*) continue ;; esac
    name="${line%%$'\t'*}"
    cmd="${line#*$'\t'}"
    if [ "$name" = "$line" ] || [ -z "${cmd:-}" ]; then
      say "FAIL  malformed manifest line: $line"; fail=1; continue
    fi
    manifest_commands="$manifest_commands $cmd"
    case "$name" in
      '~'*)
        label="${name#\~}"
        if out="$(bash -c "$cmd" 2>&1)"; then warn "$label (advisory)"; else say "$(printf '%s' "$out" | tail -6)"; warn "$label (advisory, failing)"; fi
        ;;
      *)
        if out="$(bash -c "$cmd" 2>&1)"; then
          pass "$name"
        else
          say "$(printf '%s' "$out" | tail -12)"
          bad "$name"
        fi
        ;;
    esac
  done < gate.manifest

  # a check this gate knows about that the manifest never mentions is named, not assumed
  i=0
  for g in "${GLOBAL_SCRIPTS[@]}"; do
    if [ -f "$g" ]; then
      case "$manifest_commands" in
        *"$g"*) ;;
        *) undeclared+=("${GLOBAL_NAMES[$i]}") ;;
      esac
    else
      skipped+=("$g")
    fi
    i=$((i+1))
  done
else
  # ---- 3. the older contract: a project opts in by having the script ----------
  if [ -f scripts/address-check.py ]; then
    if out="$(python3 scripts/address-check.py 2>&1)"; then pass "address check"; else say "$out"; bad "address check"; fi
  else skipped+=("address-check.py"); fi

  if [ -f scripts/claim-check.py ]; then
    if out="$(python3 scripts/claim-check.py 2>&1)"; then pass "cited promises exist"; else say "$out"; bad "cited promises"; fi
  else skipped+=("claim-check.py"); fi

  if [ -f scripts/alternates-check.py ]; then
    if out="$(python3 scripts/alternates-check.py 2>&1)"; then pass "alternates"; else say "$out"; bad "alternates"; fi
  else skipped+=("alternates-check.py"); fi

  if [ -f scripts/jsonld-check.py ]; then
    if out="$(python3 scripts/jsonld-check.py 2>&1)"; then pass "structured data"; else say "$out"; bad "structured data"; fi
  else skipped+=("jsonld-check.py"); fi

  if [ -f scripts/humanizer-gate.py ]; then
    if out="$(python3 scripts/humanizer-gate.py 2>&1)"; then pass "humanizer gate"; else say "$out"; bad "humanizer gate"; fi
  else skipped+=("humanizer-gate.py"); fi

  if [ -f scripts/asset-versions.py ]; then
    if out="$(python3 scripts/asset-versions.py --check 2>&1)"; then pass "asset versions"; else say "$out"; bad "asset versions"; fi
  else skipped+=("asset-versions.py"); fi

  if [ -f scripts/policy-dates.py ]; then
    if out="$(python3 scripts/policy-dates.py --check 2>&1)"; then pass "policy dates"; else say "$out"; bad "policy dates"; fi
  else skipped+=("policy-dates.py"); fi

  if [ -f build/mw/build.py ]; then
    if out="$(python3 build/mw/build.py --check 2>&1)"; then pass "generated middleware in sync"; else say "$out"; bad "generated middleware in sync"; fi
  else skipped+=("build/mw/build.py"); fi

  if [ -f scripts/preflight.sh ]; then
    if out="$(bash scripts/preflight.sh 2>&1)"; then pass "project preflight"; else say "$out" | tail -25; bad "project preflight"; fi
  else skipped+=("scripts/preflight.sh"); fi
fi

say ""
if [ ${#skipped[@]} -gt 0 ]; then say "not in this project: ${skipped[*]}"; fi
if [ ${#undeclared[@]} -gt 0 ]; then say "known to the gate, not declared in gate.manifest: ${undeclared[*]}"; fi
say "gate: $ran checks ran, $([ $fail -eq 0 ] && echo 'all passed' || echo 'FAILED')"
exit $fail
