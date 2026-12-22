#!/bin/sh
set -eu
export SUPPORT_PHONE="${SUPPORT_PHONE:-}"
case "$SUPPORT_PHONE" in
  *[!0-9+\ \(\)-]*) echo "Invalid SUPPORT_PHONE" >&2; exit 1 ;;
esac
echo 'window.shopConfig = { phone: "$SUPPORT_PHONE" };' | envsubst '$SUPPORT_PHONE' > /usr/share/nginx/html/config.js
