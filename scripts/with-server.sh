#!/bin/bash
# Start the production server, run a Playwright script against it, then stop it.
# usage: scripts/with-server.sh <node-script> [port]
set -uo pipefail
export PATH=/workspace/.node/bin:/workspace/.cache/nodejs/x/node-v22.14.0-linux-x64/bin:$PATH
# Chromium's shared libraries live in the workspace sysroot
export LD_LIBRARY_PATH=/workspace/.chromium-deps/usr/lib/x86_64-linux-gnu:/workspace/.chromium-deps/lib/x86_64-linux-gnu${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}
cd "$(dirname "$0")/.."
SCRIPT="$1"
PORT="${2:-3007}"
DIST="${NEXT_DIST_DIR:-.nextv15}"
NEXT_DIST_DIR="$DIST" node node_modules/next/dist/bin/next start -p "$PORT" > /tmp/next-$PORT.log 2>&1 &
PID=$!
for i in $(seq 1 60); do
  if curl -s -o /dev/null "http://127.0.0.1:$PORT/"; then break; fi
  sleep 0.5
done
BASE="http://127.0.0.1:$PORT" node "$SCRIPT"
CODE=$?
kill "$PID" 2>/dev/null
wait "$PID" 2>/dev/null
exit "$CODE"
