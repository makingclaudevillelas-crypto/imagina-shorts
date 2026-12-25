// STAGE Lei 51 "o ônibus só para pra quem canta": rua de Sefossópolis. Ponto do Beto (x 3.2), ponto da Cida "esquina de baixo" (x -6),
// ponto errado do prefeito (x 9). Ônibus na faixa de estacionamento (z 9.6) quando para, na pista (z 11.7) quando passa direto.
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL as R} from './timeline';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: 'rua'};
export const P_BETO: V3 = [3.2, 0, 7.9], P_CIDA: V3 = [-6.0, 0, 7.6], P_PREF: V3 = [9.0, 0, 7.4];
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const fr = (shot: string, word: string, n = 1) => Math.max(0, (w(shot, word, n) - R[shot]) * 30);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [];
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  const cida = (ex: Expr = 'smug', act: ActName = 'idle') => who('cida', [P_CIDA[0] - 0.4, 0, P_CIDA[2] - 0.6], [[0, act, ex]], 'cam');
  switch (s.name) {
    case 'hook': who('shopper2', [P_BETO[0] - 0.3, 0, P_BETO[2]], [[0, 'talk', 'laugh'], [fr('hook', 'canta.'), 'cheer', 'grin']], 'cam'); who('beto', [P_BETO[0] - 1.4, 0, P_BETO[2] - 0.5], [[0, 'idle', 'surprised']], [P_BETO[0] - 0.3, 1.5, P_BETO[2]]); break;
    case 'lei': who('prefeito', [1.4, 0, 5.6], [[0, 'present', 'proud'], [fr('lei', 'carimbada'), 'proud', 'smug']], 'cam'); break;
    case 'beto': who('beto', [P_BETO[0] - 0.3, 0, P_BETO[2]], [[0, 'talk', 'fake'], [fr('beto', 'passou'), 'idle', 'shock'], [fr('beto', 'Duas'), 'slump', 'cry']], t < w('beto', 'passou') ? 'cam' : [P_BETO[0] + 4, 1.6, 11.7]); break;
    case 'cida': cida('smug'); who('man', [P_CIDA[0] + 1.0, 0, P_CIDA[2] + 0.2], [[0, 'wave', 'happy']], 'cam'); break;
    case 'gaiola': cida('smug'); break;
    case 'pano': { const tl = w('pano', 'levantou') - 0.25, x = P_CIDA[0] + 2.6 - Math.min(1, (t - R.pano) / 1.4) * 1.5; cida('worried');
      who('beto', [x, 0, P_CIDA[2] - 0.3], t < R.pano + 1.4 ? [[0, 'tiredWalk', 'tired']] : t < tl ? [[0, 'idle', 'smirk']] : [[0, 'pull', 'surprised']], [P_CIDA[0] + 0.5, 0.9, P_CIDA[2] - 0.3], {dir: -1, sweat: true}); break; }
    case 'ateque': cida('shock'); who('beto', [P_CIDA[0] + 1.1, 0, P_CIDA[2] - 0.3], [[0, 'pull', 'surprised']], [P_CIDA[0] + 0.5, 0.9, P_CIDA[2] - 0.3]); break;
    case 'virada': cida('worried'); who('beto', [P_CIDA[0] + 1.1, 0, P_CIDA[2] - 0.3], [[0, 'idle', 'shock'], [fr('virada', 'jingle'), 'point', 'laugh']], [P_CIDA[0] + 0.5, 0.9, P_CIDA[2] - 0.3]); break;
    case 'lei2': cida('wink', 'wink'); break;
    case 'prefeito': who('prefeito', [P_PREF[0] - 0.3, 0, P_PREF[2]], [[0, 'talk', 'sad'], [fr('prefeito', 'voltar.'), 'slump', 'cry']], 'cam', {sweat: true}); break;
    case 'bordao': who('shopper2', [P_BETO[0] - 0.3, 0, P_BETO[2]], [[0, 'cheer', 'grin']], 'cam'); who('beto', [P_BETO[0] - 1.4, 0, P_BETO[2] - 0.5], [[0, 'wink', 'wink']], 'cam'); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, loc: 'rua'};
}
