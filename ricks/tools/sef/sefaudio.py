"""Mix dos 5 vídeos de Sefossópolis. uso: python3 sefaudio.py <n 1..5>  (roda em /home/claude/prod/sef/v<n>)
Manual: impacto no quadro 0, CARIMBADA no carimbo (música -8 dB por 1,2 s), whoosh em cada corte, SFX em cada ação visível,
riser antes do "Até que…", SILÊNCIO total no "Até que…", BOOM + volta da música no slam, carimbada invertida no sépia."""
import sys, re, json, unicodedata, os
sys.path.insert(0, '/home/claude/repo_now/engine/common'); sys.path.insert(0, '/home/claude/train')
import numpy as np
from sound import Sound, whoosh, pop, ding, shimmer, harp, chaching, page, horn, crowd, tick
from ricksmix import ricks_mix
import music2
from sfx2 import swish, steps, gasp, sparkle, crowd_laugh, thud, boing, punch, coins_pour, glass, squeak, alarm_beep, camera_beep, coin_drop
import sefsound as K
n = int(sys.argv[1]); ID = ['40_lei47', '41_lei48', '42_lei49', '43_lei50', '44_lei51', '45_lei300', '46_lei67', '47_lei52', '48_lei53'][n - 1]
os.chdir(f'/home/claude/prod/sef/v{n}')
tl = open(f'/home/claude/rc/src/videos/{ID}/timeline.ts').read()
SH = json.loads(re.search(r'SHOT_REAL[^=]*= (\{.*?\});', tl).group(1)); TOT = int(re.search(r'OLD_TOTAL = (\d+)', tl).group(1))
W = json.loads(re.search(r'WORDS_REAL[^=]*= (\[.*?\]);', tl).group(1)); SH0 = dict(SH)
order = sorted(SH, key=SH.get)
def norm(s): s = unicodedata.normalize('NFD', s.lower()); return re.sub(r'[^a-z0-9]', '', ''.join(c for c in s if unicodedata.category(c) != 'Mn'))
def w(shot, word, k=1):
    a = SH0[shot]; i = order.index(shot); b = SH0[order[i + 1]] if i + 1 < len(order) else 1e9; c = 0
    for x in W:
        if a - 0.01 <= x[1] < b - 0.01 and norm(x[0]) == norm(word):
            c += 1
            if c == k: return x[1]
    raise KeyError((shot, word))
DUR = TOT / 30; END = SH['bordao']; S = Sound(DUR)
GRID = len(sys.argv) > 2 and sys.argv[2] == 'numbers'   # versão para "numbers (temporex piano)" do CapCut: pulso 170 (85 BPM), Lá menor
if GRID:
    E8 = 0.3526 / 2; SPD = 1.08; _cue = S.cue
    def _snap(t0): return round(t0 / SPD / E8) * E8 * SPD   # colcheia da música no tempo FINAL (depois do 1.08x)
    S.cue = lambda sig, t0, g=1.0: _cue(sig, _snap(t0), g)
    K.KEY_NOTES = [(0.34, 659.25), (0.455, 880.0), (0.57, 1046.5)]   # Mi-Lá-Dó (Lá menor)
if n == 2:   # trilha original estilo backrooms (pedido do dono)
    S.mus[:] = K.backrooms(DUR, key=40)[:S.N]
else:
    music2.patch(seed=40 + n, sneaky=None); S.music(end=END, bpm=[120, 0, 124, 118, 126, 132, 122, 116, 124][n - 1], key=[60, 0, 62, 57, 64, 60, 62, 59, 62][n - 1], dream_at=END)
lei_word = {1: ('lei', 'quarenta'), 2: ('lei', 'quarenta'), 3: ('lei', 'quarenta'), 4: ('lei', 'cinquenta.'), 5: ('lei', 'cinquenta'), 6: ('lei', 'trezentos,'), 7: ('lei', 'sete:'), 8: ('lei', 'dois,'), 9: ('lei', 'três')}[n]
TL = w(*lei_word) + (0.5 if n == 7 else 0.15 if n == 8 else 0)
if n == 8: SH['ateque'] = w('faisca', 'Até') ; SH['virada'] = w('faisca', 'Faísca,') - 0.05
if n == 9: SH['ateque'] = w('cida', 'até'); SH['virada'] = w('cida', 'miúda:') + 0.45
TL = TL + (0.12 if n == 9 else 0)
# comum: impacto quadro 0, whoosh nos cortes, carimbo, até que, slam, sépia
S.cue(K.boom(0.8), 0.0, 0.5); S.cue(punch(), 0.0, 0.5)
for k in order[1:]:
    if k not in ('ateque', 'bordao', 'faisca'): S.cue(whoosh(0.45), SH[k] - 0.18, 0.45)
