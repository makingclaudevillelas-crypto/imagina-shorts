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
DUR = 1844 / 30; END = 56.74
S = Sound(DUR); S.music(end=DUR, bpm=108, key=62, dream_at=END)
for wt in (3.15, 9.15, 17.6, 22.88, 38.16, 42.67, 46.98, 53.35): S.cue(whoosh(0.45), wt - 0.15, 0.5)
S.cue(pop(), 0.3, 0.6); S.cue(thunk(), 2.0, 0.9); S.cue(splash(0.5), 2.25, 0.4)
for w in ('prefeito', 'bombeiro', 'padre', 'vizinho'): S.cue(pop(), at(w), 0.7)
S.cue(clank(), 9.4, 0.4)
for w in ('castelo', 'avião', 'zoológico'): S.cue(page(), at(w, 12), 0.8)
S.cue(thunk(140, 0.25), at('tudo', 12), 0.8)
S.cue(pop(), at('cachorro'), 0.6); S.cue(splash(0.4), at('mergulhador'), 0.5); S.cue(ding(2349), at('vidente'), 0.4)
S.cue(shout(0.6), at('achei'), 0.7)
S.cue(ding(1568), at('presa'), 0.5); S.cue(ding(2093), at('dourada'), 0.5); S.cue(ding(2637), at('redonda'), 0.5)
S.cue(pop(), at('beijo'), 0.5); S.cue(slide(0.8, 0), at('derreteu'), 0.6); S.cue(buzzer(0.45), at('chocolate', 30), 0.6)
S.cue(slide(0.5, 1), at('gaveta', 38), 0.5)
S.cue(cricket(2.0), 42.9, 0.7); S.cue(thunk(80, 0.4), at('desmaiou'), 0.9)
S.cue(tick(), 47.95, 0.9); S.cue(chaching(), at('três', 50), 0.6); S.cue(buzzer(0.35), at('falta'), 0.4)
S.cue(ding(1760), at('duas', 53), 0.5)
S.cue(shimmer(3.0), END, 0.8); S.cue(harp(1.4), END + 2.6, 0.6)
sys.path.insert(0, '/home/claude/train'); from ricksmix import ricks_mix; ricks_mix(S)
