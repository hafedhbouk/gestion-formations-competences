#!/usr/bin/env bash
# Usage : verifier-version.sh <domaine> <version>
set -euo pipefail
servie=$(curl --fail --silent --show-error --max-time 10 \
  "https://$1/api/sante/vivante" | jq -r .version)
[[ $servie == "$2" ]] || { echo "Version servie : $servie" >&2; exit 1; }
echo "Version $2 servie"
