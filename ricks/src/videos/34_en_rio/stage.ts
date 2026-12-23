// STAGE "Words float down this river" (EN): river kit - near bank walk level y 0 (z > 3.1), river flows to +x, rock at x -1,
// footbridge at x 9; downstream bank x 14..18 (Bea's place); the sea at x 200 (pier).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Loc = 'rio' | 'mar';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const NATE: V3 = [-4, 0, 3.8], BEA: V3 = [16, 0, 3.8], FISH: V3 = [200, 0.37, -5.5];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [], loc: Loc = s.name === 'noivo' || s.name === 'bordao' || (s.name === 'yousee' && t > 44.6) ? 'mar' : 'rio';
  const who = (w: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: w, p, ...seq(lf, list), gaze, ...o});
  switch (s.name) {
    case 'hook': who('woman', [-3, 0, 3.8], [[0, 'talk', 'grin'], [100, 'point', 'shock']], [-1, -0.2, 1.5], {talk: lf < 100}); break;
    case 'segredo': who('grandma', [-3.4, 0, 3.8], [[0, 'talk', 'smug']], [-2.6, 1.2, 3.8], {talk: true}); who('woman', [-2.6, 0, 3.9], [[0, 'idle', 'grin'], [40, 'idle', 'shock']], [-2, -0.2, 1.5]); break;
    case 'pescador': who('rancher', [12.5, 0, 3.8], [[0, 'pull', 'laugh']], [12.5, -0.2, 1.5]); if (t > 11.8) who('cop', [14.2, 0, 4.0], [[0, 'slump', 'cry']], 'cam'); break;
    case 'nate': if (t < 15.1) who('youngman', NATE, [[0, 'think', 'grin']], [10, 1.3, 3.8]); else if (t < 17.0) who('youngwoman', BEA, [[0, 'idle', 'smug']], 'cam'); else who('youngman', NATE, [[0, 'slump', 'worried']], 'cam', {sweat: true}); break;
    case 'sussurro': who('youngman', NATE, [[0, 'talk', 'worried'], [95, 'shrug', 'sad']], [-3, -0.2, 2.0], {talk: t > 21.1 && t < 23.0}); break;
    case 'alto': who('youngman', NATE, [[0, 'point', 'grin'], [50, 'cheer', 'shock']], [9, 0.5, 0], {talk: t < 27.4}); break;
    case 'grito': who('youngman', NATE, [[0, 'cheer', 'rage'], [45, 'idle', 'shock']], [9, 0.5, 0], {talk: t < 30.9}); (['woman', 'man', 'kid'] as Who[]).forEach((w, i) => who(w, [9 + (i - 1) * 0.0, 0.31, -1.6 + i * 1.6], [[0, 'point', i === 1 ? 'laugh' : 'shock']], [6, 0, 0], {seed: i})); break;
    case 'sim': who('youngwoman', BEA, [[0, 'walk', 'shock'], [40, 'cheer', 'laugh']], [16, -0.2, 1.5], {talk: t > 37.3 && t < 37.9}); break;
    case 'yousee': if (t <= 44.6) { who('youngwoman', BEA, [[0, 'idle', 'grin'], [100, 'shrug', 'worried']], [22, 0, 0]); } else who('man', FISH, [[0, 'pull', 'neutral']], [200, 0, -9]); break;
    case 'noivo': who('man', FISH, [[0, 'pull', 'neutral'], [40, 'idle', 'shock'], [90, 'think', 'worried']], 'cam'); break;
    case 'bordao': who('man', FISH, [[0, 'wink', 'wink']], 'cam'); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, loc};
}
