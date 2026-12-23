// STAGE "Everyone is made of glass" (EN): downtown street (town kit): near sidewalk z ~5-7, the street as the town square z 10-13.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; cracks: Record<string, number>};
export const BOY: V3 = [0.5, 0, 11.5];
const G = 1;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [], cracks: Record<string, number> = {};
  const who = (w: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: w, p, ...seq(lf, list), gaze, glass: G, ...o});
  switch (s.name) {
    case 'hook': { const x = -2.4 + lf / 30 * 0.5; who('woman', [x, 0, 6.0], [[0, 'walk', 'smug']], 'cam', {dir: 1}); who('man', [x + 1.0, 0, 5.4], [[0, 'walk', 'neutral'], [80, 'wave', 'grin']], 'cam', {dir: 1}); break; }
    case 'bebes': who('woman', [-0.6, 0, 6.0], [[0, 'present', 'grin']], [0.4, 0.4, 6.2]); who('baby', [0.4, 0, 6.2], [[0, 'cheer', 'laugh']], 'cam'); break;
    case 'regra': who('grandma', [-0.5, 0, 6.0], [[0, 'point', 'angry']], [0.5, 0.9, 6.2]); who('kid', [0.5, 0, 6.2], [[0, 'idle', 'worried'], [60, 'slump', 'sad']], [-0.5, 1.3, 6.0]); cracks.grandma = 2; break;
    case 'yousee': {
      if (t < 18.0) { who('man', [-0.4, 0, 6.0], [[0, 'think', 'neutral']], 'cam'); cracks.man = 1; }
      else if (t < 19.1) { who('man', [-0.4, 0, 6.0], [[0, 'point', 'rage']], 'cam'); cracks.man = 1 + Math.min(1, (t - 18.13) / 0.4) * 2; }
      else if (t < 20.5) { who('woman', [-0.4, 0, 6.0], [[0, 'slump', 'cry']], 'cam'); cracks.woman = 1 + Math.min(1, (t - 19.16) / 0.4) * 2; }
      else if (t < 22.2) { who('kid', [-0.4, 0, 6.0], [[0, 'idle', 'shock']], 'cam', {sweat: true}); cracks.kid = Math.min(1, (t - 20.6) / 0.4) * 3; }
      break; }
    case 'todos': (['man', 'woman', 'grandma', 'shopper2'] as Who[]).forEach((w, i) => { who(w, [-1.6 + i * 1.05, 0, 6.0 + (i % 2) * 0.4], [[0, 'shrug', 'smug']], 'cam', {seed: i}); cracks[w] = 2 + (i % 3); }); break;
    case 'menino': who('pedro', BOY, [[0, 'idle', 'smug'], [52, 'cheer', 'laugh']], 'cam'); cracks.pedro = 3; (['man', 'woman'] as Who[]).forEach((w, i) => { who(w, [-1.2 + i * 2.6, 0, 10.6], [[0, 'idle', 'neutral'], [60, 'idle', 'shock']], BOY, {seed: i}); cracks[w] = 2; }); break;
    case 'recuam': { const k = Math.min(1, lf / 50); who('pedro', BOY, [[0, 'cheer', 'laugh']], 'cam'); cracks.pedro = 3;
      (['man', 'woman', 'grandma', 'shopper2'] as Who[]).forEach((w, i) => { const a = -2.4 + i * 1.6; who(w, [BOY[0] + Math.cos(a) * (1.4 + k * 1.6), 0, BOY[2] - 0.8 + Math.sin(a) * 0.6 - k * 0.6], [[0, 'walk', 'shock'], [50, 'idle', 'shock']], BOY, {seed: i, dir: Math.cos(a) > 0 ? 1 : -1}); cracks[w] = 2; }); break; }
    case 'sumindo': who('pedro', BOY, [[0, 'cheer', 'laugh']], 'cam'); cracks.pedro = 3 * Math.max(0, 1 - (t - 38.3) / 1.6); break;
    case 'ninguem': who('grandma', [-0.5, 0, 10.8], [[0, 'think', 'shock']], BOY); cracks.grandma = 2; who('pedro', BOY, [[0, 'cheer', 'laugh']], 'cam'); break;
    case 'inquebravel': who('pedro', BOY, [[0, 'flex', 'grin']], 'cam', {glass: 0.0}); break;
    case 'bordao': who('pedro', BOY, [[0, 'wink', 'wink']], 'cam', {glass: 0.0}); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, cracks};
}
