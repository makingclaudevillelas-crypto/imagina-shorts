#!/bin/bash
# English render queue: lines "id:slug:frames" in /home/claude/prod/en/queue.txt ; resumable
cd /home/claude/rc; echo '{"exp":"dopa+fsz=-0.4+shop=0.6"}' > /home/claude/prod/en/props.json; export RF_PROPS=/home/claude/prod/en/props.json
while true; do
  job=$(while read l; do IFS=: read id slug N <<< "$l"; [ -f /home/claude/prod/en/out/$slug.mp4 ] || { echo $l; break; }; done < /home/claude/prod/en/queue.txt)
  [ -z "$job" ] && { echo ALLDONE; exit 0; }
  IFS=: read id slug N <<< "$job"; O=/home/claude/prod/en/fr_$id; F=/home/claude/prod/en/out/$slug.mp4
  [ -d /home/claude/bundle_e_$id ] || VIDEO=$id npx remotion bundle src/index.ts --out-dir /home/claude/bundle_e_$id >/dev/null 2>&1
  H=$((N/2)); python3 src/engine/tools/render_frames.py /home/claude/bundle_e_$id $O 0 $((H-1)) 60 & python3 src/engine/tools/render_frames.py /home/claude/bundle_e_$id $O $H $((N-1)) 60; wait
  [ $(ls $O | wc -l) -ge $N ] || exit 1
  python3 src/engine/tools/assemble.py $O /home/claude/prod/en/$slug/mix.wav /home/claude/prod/en/n_$id.mp4 $N
  ffmpeg -v error -y -i /home/claude/prod/en/n_$id.mp4 -filter_complex "[0:v]setpts=PTS/1.08,fps=30[v];[0:a]atempo=1.08,loudnorm=I=-14:TP=-1:LRA=7[a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart $F.tmp.mp4 && mv $F.tmp.mp4 $F
done
