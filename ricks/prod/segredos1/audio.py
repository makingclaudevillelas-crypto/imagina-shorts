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
SH = {"loja": 0.0, "paga": 2.497, "chiclete": 4.752, "bici": 9.05, "celular": 11.41, "caixa": 16.349, "baixo": 19.375, "dono": 23.063, "duda": 25.207, "pequenos": 28.189, "naodeu": 35.25, "fundo": 38.133, "arregalou": 44.381, "sumiu": 49.113, "fim": 52.724}
DUR = 1628 / 30; END = SH['fim']
S = Sound(DUR); S.music(end=DUR, bpm=104, key=60)
for k in ('paga', 'baixo', 'dono', 'sumiu'): S.cue(whoosh(0.45), SH[k] - 0.15, 0.5)
S.cue(ding(1568), 0.3, 0.4); S.cue(pop(), 3.0, 0.6); S.cue(pop(), at('chiclete'), 0.6); S.cue(pop(), at('tipo'), 0.6)
S.cue(ding(2093), at('bicicleta'), 0.3); S.cue(ding(2637), at('maior', 11), 0.6); S.cue(page(), at('anota'), 0.7)
S.cue(pop(), 20.0, 0.5); S.cue(pop(), 21.0, 0.5); S.cue(ding(1760), at('dono'), 0.4)
for w in ('meia', 'palhaço', 'geografia'): S.cue(pop(), at(w) - 0.2, 0.7)
S.cue(buzzer(0.45), at('não', 35), 0.6); S.cue(slide(1.4, 1), at('cochichou') - 0.1, 0.4)
S.cue(thunk(), SH['arregalou'] + 0.05, 0.8); S.cue(page(), at('anotou'), 0.7); S.cue(chaching(), at('entregou'), 0.6)
S.cue(clank(), at('sumido') - 0.1, 0.6); S.cue(shimmer(1.6), END, 0.7)
sys.path.insert(0, '/home/claude/train'); from ricksmix import ricks_mix; ricks_mix(S)
