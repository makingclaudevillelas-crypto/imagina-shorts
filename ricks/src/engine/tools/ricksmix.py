"""Ricks-style mix (kit 02/09 rules): voice untouched; music bed never stops, -12.5 dB under the voice (gated RMS);
SFX -11 dB under the voice, peaks <= 0.6x voice peak; master loudnorm -14 LUFS / -1.5 dBTP."""
import numpy as np, subprocess, wave, sys
import os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../../../engine/common'))
from sound import SR, gated_rms
def ricks_mix(S, voice_path='voice.mp3', out='mix.wav', music_db=-12.5, sfx_db=-11.0):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', voice_path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).copy(); voice = np.zeros(S.N, np.float32); voice[:min(S.N, len(v))] = v[:S.N]
    vr, vp = gated_rms(voice), np.abs(voice).max(); g = lambda db: 10 ** (db / 20)
    mus = S.mus * (g(music_db) * vr / gated_rms(S.mus)) if np.abs(S.mus).max() > 0 else S.mus
    fx = S.fx.copy()
    if np.abs(fx).max() > 0: fx *= min(g(sfx_db) * vr / gated_rms(fx), 0.6 * vp / np.abs(fx).max())
    m = voice + mus + fx; fade = int(0.3 * SR); m[-fade:] *= np.linspace(1, 0, fade)
    pk = max(1.0, np.abs(m).max()); pcm = (np.clip(m / pk, -1, 1) * 32767).astype(np.int16)
    with wave.open('mix_raw.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2', out], check=True)
    db = lambda a, b: 20 * np.log10(max(a, 1e-9) / b)
    print(f'ricks mix: music {db(gated_rms(mus), vr):+.1f} dB, sfx {db(gated_rms(fx), vr):+.1f} dB vs voice -> {out} (-14 LUFS)')
