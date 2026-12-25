// STAGE Especial 300: a rua de Sefossópolis com a PLACA DA ENTRADA (POP. X) no meio; a cidade enche de moradores até 300 (festa).
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL as R} from './timeline';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: 'rua'};
export const SIGN: V3 = [0.4, 0, 5.0];
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const fr = (shot: string, word: string, n = 1) => Math.max(0, (w(shot, word, n) - R[shot]) * 30);
export const T300 = () => w('hook', 'trezentos.');
export const CROWD: [Who, V3][] = [['beto', [-1.0, 0, 6.0]], ['cida', [1.7, 0, 6.0]], ['juju', [0.4, 0, 6.6]], ['man', [-2.0, 0, 5.6]], ['woman', [2.6, 0, 5.5]], ['kid', [-1.6, 0, 6.6]],
  ['grandma', [2.3, 0, 6.6]], ['youngwoman', [-2.8, 0, 6.2]], ['shopper2', [3.3, 0, 6.1]], ['rancher', [-3.4, 0, 5.4]], ['girl', [1.1, 0, 7.0]], ['teacher', [3.8, 0, 5.4]]];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [];
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  const crowd = (n = 12, acts: ActName[] = ['cheer', 'wave', 'cheer', 'bounce'], ex: Expr[] = ['laugh', 'grin', 'happy', 'laugh']) => CROWD.slice(0, n).forEach(([wh, p], i) => who(wh, p, [[0, acts[i % acts.length], ex[i % ex.length]]], 'cam', {seed: i}));
  switch (s.name) {
    case 'hook': if (t < T300() - 0.05) who('prefeito', [-0.6, 0, 6.1], [[0, 'idle', 'sad']], [SIGN[0], 2.0, SIGN[2]]); else { who('prefeito', [-0.3, 0, 6.3], [[0, 'cheer', 'laugh']], 'cam'); crowd(); } break;
    case 'lei': who('prefeito', [-0.2, 0, 6.0], [[0, 'present', 'proud'], [fr('lei', 'botão'), 'point', 'smug']], 'cam');
      if (t > w('lei', 'vira') - 0.05) who('youngwoman', [1.0, 0, 6.2], [[0, 'cheer', 'surprised']], 'cam'); break;
    case 'placa': { const n = t < w('placa', 'Dez.') ? 1 : t < w('placa', 'Cinquenta.') ? 3 : t < w('placa', 'Cento') ? 6 : 10; crowd(n, ['wave', 'cheer'], ['happy', 'laugh']); break; }
    case 'pista': who('beto', [-0.7, 0, 6.2], [[0, 'think', 'neutral'], [fr('pista', 'sininho'), 'point', 'surprised']], [0.6, 1.0, 6.3]); if (t > w('pista', 'todo') - 0.05) who('girl', [0.6, 0, 6.3], [[0, 'cheer', 'laugh']], 'cam'); break;
    case 'procura': who('beto', [-0.8, 0, 6.2], [[0, 'lookSide', 'worried']], [-3, 1.2, 6]); who('man', [0.6, 0, 5.8], [[0, 'think', 'worried']], [2, 0.3, 6]); who('juju', [1.5, 0, 6.5], [[0, 'lookSide', 'surprised']], [3, 1, 6]); break;
    case 'ateque': who('cida', [0.3, 0, 6.4], [[0, 'idle', 'smirk']], [-2, 1.5, 6.4]); break;
    case 'virada': who('cida', [0.3, 0, 6.4], [[0, 'wink', 'wink'], [fr('virada', 'botão'), 'point', 'smug']], 'cam'); break;
    case 'inscrito': crowd(12, ['cheer', 'bounce', 'wave', 'cheer'], ['laugh', 'grin', 'laugh', 'happy']); who('prefeito', [-0.2, 0, 6.6], [[0, 'cheer', 'laugh']], 'cam'); break;
    case 'metas': if (t < w('metas', 'E') - 0.12) who('prefeito', [0.0, 0, 6.3], [[0, 'present', 'proud'], [fr('metas', 'lei'), 'point', 'smug']], 'cam');
      else who('cida', [0.0, 0, 6.3], [[0, 'present', 'smirk'], [fr('metas', 'bolsa.'), 'wink', 'wink']], 'cam'); break;
    case 'bordao': who('prefeito', [-0.3, 0, 6.3], [[0, 'wave', 'laugh']], 'cam'); crowd(); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, loc: 'rua'};
}
