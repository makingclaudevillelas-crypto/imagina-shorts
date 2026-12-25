"""Sefossópolis sound kit: logo sonoro CARIMBADA (1,1 s; sempre igual), versões abafada/invertida, riser antes da virada,
boom da virada, cama "backrooms" original (zumbido fluorescente + pad grave desafinado + chiado de fita + relógio lento), e um mix helper
que aplica o manual de retenção (música -17 dB, abaixa 8 dB no carimbo, CORTE a zero no "Até que…", volta no slam)."""
import numpy as np, sys
sys.path.insert(0, '/home/claude/repo_now/engine/common'); sys.path.insert(0, '/home/claude/train')
from sound import SR, tt, lp, hp, noise, rng
f32 = lambda x: np.asarray(x, np.float32)
def _env(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def _marimba(f, d=0.35):
    t = tt(d); return f32((np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 18)) * _env(len(t), 0.002, d / 2.5))
def _pizz(f, d=0.12):
    t = tt(d * 2); return f32(np.sign(np.sin(2 * np.pi * f * t)) * 0.3 * np.exp(-t / d) + np.sin(2 * np.pi * f * t) * 0.6 * np.exp(-t / d))
def _glock(f, d=0.9):
    t = tt(d); v = 1 + 0.004 * np.sin(2 * np.pi * 5 * t); return f32(sum(a * np.sin(2 * np.pi * f * m * t * v) * np.exp(-t * k) for m, a, k in [(1, 1, 3), (2.0, 0.4, 6), (3.0, 0.2, 9)]))
KEY_NOTES = [(0.34, 659.25), (0.455, 880.0), (0.57, 1108.73)]   # Mi-Lá-Dó# (padrão)
def carimbada():
    """logo sonoro de 1,1 s: subida (ruído 600->4k), THUD de borracha+madeira em 110 ms, motivo Mi-Lá-Dó# (marimba+pizz) e glock."""
    out = np.zeros(int(1.25 * SR), np.float32)
    def put(x, t0, g=1.0): i = int(t0 * SR); n = min(len(x), len(out) - i); out[i:i + n] += x[:n] * g
    t = tt(0.11); rise = noise(0.11) * (t / 0.11) ** 2; put(hp(lp(f32(rise), 4000), 600) * 0.5, 0.0)
    t = tt(0.35); f = 48 + 72 * np.exp(-t / 0.07); thud = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.22)
    clk = hp(noise(0.35), 2000) * np.exp(-t / 0.003); wood = (np.sin(2 * np.pi * 196 * t) + 0.5 * np.sin(2 * np.pi * 196 * 2.76 * t)) * np.exp(-t / 0.06)
    put(np.tanh(2 * f32(thud * 1.0 + clk * 0.6 + wood * 0.5)) * 0.9, 0.11)
    for tm, hz in KEY_NOTES: put(_marimba(hz, 0.4), tm, 0.55); put(_pizz(hz / 2), tm, 0.35)
    put(_glock(KEY_NOTES[-1][1] * 2, 0.6), 0.57, 0.18)
    return out / max(1e-6, np.abs(out).max()) * 0.95
def carimbada_abafada(): return lp(carimbada()[int(0.3 * SR):], 800) * 0.8
def carimbada_rev():
    x = carimbada()[::-1]; idx = np.arange(0, len(x) - 1, 0.7); return f32(np.interp(idx, np.arange(len(x)), x)) * 0.7
def riser(d=1.0):
    t = tt(d); f = 200 + 1800 * (t / d) ** 2; return f32((hp(noise(d), 1500) * 0.4 * (t / d) ** 2 + np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.15 * (t / d)) * np.minimum(1, (d - t) / 0.02))
def boom(d=1.4):
    t = tt(d); f = 32 + 60 * np.exp(-t / 0.08); return f32(np.tanh(1.6 * (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.45) + lp(noise(d), 300) * np.exp(-t / 0.12) * 0.8)) * 0.95)
def shutter(): t = tt(0.12); return f32(hp(noise(0.12), 2500) * (np.exp(-t / 0.008) + 0.6 * np.exp(-np.abs(t - 0.06) / 0.006)))
def notif(up=True):
    t = tt(0.32); a = 1318.5 if up else 880; b = 1760 if up else 587.3; s = np.where(t < 0.12, np.sin(2 * np.pi * a * t), np.sin(2 * np.pi * b * t)); return f32(s * np.exp(-((t % 0.12)) / 0.09) * 0.5)
def stone(): t = tt(0.7); return f32(lp(noise(0.7), 900) * np.exp(-t / 0.18) * 1.2 + np.sin(2 * np.pi * (70 - 30 * t) * t) * np.exp(-t / 0.3) * 0.6) + hp(f32(noise(0.7) * (rng.random(int(0.7 * SR)) < 0.01)), 3000) * 0.6
def offkey(d=1.6, f0=330):
    t = tt(d); f = f0 * (1 + 0.06 * np.sin(2 * np.pi * 2.3 * t) + 0.05 * np.sin(2 * np.pi * 7.1 * t)); s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)); return lp(f32(s * 0.25 * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.1)), 2200)
