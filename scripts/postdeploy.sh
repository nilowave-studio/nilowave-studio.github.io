#!/usr/bin/env bash
# Post-deploy check for nilowave.pages.dev. Read-only: GETs to the live host only.
#
#   bash scripts/postdeploy.sh                  # checks https://nilowave.pages.dev
#   bash scripts/postdeploy.sh https://…        # checks another host
#
# Exit 0 = every page answered 200, in its own language, with the words that must not move.
# Exit 1 = something is broken; the deploy should stop and say so.
#
# A redirect is a failure even when it lands somewhere valid: it hides a wrong-language
# or moved page from a check that only reads the status code. No -L on purpose.
set -uo pipefail

BASE="${1:-https://nilowave.pages.dev}"
BASE="${BASE%/}"
fail=0

say() { printf '%s\n' "$*"; }

# check <path> <lang> <must-contain> [<must-contain> ...]
check() {
  local path="$1" want="$2"; shift 2
  local tmp out code loc body lang ok
  tmp="$(mktemp)"
  out="$(curl -sS -o "$tmp" -w '%{http_code}|%{redirect_url}' --max-time 20 \
        -H 'cache-control: no-cache' "$BASE$path?cb=$(date +%s%N)")" || out="000|"
  code="${out%%|*}"; loc="${out#*|}"
  body="$(cat "$tmp")"
  lang="$(printf '%s' "$body" | grep -o '<html[^>]*lang="[^"]*"' | head -1 | sed 's/.*lang="//;s/"//')"
  ok=1
  [ "$code" = "200" ] || { say "FAIL $path -> $code ${loc:+($loc)}"; ok=0; }
  [ -z "$loc" ] || { say "FAIL $path redirects to $loc"; ok=0; }
  case "$want" in
    ar) case "$lang" in ar*) ;; *) say "FAIL $path lang=$lang want ar"; ok=0;; esac ;;
    en) case "$lang" in en*) ;; *) say "FAIL $path lang=$lang want en"; ok=0;; esac ;;
  esac
  # case, not grep -q: on a 250KB body grep -q exits early, printf takes SIGPIPE, and
  # pipefail turns a found needle into a failure.
  for needle in "$@"; do
    case "$body" in *"$needle"*) ;; *) say "FAIL $path missing: $needle"; ok=0;; esac
  done
  [ "$ok" = "1" ] && say "ok   $code $path"
  [ "$ok" = "1" ] || fail=1
  rm -f "$tmp"
}

# Pages, in both languages. The needles are the ones that would hurt if they moved:
# the studio slogan, the store price, the free-tool promise, the Club price.
check /                en "From the land of the Nile to the world" "Tools that flow"
check /ar/             ar "أدوات تنساب" "نايلو ويف"
check /catalog/        en "Nilowave catalog"
check /tools/          en "Small tools, real time saved"
check /club/           en '$39'
check /course/         en "Freelance Course"
check /studio/         en "Four tools, one studio"
check /trust/          en "Trust"
check /ar/trust/       ar "الثقة"

# The apps, which people install: their shells must answer, and so must their manifests.
check /nilo-freelance/  en "Nilo Freelance"
check /nilo-finishes/   ar "Nilo Finishes"
check /nilo-cars/       en "Nilo Cars"
check /nilo-courses/    en "Nilo Courses"
for app in nilo-cars nilo-courses; do
  code="$(curl -sS -o /dev/null -w '%{http_code}' --max-time 15 "$BASE/$app/manifest.webmanifest?cb=$(date +%s%N)")"
  if [ "$code" = "200" ]; then say "ok   200 /$app/manifest.webmanifest"; else say "FAIL /$app/manifest.webmanifest -> $code"; fail=1; fi
done

# The service workers must be served, and their cache name must carry the build,
# or a device keeps the previous files.
for app in nilo-freelance nilo-finishes; do
  sw="$(curl -sS --max-time 15 "$BASE/$app/sw.js?cb=$(date +%s%N)")"
  if printf '%s' "$sw" | grep -q "const CACHE = '$app-' + BUILD"; then
    say "ok   200 /$app/sw.js (build-derived cache)"
  else
    say "FAIL /$app/sw.js has no build-derived cache name"; fail=1
  fi
done

[ "$fail" = "0" ] && say "postdeploy: all checks passed" || say "postdeploy: FAILURES above"
exit "$fail"
