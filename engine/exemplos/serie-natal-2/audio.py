import sys, re, json; sys.path.insert(0, '/home/claude/shorts/common')
from sound import *
src = open('web/story.js').read(); t = json.loads(re.search(r'const T_ = (\{.*?\});', src)[1]); TOTAL = int(re.search(r'TOTAL = (\d+)', src)[1])
F = lambda f: f / 30
S = Sound(TOTAL / 30)
S.music(end=F(t['noite']) - 0.1, bpm=114, key=62, dream_at=None)
S.place(S.mus, pad([midi(50), midi(53), midi(57)], F(t['pedido'] - t['noite']), 900), F(t['noite']), 0.8)
def sleigh(g=1.0): x = tt(0.16); return (sum(np.sin(2 * np.pi * f * x) for f in (3150, 3920, 4710, 5480)) * np.exp(-x * 26) * 0.12 * g).astype(np.float32)
def reed(m, d): x = tt(d); f = midi(m); s = sum(np.sin(2 * np.pi * f * k * x * (1 + dt)) / k for k in range(1, 8) for dt in (-0.003, 0.003)); return lp((s * np.minimum(1, x / 0.03) * np.minimum(1, (d - x) / 0.05) * 0.2).astype(np.float32), 3500)
def sanfona(t0, g, notes):
    for m, d in notes: S.cue(reed(m, d), t0, g); S.cue(reed(m - 12, d), t0, g * 0.4); t0 += d
def coin(g=1.0, f=2350): return (np.concatenate([ding(f)[:int(.07 * SR)], ding(f * 1.335)]) * g).astype(np.float32)
b = 60 / 114
for i in range(int(F(t['noite']) / (b / 2))): S.place(S.mus, sleigh(), i * b / 2, 0.5 if i % 2 == 0 else 0.28)
# last section: music comes back for the ask
i = 0
while F(t['pedido']) + i * b / 2 < F(t['fim']): S.place(S.mus, sleigh(), F(t['pedido']) + i * b / 2, 0.5); (i % 2 == 0) and S.place(S.mus, marimba(midi(62 + [12, 16, 19, 16][(i // 2) % 4]), 0.4), F(t['pedido']) + i * b / 2, 0.4); i += 1
cue = lambda sig, k, g, d=0: S.cue(sig, max(0, F(t[k] + d) if isinstance(k, str) else F(k + d)), g)
cue(thunk(65, 0.5), 0, 1.3); cue(slide(0.5, 1), 1, 0.6); cue(chaching(), 'vendeu', 0.6); cue(pop(), 4, 0.5)
cue(whoosh(0.4), 'presente', 0.4, -4); cue(pop(), 'presente', 0.5, 4)
cue(whoosh(0.4), 'regra', 0.4, -4); cue(pop(), 'curtida', 0.6)
for i in range(4): cue(coin(1, 2000 + 120 * i), 'real', 0.4, i * 12)
cue(pop(), 'quatro', 0.5, -4); cue(buzzer(0.35), 'quinh', 0.35)
for i in range(8): cue(coin(1, 1900 + 70 * i), 'c58', 0.32, i * 8)
cue(chaching(), 'tem', 0.8); cue(pop(), 'sanf', 0.4)
sanfona(F(t['sanf']), 0.35, [(74, 0.22), (78, 0.22), (81, 0.44)])
cue(whoosh(0.6), 'flash', 0.5, -4); cue(page(), 'escola', 0.4); cue(whoosh(0.5), 'coco', 0.5, -4); cue(lp(noise(2.4), 900) * 0.35, 'coco', 0.5); cue(pop(), 'sol', 0.5)
cue(pop(), 'oferta', 0.5); cue(chaching(), 'duz', 0.8); cue(thunk(75, 0.4), 'fechado', 1.2); cue(chaching(), 'fechado', 0.5, 3)
cue(slide(0.5, 1), 'igual', 0.4); cue(pop(), 'iguz', 0.5); cue(slurp(0.5), 'dormiu', 0.5); cue(slurp(0.5), 'dormiu', 0.4, 20)
for i in range(9): cue(thunk(150 - 8 * i, 0.18), 'derrub', 0.8, 16 + i * 4)
cue(thunk(60, 0.5), 'cocos', 1.0); cue(page(), 'devol', 0.6); cue(buzzer(0.4), 'devol', 0.4)
for i in range(9): cue(thunk(180, 0.07), 'fugiu', 0.5, i * 5)
cue(whoosh(0.7), 'fuga', 0.8); cue(cricket(1.6), 'noite', 0.6); cue(pop(), 'cade', 0.5, 8); cue(ding(2637), 'gelou', 0.5); cue(clank(), 'gelou', 0.5)
cue(blackout(), 'parede', 0.9); cue(whoosh(0.8), 'parede', 0.6, -4); cue(thunk(45, 0.8), 'sozinha', 1.2)
sanfona(F(t['segura']) + 0.1, 0.55, [(74, 0.3), (77, 0.3), (81, 0.3), (80, 0.6)])
cue(harp(1.2), 'pedido', 0.6); cue(pop(), 'pedido', 0.5, 3)
for i in range(5): cue(coin(1, 2000 + 120 * i), 'ped2', 0.35, i * 12)
S.cue(shimmer(max(1.2, F(TOTAL - t['fim']))), F(t['fim']), 0.7); S.cue(harp(1.2), F(t['fim'] + 2), 0.5)
S.mix('voice.mp3')