def jingle(d=3.0, f0=880, minor=False):
    """jingle de campanha assobiado/papagaio (melodia original simples)"""
    notes = [0, 3, 7, 12, 7, 3, 0, 7, 8, 7, 3, 2, 0] if minor else [0, 4, 7, 12, 7, 4, 0, 7, 9, 7, 4, 2, 0]; step = d / len(notes); out = np.zeros(int(d * SR), np.float32)
    for i, n in enumerate(notes):
        t = tt(step * 0.95); f = f0 * 2 ** (n / 12) * (1 + 0.01 * np.sin(2 * np.pi * 6 * t)); x = f32(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.01) * np.exp(-t / 0.25) * 0.5)
        i0 = int(i * step * SR); out[i0:i0 + len(x)] += x[:len(out) - i0]
    return out
def backrooms(dur, key=40, start=0.0):
    """cama original estilo 'backrooms': zumbido de luz fluorescente (120 Hz + harmônicos), pad grave DESAFINADO em Mi menor,
    notas de piano soltas com eco, chiado de fita, tique-taque lento. Não copia nenhuma música existente."""
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n, np.float32)
    hum = sum(a * np.sin(2 * np.pi * h * t) for h, a in [(120, 0.5), (240, 0.2), (360, 0.12), (480, 0.05)]) * (0.85 + 0.15 * np.sin(2 * np.pi * 0.13 * t))
    buzz = hp(f32(noise(dur) * (rng.random(n) < 0.0008)), 3000) * 0.6
    out += f32(hum * 0.08) + buzz * 0.05
    m = lambda k: 440 * 2 ** ((k - 69) / 12)
    for root, t0 in [(key, 0), (key + 3, 8), (key - 2, 16), (key + 5, 24), (key, 32), (key + 3, 40)]:
        d = 8.5; i0 = int(t0 * SR); tt_ = np.arange(int(d * SR)) / SR; seg = np.zeros(len(tt_), np.float32)
        for iv, det in [(0, 0.0), (7, 0.6), (12, -0.5), (15, 0.35)]: f = m(root + iv) * 2 ** (det / 100 * 9); seg += f32(np.sin(2 * np.pi * f * tt_ + 0.3 * np.sin(2 * np.pi * 0.2 * tt_)) * 0.12)
        seg *= np.minimum(1, tt_ / 2.0) * np.minimum(1, (d - tt_) / 2.0); seg = lp(seg, 900); j = min(n - i0, len(seg));
        if j > 0: out[i0:i0 + j] += seg[:j]
    rr = np.random.default_rng(7)
    for k in range(int(dur / 2.7)):
        t0 = 1.2 + k * 2.7 + rr.random() * 0.4; f = m(key + 24 + [0, 3, 7, 10, 2][k % 5]) * (1 + 0.012 * rr.standard_normal()); x = _glock(f, 1.6) * 0.25
        for e, g in [(0, 1), (0.38, 0.4), (0.76, 0.16)]:
            i0 = int((t0 + e) * SR); j = min(n - i0, len(x));
            if j > 0: out[i0:i0 + j] += lp(x[:j], 2500) * g
    tk = hp(f32(noise(0.03) * np.exp(-np.arange(int(0.03 * SR)) / SR / 0.004)), 2500) * 0.35
    for k in range(int(dur / 1.0)):
        i0 = int((0.5 + k * 1.0) * SR); j = min(n - i0, len(tk));
        if j > 0: out[i0:i0 + j] += tk[:j] * (1 if k % 2 else 0.7)
    out += hp(lp(noise(dur), 6000), 2000) * 0.025
    out[: int(start * SR)] = 0
    return out
def duck(S, t0, d=1.2, db=-8.0):
    i0, i1 = int(t0 * SR), int((t0 + d) * SR); i1 = min(i1, len(S.mus)); g = 10 ** (db / 20); ramp = int(0.05 * SR)
    e = np.ones(i1 - i0, np.float32) * g; e[:ramp] = np.linspace(1, g, ramp)[: len(e[:ramp])]; e[-ramp:] = np.linspace(g, 1, ramp)[: len(e[-ramp:])]; S.mus[i0:i1] *= e
def cut(S, a, b):
    """silêncio da música de a até b (corte seco com 30 ms) — o 'Até que…' do manual"""
    i0, i1 = int(a * SR), int(b * SR); f = int(0.03 * SR); S.mus[i0:i0 + f] *= np.linspace(1, 0, f); S.mus[i0 + f:i1] = 0
