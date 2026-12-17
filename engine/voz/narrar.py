"""Narração automática no perfil de voz do canal (Brian/ElevenLabs medido em 8 vídeos):
~148 palavras/min no total, ~183 ao falar, pausa média 0,33 s (~27 por minuto), F0 ~130 Hz.
Uso: python3 narrar.py roteiro.txt saida.wav [voz] [velocidade]"""
import sys, re, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D = __import__('os').path.dirname(__file__) or '.'
txt = open(sys.argv[1], encoding='utf-8').read().strip()
out = sys.argv[2]; voice = sys.argv[3] if len(sys.argv) > 3 else 'pm_santa'; speed = float(sys.argv[4]) if len(sys.argv) > 4 else 0.9
txt = re.sub(r'\s+', ' ', txt.replace('...', '…'))
# frases: corta em . ! ? : … mantendo a pontuação
parts = [p.strip() for p in re.findall(r'[^.!?:…]+[.!?:…]*', txt) if p.strip()]
PAUSE = {'.': 0.38, '!': 0.4, '?': 0.44, ':': 0.26, '…': 0.6}
k = Kokoro(f'{D}/kokoro-v1.0.onnx', f'{D}/voices-v1.0.bin')
sr = 24000; chunks = [np.zeros(int(0.15 * sr), np.float32)]
def trim(a):
    e = np.abs(a) > 0.01; i = np.argmax(e); j = len(a) - np.argmax(e[::-1])
    return a[max(0, i - 240): min(len(a), j + 480)]
for p in parts:
    a, sr = k.create(p, voice=voice, speed=speed, lang='pt-br')
    chunks.append(trim(a).astype(np.float32))
    chunks.append(np.zeros(int(PAUSE.get(p[-1], 0.25) * sr), np.float32))
y = np.concatenate(chunks); y = y / (np.abs(y).max() + 1e-9) * 0.89
tmp = out + '.raw.wav'; sf.write(tmp, y, sr)
# brilho/presença parecidos com o original (centroide ~3,7 kHz) + compressão leve de locução
import subprocess, os
subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-i', tmp, '-af', 'highpass=f=70,equalizer=f=180:t=q:w=1:g=1.5,highshelf=f=3200:g=5,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-1.5', '-ar', '44100', out], check=True); os.remove(tmp); y = sf.read(out)[0]; sr = 44100
print(out, round(len(y) / sr, 1), 's,', len(txt.split()), 'palavras,', round(len(txt.split()) / (len(y) / sr) * 60), 'ppm')
