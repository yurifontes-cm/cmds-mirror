#!/usr/bin/env bash
set -e
BASEDIR=$(pwd)
WEBPACK_CONFIG="$BASEDIR/build/base.js"
ROLLUP_CONFIG="$BASEDIR/build/rollup.config.js"
PKG="$1"
LERNA="`npm bin`/lerna"
COMMAND="rimraf ./dist && npm run define && cross-env NODE_ENV=production rollup --config $ROLLUP_CONFIG && NODE_ENV=production webpack -p --config $WEBPACK_CONFIG ."

$LERNA exec --scope $PKG -- $COMMAND