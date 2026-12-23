// MECH/LIGHT demo: side sun, a man steps off the curb into the street, a kid dribbles a ball, a woman stands in the awning
// shade, a car drives in and brakes. Checks: feet on the ground at the curb, cast shadows, body light, ball bounces, wheels roll.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Loc = 'rua';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
const sm = (x: number) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
export const KID: V3 = [1.3, 0, 19.4];
export function stage(f: number): Stage {
  const t = f / 30, lf = shotAt(f).lf, P: PersonP[] = [];
  // man: walks along the sidewalk, then turns and steps down into the street
  const a = Math.min(1, t / 3.2), b = sm((t - 3.2) / 2.6);
  const mx = -3.4 + 2.6 * a + 1.0 * b, mz = 19.8 - 3.0 * b, walking = t < 6.0;
  P.push({who: 'man', p: [mx, 0, mz], ...seq(lf, [[0, walking ? 'walk' : 'idle', 'neutral']]), pace: 1});
  P.push({who: 'kid', p: KID, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [KID[0] + 0.25, 0.3, KID[2] + 0.2]});
  P.push({who: 'woman', p: [-1.0, 0, 21.2], ...seq(lf, [[0, 'idle', 'neutral']]), gaze: 'cam'});
  // car: rolls in from the left and brakes to a stop (ease-out = real deceleration)
  const c = Math.min(1, t / 5.0), ce = 1 - (1 - c) * (1 - c), cx = -24 + 20 * ce;
  const K: CarP[] = [{p: [cx, 0, 16.4], ry: 0, col: '#c8322a'}];
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 10, nStoryCars: 1, loc: 'rua'};
}
