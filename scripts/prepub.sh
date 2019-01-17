#!/usr/bin/env bash
set -e
BASEDIR=$(pwd)
WEBPACK_CONFIG="$BASEDIR/webpack/base.js"
PKG="$1"
LERNA="`npm bin`/lerna"
COMMAND="rimraf ./dist && npm run define &&  NODE_ENV=production webpack -p --config $WEBPACK_CONFIG ."

$LERNA exec --scope $PKG -- $COMMAND