// STAGE Lei 50 "cada foto rouba um minuto": rua de Sefossópolis. Inauguração do prefeito (fita) em x 1.5; churrasco na calçada em x -2.
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL as R} from './timeline';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: 'rua'};
export const GRILL: V3 = [-2.6, 0, 5.2];
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const fr = (shot: string, word: string, n = 1) => Math.max(0, (w(shot, word, n) - R[shot]) * 30);
export const OLD_T = () => w('pref', 'envelhecia');
export const HAIR_T = () => w('cabelo', 'preto.');
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [];
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  const familia = () => { who('man', [-2.0, 0, 5.6], [[0, 'cheer', 'grin']], 'cam'); who('woman', [-1.1, 0, 5.5], [[0, 'wave', 'laugh']], 'cam'); who('kid', [-1.55, 0, 6.1], [[0, 'cheer', 'laugh']], 'cam'); };
  switch (s.name) {
    case 'hook': who('youngwoman', [0.3, 0, 6.0], [[0, 'present', 'grin'], [fr('hook', 'minuto'), 'idle', 'shock']], 'cam'); who('beto', [-0.9, 0, 5.5], [[0, 'idle', 'surprised']], [0.3, 1.3, 6.0]); break;
    case 'lei': who('prefeito', [1.4, 0, 5.5], [[0, 'present', 'proud'], [fr('lei', 'cinquenta.'), 'proud', 'smug']], 'cam'); break;
    case 'ninguem': (['beto', 'youngwoman', 'man'] as Who[]).forEach((x, i) => who(x, [-1.2 + i * 1.2, 0, 5.8 - (i % 2) * 0.3], [[0, 'cross', 'angry']], 'cam', {seed: i})); break;
    case 'pref': { const old = t >= OLD_T() - 0.05; who(old ? 'prefeitoVelho' : 'prefeito', [1.5, 0, 5.6], old ? [[0, 'tired', 'tired']] : [[0, 'present', 'fake'], [fr('pref', 'inauguração.'), 'proud', 'fake']], 'cam', {sweat: old});
      if (!old) { who('teacher', [0.2, 0, 6.2], [[0, 'cheer', 'happy']], [1.5, 1.4, 5.6]); who('shopper2', [2.9, 0, 6.3], [[0, 'cheer', 'happy']], [1.5, 1.4, 5.6]); } break; }
    case 'cida': familia(); who('cida', [-0.2, 0, 7.1], [[0, 'present', 'smug'], [fr('cida', 'gritava:'), 'cheer', 'laugh']], [-1.5, 1.4, 5.6], {dir: -1}); break;
    case 'cabelo': who(t >= HAIR_T() - 0.05 ? 'cidaJovem' : 'cida', [-0.2, 0, 6.6], [[0, 'idle', 'smug'], [Math.max(0, (HAIR_T() - R.cabelo) * 30), 'proud', 'wink']], 'cam'); break;
    case 'ateque': who('cidaJovem', [-0.2, 0, 6.6], [[0, 'idle', 'smirk']], 'cam'); break;
    case 'virada': who('juju', [0.3, 0, 6.3], [[0, 'think', 'neutral'], [fr('virada', 'O'), 'eureka', 'shock'], [fr('virada', 'botão.'), 'point', 'smug']], [0.5, 1.0, 6.6]); who('cidaJovem', [-1.2, 0, 5.6], [[0, 'present', 'smug']], 'cam'); break;
    case 'juventude': who('cidaJovem', [-0.2, 0, 6.3], [[0, 'cheer', 'laugh']], 'cam'); familia(); break;
    case 'prefeito': who('prefeitoVelho', [1.5, 0, 5.8], [[0, 'tired', 'cry']], 'cam', {sweat: true}); who('teacher', [0.2, 0, 6.4], [[0, 'present', 'happy']], [1.5, 1.4, 5.8]); break;
    case 'bordao': who('youngwoman', [0.3, 0, 6.0], [[0, 'wink', 'wink']], 'cam'); who('beto', [-0.9, 0, 5.5], [[0, 'idle', 'surprised']], [0.3, 1.3, 6.0]); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, loc: 'rua'};
}
