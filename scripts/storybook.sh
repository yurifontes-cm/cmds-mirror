#!/usr/bin/env bash
set -e
PKG="$1"
STORYBOOK_CONFIG="./packages/$PKG/.storybook"
COMMAND="start-storybook -p 9091 -c $STORYBOOK_CONFIG ."

$COMMAND