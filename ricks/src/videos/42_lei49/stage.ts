// STAGE Lei 49 "mentir custa um Pix": rua de Sefossópolis. Palanque do prefeito em x 2.2; banco da praça da Cida em x -2.
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL as R} from './timeline';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: 'rua'};
export const CIDA: V3 = [-2.0, 0, 6.0], PAL: V3 = [2.2, 0, 5.4];
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const fr = (shot: string, word: string, n = 1) => Math.max(0, (w(shot, word, n) - R[shot]) * 30);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [];
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  switch (s.name) {
    case 'hook': who('beto', [0.3, 0, 6.0], [[0, 'talk', 'fake'], [fr('hook', 'Pix'), 'idle', 'shock']], 'cam'); who('man', [-1.0, 0, 5.4], [[0, 'idle', 'surprised']], [0.3, 1.2, 6.0]); break;
    case 'lei': who('prefeito', [PAL[0] - 0.45, 0, PAL[2]], [[0, 'present', 'proud'], [fr('lei', 'nove.'), 'proud', 'smug']], 'cam'); break;
    case 'exemplos': if (t < w('exemplos', 'Adorei') - 0.12) who('youngwoman', [0.4, 0, 6.0], [[0, 'talk', 'fake'], [fr('exemplos', 'Somem'), 'idle', 'shock']], 'cam');
      else { who('kid', [0.4, 0, 6.1], [[0, 'present', 'fake'], [fr('exemplos', 'Cinco'), 'idle', 'shock']], 'cam'); who('grandma', [-0.7, 0, 5.6], [[0, 'idle', 'happy']], [0.4, 1, 6.1]); } break;
    case 'falida': (['man', 'woman', 'shopper2', 'kid'] as Who[]).forEach((x, i) => who(x, [-1.1 + i * 0.72, 0, 5.8 - (i % 2) * 0.35], [[0, 'shrug', 'sad']], 'cam', {seed: i})); break;
    case 'cida': who('cida', CIDA, [[0, 'cheer', 'laugh'], [fr('cida', 'celular'), 'present', 'smug']], 'cam'); break;
    case 'audio': who('cida', CIDA, [[0, 'talk', 'happy']], 'cam'); break;
    case 'ninguem': who('cida', CIDA, [[0, 'idle', 'smug']], 'cam'); who('man', [-1.0, 0, 6.6], [[0, 'think', 'worried']], CIDA); who('woman', [-0.3, 0, 6.2], [[0, 'shrug', 'worried']], CIDA); break;
    case 'ateque': who('cida', CIDA, [[0, 'idle', 'smirk']], 'cam'); who('man', [-0.6, 0, 6.4], [[0, 'think', 'worried']], CIDA); break;
    case 'virada': who('beto', [0.2, 0, 6.2], [[0, 'think', 'neutral'], [fr('virada', 'Pix'), 'eureka', 'shock']], [0.5, 1.2, 6.5]); break;
    case 'vo': if (t < w('vo', 'Comi') - 0.12) who('cida', CIDA, [[0, 'wink', 'wink']], 'cam');
      else { who('beto', [0.2, 0, 6.2], [[0, 'talk', 'fake']], 'cam'); who('cida', [-1.3, 0, 5.2], [[0, 'cheer', 'laugh']], [0.2, 1.4, 6.2]); } break;
    case 'prefeito': who('prefeito', [PAL[0] - 0.45, 0, PAL[2]], [[0, 'talk', 'proud'], [fr('prefeito', 'Faliu.'), 'slump', 'cry']], 'cam'); break;
    case 'bordao': who('beto', [0.3, 0, 6.0], [[0, 'wink', 'wink']], 'cam'); who('man', [-1.0, 0, 5.4], [[0, 'idle', 'surprised']], [0.3, 1.2, 6.0]); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, loc: 'rua'};
}
