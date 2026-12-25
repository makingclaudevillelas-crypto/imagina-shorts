import sys, json, re, numpy as np
sys.path.insert(0, '/home/claude/imagina-shorts/engine/common'); sys.path.insert(0, '/home/claude/imagina-shorts/ricks/src/engine/tools')
from sound import *
from sfx2 import *
import music2
from ricksmix import ricks_mix
W = json.load(open('words.json')); nz = lambda s: re.sub(r'[^a-z0-9]', '', s.lower().translate(str.maketrans('áàâãéêíóôõúç', 'aaaaeeiooouc')))
def AT(word, n=1, after=0.0):
    k = 0
    for w in W:
        if w['s'] >= after - 0.01 and nz(w['w']) == nz(word):
            k += 1
            if k == n: return w['s']
    raise SystemExit('AT: ' + word)
R = {"hook": 0.0, "aplaude": 2.252, "cinco": 3.495, "palmas": 6.014, "carteira": 8.324, "luva": 10.995, "lei": 13.177, "panela": 16.068, "tiao": 18.158, "maquina": 19.748, "maximo": 21.768, "dormir": 22.709, "telhado": 23.719, "poco": 25.425, "ladeira": 26.459, "vila": 28.606, "aplauso": 30.139, "minutos": 33.041, "galinhas": 34.435, "pilha": 36.942, "bordao": 39.741}
DUR = 1302 / 30
S = Sound(DUR)
rg = np.random.default_rng(5)
def clap(g=1.0):
    d = 0.09; t = tt(d); s = np.zeros(len(t), np.float32)
    for k in range(3): i = int(k * 0.008 * SR); s[i:] += (noise(d)[: len(t) - i] * np.exp(-t[: len(t) - i] * 90))
    return hp(lp(s, 5000), 900) * 0.7 * g
def applause(d, n=8):
    out = np.zeros(int(d * SR), np.float32)
    for _ in range(int(d * n * 4)):
        i = int(rg.random() * (len(out) - 5000)); c = clap(0.4 + 0.6 * rg.random()); out[i:i + len(c)] += c[: len(out) - i]
    t = tt(d); return out * np.minimum(1, t / 0.15) * np.minimum(1, (d - t) / 0.3) * 0.5
POPS = [0.45 + 0.5 * i for i in range(6)] + [6.2 + 0.32 * i for i in range(7)] + [39.9 + 0.55 * i for i in range(6)]
# music: comedy pizzicato bed, dreamy at the bordao
music2.comedy(S, DUR, bpm=132, key=60, seed=41, start=0.25, dream_at=R['bordao'])
# freeze-slam: silence 0.45 s before the reveal
a, b = int((AT('galinhas') - 0.5) * SR), int(AT('galinhas') * SR); S.mus[a:b] *= 0.0
S.cue(punch(), 0.0, 0.8)                                  # hook impact on frame 0
for t in np.arange(0.0, 3.4, 0.25): S.cue(clap(), t + 0.05, 0.8)   # farmers clapping (hook/aplaude)
for t in np.arange(39.75, 43.2, 0.25): S.cue(clap(), t + 0.05, 0.6)
for p in POPS: S.cue(pop(), p, 0.7); S.cue(click(), p + 0.45, 0.3)   # egg pops + lands
S.cue(rooster(), R['cinco'] + 0.05, 0.6); [S.cue(tick(), R['cinco'] + 0.3 + i * 0.5, 0.6) for i in range(4)]
S.cue(applause(2.3), R['palmas'], 0.9)
S.cue(swish(), AT('carteira'), 0.6); S.cue(thunk(140, 0.25), AT('assinada.'), 0.7); S.cue(sparkle(), AT('assinada.') + 0.1, 0.4)
S.cue(whoosh(0.4), R['luva'] - 0.2, 0.5); S.cue(sparkle(), AT('luva'), 0.5); S.cue(boing(), AT('acolchoada.'), 0.5)
S.cue(whoosh(0.4), R['lei'] - 0.2, 0.5); S.cue(buzzer(0.35), AT('proibido'), 0.45)
S.cue(pop(), AT('bota', 2), 0.8); S.cue(clank(), AT('panela.'), 0.5); S.cue(gasp(), AT('panela.') + 0.25, 0.5)
for i in range(4): S.cue(clap(0.6), R['tiao'] + 0.1 + i * 0.3, 0.5)
S.cue(thud(), R['tiao'] + 0.8, 0.4)
S.cue(clank(), R['maquina'] + 0.3, 0.5); S.cue(sputter(1.0), AT('máquina'), 0.4)
for t in np.arange(R['maquina'] + 0.2, R['maximo'], 0.5): S.cue(clap(), t, 0.7)
S.cue(click(), AT('Ligou'), 0.8); S.cue(zip_(0.35), AT('máximo'), 0.6)
for t in np.arange(AT('máximo') + 0.2, R['telhado'], 1 / 7): S.cue(clap(), t, 0.8)
for t in np.arange(R['telhado'], R['vila'], 1 / 7): S.cue(clap(), t, 0.15)
S.cue(cricket(1.0), R['dormir'], 0.5); S.cue(snore(1.0), R['dormir'] + 0.1, 0.6)
S.cue(rooster(), R['telhado'], 0.7); S.cue(sparkle(), AT('telhado,') - 0.05, 0.5)
for i in range(6): S.cue(click(), R['telhado'] + 0.3 + i * 0.22, 0.4)
S.cue(splash_echo(), AT('poço,'), 0.4); [S.cue(pop(), AT('poço,') + i * 0.12, 0.4) for i in range(4)]
S.cue(lp(noise(2.2), 250) * np.minimum(1, tt(2.2) / 0.3) * 1.4, R['ladeira'], 0.6)   # rolling rumble
for i in range(10): S.cue(click(), R['ladeira'] + 0.1 + i * 0.19, 0.35)
S.cue(horn(0.4), AT('cidade.'), 0.5)
S.cue(steps(8, 0.18, 1.0), R['vila'] + 0.05, 0.6); S.cue(gasp(), AT('ver.'), 0.5)
S.cue(applause(R['galinhas'] - AT('aplaudiu') - 0.5, 12), AT('aplaudiu'), 1.0); S.cue(crowd_laugh(1.5), AT('pé.'), 0.4)
for i in range(4): S.cue(tick(), R['minutos'] + i * 0.3, 0.7)
S.cue(alarm_beep(2), R['minutos'] + 1.25, 0.4)
S.cue(punch(), AT('galinhas'), 1.0); S.cue(thunder(1.2), AT('galinhas'), 0.5)
for i in range(16): S.cue(pop(), AT('galinhas') + 0.05 + i * 0.14, 0.45)
S.cue(rooster(), AT('galinhas') + 0.6, 0.4)
S.cue(thud(), R['pilha'], 0.6); S.cue(squeak(0.3), AT('debaixo'), 0.5); S.cue(squeak(0.3), AT('ovos.'), 0.4)
S.cue(shimmer(2.5), R['bordao'], 0.6)
ricks_mix(S, voice_path='voice.mp3', out='mix.wav', music_db=-17)
