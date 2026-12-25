#!/bin/bash
# sef_final.sh <n_video.mp4> <mix.wav> <bordao_s (voice time)> <out.mp4>
# história em 1.08x -> pausa de 0.8 s (imagem parada, som some) -> bordão em velocidade normal (mais lento)
IN=$1; MIX=$2; B=$3; OUT=$4; P=0.8
ffmpeg -v error -y -i "$IN" -i "$MIX" -filter_complex "
[0:v]trim=0:$B,setpts=PTS-STARTPTS,setpts=PTS/1.08,fps=30,tpad=stop_mode=clone:stop_duration=$P[va];
[0:v]trim=start=$B,setpts=PTS-STARTPTS,fps=30[vb];
[1:a]atrim=0:$B,asetpts=PTS-STARTPTS,atempo=1.08,afade=t=out:st=$(python3 -c "print($B/1.08-0.45)"):d=0.45,apad=pad_dur=$P[aa];
[1:a]atrim=start=$B,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.12[ab];
[va][aa][vb][ab]concat=n=2:v=1:a=1[v][a0];[a0]loudnorm=I=-14:TP=-1:LRA=7[a]" -map "[v]" -map "[a]" -c:v libx264 -preset slow -tune animation -crf 16 -maxrate 15M -bufsize 30M -colorspace bt709 -color_primaries bt709 -color_trc bt709 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT.tmp.mp4" && mv "$OUT.tmp.mp4" "$OUT"
