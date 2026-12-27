#!/bin/sh
set -eu
: "${EEVVY_KEY:?Set EEVVY_KEY before running this example}"
printf 'Authorization: Bearer %s\n' "$EEVVY_KEY" |
  curl -q --fail-with-body --silent --show-error --max-time 15 --header @- https://api.eevvy.co.uk/v1/usage
