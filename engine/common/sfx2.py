"""Extra SFX for the comedy shorts: every visible action gets its little sound.
coin_drop (metal clinks that bounce and spin out), click (torch / switch), steps (footsteps), knock, boing, zip (fast
move), swish (paper / cloth), sizzle (burning), splash_echo (sewer drop), glass (lift / clink), alarm_beep, camera_beep,
punch (ball in the chest), crowd_laugh, gasp, snore, sparkle (tiny reveal), squeak (rubber), thud (fall), coins_pour.
"""
import numpy as np, sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sound import SR, tt, lp, hp, noise, rng
f32 = lambda x: np.asarray(x, np.float32)
def _bell(f, d, k=(1, 2.4, 4.1, 6.3), dec=(9, 14, 20, 28)):
    t = tt(d); return f32(sum(np.sin(2 * np.pi * f * m * t) * np.exp(-t * r) / (i + 1) for i, (m, r) in enumerate(zip(k, dec))))
def coin_drop(d=1.1):   # first hit, 3 bounces getting closer, then the spin-out rattle
    out = np.zeros(int(d * SR), np.float32); hits = [0, 0.22, 0.38, 0.49, 0.56]
    for i, h in enumerate(hits):
        s = _bell(3200 + 180 * i, 0.25) * (0.9 ** i); j = int(h * SR); out[j:j + len(s)] += s[: len(out) - j]
    t = tt(d - 0.6); rate = 18 + 40 * t / (d - 0.6); spin = (np.sin(2 * np.pi * np.cumsum(rate) / SR) > 0.7).astype(np.float32)
    rat = hp(f32(noise(d - 0.6) * spin * np.exp(-t * 3)), 2500) * 0.25; j = int(0.6 * SR); out[j:j + len(rat)] += rat
    return out * 0.6
def click(): t = tt(0.04); return hp(f32(np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 200) + noise(0.04) * np.exp(-t * 300) * 0.6), 1500)
def steps(n=4, gap=0.32, soft=1.0):
    out = np.zeros(int((n * gap + 0.2) * SR), np.float32)
    for i in range(n):
        t = tt(0.12); s = lp(f32(noise(0.12) * np.exp(-t * 45)), 900) + f32(np.sin(2 * np.pi * 95 * t) * np.exp(-t * 35) * 0.5)
        j = int(i * gap * SR); out[j:j + len(s)] += s * soft * (0.85 if i % 2 else 1)
    return out
def knock(n=2, gap=0.22):
    out = np.zeros(int((n * gap + 0.25) * SR), np.float32)
    for i in range(n):
        t = tt(0.18); s = f32(np.sin(2 * np.pi * 180 * t) * np.exp(-t * 30) + lp(noise(0.18), 1800) * np.exp(-t * 60) * 0.7); j = int(i * gap * SR); out[j:j + len(s)] += s
    return out
def boing(d=0.5): t = tt(d); f = 180 + 260 * np.exp(-t * 6) * (1 + 0.3 * np.sin(2 * np.pi * 14 * t)); return f32(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4) * 0.7)
def zip_(d=0.25, up=True): t = tt(d); f = (500 + 2500 * t / d) if up else (3000 - 2500 * t / d); return f32(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) * 0.35) + hp(f32(noise(d) * np.sin(np.pi * t / d)), 3000) * 0.15
def swish(d=0.3): t = tt(d); return hp(lp(f32(noise(d) * np.sin(np.pi * t / d) ** 1.5), 6000), 1200) * 0.7
def sizzle(d=1.5): t = tt(d); c = (rng.random(len(t)) < 0.004).astype(np.float32); return f32(hp(f32(noise(d)), 4000) * 0.18 * np.minimum(1, t / 0.2) * np.minimum(1, (d - t) / 0.3) + hp(c * 2, 2500) * 0.4)
def splash_echo(d=1.6):
    t = tt(0.5); s = f32(lp(noise(0.5), 3000) * np.exp(-t * 7) + np.sin(2 * np.pi * (300 - 200 * t) * t) * np.exp(-t * 9) * 0.5)
    out = np.zeros(int(d * SR), np.float32)
    for i, (dl, g) in enumerate([(0, 1), (0.18, 0.45), (0.36, 0.22), (0.55, 0.1)]): j = int(dl * SR); out[j:j + len(s)] += lp(s, 2500 - 500 * i) * g
    return out
def glass(): return _bell(2600, 0.6, (1, 2.7, 5.2), (6, 10, 16)) * 0.5
def _beeps(f, n, on=0.12, gap=0.28):
    out = np.zeros(int((n * gap + 0.1) * SR), np.float32); t = tt(on); b = lp(f32(np.sign(np.sin(2 * np.pi * f * t)) * 0.3 * np.minimum(1, (on - t) / 0.01)), 4000)
    for i in range(n): j = int(i * gap * SR); out[j:j + len(b)] += b
    return out
def alarm_beep(n=3): return _beeps(1400, n)
def camera_beep(): return _beeps(2400, 1, 0.06, 0.1)
def punch(): t = tt(0.35); return f32(np.sin(2 * np.pi * np.cumsum(60 + 120 * np.exp(-t * 25)) / SR) * np.exp(-t * 9) + lp(noise(0.35), 1500) * np.exp(-t * 25) * 0.6)
def crowd_laugh(d=2.0):
    t = tt(d); s = np.zeros(len(t))
    for k in range(14):
        f0 = 180 + 160 * rng.random(); r = 4 + 3 * rng.random(); ph = rng.random() * 6
        s += np.sign(np.sin(2 * np.pi * f0 * t * (1 + 0.03 * np.sin(2 * np.pi * 5 * t)))) * (0.5 + 0.5 * np.sin(2 * np.pi * r * t + ph)) ** 3
    return lp(f32(s / 14 * np.minimum(1, t / 0.2) * np.minimum(1, (d - t) / 0.5)), 2200) * 0.8
def gasp(): t = tt(0.4); return lp(hp(f32(noise(0.4) * np.sin(np.pi * np.clip(t / 0.35, 0, 1)) ** 2), 800), 4000) * 0.6
def snore(d=2.0): t = tt(d); m = np.maximum(0, np.sin(2 * np.pi * 0.7 * t)) ** 2; return lp(f32((noise(d) * 0.5 + np.sign(np.sin(2 * np.pi * 70 * t)) * 0.5) * m), 700) * 0.6
def sparkle():
    out = np.zeros(int(0.6 * SR), np.float32)
    for i in range(5):
        s = _bell(2000 + i * 400, 0.3) * 0.3; j = int(i * 0.05 * SR); out[j:j + len(s)] += s[: len(out) - j]
    return out
def squeak(d=0.25): t = tt(d); return f32(np.sin(2 * np.pi * np.cumsum(1200 + 600 * np.sin(np.pi * t / d)) / SR) * np.sin(np.pi * t / d) * 0.4)
def thud(): t = tt(0.4); return f32(np.sin(2 * np.pi * np.cumsum(55 + 60 * np.exp(-t * 20)) / SR) * np.exp(-t * 8) + lp(noise(0.4), 600) * np.exp(-t * 18) * 0.7)
def coins_pour(d=1.2):
    out = np.zeros(int(d * SR), np.float32)
    for i in range(int(d * 22)):
        s = _bell(2800 + 900 * rng.random(), 0.15) * (0.3 + 0.4 * rng.random()); j = int(rng.random() * (d - 0.15) * SR); out[j:j + len(s)] += s
    return out * 0.4