S.cue(K.riser(0.32), TL - 0.32, 0.5); S.cue(K.carimbada(), TL - 0.11, 1.0); K.duck(S, TL - 0.15, 1.3, -8)
S.cue(K.riser(1.1), SH['ateque'] - 1.1, 0.45); K.cut(S, SH['ateque'] - 0.05, SH['virada']); S.cue(tick(), SH['ateque'] + 0.25, 0.5); S.cue(tick(), SH['ateque'] + 0.75, 0.4)
S.cue(K.boom(), SH['virada'], 1.0); S.cue(sparkle(), SH['virada'] + 0.05, 0.5)
S.cue(K.carimbada_rev(), END + 0.1, 0.6); S.cue(shimmer(2.6), END, 0.5); S.cue(harp(1.4), END + 2.4, 0.4)
c = S.cue
if n == 1:
    c(K.notif(), w('hook', 'fila.'), 0.3); c(boing(), w('hook', 'idade') - 0.05, 0.6); c(sparkle(), w('hook', 'idade'), 0.5)
    for i in range(5): c(tick(), SH['senha'] + 0.3 + i * 0.45, 0.4)
    c(K.notif(), w('senha', 'noite.'), 0.3); c(alarm_beep(1), w('beto', 'cinco'), 0.25); c(page(), w('beto', 'senha'), 0.5); c(ding(), w('beto', 'dezoito.'), 0.5)
    c(steps(5, 0.5, 0.5), SH['cida'] + 0.1, 0.4); c(swish(), w('cida', 'cadeira'), 0.5); c(page(), w('cida', 'senha'), 0.5); c(ding(1046), w('cida', 'noventa.'), 0.55)
    c(sparkle(), w('espera', 'lindo,') - 0.1, 0.6); c(K.notif(False), w('espera', 'banco,'), 0.3); c(K.notif(False), w('espera', 'padaria,'), 0.3); c(K.notif(False), w('espera', 'ônibus.'), 0.3)
    c(steps(6, 0.28, 0.5), SH['virada'] + 0.1, 0.45); c(gasp(), w('virada', 'mundo.'), 0.5)
    c(horn(0.5), w('pref', 'ônibus') - 0.3, 0.4); c(chaching(), w('pref', 'graça.'), 0.6); c(K.notif(), w('pref', 'graça.') - 0.2, 0.35)
    c(boing(), w('bebe', 'um:'), 0.5); c(squeak(0.4), w('bebe', 'carrinho.'), 0.5)
if n == 2:
    c(K.stone(), w('hook', 'estátua.') - 0.05, 0.8)
    c(K.notif(False), w('fila', 'andava'), 0.3); c(alarm_beep(2), SH['meia'] + 0.5, 0.2); c(ding(523), w('meia', 'meia-noite,'), 0.6); c(K.stone(), w('meia', 'pedra'), 0.9)
    c(steps(3, 0.5, 0.4), SH['praca'] + 0.2, 0.3); c(boing(), w('praca', 'pombo'), 0.5); c(page(), w('praca', 'conta'), 0.5)
    c(camera_beep(), w('cida', 'pagou'), 0.4); c(K.notif(), w('cida', 'pagou') + 0.15, 0.4); c(sparkle(), w('cida', 'mexer'), 0.6); c(gasp(), w('cida', 'assustado,'), 0.5)
    c(swish(), w('virada', 'bolsa.') - 0.1, 0.5); c(sparkle(), w('virada', 'bolsa.'), 0.6); c(K.carimbada_abafada(), w('virada', 'carimbo'), 0.6)
    c(K.riser(0.32), w('nova', 'Idoso') - 0.32, 0.5); c(K.carimbada(), w('nova', 'Idoso') - 0.11, 1.0); K.duck(S, w('nova', 'Idoso') - 0.15, 1.3, -8); c(crowd(1.4), w('nova', 'boleto.'), 0.3)
