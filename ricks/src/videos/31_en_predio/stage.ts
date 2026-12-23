// STAGE "Every floor makes you one year older" (EN): a stairwell landing (escada kit, walk y 0; UP flight on the left, DOWN flight on the right),
// the tower exterior at x 200 (hook), the garage level (concrete), mom's living room (sala kit) for the baby-food ending.
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {stairY} from '../../engine/kits/escada/escada';
export {TOTAL, shotAt};
export type Loc = 'escada' | 'garagem' | 'torre' | 'sala';
const LOC: Record<string, Loc> = {bebe: 'garagem', papinha: 'sala', bordao: 'sala'};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc; floor: string};
const at = (x: number, z = 0.3): V3 => [x, stairY(x), z];
const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.max(0, Math.min(1, k));
export const BOOM = () => wordT('sobe', 'boom,'), SIXTY = () => wordT('sessenta', 'sixty');
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [], loc: Loc = s.name === 'hook' && t < 3.4 ? 'torre' : LOC[s.name] ?? 'escada';
  const who = (w: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: w, p, ...seq(lf, list), gaze, ...o});
  let floor = '9';
  switch (s.name) {
    case 'hook': if (loc === 'torre') who('pedro', [199.4, 0, 2.2], [[0, 'idle', 'shock']], [200, 30, -2]); else { const k = (t - 3.4) / 3.0; who('pedro', at(lerp(-1.0, -3.4, k), -1.25), [[0, 'walk', 'grin']], 'cam', {dir: -1}); floor = String(9 + Math.floor(k * 4)); } break;
    case 'pizza': floor = '70'; who('pizzaguy', at(-0.4), [[0, 'tired', 'cry']], 'cam', {sweat: true}); break;
    case 'festa': floor = '12'; who('girl', at(-2.4, -1.25), [[0, 'cheer', 'laugh']], 'cam'); who('woman', at(-0.2), [[0, 'present', 'grin']], [-2.4, 1.2, -1.25]); who('boy2', at(-3.3, -1.25), [[0, 'cheer', 'grin']], 'cam'); break;
    case 'pedro': who('pedro', at(-0.2), [[0, 'think', 'smug']], 'cam'); who('woman', at(1.0, 0.1), [[0, 'cross', 'angry']], [-0.2, 0.8, 0.3]); break;
    case 'yousee': who('pedro', at(-0.2), [[0, 'think', 'smug'], [25, 'eureka', 'grin']], 'cam'); break;
    case 'sobe': { const boom = BOOM(); if (t < boom) { const k = (t - s.lf / 30 * 0 - 19.562) / (boom - 19.562); who('pedro', at(lerp(-1.0, -3.9, k), -1.25), [[0, 'walk', 'grin']], 'cam', {dir: -1}); floor = String(9 + Math.floor(k * 9)); }
      else { floor = '18'; who('pedro18', at(-0.2), [[0, 'flex', 'shock'], [12, 'flex', 'grin']], 'cam'); } break; }
    case 'doce': floor = '18'; who('pedro18', at(-0.2), [[0, 'present', 'laugh']], 'cam'); break;
    case 'sessenta': { const sx = SIXTY(); if (t < sx) { const k = (t - 24.816) / (sx - 24.816); who('pedro18', at(lerp(-1.0, -3.9, k), -1.25), [[0, 'walk', 'grin']], 'cam', {dir: -1}); floor = String(18 + Math.floor(k * 42)); }
      else { floor = '60'; who('pedro60', at(-0.2), [[0, 'tired', 'cry']], 'cam'); } break; }
    case 'desce': { const k = (t - 29.882) / 4.6; who('pedro60', at(lerp(1.7, 4.5, k * 1.6 % 1), -1.25), [[0, 'walk', 'shock']], 'cam', {dir: 1, sweat: true, pace: 2.2}); floor = String(Math.round(60 - k * 69)).replace(/^-/, 'P-').replace(/^0$/, 'G'); break; }
    case 'bebe': floor = 'P-9'; who('baby', at(0.0), [[0, 'idle', 'shock'], [40, 'slump', 'cry']], 'cam'); break;
    case 'papinha': who('baby', [0.2, 0.42, -1.6], [[0, 'idle', 'sad'], [60, 'slump', 'cry']], 'cam', {sit: true}); who('woman', [-0.6, 0, -1.3], [[0, 'present', 'smug']], [0.2, 0.9, -1.6]); break;
    case 'bordao': who('baby', [0.2, 0.42, -1.6], [[0, 'wink', 'wink']], 'cam', {sit: true}); who('woman', [-0.6, 0, -1.3], [[0, 'idle', 'smug']], [0.2, 0.9, -1.6]); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, loc, floor};
}
