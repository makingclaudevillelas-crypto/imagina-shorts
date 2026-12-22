"""Comedy-story music bed (the "nessa cidade..." / Ricks-style sound): pizzicato strings oom-pah (bass on 1 and 3,
chord stabs on 2 and 4), a bouncy pizzicato tune, a whistle tune on the B section, soft woodblock + shaker. No bells.
Optional 'sneaky' stretches (tiptoe minor pizzicato + bassoon) for night / heist / tension beats. All original material,
generated from a seed, so every video gets its own tune.
Usage:  from music2 import comedy;  comedy(S, end=..., bpm=124, key=62, seed=3, dream_at=..., sneaky=[(t0, t1), ...])
"""
import numpy as np, sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sound import SR, tt, lp, hp, pad, midi

_cache = {}
def pizz(f, d=0.32, bright=1.0):
    key = ('p', round(f, 2), d, bright)
    if key in _cache: return _cache[key]
    t = tt(d); s = np.zeros(len(t))
    for k in range(1, 10):
        s += (bright ** (k - 1)) / k ** 1.1 * np.sin(2 * np.pi * f * k * (1 + 0.0007 * k * k) * t) * np.exp(-t * (9 + 5.5 * k))
    s += 0.25 * np.sin(2 * np.pi * f * t) * np.exp(-t * 4)            # body
    a = np.minimum(1, t / 0.002); s = (s * a).astype(np.float32)
    n = len(t); burst = np.random.default_rng(int(f)).standard_normal(n).astype(np.float32) * np.exp(-t * 300).astype(np.float32) * 0.15
    out = s + lp(burst, 3000); _cache[key] = out; return out
def whistle(f, d):
    t = tt(d); vib = 1 + 0.006 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.25)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR; s = np.sin(ph) + 0.08 * np.sin(2 * ph)
    a = np.minimum(1, t / 0.04) * np.clip((d - t) / 0.06, 0, 1)
    br = lp(np.random.default_rng(int(f * 3)).standard_normal(len(t)).astype(np.float32), 5000) * 0.03
    return ((s * a) + br * a).astype(np.float32) * 0.6
def bassoon(f, d):
    t = tt(d); ph = 2 * np.pi * f * t; s = np.tanh(2.2 * np.sin(ph)) + 0.3 * np.sin(2 * ph)
    a = np.minimum(1, t / 0.02) * np.clip((d - t) / 0.05, 0, 1) * np.exp(-t * 1.5)
    return lp((s * a).astype(np.float32), 1300) * 0.5
def woodblock():
    if 'wb' in _cache: return _cache['wb']
    t = tt(0.09); s = (np.sin(2 * np.pi * 820 * t) * 0.7 + np.sin(2 * np.pi * 1530 * t) * 0.4) * np.exp(-t * 60)
    _cache['wb'] = s.astype(np.float32); return _cache['wb']
def shaker():
    if 'sh' in _cache: return _cache['sh']
    t = tt(0.06); s = hp(np.random.default_rng(9).standard_normal(len(t)).astype(np.float32) * np.exp(-t * 70).astype(np.float32), 5000) * 0.35
    _cache['sh'] = s; return s

MAJ = [0, 2, 4, 5, 7, 9, 11]
CH = {'I': [0, 4, 7], 'ii': [2, 5, 9], 'II7': [2, 6, 9, 12], 'III7': [4, 8, 11, 14], 'IV': [5, 9, 12], 'iv': [5, 8, 12], 'V7': [7, 11, 14, 17], 'vi': [9, 12, 16]}
A_PROG = ['I', 'I', 'IV', 'V7', 'I', 'vi', 'ii', 'V7']
B_PROG = ['IV', 'IV', 'I', 'I', 'II7', 'II7', 'V7', 'V7']
RHY = [[1, 0, 1, 1, 0, 1, 1, 0], [1, 1, 0, 1, 1, 0, 1, 0], [1, 0, 1, 0, 1, 1, 1, 0], [0, 1, 1, 1, 0, 1, 0, 1], [1, 1, 1, 0, 1, 0, 1, 1]]
SNEAK_BASS = [0, 0, -1, -1, -2, -2, -3, -1]   # chromatic tiptoe, semitones from the minor root

