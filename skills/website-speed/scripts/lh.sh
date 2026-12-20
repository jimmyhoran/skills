#!/usr/bin/env bash
# Median-of-3 Lighthouse check, mobile and desktop, for one or more URLs.
# Usage: bash lh.sh <url> [<url>...]
# Needs Node (the version Lighthouse requires), jq, and Chrome or CHROME_PATH.
# LH_CHROME_FLAGS adds Chrome flags, e.g. --ignore-certificate-errors for https-proxy.mjs (never for a deployed URL).
# Reports go to .lh/<page>/<form factor>-<run>.json. Never run two copies at once.
set -euo pipefail
export LC_ALL=C # in some locales sort -n reads 0.98 as 98
[ "$#" -gt 0 ] || { echo "usage: $0 <url> [<url>...]" >&2; exit 64; }
mkdir -p .lh

# One Lighthouse version for the whole task. Delete .lh/lighthouse-version to move on, and note it in PERF.md.
[ -s .lh/lighthouse-version ] || npm view lighthouse version > .lh/lighthouse-version
lh="lighthouse@$(cat .lh/lighthouse-version)"
cats=performance,accessibility,best-practices,seo

for url in "$@"; do
  dir=".lh/$(printf '%s' "$url" | sed -E 's#^[a-zA-Z]+://##; s#[^A-Za-z0-9]+#_#g')"
  mkdir -p "$dir"
  for ff in mobile desktop; do
    for i in 1 2 3; do
      out="$dir/$ff-$i"
      # shellcheck disable=SC2046 # the preset flag must split into its own word, or vanish
      npx -y "$lh" "$url" --quiet --chrome-flags="--headless=new ${LH_CHROME_FLAGS:-}" --only-categories="$cats" \
        --output=json --output-path="$out.json" $([ "$ff" = desktop ] && echo --preset=desktop) \
        2>"$out.log" || { echo "Lighthouse failed: $url $ff run $i" >&2; tail -n 20 "$out.log" >&2; exit 1; }
      jq -e '.runtimeError == null and .categories.performance.score != null' "$out.json" >/dev/null || {
        echo "No score: $url $ff run $i: $(jq -r '.runtimeError.message // "unknown error"' "$out.json")" >&2; exit 1; }
    done

    median=$(for i in 1 2 3; do printf '%s %s\n' "$(jq '.categories.performance.score' "$dir/$ff-$i.json")" "$dir/$ff-$i.json"; done |
      sort -n | sed -n 2p | cut -d' ' -f2-)
    echo "== $url | $ff | $lh | median run: $median"
    jq -r '(.requestedUrl // "") as $a | (.finalDisplayedUrl // $a) as $b
      | (($a | capture("^(?<o>[^/]*//[^/]+)") | .o) // $a) as $from | (($b | capture("^(?<o>[^/]*//[^/]+)") | .o) // $b) as $to
      | if $from != $to then "WARNING: \($from) redirected to \($to), so these runs measured \($to)" else empty end' "$median"
    jq -rs --arg cats "$cats" '
      ($cats | split(",")) as $ids
      | [$ids[] as $c | [.[].categories[$c].score] as $raw
         | if any($raw[]; . == null) then "\($c) n/a (a run returned no score)"
           else ($raw | map(. * 100 | round)) as $s
             | "\($c) \($s | sort | .[1]) (runs \($s | map(tostring) | join("/")))" end]
      | "medians: " + join(" · ")' "$dir/$ff-1.json" "$dir/$ff-2.json" "$dir/$ff-3.json"

    echo "points lost per metric (median run):"
    jq -r '. as $r | $r.categories.performance.auditRefs | map(select(.weight > 0)) as $m
      | ($m | map(.weight) | add) as $total
      | $m[] | $r.audits[.id] as $a
      | "\(100 * .weight / $total * (1 - $a.score) * 10 | round / 10)\t\(.id)\t\($a.displayValue)"' "$median" |
      sort -rn | sed 's/^/  -/'

    if [ "$(jq '.categories.performance.score == 1' "$median")" = false ]; then
      echo "fixes, by estimated LCP+FCP+TBT saving in ms (layout-shift-only fixes come last; check CLS points above):"
      jq -r '[.audits[] | select(.score != null and .score < 1 and .metricSavings != null)]
        | sort_by(-((.metricSavings.LCP // 0) + (.metricSavings.FCP // 0) + (.metricSavings.TBT // 0)))
        | .[] | "  \(.id)  \(.metricSavings | with_entries(select(.value > 0)) | tostring)  \(.title)"' "$median"
    fi
  done
done
