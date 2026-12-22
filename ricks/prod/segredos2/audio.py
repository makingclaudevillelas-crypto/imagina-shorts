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
SH = {"sumiu": 0.0, "segredo": 3.292, "cidade": 6.906, "tarde": 8.892, "mural": 12.394, "onibus": 16.336, "caos": 20.116, "noivado": 22.085, "panico": 26.514, "investigar": 30.698, "farelo": 33.848, "pegadas": 35.288, "lavanda": 36.645, "lugar": 38.17, "entrou": 41.867, "livro": 44.748, "xicara": 48.844, "fim": 51.539}
DUR = 1592 / 30; END = SH['fim']
S = Sound(DUR); S.music(end=DUR, bpm=110, key=62)
for k in ('segredo', 'tarde', 'mural', 'onibus', 'panico', 'lugar'): S.cue(whoosh(0.45), SH[k] - 0.15, 0.5)
S.cue(clank(), at('sumiu') , 0.6); S.cue(ding(1568), at('maior'), 0.4)
for i in range(6): S.cue(page(), 9.2 + i * 0.45, 0.5)
S.cue(pop(), at('mural'), 0.5); S.cue(shout(0.5), at('pombo'), 0.6); S.cue(horn(0.5), 16.6, 0.4); S.cue(pop(), at('padeiro'), 0.5)
S.cue(crowd(1.8), 20.2, 0.6); S.cue(slide(0.6, 1), 22.2, 0.5); S.cue(buzzer(0.4), at('vizinho'), 0.5); S.cue(thunk(), at('professor'), 0.6)
S.cue(ding(2093), at('investigar'), 0.4); S.cue(pop(), at('farelo'), 0.5); S.cue(pop(), at('pegadas'), 0.5); S.cue(shimmer(1.0), at('lavanda'), 0.5)
S.cue(thunk(140, 0.25), at('casa'), 0.8); S.cue(tick(), 42.3, 0.7); S.cue(tick(), 43.0, 0.7); S.cue(tick(), 43.7, 0.7)
S.cue(ding(2637), at('livrinho', 44), 0.6); S.cue(thunk(), at('mãe'), 0.7); S.cue(shimmer(1.4), END, 0.6)
sys.path.insert(0, '/home/claude/train'); from ricksmix import ricks_mix; ricks_mix(S)
