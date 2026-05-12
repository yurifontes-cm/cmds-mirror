#!/usr/bin/env bash
set -e
BASEDIR=$(pwd)
WEBPACK_CONFIG="$BASEDIR/build/base.js"
ROLLUP_CONFIG="$BASEDIR/build/rollup.config.mjs"
PKG="$1"
LERNA="npx lerna"
COMMAND="rimraf ./dist && npm run define && cross-env rollup --config $ROLLUP_CONFIG && webpack --mode production --config $WEBPACK_CONFIG ."

NODE_ENV=production $LERNA exec --scope $PKG -- $COMMAND