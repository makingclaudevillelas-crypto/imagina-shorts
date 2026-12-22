import sys, json, re; sys.path.insert(0, '/home/claude/repo_now/engine/common')
from sound import *
W = json.load(open('work/words.json')); norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
def at(word, after=0.0, n=1):
    k = 0
    for w in W:
        if w['s'] >= after - 0.01 and norm(w['w']) == norm(word):
            k += 1
            if k == n: return w['s']
    raise SystemExit('word ' + word)
SH = {"bateria": 0.0, "meianoite": 4.924, "sincero": 7.304, "naocaiu": 13.059, "cidade": 16.388, "filme": 20.183, "musica": 21.496, "geladeira": 22.832, "antenas": 26.51, "enviado": 29.655, "nota": 34.846, "prefeitura": 36.868, "contrato": 40.014, "horario": 45.109, "pago": 48.727, "soltar": 54.343, "bordao": 57.304}
DUR = 1865 / 30; END = SH['bordao']
S = Sound(DUR)
S.place(S.mus, pad([midi(57), midi(60), midi(64), midi(67)], 13.0, 1600), 0.0, 0.6)
S.music(end=DUR, bpm=116, key=62, start=13.0, dream_at=END)
for k in ('cidade', 'filme', 'musica', 'geladeira', 'antenas', 'prefeitura', 'contrato'): S.cue(whoosh(0.4), SH[k] - 0.15, 0.45)
S.cue(blackout(), 0.3, 0.6); for_ = [S.cue(tick(), 4.9 + i * 0.4, 0.8) for i in range(3)]
S.cue(shimmer(2.0), 9.0, 0.5); S.cue(slide(1.0, 1), at('subiu.') - 0.3, 0.6); S.cue(chaching(), at('subiu.'), 0.5)
S.cue(pop(), at('filme,'), 0.6); S.cue(pop(), at('música,'), 0.6); S.cue(ding(2093), at('geladeira.'), 0.5)
for i in range(5): S.cue(ding(1568 + i * 200, ), 26.8 + i * 0.4, 0.3)
S.cue(sputter(1.0), at('energia'), 0.5); S.cue(ding(2637), at('enviado'), 0.5); S.cue(chaching(), at('dez.'), 0.7)
for i in range(3): S.cue(thunk(110, 0.2), 37.0 + i * 0.4, 0.8)
S.cue(page(), at('contrato'), 0.6); S.cue(pop(), at('almoço'), 0.5); S.cue(chaching(), at('pago'), 0.6); S.cue(buzzer(0.4), at('soltar.'), 0.5)
S.cue(shimmer(3.0), END, 0.8); S.cue(harp(1.4), END + 3.2, 0.6)
sys.path.insert(0, '/home/claude/train'); from ricksmix import ricks_mix; ricks_mix(S)
