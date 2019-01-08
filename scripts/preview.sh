#!/usr/bin/env bash
set -e
BASEDIR=$(pwd)
BUILD_CONFIG="$BASEDIR/webpack/preview.js"
PKG="$1"
PRESET="$2"
LERNA="`npm bin`/lerna"
COMMAND="rimraf ./dist && cross-env webpack-dev-server --env.dev --hot --watch --progress --config $BUILD_CONFIG --preset $2"

$LERNA exec --scope $PKG -- $COMMAND