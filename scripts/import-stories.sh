#!/usr/bin/env bash
# Maakt van elk bestand in docs/stories een GitHub-issue. Open issues werkt het bij, gesloten issues slaat het over.
set -euo pipefail
cd "$(dirname "$0")/.."

gh label create needs-input --color f0ac1f --description "Claude heeft een antwoord nodig" --force
gh label create ontwerp --color d9402b --description "Ontwerp, samen uitwerken" --force

issues=$(gh issue list --state all --limit 1000 --json number,title,state)

for file in docs/stories/*.md; do
  title=$(head -n 1 "$file" | sed 's/^# //')
  # "Inspiratie 03" blijft dezelfde story, ook als de rest van de titel verandert.
  key=${title%%:*}
  found=$(jq -r --arg key "$key:" '[.[] | select(.title | startswith($key))][0] // empty | "\(.number) \(.state)"' <<<"$issues")
  if [[ -z $found ]]; then
    labels=()
    [[ $key == Ontwerp ]] && labels=(--label ontwerp)
    tail -n +3 "$file" | gh issue create --title "$title" --body-file - "${labels[@]}"
  elif [[ $found == *OPEN ]]; then
    tail -n +3 "$file" | gh issue edit "${found% *}" --title "$title" --body-file -
  else
    echo "Al gesloten: $title"
  fi
done