if n == 3:
    c(coins_pour(0.8), w('hook', 'Pix') - 0.05, 0.4); c(K.notif(False), w('hook', 'Pix'), 0.45)
    c(K.notif(False), w('exemplos', 'Somem'), 0.45); c(swish(), w('exemplos', 'Somem') - 0.1, 0.4); c(K.notif(False), w('exemplos', 'Cinco'), 0.45); c(swish(), w('exemplos', 'Cinco') - 0.1, 0.4)
    c(K.boom(0.7), w('falida', 'falida.'), 0.4); c(squeak(0.5), w('falida', 'falida.') + 0.2, 0.3)
    c(chaching(), w('cida', 'rica.'), 0.7); c(coins_pour(1.2), w('cida', 'rica.') + 0.1, 0.4)
    for i in range(3): c(K.notif(), w('cida', 'celular') + i * 0.35, 0.45)
    c(K.notif(), w('audio', 'casaco?"') + 0.2, 0.4); c(K.notif(False), w('virada', 'Pix'), 0.3); c(page(), w('virada', 'letra'), 0.5)
    c(K.notif(), w('vo', 'Pix.'), 0.55); c(chaching(), w('vo', 'Pix.') + 0.1, 0.5)
    c(crowd(1.2), SH['prefeito'] + 0.1, 0.25); c(coins_pour(1.4), w('prefeito', 'Discursou.'), 0.45); c(K.boom(0.9), w('prefeito', 'Faliu.'), 0.6); c(squeak(0.5), w('prefeito', 'Faliu.') + 0.3, 0.4)
if n == 4:
    snaps = [w('hook', 'foto') + 0.1, w('pref', 'foto,'), w('pref', 'sorrindo') + 0.2, w('pref', 'inauguração.'), w('pref', 'semana.'), w('cida', 'tira!"'), SH['juventude'] + 0.5, SH['juventude'] + 1.6, SH['prefeito'] + 0.4, w('prefeito', 'foto.')]
    for s_ in snaps: c(K.shutter(), s_, 0.6)
    c(K.notif(False), w('hook', 'minuto') + 0.1, 0.35); c(crowd(1.4), w('ninguem', 'selfie.') - 0.6, 0.25)
    c(crowd(1.6), SH['pref'] + 0.2, 0.25); c(boing(), w('pref', 'envelhecia'), 0.5); c(sparkle(), w('pref', 'envelhecia') + 0.1, 0.4)
    c(K.notif(), w('cida', 'tira!"') + 0.2, 0.4); c(sparkle(), w('cabelo', 'preto.'), 0.7); c(page(), w('virada', 'lei'), 0.5); c(sparkle(), w('juventude', 'juventude.'), 0.6); c(gasp(), w('prefeito', 'foto.') + 0.2, 0.4)
if n == 5:
    c(K.jingle(13 * 0.3526 / 2 * 1.08, 440.0, True) if GRID else K.jingle(2.2, 660), 0.2, 0.35); c(horn(0.5), w('hook', 'canta.') - 0.4, 0.4); c(thud(), w('hook', 'canta.'), 0.4)
    c(K.offkey(1.8), SH['beto'] + 0.3, 0.5); c(horn(0.5), w('beto', 'passou') - 0.4, 0.4); c(whoosh(0.8), w('beto', 'passou') - 0.1, 0.6); c(whoosh(0.8), w('beto', 'Duas') - 0.1, 0.6)
    c(horn(0.5), SH['cida'] + 0.3, 0.35); c(swish(), w('gaiola', 'pano'), 0.4); c(K.offkey(0.6, 200), SH['pano'] + 0.2, 0.3); c(swish(), w('pano', 'levantou'), 0.6)
    c(K.jingle(13 * 0.3526 / 2 * 1.08, 880.0, True) if GRID else K.jingle(3.0, 880), SH['virada'] + 0.1, 0.6); c(K.jingle(13 * 0.3526 / 2 * 1.08, 880.0, True) if GRID else K.jingle(2.0, 880), w('virada', 'jingle'), 0.5); c(K.notif(), w('lei2', 'canta,'), 0.35)
    c(K.offkey(2.2, 260), SH['prefeito'] + 0.3, 0.45); c(K.boom(0.7), w('prefeito', 'voltar.'), 0.4)
