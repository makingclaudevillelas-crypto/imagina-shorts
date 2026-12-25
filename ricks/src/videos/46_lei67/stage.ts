// STAGE Lei 67 "o ovo dá o bicho que você precisa": praça de Sefossópolis (town) com o NINHO GIGANTE (x 0.3, z 6.0) e a sala do Beto (sofá).
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL as R} from './timeline';
export {TOTAL, shotAt};
export type Loc = 'rua' | 'casa';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const NEST: V3 = [0.3, 0, 4.95];
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const fr = (shot: string, word: string, n = 1) => Math.max(0, (w(shot, word, n) - R[shot]) * 30);
export const CRACK_P = () => w('virada', 'rachou:'), CRACK_B = () => w('dragao', 'dragãozinho.');
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = []; let loc: Loc = 'rua';
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  switch (s.name) {
    case 'hook': who('beto', [-0.4, 0, 6.4], [[0, 'present', 'surprised']], 'cam'); who('kid', [0.9, 0, 6.2], [[0, 'cheer', 'laugh']], 'cam'); who('youngwoman', [-1.5, 0, 5.9], [[0, 'cheer', 'grin']], 'cam'); who('man', [1.9, 0, 5.7], [[0, 'wave', 'happy']], 'cam'); break;
    case 'lei': who('prefeito', [-0.3, 0, 6.0], [[0, 'present', 'proud'], [fr('lei', 'sessenta'), 'flex', 'smug'], [fr('lei', 'por'), 'present', 'grin']], 'cam'); who('mago', [0.8, 0, 5.8], [[0, 'present', 'smug'], [fr('lei', 'sessenta'), 'cheer', 'laugh']], 'cam'); break;
    case 'praca': who('cida', [0.9, 0, 6.5], [[0, 'idle', 'happy'], [fr('praca', 'coruja'), 'present', 'smug']], 'cam'); who('woman', [-1.4, 0, 6.0], [[0, 'cheer', 'laugh']], 'cam'); who('kid', [-0.4, 0, 6.6], [[0, 'cheer', 'laugh']], 'cam'); break;
    case 'pista': loc = 'casa'; who('beto', [0.7, 0, -1.7], [[0, 'tired', 'sad'], [fr('pista', 'esquentava'), 'idle', 'shock']], [-0.5, 0.8, -2.3]); break;
    case 'mago': who('mago', [0.2, 0, 6.2], [[0, 'point', 'smug'], [fr('mago', 'precisa,'), 'present', 'smug']], 'cam'); break;
    case 'quer': who('prefeito', [0.1, 0, 6.2], [[0, 'present', 'grin']], 'cam'); break;
    case 'ateque': who('prefeito', [-0.6, 0, 6.1], [[0, 'idle', 'grin']], [0.6, 0.6, 6.3]); who('beto', [1.2, 0, 6.1], [[0, 'idle', 'worried']], [0.6, 0.6, 6.3]); break;
    case 'virada': who('prefeito', [-0.6, 0, 6.1], [[0, 'idle', 'surprised'], [fr('virada', 'tartaruga.'), 'slump', 'cry']], [-0.3, 0.3, 6.6]); who('beto', [1.2, 0, 6.1], [[0, 'idle', 'surprised']], [-0.3, 0.3, 6.6]); who('mago', [0.4, 0, 5.4], [[0, 'idle', 'smug']], [-0.3, 0.3, 6.6]); break;
    case 'dragao': who('beto', [0.9, 0, 6.0], [[0, 'idle', 'surprised'], [fr('dragao', 'dragãozinho.'), 'cheer', 'laugh'], [fr('dragao', 'guarda-costas.'), 'proud', 'grin']], 'cam'); who('prefeito', [-1.0, 0, 5.6], [[0, 'idle', 'cry']], [0.4, 0.4, 6.6]); break;
    case 'bordao': who('beto', [-0.4, 0, 6.4], [[0, 'wink', 'wink']], 'cam'); who('kid', [0.9, 0, 6.2], [[0, 'cheer', 'laugh']], 'cam'); who('youngwoman', [-1.5, 0, 5.9], [[0, 'cheer', 'grin']], 'cam'); who('man', [1.9, 0, 5.7], [[0, 'wave', 'happy']], 'cam'); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, loc};
}
