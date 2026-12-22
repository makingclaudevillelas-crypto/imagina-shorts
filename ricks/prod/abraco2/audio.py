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
SH = {"faltam": 0.0, "clara": 3.458, "perto": 8.606, "espantalho": 11.197, "abracou": 14.017, "sinal": 16.254, "ruim": 20.094, "explicou": 25.924, "relaxar": 32.495, "piada": 35.892, "confessou": 38.518, "riram": 42.966, "meianoite": 46.4, "noventa": 51.318, "bateria": 53.552, "fim": 58.132}
DUR = 1786 / 30; END = SH['fim']
S = Sound(DUR); S.music(end=DUR, bpm=96, key=57)
S.place(S.mus, pad([midi(57), midi(60), midi(64), midi(67)], 6.0, 1600), 0.0, 0.5)
for k in ('sinal', 'meianoite'): S.cue(whoosh(0.45), SH[k] - 0.15, 0.5)
for tt in (0.3, 0.9, 1.5, 2.1): S.cue(tick(), tt, 0.7)
S.cue(cricket(2.5), 3.6, 0.5); S.cue(slide(0.6, 1), at('espantalho') - 0.2, 0.5); S.cue(boing := thunk(200, 0.25), at('abraçou.'), 0.6)
S.cue(ding(1568), at('uma', 16), 0.5); S.cue(ding(1760), at('duas.'), 0.5); S.cue(buzzer(0.4), at('três'), 0.5)
S.cue(ding(1976), at('cinco'), 0.5); S.cue(ding(2093), at('doze.'), 0.5); S.cue(ding(2349), at('quarenta.'), 0.5); S.cue(ding(2637), at('setenta.'), 0.5)
for i in range(4): S.cue(tick(), 46.5 + i * 0.5, 0.7)
S.cue(ding(3136), at('noventa'), 0.6); S.cue(blackout(), at('acabou.'), 0.9)
sys.path.insert(0, '/home/claude/train'); from ricksmix import ricks_mix; ricks_mix(S)
