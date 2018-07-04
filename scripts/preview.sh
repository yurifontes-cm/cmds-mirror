#!/usr/bin/env bash
set -e
BASEDIR=$(pwd)
WEBPACK_CONFIG="$BASEDIR/webpack/preview.js"
PKG="$1"
LERNA="`npm bin`/lerna"
COMMAND="rimraf ./dist && webpack-dev-server --env.dev --hot --watch --progress --config $WEBPACK_CONFIG ."

$LERNA exec --scope $PKG -- $COMMAND