#!/usr/bin/env bash
# bash common/mk.sh <slug> : (re)builds <slug>/web from common + kit
set -e; S=/home/claude/shorts; P=$S/$1; mkdir -p $P/web/lib $P/frames $P/stills $P/out
[ -f $P/web/lib/three.module.js ] || cp $S/pipoca/web/lib/three.module.js $P/web/lib/; [ "$1" = pipoca ] || cp $S/pipoca/web/{index.html,paint.js,motion.js,toonbase.js,roman.js} $P/web/ 2>/dev/null || true
cp $S/common/main.js $S/common/world.js $S/common/storylib.js $P/web/ 2>/dev/null || cp $S/common/main.js $S/common/world.js $P/web/
cat $P/web/toonbase.js $P/web/roman.js $S/common/extras.js > $P/web/toon.js
[ "$1" = pipoca ] || cp $S/pipoca/render.mjs $P/ ; mkdir -p $P/node_modules; ln -sfn $S/_pw/node_modules/playwright $P/node_modules/playwright; ln -sfn $S/_pw/node_modules/playwright-core $P/node_modules/playwright-core
