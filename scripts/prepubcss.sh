#!/usr/bin/env bash
set -e
BASEDIR=$(pwd)
WEBPACK_CONFIG_BRIDGE="$BASEDIR/build/basecssbridge.js"
WEBPACK_CONFIG="$BASEDIR/build/basecss.js"
PKG="$1"
LERNA="`npm bin`/lerna"
COMMAND1="rimraf ./dist && webpack --config $WEBPACK_CONFIG_BRIDGE ."
COMMAND2="webpack --config $WEBPACK_CONFIG ."

$LERNA exec --scope $PKG -- $COMMAND1

$LERNA exec --scope $PKG -- $COMMAND2