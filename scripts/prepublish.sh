#!/usr/bin/env bash
set -e
BASEDIR=$(pwd)
VITE_CONFIG="$BASEDIR/build/vite.lib.config.mjs"
PKG="$1"
LERNA="npx lerna"
COMMAND="rimraf ./dist && npm run define && vite build --config $VITE_CONFIG"

NODE_ENV=production $LERNA exec --scope $PKG -- $COMMAND
