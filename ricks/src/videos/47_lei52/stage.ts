// STAGE Lei 52 "o salário cai na conta de quem dorme mais": praça de Sefossópolis (town, centro x 0 z 6), ônibus no meio da rua
// (z 9.6, filmado do lado da fachada) e a sala do Beto (Faísca dormindo na barriga dele).
import {X as XG} from '../../engine/look/look';
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL as R} from './timeline';
const VG = XG('vgeo');
export {TOTAL, shotAt};
export type Loc = 'rua' | 'casa';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const BUS: V3 = [-1.0, 0, 9.6], CAR: V3 = XG('vgeo') ? [1.15, 0, 3.12] : [-1.4, 0, 4.9];
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const fr = (shot: string, word: string, n = 1) => Math.max(0, (w(shot, word, n) - R[shot]) * 30);
export const CAR_T = () => w('cida', 'carro') - 0.15;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [], cars: CarP[] = []; let loc: Loc = 'rua';
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  const sleeper = (wh: Who, p: V3, o: Partial<PersonP> = {}) => who(wh, p, [[0, 'tired', 'closed']], 'cam', {bg: true, ...o});
  switch (s.name) {
    case 'hook': if (!VG) who('cida', [-0.55, 0, 6.35], [[0, 'tired', 'closed'], [fr('hook', 'conta'), 'tired', 'happy']], 'cam');
      who('beto', [0.75, 0, 6.15], [[0, 'idle', 'worried'], [fr('hook', 'dorme'), 'slump', 'shock']], [-0.55, 1.2, 6.35], {sweat: true}); break;
    case 'lei': who('prefeito', [-0.25, 0, 6.15], [[0, 'present', 'proud'], [fr('lei', 'carimbou'), 'flex', 'smug'], [fr('lei', 'dormir.') - 6, 'tired', 'closed']], 'cam');
      who('kid', [1.25, 0, 5.4], [[0, 'cheer', 'laugh'], [fr('lei', 'dormir.') - 3, 'tired', 'closed']], [-0.25, 1.2, 6.15]);
      who('woman', [-1.6, 0, 5.2], [[0, 'wave', 'happy'], [fr('lei', 'dormir.'), 'tired', 'closed']], [-0.25, 1.2, 6.15]); break;
    case 'padaria': sleeper('man', [0.95, 0, 6.0], {bg: false}); break;
    case 'onibus': break;
    case 'cida': who('cida', [0.35, 0, 6.3], [[0, 'tired', 'closed'], [fr('cida', 'acordou') - 3, 'eureka', 'surprised'], [fr('cida', 'carro') + 2, 'cheer', 'laugh']], t < CAR_T() ? 'cam' : [CAR[0], 0.9, CAR[2]]);
      if (t > CAR_T() - 0.1) cars.push({p: CAR, ry: 0.55, col: '#E63946'}); break;
    case 'insonia': who('beto', [0.15, 0, 6.2], [[0, 'tired', 'worried'], [fr('insonia', 'Contou'), 'think', 'tired'], [fr('insonia', 'tomou'), 'idle', 'tired']], 'cam', {sweat: true}); break;
    case 'discurso': who('prefeito', [-0.85, 0, 5.6], [[0, 'present', 'proud'], [fr('discurso', 'prefeito…'), 'point', 'smug']], 'cam', {talk: true});
      who('beto', [0.85, 0, 6.35], [[0, 'idle', 'shock'], [fr('discurso', 'nada.') - 2, 'slump', 'sad']], t < w('discurso', 'nada.') ? [-0.85, 1.6, 5.6] : 'cam', {sweat: true});
      sleeper('kid', [1.85, 0, 5.3]); sleeper('man', [-2.2, 0, 4.9]); break;
    case 'centavo': who('beto', [0.1, 0, 6.2], [[0, 'idle', 'worried'], [fr('centavo', 'centavo.'), 'slump', 'cry']], 'cam'); break;
    case 'faisca': loc = 'casa'; who('beto', [0.15, 0, -1.6], [[0, 'idle', 'worried'], [fr('faisca', 'dormiu'), 'idle', 'surprised'], [fr('faisca', 'barriga'), 'tired', 'smirk']], 'cam'); break;
    case 'gente': who('prefeito', [-0.5, 0, 6.1], [[0, 'idle', 'surprised'], [fr('gente', 'gente.') - 2, 'slump', 'shock']], [-0.1, 1.3, 6.5], {sweat: true});
      who('cida', [0.85, 0, 6.3], [[0, 'idle', 'smirk'], [fr('gente', 'tinha'), 'wink', 'wink']], 'cam'); break;
    case 'rico': who('beto', [0.2, 0, 6.2], [[0, 'idle', 'surprised'], [fr('rico', 'conta'), 'cheer', 'laugh']], 'cam');
      who('prefeito', [-1.5, 0, 5.4], [[0, 'idle', 'shock'], [fr('rico', 'Beto.'), 'slump', 'cry']], [0.2, 1.2, 6.2]); break;
    case 'final': who('beto', [0.2, 0, 6.2], [[0, 'cheer', 'laugh'], [fr('final', 'rico…'), 'proud', 'grin'], [fr('final', 'pregar'), 'idle', 'shock']], 'cam');
      who('cida', [-1.25, 0, 5.6], [[0, 'idle', 'smirk']], [0.2, 1.2, 6.2]); who('prefeito', [1.55, 0, 5.5], [[0, 'slump', 'cry']], [0.2, 1.2, 6.2]); break;
    case 'bordao': who('cida', [-0.55, 0, 6.35], [[0, 'tired', 'closed']], 'cam'); who('beto', [0.75, 0, 6.15], [[0, 'wink', 'wink']], 'cam'); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars, meters: [], things: {}, clock: 10, nStoryCars: 0, loc};
}
