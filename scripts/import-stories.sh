#!/usr/bin/env bash
# Maakt van elk bestand in docs/stories een GitHub-issue. Bestaande titels slaat het over.
set -euo pipefail
cd "$(dirname "$0")/.."

gh label create ready-for-claude --color 2374a8 --description "Claude mag deze story oppakken" --force
gh label create needs-input --color f0ac1f --description "Claude heeft een antwoord nodig" --force
gh label create ontwerp --color d9402b --description "Ontwerp, samen uitwerken" --force

existing=$(gh issue list --state all --limit 1000 --json title --jq '.[].title')

for file in docs/stories/*.md; do
  title=$(head -n 1 "$file" | sed 's/^# //')
  if grep -Fxq -- "$title" <<<"$existing"; then
    echo "Bestaat al: $title"
  else
    labels=()
    [[ $title == Ontwerp:* ]] && labels=(--label ontwerp)
    tail -n +3 "$file" | gh issue create --title "$title" --body-file - "${labels[@]}"
  fi
done
