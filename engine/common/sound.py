"""Shared synth kit + level-locked mix for the shorts.
Usage (per video):  from sound import *; S = Sound(dur); S.music(end=..., bpm=...); S.cue(fn(...), t, g); S.mix('voice.mp3')
Rules: music bed RMS = 50 % of the voice's gated RMS (-6 dB); SFX RMS <= 50 % and SFX peaks <= 0.7 x voice peak.
No ducking/compression: one linear gain to ~-14 LUFS and a -1 dBFS peak limiter happen in finish.py.
"""
import numpy as np, subprocess, wave
SR = 48000
rng = np.random.default_rng(7)
midi = lambda m: 440 * 2 ** ((m - 69) / 12)

def lp(x, c):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def hp(x, c):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 - 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
def env(n, a=0.005, r=0.2): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)

# ---------- instruments ----------
def pluck(f, d=0.35, bright=0.5):
    t = tt(d); s = sum((bright ** k) * np.sin(2 * np.pi * f * (k + 1) * t) / (k + 1) for k in range(6)); return (s * env(len(t), 0.003, d * 0.35)).astype(np.float32)
def marimba(f, d=0.5):
    t = tt(d); s = np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + 0.35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 22); return (s * np.minimum(1, t / 0.002)).astype(np.float32)
def pad(fs, d, cut=1400):
    t = tt(d); s = np.zeros(len(t))
    for f in fs:
        for det in (-0.004, 0.004): ph = 2 * np.pi * f * (1 + det) * t; s += sum(np.sin((k + 1) * ph) / (k + 1) ** 1.6 for k in range(5))
    a = np.minimum(1, t / 0.4) * np.clip((d - t) / 0.6, 0, 1); return lp((s * a).astype(np.float32), cut) / len(fs)
def kick():
    t = tt(0.3); f = 50 + 90 * np.exp(-t * 30); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10)).astype(np.float32)
def snap_drum():
    t = tt(0.15); return hp((rng.standard_normal(len(t)) * np.exp(-t * 35)).astype(np.float32), 1500) * 0.7
def shaker():
    t = tt(0.08); return hp((rng.standard_normal(len(t)) * np.exp(-t * 60)).astype(np.float32), 4000) * 0.5

# ---------- sfx ----------
def whoosh(d=0.5): t = tt(d); return (lp(noise(d), 1500) * np.sin(np.pi * t / d) ** 2 * 0.6).astype(np.float32)
def pop(): t = tt(0.12); return (np.sin(2 * np.pi * (500 + 900 * np.exp(-t * 60)) * t) * np.exp(-t * 30)).astype(np.float32)
def ding(f=1568): t = tt(1.0); return (sum(np.sin(2 * np.pi * f * m * t) * np.exp(-t * k) for m, k in [(1, 4), (2.76, 7), (5.4, 11)]) * 0.35).astype(np.float32)
def buzzer(d=0.5): t = tt(d); s = np.sign(np.sin(2 * np.pi * 110 * t)) * 0.5 + np.sign(np.sin(2 * np.pi * 116 * t)) * 0.5; return lp((s * np.minimum(1, (d - t) / 0.05)).astype(np.float32), 2500) * 0.5
def tick(): t = tt(0.05); return hp((rng.standard_normal(len(t)) * np.exp(-t * 120)).astype(np.float32), 3000)
def chaching():
    a = ding(2093); b = ding(2637); out = np.zeros(int(1.2 * SR), np.float32); out[:len(a)] += a; out[int(0.09 * SR):int(0.09 * SR) + len(b)] += b[: len(out) - int(0.09 * SR)]; return out
