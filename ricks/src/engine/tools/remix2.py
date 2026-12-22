"""Remix v2: new comedy music bed (music2) + extra visible-action SFX (sfx2) for each video, without touching the picture.
python3 remix2.py <name> [<name> ...]   (name = key of JOBS). Writes <dir>/audio2.py, runs it (-> mix.wav), muxes onto the
finished video (video stream copied) and drops the result in /home/claude/prod/final2/<slug>.mp4.
"""
import sys, os, re, json, subprocess, shutil
P = '/home/claude/prod'
HDR = """
import sys as _s; _s.path.insert(0, '/home/claude/train'); import music2 as _m2; _m2.patch(seed={seed}, sneaky={sneaky})
from sfx2 import *
import json as _j, re as _r
_W = _j.load(open('work/words.json')); _nz = lambda s: _r.sub(r'[^a-z0-9]', '', s.lower().translate(str.maketrans('áàâãéêíóôõúç', 'aaaaeeiooouc')))
def AT(word, n=1, after=0.0):
    k = 0
    for w in _W:
        if w['s'] >= after - 0.01 and _nz(w['w']) == _nz(word):
            k += 1
            if k == n: return w['s']
    raise SystemExit('AT: ' + word)
"""
# (dir, slug, seed, sneaky, extra cue lines)
JOBS = {
 'segredos2': ('segredos2', 'serie-segredos-2', 21, [(33.8, 44.7)], """
S.cue(swish(), AT('páginas'), 0.6); S.cue(swish(), AT('mural'), 0.5); S.cue(gasp(), AT('pânico'), 0.6)
S.cue(steps(5, 0.28, 0.7), AT('pegadas'), 0.6); S.cue(steps(4, 0.45, 0.45), AT('devagar'), 0.5); S.cue(squeak(0.35), AT('entrou'), 0.4)
S.cue(glass(), AT('xícara'), 0.6); S.cue(sparkle(), AT('vermelho', 2), 0.4)"""),
 'segredos3': ('segredos3', 'serie-segredos-3', 22, [(24.1, 31.3)], """
S.cue(steps(3, 0.3, 0.6), AT('entrou'), 0.5); S.cue(gasp(), AT('suspirou.'), 0.5); S.cue(sparkle(), AT('ela.'), 0.4)
S.cue(boing(), AT('Biscoito,'), 0.5); S.cue(swish(), AT('papel'), 0.5); S.cue(knock(3, 0.2), AT('bater'), 0.8)
S.cue(swish(), AT('abriu', 2), 0.5); S.cue(glass(), AT('vaso'), 0.5); S.cue(squeak(0.4), AT('levantou'), 0.4); S.cue(sparkle(), AT('dentadura'), 0.6)"""),
 'abraco1': ('abraco1', 'serie-abraco-1', 31, None, """
S.cue(zip_(0.3, False), AT('Soltou,'), 0.6); S.cue(swish(), AT('abraçando'), 0.4)
for i in range(6): S.cue(click(), AT('Escritório') + 0.4 + i * 0.18, 0.5)
for i in range(3): S.cue(camera_beep(), AT('Gamer') + 0.5 + i * 0.3, 0.4)
S.cue(thud(), AT('tábua.'), 0.6); S.cue(tick(), AT('onze'), 0.6); S.cue(tick(), AT('onze') + 0.5, 0.6); S.cue(squeak(0.3), AT('gato'), 0.4)
S.cue(click(), AT('notebook,'), 0.6); S.cue(steps(4, 0.3, 0.7), AT('saiu'), 0.6); S.cue(sparkle(), AT('vizinha'), 0.5)"""),
 'abraco2': ('abraco2', 'serie-abraco-2', 32, None, """
S.cue(steps(3, 0.35, 0.6), AT('chegou'), 0.5); S.cue(__import__('sfx2').boing(), AT('espantalho.'), 0.6); S.cue(swish(), AT('abraçou.'), 0.5)
S.cue(camera_beep(), AT('barrinha.'), 0.6); S.cue(camera_beep(), AT('Duas.'), 0.6); S.cue(buzzer(0.3), AT('empacou'), 0.4)
S.cue(crowd_laugh(1.0), AT('piada.') + 0.1, 0.35); S.cue(camera_beep(), AT('Quarenta.'), 0.5); S.cue(crowd_laugh(1.4), AT('riram'), 0.4)
S.cue(camera_beep(), AT('Noventa'), 0.6); S.cue(zip_(0.4, False), AT('acabou.'), 0.6)"""),
 'abraco3': ('abraco3', 'serie-abraco-3', 33, None, """
S.cue(tick(), AT('Meia-noite'), 0.6); S.cue(zip_(0.35, True), AT('subiu.'), 0.6)
for i in range(4): S.cue(camera_beep(), AT('baixou') + i * 0.22, 0.4)
S.cue(camera_beep(), AT('geladeira.'), 0.5); S.cue(sparkle(), AT('antenas'), 0.6); S.cue(zip_(0.4, True), AT('enviado'), 0.6)
S.cue(knock(2), AT('bateu'), 0.8); S.cue(swish(), AT('Contrato'), 0.5); S.cue(coins_pour(1.0), AT('pago'), 0.5); S.cue(squeak(0.4), AT('soltar.'), 0.4)"""),
 'presentes': ('novos/cidade-presentes-errados', 'cidade-presentes-errados', 41, None, """
S.cue(knock(2), AT('porta', 1) - 0.4, 0.7); S.cue(swish(), AT('caixa'), 0.5); S.cue(steps(4, 0.3, 0.6), AT('sair'), 0.5)
S.cue(click(), AT('trancou'), 0.7); S.cue(swish(), AT('trocou'), 0.5); S.cue(knock(2), AT('bater'), 0.7); S.cue(glass(), AT('jantaram'), 0.5)
S.cue(steps(6, 0.22, 0.5), AT('fila'), 0.5); S.cue(sparkle(), AT('dele.'), 0.6)"""),
 'padeiro': ('novos/padeiro-pao-queimado', 'padeiro-pao-queimado', 42, None, """
S.cue(sizzle(2.5), 0.2, 0.7); S.cue(sizzle(1.5), 7.6, 0.6); S.cue(crowd_laugh(1.6), 14.7, 0.5); S.cue(steps(6, 0.25, 0.5), 19.6, 0.5)
S.cue(gasp(), 32.9, 0.6); S.cue(steps(8, 0.16, 0.6), 35.6, 0.5); S.cue(swish(), 39.5, 0.5); S.cue(sparkle(), 40.6, 0.5)
S.cue(sizzle(3.0), 45.4, 0.8); S.cue(glass(), 55.3, 0.6); S.cue(glass(), 55.6, 0.5)"""),
 'quadro': ('novos/quadro-placa-falso', 'quadro-placa-falso', 43, [(32.4, 46.2)], """
S.cue(steps(5, 0.3, 0.5), 15.6, 0.5); S.cue(glass(), 20.5, 0.6); S.cue(click(), 21.6, 0.7); S.cue(steps(4, 0.32, 0.6), 22.9, 0.5)
S.cue(alarm_beep(2), 25.0, 0.4); for_ = [S.cue(camera_beep(), 29.55 + i * 0.08, 0.3) for i in range(12)]
S.cue(steps(4, 0.3, 0.7), 31.0, 0.5); S.cue(rain(3.5), 32.4, 0.7); S.cue(steps(6, 0.4, 0.4), 33.6, 0.6); S.cue(steps(6, 0.35, 0.4), 35.3, 0.5)
S.cue(swish(), 38.1, 0.5); S.cue(click(), 41.2, 0.5); S.cue(crowd_laugh(2.0), 52.9, 0.6); S.cue(swish(), 51.6, 0.5); S.cue(sparkle(), 57.2, 0.6)"""),
 'goleiro': ('novos/goleiro-chuteiras-trocadas', 'goleiro-chuteiras-trocadas', 44, [(31.5, 37.9)], """
S.cue(crowd_laugh(2.2), 3.6, 0.7); S.cue(punch(), 12.25, 0.6); S.cue(punch(), 15.35, 0.6); S.cue(swish(), 24.4, 0.4); S.cue(swish(), 25.4, 0.4)
S.cue(steps(3, 0.3, 0.5), 20.4, 0.4); S.cue(sparkle(), 36.4, 0.6); S.cue(steps(3, 0.35, 0.6), 46.2, 0.5); S.cue(punch(), 51.1, 1.0)
S.cue(thud(), 52.9, 0.7); S.cue(sparkle(), 58.5, 0.7)"""),
 'natal2': ('novos/serie-natal-2', 'serie-natal-2', 45, None, """
S.cue(swish(0.5), 1.0, 0.6); S.cue(zip_(0.3, True), 2.3, 0.5); S.cue(coins_pour(4.0), 5.5, 0.5); S.cue(coins_pour(1.2), 13.1, 0.6)
S.cue(sparkle(), 16.5, 0.6); S.cue(swish(), 19.5, 0.4); S.cue(sizzle(2.0), 21.4, 0.5); S.cue(zip_(0.3, True), 26.0, 0.5)
S.cue(snore(2.4), 29.0, 0.6); S.cue(thud(), AT('derrubou') + 0.2, 0.6); S.cue(thud(), AT('derrubou') + 0.45, 0.5)
S.cue(zip_(0.35, False), 32.4, 0.5); S.cue(steps(6, 0.13, 0.6), AT('fugiu.') - 0.5, 0.6); S.cue(click(), 35.8, 0.5)
S.cue(gasp(), AT('gelou.'), 0.7); S.cue(sparkle(), 41.2, 0.5); S.cue(coins_pour(1.4), 46.4, 0.5)"""),
}
def build(name):
    d, slug, seed, sn, extra = JOBS[name]; D = f'{P}/{d}'; src = open(f'{D}/audio.py').read()
    src = re.sub(r'(from sound import \*\n)', lambda m: m.group(1) + HDR.format(seed=seed, sneaky=repr(sn)), src, count=1)
    i = src.rfind('\n', 0, src.index('ricks_mix(S)')); src = src[:i] + '\n' + extra.strip('\n') + src[i:]
    open(f'{D}/audio2.py', 'w').write(src)
    subprocess.run([sys.executable, 'audio2.py'], cwd=D, check=True)
    return D, slug
def mux(D, slug, video):
    os.makedirs(f'{P}/final2', exist_ok=True); out = f'{P}/final2/{slug}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', f'{D}/mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], check=True)
    return out
if __name__ == '__main__':
    for n in [a for a in sys.argv[1:] if not a.startswith('--')]:
        D, slug = build(n)
        v = f'/home/claude/repo_now/prontos/{slug}.mp4'
        if '--mixonly' in sys.argv or not os.path.exists(v): print('mixed only', n); continue
        print('muxed', mux(D, slug, v))
