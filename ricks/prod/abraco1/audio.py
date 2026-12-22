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
SH = {"regra": 0.0, "soltou": 4.977, "sozinho": 7.382, "escritorio": 10.246, "gamer": 13.899, "aluguel": 17.007, "leo": 24.194, "tabua": 27.657, "tcc": 31.125, "onze": 36.444, "mae": 37.904, "gato": 39.057, "ocupados": 40.695, "notebook": 44.421, "praca": 48.448, "vizinha": 50.999, "fim": 56.837}
DUR = 1752 / 30; END = SH['fim']
S = Sound(DUR); S.music(end=DUR, bpm=112, key=62)
S.place(S.mus, pad([midi(62), midi(65), midi(69), midi(72)], END - 31.0, 1800), 31.0, 0.7)
for k in ('sozinho', 'aluguel', 'tcc', 'ocupados', 'notebook'): S.cue(whoosh(0.45), SH[k] - 0.15, 0.5)
S.cue(ding(2093), 1.3, 0.5); S.cue(blackout(), at('caiu'), 0.6); S.cue(pop(), 7.7, 0.5); S.cue(ding(1568), at('escritório'), 0.4)
S.cue(pop(), at('gamer'), 0.5); S.cue(chaching(), at('cobra'), 0.5); S.cue(pop(), at('desconto'), 0.5)
S.cue(buzzer(0.4), at('odeia'), 0.5); S.cue(thunk(150, 0.3), at('tábua'), 0.8)
S.cue(tick(), at('meia-noite.') - 0.3, 0.8); S.cue(thunk(), at('meia-noite.'), 0.6)
for i in range(4): S.cue(tick(), 36.5 + i * 0.35, 0.8)
S.cue(ding(1760), at('mãe'), 0.4); S.cue(slide(0.6, 0), at('gato'), 0.5); S.cue(clank(), at('ocupados'), 0.5)
S.cue(cricket(3.5), 48.5, 0.6); S.cue(shimmer(1.6), at('vizinha'), 0.5); S.cue(ding(2637), END, 0.5)
sys.path.insert(0, '/home/claude/train'); from ricksmix import ricks_mix; ricks_mix(S)
