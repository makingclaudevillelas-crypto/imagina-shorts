import sys; sys.path.insert(0, '/home/claude/shorts/common')
from sound import *
S = Sound(1567 / 30)
S.music(end=50.6, bpm=112, key=62, dream_at=50.8)
def sleigh(g=1.0):  # sleigh-bell shake
    t = tt(0.16); return (sum(np.sin(2 * np.pi * f * t) for f in (3150, 3920, 4710, 5480)) * np.exp(-t * 26) * 0.12 * g).astype(np.float32)
def reed(m, d):  # accordion note
    t = tt(d); f = midi(m); s = sum(np.sin(2 * np.pi * f * k * t * (1 + dt)) / k for k in range(1, 8) for dt in (-0.003, 0.003))
    return lp((s * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.05) * 0.2).astype(np.float32), 3500)
def sanfona(t0, g, notes):  # simple original tune
    for m, d in notes: S.cue(reed(m, d), t0, g); S.cue(reed(m - 12, d), t0, g * 0.4); t0 += d
b = 60 / 112
for i in range(int(50.4 / (b / 2))): S.place(S.mus, sleigh(), i * b / 2, 0.5 if i % 2 == 0 else 0.28)
# bells on the opening
for i, m in enumerate((86, 81, 78, 81, 86)): S.cue(ding(midi(m)), 0.05 + i * 0.2, 0.4)
S.cue(pop(), 3.25, 0.5); S.cue(pop(), 3.95, 0.4); S.cue(slide(0.5, 0), 5.45, 0.35)
S.cue(whoosh(0.5), 7.4, 0.4); S.cue(pop(), 8.15, 0.5); S.cue(pop(), 10.0, 0.4); S.cue(whoosh(0.4), 11.4, 0.4); S.cue(ding(1760), 11.85, 0.4)
sanfona(11.7, 0.35, [(74, 0.22), (78, 0.22), (81, 0.44)])
S.cue(whoosh(0.5), 13.05, 0.5); S.cue(pop(), 13.4, 0.4); S.cue(page(), 14.0, 0.4); S.cue(pop(), 15.4, 0.4)
S.cue(whoosh(0.5), 16.7, 0.5); S.cue(pop(), 17.0, 0.5); S.cue(thunk(60, 0.5), 19.46, 0.9); S.cue(buzzer(0.4), 19.5, 0.3)
S.cue(whoosh(0.4), 20.3, 0.4); S.cue(page(), 20.6, 0.5); S.cue(pop(), 22.03, 0.6); S.cue(slide(0.4, 0), 22.3, 0.3)
for i in range(4): S.cue(ding(1976), 23.3 + i * 0.22, 0.22)
S.cue(thunk(80, 0.35), 25.53, 0.9); S.cue(buzzer(0.3), 25.6, 0.25)
for i in range(6): S.cue(tick(), 26.7 + i * 0.25, 0.6)
S.cue(whoosh(0.5), 28.4, 0.4); S.cue(pop(), 28.65, 0.5); S.cue(pop(), 31.37, 0.7); S.cue(pop(), 31.55, 0.6)
for i in range(5): S.cue(ding(2093 + 60 * i), 32.85 + i * 0.6, 0.28)
S.cue(chaching(), 34.0, 0.35); S.cue(pop(), 36.2, 0.5)
S.cue(pop(), 38.87, 0.6); S.cue(chaching(), 40.5, 0.5); S.cue(pop(), 42.77, 0.6); S.cue(chaching(), 43.1, 0.5)
sanfona(43.8, 0.42, [(74, 0.22), (78, 0.22), (81, 0.22), (83, 0.22), (81, 0.44), (78, 0.22), (79, 0.22), (74, 0.5)]); S.cue(pop(), 45.07, 0.5)
S.cue(whoosh(0.4), 46.2, 0.35); S.cue(pop(), 46.67, 0.4)
for i in range(6): S.cue(tick() if i % 2 else thunk(220, 0.06), 48.67 + i * 0.333, 0.8)
S.cue(shimmer(1.4), 50.8, 0.8); S.cue(harp(1.3), 50.85, 0.6)
S.mix('voice.mp3')