if n == 6:
    T3 = w('hook', 'trezentos.'); S.mus[:int((T3 - 0.05) * 48000)] *= 0.35
    c(K.boom(), T3, 0.9); c(crowd(2.0), T3 + 0.05, 0.5); c(chaching(), T3 + 0.1, 0.4); c(sparkle(), T3, 0.6)
    for i in range(4): c(pop(), T3 + 0.1 + i * 0.25, 0.4)
    c(pop(), w('lei', 'vira'), 0.5); c(sparkle(), w('lei', 'vira'), 0.4)
    for wd in ['Dez.', 'Cinquenta.', 'Cento']: c(pop(), w('placa', wd), 0.6); c(ding(), w('placa', wd) + 0.02, 0.35)
    c(pop(), w('pista', 'todo'), 0.5); c(K.notif(), w('pista', 'sininho'), 0.5); c(ding(1568), w('pista', 'sininho') + 0.2, 0.35); c(ding(1568), w('pista', 'sininho') + 0.45, 0.3)
    c(steps(4, 0.4, 0.4), SH['procura'] + 0.2, 0.3); c(K.notif(), w('virada', 'inscrever,'), 0.5); c(page(), w('virada', 'tela.'), 0.3)
    T4 = w('inscrito', 'trezentos'); c(K.boom(), T4, 0.9); c(crowd(2.4), T4 + 0.05, 0.55); c(chaching(), T4 + 0.1, 0.5)
    for i in range(6): c(pop(), T4 + 0.1 + i * 0.3, 0.4)
    c(K.notif(), w('metas', 'trezentos'), 0.4); c(K.notif(), w('metas', 'mil'), 0.4); c(sparkle(), w('metas', 'bolsa.'), 0.5)
if n == 7:
    M0 = w('lei', 'sessenta') - 0.05; K.cut(S, M0 - 0.02, w('lei', 'sete:') + 0.45)
    c(K.boom(1.2), M0, 1.0); c(K.boom(1.0), w('lei', 'sete:'), 1.0); c(punch(), M0, 0.6); c(punch(), w('lei', 'sete:'), 0.6)
    c(K.stone() * 0 + 0, 0, 0) if False else None
    for i in range(3): c(pop(), w('hook', 'chocou') + i * 0.35, 0.5)
    c(boing(), w('hook', 'chocou') + 0.05, 0.4); c(sparkle(), w('lei', 'mago'), 0.5)
    c(steps(4, 0.4, 0.4), SH['praca'] + 0.2, 0.3); c(pop(), w('praca', 'coruja') - 0.3, 0.5); c(sparkle(), w('praca', 'óculos.'), 0.4)
    c(K.riser(1.2), w('pista', 'esquentava') - 0.2, 0.3); c(thud(), w('pista', 'queimou'), 0.4); c(swish(), w('pista', 'sofá.'), 0.3)
    c(sparkle(), w('mago', 'precisa,'), 0.5); c(ding(), w('quer', 'dragão.'), 0.4)
    c(alarm_beep(1), SH['virada'] + 0.1, 0.3); c(glass(), w('virada', 'rachou:'), 0.6); c(boing(), w('virada', 'tartaruga.'), 0.7)
    c(glass(), w('dragao', 'dragãozinho.') - 0.2, 0.6); c(K.boom(), w('dragao', 'dragãozinho.'), 0.8); c(sparkle(), w('dragao', 'dragãozinho.') + 0.1, 0.6); c(whoosh(0.6), w('dragao', 'guarda-costas.'), 0.5)