def comedy(S, end, bpm=124, key=62, seed=1, start=0.0, dream_at=None, sneaky=None, gain=1.0):
    rng = np.random.default_rng(seed); beat = 60 / bpm; sw = beat * 0.07   # light swing on the off-8ths
    sneaky = sneaky or []
    insn = lambda t: any(a <= t < b for a, b in sneaky)
    # one seeded tune per section, reused (a hook people remember)
    def tune(prog):
        notes, last = [], 12
        for ci, c in enumerate(prog):
            r = RHY[rng.integers(len(RHY))] if ci % 4 != 3 else [1, 0, 1, 0, 1, 0, 0, 0]
            bar = []
            for s, on in enumerate(r):
                if not on: bar.append(None); continue
                tones = [x + 12 for x in CH[c]] + [x + 24 for x in CH[c][:1]]
                if s % 2 == 1 and rng.random() < 0.35: n = last + rng.choice([-1, 1, 2, -2])   # passing / neighbour
                else: n = min(tones, key=lambda x: abs(x - last + rng.integers(-3, 4)))
                n = int(np.clip(n, 7, 26)); bar.append(n); last = n
            notes.append(bar)
        notes[-1] = [12, None, 7, None, 0 + 12, None, None, None] if True else notes[-1]
        return notes
    TA, TB = tune(A_PROG), tune(B_PROG)
    bar, t0 = 0, start
    while t0 < end:
        sec = (bar // 8) % 2; prog = A_PROG if sec == 0 else B_PROG; c = prog[bar % 8]; ch = CH[c]
        sn = insn(t0)
        for b in range(4):
            tb = t0 + b * beat
            if tb >= end: break
            if sn:   # tiptoe minor: pizz bass every beat, chromatic walk, sparse bassoon line
                root = key - 24 - 3 + SNEAK_BASS[(bar * 4 + b) % 8]
                S.place(S.mus, pizz(midi(root), 0.28, 0.8), tb, 0.9 * gain)
                if b % 2 == 1: S.place(S.mus, pizz(midi(root + 15), 0.2, 0.6), tb + beat / 2, 0.35 * gain)
                if b == 0 and bar % 2 == 0: S.place(S.mus, bassoon(midi(key - 12 - 3 + [0, 3, 2, -1][(bar // 2) % 4]), beat * 1.6), tb, 0.55 * gain)
                if b % 2 == 1: S.place(S.mus, woodblock(), tb, 0.22 * gain)
                continue
            # oom-pah
            if b in (0, 2): S.place(S.mus, pizz(midi(key - 24 + ch[0] + (7 if b == 2 else 0)), 0.36, 0.7), tb, 1.0 * gain)
            else:
                for n in ch[:3]: S.place(S.mus, pizz(midi(key - 12 + n), 0.18, 0.8), tb, 0.32 * gain)
            if b in (1, 3): S.place(S.mus, woodblock(), tb + beat / 2 + sw, 0.16 * gain)
            S.place(S.mus, shaker(), tb, 0.12 * gain); S.place(S.mus, shaker(), tb + beat / 2 + sw, 0.09 * gain)
            # tune: pizzicato on A, whistle on B
            line = (TA if sec == 0 else TB)[bar % 8]
            for h in range(2):
                n = line[b * 2 + h]
                if n is None: continue
                th = tb + h * beat / 2 + (sw if h else 0)
                if sec == 0: S.place(S.mus, pizz(midi(key + n), 0.25, 1.0), th, 0.55 * gain)
                else:
                    nxt = next((k for k in range(b * 2 + h + 1, 8) if line[k] is not None), 8); d = (nxt - (b * 2 + h)) * beat / 2 * 0.92
                    S.place(S.mus, whistle(midi(key + n), max(0.12, d)), th, 0.5 * gain)
        bar += 1; t0 += beat * 4
    i0 = int(max(0, end - 0.25) * SR); i1 = min(S.N, int(end * SR) + int(0.3 * SR))
    S.mus[i0:i1] *= np.linspace(1, 0, i1 - i0); S.mus[i1:] = 0
    if dream_at is not None:
        d = S.dur - dream_at; S.place(S.mus, pad([midi(key + 12), midi(key + 16), midi(key + 19), midi(key + 23)], d, 2200), dream_at, 0.9 * gain)

def patch(seed=1, sneaky=None, bpm=None):
    """Make Sound.music() use the comedy bed (keeps old audio.py files working): import music2; music2.patch(seed=..)"""
    from sound import Sound
    def music(self, end, bpm_=112, key=60, start=0.0, style='quirky', dream_at=None, **kw):
        comedy(self, end=end, bpm=bpm or max(118, min(128, bpm_ + 14)), key=key, seed=seed, start=start, dream_at=dream_at, sneaky=sneaky)
    Sound.music = lambda self, end, bpm=112, key=60, start=0.0, style='quirky', dream_at=None, **kw: music(self, end, bpm, key, start, style, dream_at)
