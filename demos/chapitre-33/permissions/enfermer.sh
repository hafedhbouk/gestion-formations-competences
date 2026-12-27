#!/usr/bin/env bash
# Usage : ./enfermer.sh <dossier du projet> <commande…>
set -euo pipefail
projet=$(realpath "$1")
shift
docker run --rm \
  --network none \
  --read-only --tmpfs /tmp \
  --cap-drop ALL \
  --user "$(id -u):$(id -g)" \
  --volume "$projet":/projet \
  --volume /dev/null:/projet/.env:ro \
  --workdir /projet \
  node:26-slim "$@"
