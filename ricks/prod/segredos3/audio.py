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
SH = {"cozinha": 0.0, "mae": 4.761, "sim": 8.701, "abriu": 12.351, "paginas": 17.171, "biscoito": 19.46, "porta": 24.126, "tremeu": 26.672, "leu": 31.348, "silencio": 38.061, "vo": 39.215, "querida": 43.375, "dentadura": 48.789, "bordao": 53.673}
DUR = 1748 / 30; END = SH['bordao']
S = Sound(DUR); S.music(end=DUR, bpm=100, key=60, dream_at=END)
for k in ('abriu', 'paginas', 'porta'): S.cue(whoosh(0.45), SH[k] - 0.15, 0.5)
S.cue(ding(1568), 0.3, 0.4); S.cue(slide(0.5, 1), at('entrou'), 0.4); S.cue(slide(0.8, 0), at('suspirou'), 0.4)
S.cue(thunk(), at('sim'), 0.8); S.cue(chaching(), at('era'), 0.6)
S.cue(ding(2093), at('abriu'), 0.4); S.cue(page(), 17.4, 0.6); S.cue(page(), 18.1, 0.6); S.cue(pop(), at('biscoito'), 0.6)
for tt in (24.3, 25.0, 25.7): S.cue(thunk(110, 0.2), tt, 0.9)
S.cue(page(), at('abriu', 31), 0.7); S.cue(clank(), at('vaso'), 0.6); S.cue(cricket(1.2), 38.1, 0.7)
S.cue(slide(1.4, 1), at('levantou'), 0.4); S.cue(ding(2637), at('duas'), 0.6); S.cue(pop(), 49.2, 0.6); S.cue(chaching(), at('dentadura'), 0.7)
S.cue(shimmer(3.0), END, 0.8); S.cue(harp(1.4), END + 2.6, 0.6)
sys.path.insert(0, '/home/claude/train'); from ricksmix import ricks_mix; ricks_mix(S)