if n == 8:
    from sfx2 import snore
    VIR = w('gente', 'gente.'); K.cut(S, VIR - 0.9, VIR + 0.02); c(K.boom(), VIR, 1.0); c(sparkle(), VIR + 0.05, 0.6)
    c(coins_pour(1.4), 0.2, 0.35); c(snore(), 0.4, 0.35); c(gasp(), w('hook', 'dorme'), 0.5)
    c(snore(), w('lei', 'dormir.') - 0.1, 0.5); c(snore(), w('padaria', 'fechou.') - 0.2, 0.45); c(K.stone() * 0 if False else page(), w('padaria', 'padaria'), 0.4)
    c(horn(0.4), SH['onibus'] + 0.15, 0.3); c(snore(), w('onibus', 'roncou'), 0.6)
    c(snore(), SH['cida'] + 0.2, 0.4); c(ding(), w('cida', 'doze'), 0.35); c(horn(0.5), w('cida', 'carro') - 0.1, 0.5); c(chaching(), w('cida', 'carro'), 0.6); c(sparkle(), w('cida', 'novo.'), 0.5)
    for i in range(3): c(boing(), w('insonia', 'Contou') + 0.1 + i * 0.38, 0.45)
    c(glass(), w('insonia', 'chá,'), 0.45); c(crowd(1.4), SH['discurso'] + 0.1, 0.2); c(thud(), w('discurso', 'nada.'), 0.45)
    c(K.notif(False), w('centavo', 'salário') - 0.15, 0.45); c(coin_drop(), w('centavo', 'centavo.'), 0.6); c(squeak(0.5), w('centavo', 'centavo.') + 0.3, 0.3)
    c(pop(), w('faisca', 'Faísca,') - 0.2, 0.5); c(snore(), w('faisca', 'dormiu'), 0.45); c(ding(), w('faisca', 'trinta'), 0.35); c(snore(), w('faisca', 'barriga'), 0.45)
    c(page(), SH['gente'] + 0.1, 0.4); c(K.notif(), w('rico', 'caiu') - 0.2, 0.5); c(coins_pour(1.6), w('rico', 'caiu'), 0.5); c(chaching(), w('rico', 'Beto.'), 0.7); c(crowd(1.6), w('rico', 'Beto.'), 0.3)
    c(coins_pour(1.2), SH['final'] + 0.2, 0.35); c(crowd_laugh(), w('final', 'rico…'), 0.35); c(boing(), w('final', 'olho.'), 0.5)
if n == 9:
    for k in range(0, int(SH['academia'] / 0.45)): c(pop(), k * 0.45 + (k % 3) * 0.07, 0.25)
    for k in range(int((SH0['contrato'] - SH0['virada']) / 0.45)): c(pop(), SH0['virada'] + k * 0.45 + (k % 3) * 0.07, 0.25)
    c(crowd(1.6), 0.1, 0.25); VIRS = SH0['virada']; c(page(), w('hook', 'contrato.'), 0.5); c(gasp(), w('hook', 'multa.'), 0.45)
    c(crowd(1.4), w('lei', 'meia-noite,'), 0.3); c(thud(), w('academia', 'academia'), 0.4); c(crowd_laugh(), w('academia', 'lotou.'), 0.3)
    c(steps(5), SH['escada'] + 0.2, 0.35); c(squeak(0.5), w('escada', 'escada.'), 0.35)
    c(glass(), w('neide', 'comer') - 0.1, 0.25); c(K.notif(False), w('neide', 'pagou') - 0.15, 0.5); c(coin_drop(), w('neide', 'trezentos'), 0.45)
    c(crowd_laugh(), SH['betori'] + 0.2, 0.3); c(boing(), w('betori', 'nada.'), 0.35)
    c(sparkle(), w('virada', 'empolgado,'), 0.4); c(crowd(1.5), w('virada', 'gritou:'), 0.35)
    c(swish(), SH['contrato'] + 0.05, 0.5); c(page(), SH['contrato'] + 0.65, 0.5); c(K.notif(False), w('contrato', 'multa') - 0.2, 0.5); c(gasp(), w('contrato', 'milhão.'), 0.5)
    for i in range(12): c(tick(), SH['panico'] + i * (SH['cida'] - SH['panico']) / 12, 0.35)
    c(sparkle(), w('cida', 'mesmo.'), 0.6); c(chaching(), w('cida', 'mesmo.'), 0.7); c(coins_pour(1.4), w('cida', 'mesmo.') + 0.1, 0.5); c(K.notif(), w('cida', 'mesmo.') - 0.1, 0.45)
if GRID:
    S.mus[:] = 0; ricks_mix(S, voice_path='voice.mp3', out='mix_numbers.wav', music_db=-17.0)
else:
    ricks_mix(S, voice_path='voice.mp3', out='mix.wav', music_db=-17.0)
    S.mus[:] = 0; ricks_mix(S, voice_path='voice.mp3', out='mix_semmusica.wav', music_db=-17.0)
