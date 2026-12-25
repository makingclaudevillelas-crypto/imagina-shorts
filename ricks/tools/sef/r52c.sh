#!/bin/bash
# render Lei 52 demo (anim2), resumable; frames kept in fr_47
cd /home/claude/rc; echo '{"exp":"dopa+fsz=-0.4+shop=0.6+sef+anim2+rua2"}' > /home/claude/prod/sef/props52.json; export RF_PROPS=/home/claude/prod/sef/props52.json
id=47_lei52; N=1266; O=/home/claude/prod/sef/fr_${id}_luz
[ -d /home/claude/bundle_l_$id ] || VIDEO=$id npx remotion bundle src/index.ts --out-dir /home/claude/bundle_l_$id >/dev/null 2>&1
H=$((N/2)); python3 src/engine/tools/render_frames.py /home/claude/bundle_l_$id $O 0 $((H-1)) 60 & python3 src/engine/tools/render_frames.py /home/claude/bundle_l_$id $O $H $((N-1)) 60; wait
echo "FRAMES $(ls $O | wc -l) $(date +%H:%M)"
