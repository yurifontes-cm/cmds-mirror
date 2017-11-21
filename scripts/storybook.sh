#!/usr/bin/env bash
set -e
BASEDIR=$(pwd)
PKG="$1"
STORYBOOK_CONFIG="$BASEDIR/packages/$PKG/.storybook"
# STORYBOOK="`npm bin`/start-storybook"
LERNA="`npm bin`/lerna"
COMMAND="start-storybook -p 9091 -c $STORYBOOK_CONFIG ."

$COMMAND
# $LERNA exec --scope $PKG -- $COMMAND