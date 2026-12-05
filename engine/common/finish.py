"""Finale + encode.  python3 finish.py <slug> <total_frames> <catch_frame> <line2_frame>
- frames/fNNNN.jpg rendered for 0..catch_frame-1 (plus a few after are ignored)
- from catch_frame on: the last rendered frame freezes, slowly pushes in, fades to sepia, and the catchphrase appears
  ("Tudo isso foi um pensamento, mas..." then "imagina se fosse verdade?" on the second spoken line).
- audio: one linear gain to -14 LUFS + -1 dBFS limiter, H.264 CRF 17 + AAC.
"""
import sys, os, subprocess, re, json
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance
slug, N, FC, F2 = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
# optional: custom end card (series parts): finish.py <slug> <N> <FC> <F2> "PARTE 2" "NO PERFIL"
END1 = sys.argv[5] if len(sys.argv) > 5 else None
END2 = sys.argv[6] if len(sys.argv) > 6 else ''
os.makedirs('final', exist_ok=True); os.makedirs('out', exist_ok=True)
FONT = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
W, H = 1080, 1920
def sm(t): t = max(0, min(1, t)); return t * t * (3 - 2 * t)
def text_block(img, lines, alpha, y):
    d = ImageDraw.Draw(img, 'RGBA')
    for s, px, col in lines:
        f = ImageFont.truetype(FONT, px)
        while d.textlength(s, font=f) > W - 110: px -= 2; f = ImageFont.truetype(FONT, px)
        w = d.textlength(s, font=f); x = (W - w) / 2
        d.text((x, y), s, font=f, fill=col + (int(255 * alpha),), stroke_width=max(6, px // 9), stroke_fill=(36, 23, 38, int(255 * alpha)))
        y += int(px * 1.22)
    return y
base = Image.open(f'frames/f{FC - 1:04d}.jpg').convert('RGB')
for f in range(N):
    if f < FC:
        src = f'frames/f{f:04d}.jpg'
        if not os.path.exists(src): raise SystemExit(f'missing {src}')
        os.link(src, f'final/f{f:04d}.jpg') if not os.path.exists(f'final/f{f:04d}.jpg') else None
        continue
    k = f - FC; z = 1 + 0.0009 * k
    im = base.resize((int(W * z), int(H * z)), Image.LANCZOS); l, t = (im.width - W) // 2, (im.height - H) // 2; im = im.crop((l, t, l + W, t + H))
    s = sm(k / 18)
    sep = ImageOps.colorize(ImageOps.grayscale(im), (52, 34, 22), (250, 232, 196)); sep = ImageEnhance.Brightness(sep).enhance(0.92)
    im = Image.blend(im, sep, s * 0.9)
    # soft vignette band behind the text
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    for i in range(60): d.rectangle([0, 1140 + i * 8, W, 1148 + i * 8], fill=(20, 12, 8, int(130 * s * min(1, i / 12) * min(1, (60 - i) / 12))))
    im = Image.alpha_composite(im.convert('RGBA'), ov)
    a1 = sm((f - FC - 4) / 10); a2 = sm((f - F2 + 2) / 8)
    if END1:
        y = text_block(im, [(END1, 130, (255, 214, 92))], a1, 1250)
        if END2:
            arrow = END2.endswith('↑'); t2 = END2.rstrip('↑ ').strip() if arrow else END2; a2e = sm((f - FC - 14) / 10)
            y2 = text_block(im, [(t2, 96, (255, 255, 255))], a2e, y + 20)
            if arrow and a2e > 0:  # Poppins has no arrow glyph: draw it
                d = ImageDraw.Draw(im, 'RGBA'); cx, top = W // 2, y2 + 30; A = int(255 * a2e); bob = int(8 * __import__('math').sin(k * 0.3))
                pts = [(cx, top - bob), (cx + 70, top + 80 - bob), (cx + 26, top + 80 - bob), (cx + 26, top + 170 - bob), (cx - 26, top + 170 - bob), (cx - 26, top + 80 - bob), (cx - 70, top + 80 - bob)]
                d.polygon(pts, fill=(255, 214, 92, A), outline=(36, 23, 38, A), width=10)
    else:
        y = text_block(im, [('Tudo isso foi um', 88, (255, 255, 255)), ('pensamento, mas...', 88, (255, 255, 255))], a1, 1250)
        if a2 > 0: text_block(im, [('imagina se', 104, (255, 214, 92)), ('fosse verdade?', 104, (255, 214, 92))], a2, y + 30)
    im.convert('RGB').save(f'final/f{f:04d}.jpg', quality=95)
# loudness: measure, then a single linear gain + limiter
m = subprocess.run(['ffmpeg', '-i', 'mix_raw.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', m)[-1]); g = -14 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'mix_raw.wav', '-af', f'volume={g:.2f}dB,alimiter=limit=0.891:level=false', '-ar', '48000', '-ac', '2', 'mix.wav'], check=True)
out = f'out/{slug}.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', 'final/f%04d.jpg', '-i', 'mix.wav', '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17',
                '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], check=True)
qa = subprocess.run(['ffmpeg', '-i', out, '-vf', 'freezedetect=n=0.0005:d=0.4,blackdetect=d=0.05', '-an', '-f', 'null', '-'], capture_output=True, text=True).stderr
print('gain', round(g, 2), 'dB; freezes/black:', re.findall(r'(freeze_start: [\d.]+|black_start:[\d.]+)', qa))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', out, '-vf', 'fps=1,scale=160:-1,tile=10x5', '-frames:v', '1', 'out/qa_sheet.jpg'])
print(out)
