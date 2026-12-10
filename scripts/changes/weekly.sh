#!/usr/bin/env bash
# The weekly source check (scripts/changes/check.mjs) as the Jenkins job ai-fineguide-landing/fg-prod/fact-check runs
# it, every Monday from 04:00 UTC (build.config; never started by a push). On the build server's own node:
#
#   1. the newest main, and its dependencies (no dev ones, no install scripts);
#   2. the check, with its state (hashes and last good text of every cited page) from FACTCHECK_STATE_DIR, default
#      $JENKINS_HOME/fact-check/fineguide-landing: outside the site, in the build server's nightly backup;
#   3. commits the data files (src/data/changes/checks.json, events.json, src/data/pseo/_review.json) to main as the
#      build server's git identity, and pushes (rebasing onto a newer main, up to 4 tries): the push starts the normal
#      website deploy;
#   4. only then keeps the new state (a run whose data was not pushed finds the same changes again next week);
#   5. waits for the deploy (the live /changes/index.md names this run's date, up to 45 minutes), then tells search
#      engines (scripts/pseo/postdeploy.mjs, its state next to the check's).
#
# Its one secret (build.config shared_secrets): openai — OPENAI_API_KEY and OPENAI_BASE_URL, for the one-line
# summaries (at most $1 a run: scripts/changes/lib/summary.mjs). FACTCHECK_DRY_RUN=1: check and show, push nothing.
set -euo pipefail

# It checks main out in the folder it runs in: never in a working copy someone edits (only Jenkins, or a throwaway
# clone with FACTCHECK_ALLOW_HERE=1).
[ -n "${JENKINS_HOME:-}" ] || [ "${FACTCHECK_ALLOW_HERE:-}" = "1" ] || { echo "runs on the build server only (it checks out main in this folder)" >&2; exit 1; }
cd "$(dirname "$0")/../.."
[ "$(node -p "require('./package.json').name")" = "fineguide-landing" ] || { echo "not the landing repo: $PWD" >&2; exit 1; }

STATE_DIR="${FACTCHECK_STATE_DIR:-${JENKINS_HOME:-$HOME/.local/share}/fact-check/fineguide-landing}"
mkdir -p "$STATE_DIR"
DATE="$(date -u +%F)"
REMOTE="$(git config --get remote.origin.url)" || { echo "no remote.origin.url in this checkout" >&2; exit 1; }
NAME="$(git config --get user.name || echo 'Build System')"
EMAIL="$(git config --get user.email || echo ops@fineguide.ai)"
FILES=(src/data/changes/checks.json src/data/changes/events.json src/data/pseo/_review.json)

echo "== $DATE: newest main"
git fetch -q "$REMOTE" main
git checkout -q --detach FETCH_HEAD
git log -1 --format='   %h %s'

echo "== dependencies"
npm ci --omit=dev --ignore-scripts --no-audit --no-fund --loglevel=error

echo "== the check"
REPORT="$STATE_DIR/report-$DATE.json"
node scripts/changes/check.mjs --state "$STATE_DIR/state.json.gz" --out-state "$STATE_DIR/state.next.json.gz" --date "$DATE" --report "$REPORT"
find "$STATE_DIR" -name 'report-*.json' -mtime +120 -delete 2>/dev/null || true

if [ "${FACTCHECK_DRY_RUN:-}" = "1" ]; then
  git --no-pager diff --stat -- "${FILES[@]}"
  rm -f "$STATE_DIR/state.next.json.gz"
  echo "dry run: nothing pushed, state kept as it was"
  exit 0
fi

echo "== commit and push"
if git diff --quiet -- "${FILES[@]}"; then
  echo "   the data did not change"
else
  SUMMARY="$(node -p "const r=require('$REPORT'); r.firstRun ? \`first run: \${r.sources} sources on \${r.sites} sites recorded, \${r.read} read, \${r.unreadable} not readable\` : \`\${r.read} read, \${r.unreadable} not readable, \${r.changed} changed\`")"
  git add -- "${FILES[@]}"
  git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "chore(changes): weekly source check $DATE: $SUMMARY"
  pushed=0
  for i in 1 2 3 4; do
    if git push -q "$REMOTE" HEAD:refs/heads/main; then pushed=1; break; fi
    echo "   push refused (main moved on): rebasing, try $((i + 1))"
    git fetch -q "$REMOTE" main
    if ! git -c user.name="$NAME" -c user.email="$EMAIL" rebase -q FETCH_HEAD; then
      git rebase --abort || true
      echo "the data files conflict with a change on main: nothing pushed; the next run finds the same changes" >&2
      exit 1
    fi
  done
  [ "$pushed" = "1" ] || { echo "could not push after 4 tries" >&2; exit 1; }
  git log -1 --format='   pushed %h %s'
fi
mv "$STATE_DIR/state.next.json.gz" "$STATE_DIR/state.json.gz"

echo "== waiting for the deploy"
live=0
for i in $(seq 1 45); do
  if curl -fsS -A 'fineguide-postdeploy' "https://fineguide.ai/changes/index.md?run=$DATE-$i" 2>/dev/null | grep -q "Last check: $DATE"; then live=1; break; fi
  sleep 60
done
if [ "$live" != "1" ]; then
  echo "the site does not show this run after 45 minutes: search engines not told (the next run tells them)" >&2
  exit 1
fi

echo "== telling search engines"
PSEO_PING_STATE="$STATE_DIR/pinged.json" node scripts/pseo/postdeploy.mjs
