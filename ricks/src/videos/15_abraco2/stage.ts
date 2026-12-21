// STAGE "A internet do abraço – Parte 2": the night square (downtown sidewalk, bench at BENCH).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Loc = 'rua' | 'sala';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const BOOTH: V3 = [3.2, 0, 5.2];
export const BENCH: V3 = [-6.0, 0, 5.0];
export const HUG: V3 = [-6.0, 0, 6.35];   // where they hug, in front of the bench (laptop on the bench)
export const hug = (P: PersonP[], a: Who, b: Who, c: V3, ea: Expr = 'closed', eb: Expr = 'happy', gap = 0.34, act: ActName = 'push') => {
  P.push({who: a, p: [c[0] - gap / 2, 0, c[2]], act, expr: ea, view: 'side', dir: 1, seed: 3});
  P.push({who: b, p: [c[0] + gap / 2, 0, c[2]], act, expr: eb, view: 'side', dir: -1, seed: 5}); };
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], K: CarP[] = [{p: [-11.5, 0, 9.45], ry: Math.PI, col: '#a8443a'}], extra: string[] = [];
  const leo = (p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: 'shopper2', p, ...seq(lf, list), gaze, ...o});
  const clara = (p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: 'shopper', p, ...seq(lf, list), gaze, ...o});
  const cHead: V3 = [BENCH[0], 1.0, BENCH[2] + 0.15], lHead: V3 = [-4.6, 1.4, 6.6];
  switch (s.name) {
    case 'faltam': leo([-4.6, 0, 6.6], [[0, 'idle', 'worried']], 'cam', {sweat: true}); clara([BENCH[0], 0, BENCH[2] + 0.15], [[0, 'idle', 'neutral']], lHead, {sit: true}); break;
    case 'clara': leo([-4.6, 0, 6.6], [[0, 'idle', 'worried']], cHead, {sweat: true}); clara([BENCH[0], 0, BENCH[2] + 0.15], [[0, 'idle', 'neutral'], [80, 'idle', 'happy']], lHead, {sit: true}); break;
    case 'perto': { const k = Math.min(1, lf / 50); leo([-4.6 - 1.2 * k, 0, 6.6 - 0.25 * k], k < 1 ? [[0, 'walk', 'fake']] : [[0, 'idle', 'fake']], undefined, k < 1 ? {dir: -1, view: 'side', pace: 0.6} : {}); clara([BENCH[0], 0, BENCH[2] + 0.15], [[0, 'idle', 'neutral']], [-5.4, 1.3, 6.4], {sit: true}); break; }
    case 'espantalho': leo([-5.6, 0, 6.35], [[0, 'present', 'fake']], 'cam'); clara([BENCH[0] - 0.5, 0, 6.35], [[0, 'idle', 'happy'], [40, 'cheer', 'happy']], [-5.6, 1.3, 6.35]); break;
    case 'abracou': if (t < 15.0) { leo([-5.6, 0, 6.35], [[0, 'present', 'fake']], 'cam'); clara([BENCH[0] - 0.5, 0, 6.35], [[0, 'cheer', 'happy']], [-5.6, 1.3, 6.35]); } else hug(P, 'shopper', 'shopper2', HUG, 'happy', 'fake'); break;
    case 'sinal': case 'ruim': case 'relaxar': hug(P, 'shopper', 'shopper2', HUG, 'happy', s.name === 'relaxar' ? 'closed' : 'fake'); break;
    case 'explicou': hug(P, 'shopper', 'shopper2', HUG, 'happy', 'worried'); break;
    case 'piada': hug(P, 'shopper', 'shopper2', HUG, t > 36.8 ? 'happy' : 'neutral', 'happy'); break;
    case 'confessou': hug(P, 'shopper', 'shopper2', HUG, 'closed', 'surprised'); break;
    case 'riram': case 'meianoite': case 'noventa': hug(P, 'shopper', 'shopper2', HUG, 'happy', 'happy', 0.3); break;
    case 'bateria': hug(P, 'shopper', 'shopper2', HUG, t > 56.6 ? 'surprised' : 'happy', t > 56.6 ? 'surprised' : 'happy', 0.3); break;
    case 'fim': hug(P, 'shopper', 'shopper2', HUG, 'surprised', 'surprised', 0.3); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: K, meters: [], things: {}, clock: 23.53 + t / 120, nStoryCars: K.length, loc: 'rua'};
}
