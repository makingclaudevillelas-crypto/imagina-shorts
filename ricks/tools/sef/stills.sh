#!/bin/bash
# stills.sh <video_id> <outdir> <frames...>   (EXP env = experiment flags, e.g. pbr+noink)
set -e; V=$1; O=$(realpath -m $2); shift 2; cd /home/claude/rc
echo "{\"exp\":\"$EXP\"}" > /home/claude/train/props.json
VIDEO=$V npx remotion bundle src/index.ts --out-dir /home/claude/bundle_$V >/dev/null 2>&1
mkdir -p $O; printf "%s\n" "$@" | xargs -P 2 -I{} sh -c "npx remotion still /home/claude/bundle_$V Video $O/f{}.jpeg --frame={} --gl=swangle --browser-executable=/usr/bin/google-chrome --timeout=600000 --log=error --jpeg-quality=90 --props=/home/claude/train/props.json >/dev/null 2>&1"
ls $O | wc -l