def thunk(f0=90, d=0.3): t = tt(d); return (np.sin(2 * np.pi * f0 * t * (1 + 0.6 * np.exp(-t * 40))) * np.exp(-t * 14) + lp(noise(d), 1200) * np.exp(-t * 30) * 0.5).astype(np.float32)
def crowd(d): t = tt(d); s = lp(noise(d), 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.6 * t)) ; return (s * np.minimum(1, t / 0.3) * np.minimum(1, (d - t) / 0.4)).astype(np.float32)
def shout(d=0.6): t = tt(d); s = sum(np.sign(np.sin(2 * np.pi * f * t * (1 + 0.04 * np.sin(2 * np.pi * 5 * t)))) for f in (180, 230, 310, 260)); return lp((s * np.sin(np.pi * t / d)).astype(np.float32), 1800) * 0.25
def rain(d): t = tt(d); return (hp(lp(noise(d), 7000), 1500) * 0.5 * np.minimum(1, t / 0.5) * np.minimum(1, (d - t) / 0.5)).astype(np.float32)
def thunder(d=2.0): t = tt(d); return (lp(noise(d), 200) * 3 * np.minimum(1, t / 0.05) * np.exp(-t / 0.7)).astype(np.float32)
def fire(d): t = tt(d); c = (rng.random(len(t)) < 0.0015).astype(np.float32); return (lp(noise(d), 700) * 0.25 + hp(c * 3, 2000) * 0.5).astype(np.float32) * np.minimum(1, t / 0.3)
def clank(): t = tt(0.6); return (sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in [(620, 9), (1330, 12), (2210, 16)]) * 0.4 + hp(noise(0.6), 3000) * np.exp(-t * 40)).astype(np.float32)
def sputter(d=1.2): t = tt(d); p = (np.mod(t * (14 - 8 * t / d), 1) < 0.3).astype(np.float32); return lp((p * noise(d) * np.exp(-t * 1.5)).astype(np.float32), 900) * 1.5
def page(): t = tt(0.25); return hp((noise(0.25) * np.sin(np.pi * t / 0.25) ** 2).astype(np.float32), 2500) * 0.6
def rooster(): t = tt(1.0); f = 600 + 300 * np.sin(np.pi * t) * (t < 0.8); return lp((np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * np.clip(t / 0.9, 0, 1))).astype(np.float32), 2200) * 0.3
def cricket(d): t = tt(d); return (np.sin(2 * np.pi * 4200 * t) * (np.mod(t * 3, 1) < 0.15) * (np.mod(t * 60, 1) < 0.5) * 0.2).astype(np.float32)
def slurp(d=0.4): t = tt(d); return lp((noise(d) * (np.mod(t * 18, 1) < 0.5) * np.sin(np.pi * t / d)).astype(np.float32), 1200)
def slide(d=0.5, up=1): t = tt(d); f = 300 + (600 if up else -200) * t / d; return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) * 0.5).astype(np.float32)
def croak(): t = tt(0.45); return lp((np.sign(np.sin(2 * np.pi * np.cumsum(90 + 40 * np.sin(2 * np.pi * 9 * t)) / SR)) * np.sin(np.pi * t / 0.45)).astype(np.float32), 900) * 0.6
def splash(d=0.8): t = tt(d); return (lp(noise(d), 4000) * np.exp(-t * 4) + lp(noise(d), 400) * np.exp(-t * 7)).astype(np.float32)
def horn(d=0.5): t = tt(d); s = np.sign(np.sin(2 * np.pi * 392 * t)) + np.sign(np.sin(2 * np.pi * 494 * t)); return lp((s * np.minimum(1, t / 0.02) * np.minimum(1, (d - t) / 0.04)).astype(np.float32), 2000) * 0.3
def blackout(): t = tt(0.8); return (np.sin(2 * np.pi * (120 - 80 * t) * t) * np.exp(-t * 4) + lp(noise(0.8), 300) * np.exp(-t * 6)).astype(np.float32)
def shimmer(d=2.5):  # dreamy "it was all a thought" swell
    t = tt(d); s = sum(np.sin(2 * np.pi * midi(m) * t + 0.5 * np.sin(2 * np.pi * 0.3 * t)) * (0.6 ** i) for i, m in enumerate([76, 79, 83, 88, 91]))
    return (s * np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.8) * 0.4).astype(np.float32)
def harp(d=1.4):
    out = np.zeros(int(d * SR), np.float32)
    for i, m in enumerate([60, 64, 67, 72, 76, 79, 84, 88]):
        s = pluck(midi(m), 0.9, 0.35); i0 = int(i * 0.07 * SR); out[i0:i0 + len(s)] += s[: len(out) - i0]
    return out

def gated_rms(x, gate_db=-40):
    k = int(0.4 * SR); n = len(x) // k; seg = x[: n * k].reshape(n, k); r = np.sqrt((seg ** 2).mean(1) + 1e-12)
    keep = r > 10 ** (gate_db / 20) * max(r.max(), 1e-9); return float(np.sqrt((r[keep] ** 2).mean())) if keep.any() else 1e-9

