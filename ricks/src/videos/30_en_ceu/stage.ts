// STAGE "This city has no ground" (EN): sky city Vertis (ceu kit). Walk level y 0: main rope bridge z 1.4 (x -5.2..5.2, sags 0.22 m),
// WEST porch (-7, 0, 1.0) and EAST porch (7, 0, 1.0). The mailman rides a zipline; the cut-rope house is house #2 (-2.5, 2.2, -11).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
/** walk level on the main bridge at x */
export const deckY = (x: number) => { const u = Math.min(1, Math.max(0, (x + 5.2) / 10.4)); return x < -5.2 || x > 5.2 ? 0 : -0.22 * 4 * u * (1 - u) + 0.03; };
export const BZ = 1.4;
export const WEST: V3 = [-6.6, 0, 1.9], EAST: V3 = [6.6, 0, 1.9];
export const ZIP_A: V3 = [-14, 7.5, -8], ZIP_B: V3 = [5.5, 2.6, 3.2];
export const zipAt = (k: number): V3 => [ZIP_A[0] + (ZIP_B[0] - ZIP_A[0]) * k, ZIP_A[1] + (ZIP_B[1] - ZIP_A[1]) * k - 0.6 * 4 * k * (1 - k), ZIP_A[2] + (ZIP_B[2] - ZIP_A[2]) * k];
export const CUT: V3 = [-2.5, 2.2, -11];
const onB = (x: number, dz = 0): V3 => [x, deckY(x), BZ + dz];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [];
  const who = (w: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: w, p, ...seq(lf, list), gaze, ...o});
  switch (s.name) {
    case 'hook': { const x = -3.2 + Math.min(1, lf / 130) * 4.2; who('man', onB(x), [[0, 'walk', 'smug']], [9, 1.4, BZ], {dir: 1}); who('woman', EAST, [[0, 'wave', 'happy']], onB(x)); break; }
    case 'vertis': who('woman', EAST, [[0, 'wave', 'grin']], 'cam'); who('man', onB(1.6), [[0, 'idle', 'smug']], 'cam'); break;
    case 'pontes': { const sw = Math.sin(t * 3.2); who('grandma', onB(-0.6, 0.05), [[0, 'idle', 'worried'], [40, 'tired', 'shock']], 'cam'); who('woman', onB(0.7, -0.05), [[0, 'cheer', 'laugh']], 'cam'); break; }
    case 'criancas': who('kid', [-6.3, -1.72, 2.25], [[0, 'cheer', 'laugh']], 'cam'); who('woman', WEST, [[0, 'proud', 'grin']], [-6.3, -0.8, 2.25]); break;
    case 'carteiro': { const k = Math.min(1, lf / Math.max(1, s.len - 6)), p = zipAt(k); who('youngman', [p[0], p[1] - 2.02, p[2]], [[0, 'cheer', 'laugh']], 'cam', {dir: 1}); who('kid', EAST, [[0, 'wave', 'grin']], [p[0], p[1] - 1, p[2]]); break; }
    case 'castigo': who('rancher', EAST, [[0, 'idle', 'neutral'], [55, 'slump', 'cry']], 'cam'); who('cop', [5.6, 0, 2.7], [[0, 'point', 'angry'], [55, 'proud', 'smug']], [6.6, 1.3, 1.9]); break;
    case 'regra': who('grandma', WEST, [[0, 'point', 'rage']], 'cam', {pointUp: true}); break;
    case 'yousee': if (t > 26.2) who('man', onB(0.3), [[0, 'idle', 'neutral'], [108, 'point', 'shock']], [0.3, -30, BZ + 2]); break;
    case 'vazio': who('man', onB(0.3), [[0, 'point', 'shock'], [50, 'tired', 'cry']], [0.3, -40, BZ + 2], {sweat: true}); break;
    case 'corda': (['woman', 'man', 'kid', 'grandma'] as Who[]).forEach((w, i) => who(w, onB(-2.4 + i * 1.25, i % 2 ? -0.15 : 0.15), [[0, i === 1 ? 'point' : 'idle', i === 3 ? 'smug' : 'shock']], [CUT[0], CUT[1] + 1.5, CUT[2]], {seed: i})); break;
    case 'creepy': who('grandma', WEST, [[0, 'idle', 'smug'], [24, 'wink', 'wink']], 'cam'); break;
    case 'bordao': who('grandma', WEST, [[0, 'wink', 'wink']], 'cam'); who('man', onB(0), [[0, 'idle', 'smug']], 'cam'); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0};
}
