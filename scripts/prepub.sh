#!/usr/bin/env bash
set -e
BASEDIR=$(pwd)
WEBPACK_CONFIG="$BASEDIR/webpack/base.js"
PKG="$1"
LERNA="`npm bin`/lerna"
CLEAN="rimraf ./dist"
COMMAND="webpack --config $WEBPACK_CONFIG ."

$LERNA exec --scope $PKG -- $CLEAN
$LERNA exec --scope $PKG -- $COMMAND