class Sound:
    def __init__(self, dur):
        self.dur = dur; self.N = int(dur * SR); self.mus = np.zeros(self.N, np.float32); self.fx = np.zeros(self.N, np.float32)
    def place(self, buf, sig, t0, g=1.0):
        i = int(t0 * SR); j = min(self.N, i + len(sig))
        if 0 <= i < self.N and j > i: buf[i:j] += sig[: j - i] * g
    def cue(self, sig, t0, g=1.0): self.place(self.fx, sig, t0, g)
    def music(self, end, bpm=112, key=60, start=0.0, style='quirky', dream_at=None):
        """v2 (22/12/2026, pedido do dono): trilha cômica de pizzicato + assobio, sem sinos/marimba -> music2.comedy.
        style='sneaky' = tudo em modo 'na ponta dos pés'; style='classic' = trilha antiga."""
        if style != 'classic':
            import music2
            return music2.comedy(self, end=end, bpm=max(118, min(128, bpm + 14)), key=key, seed=int(key * 7 + bpm), start=start, dream_at=dream_at,
                                 sneaky=[(start, end)] if style == 'sneaky' else None)
        """playful pizzicato/marimba bed in a major key from start to end; a soft pad from dream_at to the end."""
        beat = 60 / bpm; prog = [(0, [0, 4, 7]), (5, [5, 9, 12]), (7, [7, 11, 14]), (0, [0, 4, 7]), (9, [9, 12, 16]), (5, [5, 9, 12]), (2, [2, 5, 9]), (7, [7, 11, 14])]
        bar = 0; t0 = start
        while t0 < end:
            root, ch = prog[bar % len(prog)]
            for b in range(4):
                tb = t0 + b * beat
                if tb >= end: break
                self.place(self.mus, pluck(midi(key - 12 + root), 0.35, 0.35), tb, 0.55)
                self.place(self.mus, kick(), tb, 0.35 if b % 2 == 0 else 0.0)
                self.place(self.mus, snap_drum(), tb, 0.0 if b % 2 == 0 else 0.25)
                for s8 in range(2): self.place(self.mus, shaker(), tb + s8 * beat / 2, 0.18)
                mel = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12][(b + bar) % 4]
                self.place(self.mus, marimba(midi(key + mel), 0.4), tb + beat / 2, 0.32)
                if (bar % 2 == 1 and b == 3): self.place(self.mus, marimba(midi(key + ch[2] + 24), 0.3), tb + beat * 0.75, 0.22)
            bar += 1; t0 += beat * 4
        i0 = int(max(0, end - 0.25) * SR); i1 = min(self.N, int(end * SR) + int(0.3 * SR))
        self.mus[i0:i1] *= np.linspace(1, 0, i1 - i0); self.mus[i1:] = 0
        if dream_at is not None:
            d = self.dur - dream_at; self.place(self.mus, pad([midi(key + 12), midi(key + 16), midi(key + 19), midi(key + 23)], d, 2200), dream_at, 0.9)
    def mix(self, voice_path='voice.mp3', out='mix_raw.wav'):
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', voice_path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
        v = np.frombuffer(raw, np.float32).copy(); voice = np.zeros(self.N, np.float32); voice[: min(self.N, len(v))] = v[: self.N]
        vr = gated_rms(voice); vp = np.abs(voice).max()
        mus = self.mus * (0.5 * vr / gated_rms(self.mus)) if np.abs(self.mus).max() > 0 else self.mus
        fx = self.fx.copy()
        if np.abs(fx).max() > 0:
            fx *= min(0.5 * vr / gated_rms(fx), 0.7 * vp / np.abs(fx).max())
        db = lambda a, b: 20 * np.log10(a / b)
        print(f'levels vs voice (gated RMS): music {db(gated_rms(mus), vr):+.1f} dB, sfx {db(gated_rms(fx), vr):+.1f} dB, sfx peak {np.abs(fx).max() / vp:.2f}x voice peak')
        for name, x in (('music.wav', mus), ('sfx.wav', fx)): self._w(name, x)
        m = voice + mus + fx
        fade = int(0.04 * SR); m[-fade:] *= np.linspace(1, 0, fade); self._w(out, m)
    def _w(self, path, x):
        pk = max(1.0, np.abs(x).max()); pcm = (np.clip(x / pk, -1, 1) * 32767).astype(np.int16)
        with wave.open(path, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
