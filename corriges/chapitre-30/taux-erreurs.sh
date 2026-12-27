#!/usr/bin/env bash
# Usage : taux-erreurs.sh [seuil en %]. Part des réponses 5xx sur 10 minutes.
set -euo pipefail
cd "${CENTRE:-$HOME/centre}"
seuil=${1:-1}

docker compose logs --no-log-prefix --since 10m interface |
  jq -Rnr --argjson seuil "$seuil" '
    [inputs | fromjson? | .status // empty] as $statuts
    | ($statuts | length) as $total
    | ([$statuts[] | select(. >= 500)] | length) as $pannes
    | if $total == 0 then "Aucune demande"
      else "\($pannes) pannes sur \($total) demandes" end,
      if $pannes * 100 > $seuil * $total then error("Seuil dépassé")
      else empty end'
