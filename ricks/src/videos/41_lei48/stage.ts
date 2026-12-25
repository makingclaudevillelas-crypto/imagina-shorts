// STAGE Lei 48 "atrasou o boleto? virou estátua": rua de Sefossópolis. Fila do BANCO (x 4.5-9), relógio da rua (x 10.6), praça com a
// estátua do prefeito (pedestal em x -2.4, z 6.4).
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL as R} from './timeline';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: 'rua'};
export const Q = (i: number, x0 = 8.6): V3 => [x0 - i * 0.78, 0, 5.5 + (i % 2) * 0.18];
export const PED: V3 = [-2.4, 0, 6.3], PAINEL: V3 = [7.4, 2.75, 4.3];
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
export const STONE_T = () => w('meia', 'pedra');
export const UNSTONE_T = () => w('cida', 'mexer');
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [];
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  const statue = (wh: Who, p: V3, act: ActName, ex: Expr, gz: PersonP['gaze'] = 'cam') => P.push({who: wh, p, act, expr: ex, k: 1, gaze: gz, stone: 1, seed: 7} as PersonP);
  const pref = () => statue('prefeito', [PED[0], 1.18, PED[2]], 'present', 'smug');
  switch (s.name) {
    case 'hook': { const te = w('hook', 'estátua.') - 0.05;
      if (t < te) who('woman', [1.1, 0, 5.8], [[0, 'tired', 'worried']], 'cam'); else statue('woman', [1.1, 0, 5.8], 'tired', 'shock');
      statue('man', [-1.6, 0, 5.2], 'shrug', 'worried'); who('beto', [-0.2, 0, 6.3], [[0, 'idle', 'surprised'], [Math.max(0, (te - R.hook) * 30), 'idle', 'shock']], [1.1, 1.4, 5.8]); break; }
    case 'lei': who('prefeito', [1.4, 0, 5.5], [[0, 'present', 'proud'], [45, 'proud', 'smug']], 'cam'); break;
    case 'fila': who('beto', Q(0), [[0, 'tired', 'tired']], 'cam', {sweat: true}); for (let i = 1; i < 5; i++) who((['man', 'shopper', 'rancher', 'teacher'] as Who[])[i - 1], Q(i), [[0, 'tired', 'tired']], [9.6, 1.6, 4.6], {seed: i}); break;
    case 'meia': if (t < STONE_T() - 0.05) who('beto', [9.4, 0, 6.6], [[0, 'tired', 'cry']], 'cam', {sweat: true}); else statue('beto', [9.4, 0, 6.6], 'tired', 'cry'); break;
    case 'praca': pref(); statue('beto', [0.6, 0, 5.4], 'tired', 'cry', [PED[0], 2.4, PED[2]]); break;
    case 'cida': { const tu = UNSTONE_T() - 0.05; who('cida', [-0.6, 0, 6.2], [[0, 'present', 'smug']], [0.6, 1.5, 5.6]);
      if (t < tu) statue('beto', [0.6, 0, 5.6], 'tired', 'cry'); else who('beto', [0.6, 0, 5.6], [[0, 'tired', 'surprised'], [Math.max(0, (w('cida', 'assustado,') - R.cida) * 30), 'idle', 'shock'], [Math.max(0, (w('cida', 'perguntou') - R.cida) * 30), 'shrug', 'worried']], [-0.6, 1.4, 6.2]); pref(); break; }
    case 'ateque': who('cida', [-0.6, 0, 6.2], [[0, 'idle', 'smirk']], 'cam'); who('beto', [0.6, 0, 5.6], [[0, 'idle', 'worried']], [-0.6, 1.4, 6.2]); pref(); break;
    case 'virada': who('cida', [-0.6, 0, 6.2], [[0, 'present', 'smug'], [Math.max(0, (w('virada', 'carimbo') - R.virada) * 30), 'wink', 'wink']], 'cam'); who('beto', [0.6, 0, 5.6], [[0, 'idle', 'shock']], [-0.4, 1.3, 6.5]); pref(); break;
    case 'nova': who('cida', [-0.6, 0, 6.2], [[0, 'cheer', 'laugh']], 'cam'); who('grandma', [-1.6, 0, 5.5], [[0, 'cheer', 'laugh']], 'cam'); who('beto', [0.6, 0, 5.6], [[0, 'slump', 'sad']], [-0.6, 1.4, 6.2]); pref(); break;
    case 'bordao': statue('woman', [1.1, 0, 5.8], 'tired', 'shock'); statue('man', [-1.6, 0, 5.2], 'shrug', 'worried'); who('beto', [-0.2, 0, 6.3], [[0, 'wink', 'wink']], 'cam'); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, loc: 'rua'};
}
