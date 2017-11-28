#!/usr/bin/env bash
set -e
BASEDIR=$(pwd)
WEBPACK_CONFIG="$BASEDIR/webpack/basecss.js"
PKG="$1"
LERNA="`npm bin`/lerna"
COMMAND="rimraf ./dist && webpack --config $WEBPACK_CONFIG ."

$LERNA exec --scope $PKG -- $COMMAND