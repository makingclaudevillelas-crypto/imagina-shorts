"""Burned-in captions.  python3 ../common/legendas.py <slug> <catch_frame> [y] [f0:f1:y ...]
Reads work/words.json -> out/<slug>.srt (all) + out/<slug>.ass (until catch_frame) and burns it into out/<slug>.mp4 (one CRF 20 re-encode).
Text is centred at ~62 % of the height (1190 px), max 2 short lines, Poppins Bold 60 px, white + thick black outline."""
import sys, json, subprocess, os
slug, FC = sys.argv[1], int(sys.argv[2]); Y = int(sys.argv[3]) if len(sys.argv) > 3 else 1190
ws = json.load(open('work/words.json')); phr, cur = [], []
OV = [tuple(map(int, a.split(':'))) for a in sys.argv[4:]]  # per-range height overrides "f0:f1:y" (keep faces / props readable)
for w in ws:
    if cur and (w['s'] - cur[-1]['e'] > 0.12 or cur[-1]['w'][-1] in '.!?:,'): phr.append(cur); cur = []
    cur.append(w)
phr.append(cur); L = lambda c: len(' '.join(x['w'] for x in c)); chunks = []
def split(c):  # halve long phrases so no orphan word is left
    if L(c) <= 36: return [c]
    k = min(range(1, len(c)), key=lambda k: abs(L(c[:k]) - L(c[k:]))); return split(c[:k]) + split(c[k:])
for c in phr: chunks += split(c)
out = [[c[0]['s'], c[-1]['e'], ' '.join(x['w'] for x in c)] for c in chunks]
for a, b in zip(out, out[1:]): a[1] = min(b[0], a[1] + 0.3)
yat = lambda t: next((y for a, b, y in OV if a <= t * 30 + 1 < b), Y)
def two(t):
    if len(t) <= 20: return [t]
    w = t.split(); k = min(range(1, len(w)), key=lambda k: abs(len(' '.join(w[:k])) - len(' '.join(w[k:])))) if len(w) > 1 else 1
    return [' '.join(w[:k]), ' '.join(w[k:])]
ts = lambda t, c: f"{int(t//3600):02d}:{int(t%3600//60):02d}:{int(t%60):02d}{c}{int(round(t%1*1000))%1000:03d}"
ta = lambda t: f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
open(f'out/{slug}.srt', 'w').write('\n'.join(f"{i+1}\n{ts(a,',')} --> {ts(b,',')}\n{t}\n" for i, (a, b, t) in enumerate(out)))
H = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: L,Poppins,96,&H00FFFFFF,&H00FFFFFF,&H00100810,&H80000000,-1,0,0,0,100,100,0,0,1,9,2,5,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
end = FC / 30 - 0.03
open(f'out/{slug}.ass', 'w').write(H + '\n'.join(f"Dialogue: 0,{ta(a)},{ta(min(b,end))},L,,0,0,0,,{{\\pos(540,{yat(a) + (k - (len(two(t)) - 1) / 2) * 76:.0f})}}{ln}" for a, b, t in out if a < end for k, ln in enumerate(two(t))) + '\n')
if not os.path.exists('out/_nocap.mp4') or '--keep' not in os.environ.get('CAP', ''): os.replace(f'out/{slug}.mp4', 'out/_nocap.mp4')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/_nocap.mp4', '-vf', f'subtitles=out/{slug}.ass', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', f'out/{slug}.mp4'], check=True)
print(open(f'out/{slug}.srt').read())
