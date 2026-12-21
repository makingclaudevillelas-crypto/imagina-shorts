// STAGE "A internet do abraço – Parte 1": the street (sidewalk z 4.3..8.3) and interiors (sala kit at origin: home, office, Léo's room).
// A HUG = two people face to face in side view, arms forward ('push'), 0.34 m apart.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Loc = 'rua' | 'sala';
const LOC: Record<string, Loc> = {sozinho: 'sala', escritorio: 'sala', gamer: 'sala', tcc: 'sala', onze: 'sala', mae: 'sala', gato: 'sala'};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const BOOTH: V3 = [3.2, 0, 5.2];
export const BENCH: V3 = [-6.0, 0, 5.0];
export const hug = (P: PersonP[], a: Who, b: Who, c: V3, ea: Expr = 'closed', eb: Expr = 'happy', gap = 0.34) => {
  P.push({who: a, p: [c[0] - gap / 2, 0, c[2]], act: 'push', expr: ea, view: 'side', dir: 1, seed: c[0] * 3});
  P.push({who: b, p: [c[0] + gap / 2, 0, c[2]], act: 'push', expr: eb, view: 'side', dir: -1, seed: c[0] * 5}); };
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], K: CarP[] = [], extra: string[] = [], loc: Loc = LOC[s.name] ?? 'rua';
  if (loc === 'rua') K.push({p: [9.0, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-11.5, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  const leo = (p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: 'shopper2', p, ...seq(lf, list), gaze, ...o});
  switch (s.name) {
    case 'regra': hug(P, 'man', 'woman', [0.4, 0, 6.6]); hug(P, 'goldman', 'grandma', [-2.6, 0, 6.1]); break;
    case 'soltou': if (t < 5.4) hug(P, 'man', 'woman', [0.4, 0, 6.6]); else { P.push({who: 'man', p: [-0.1, 0, 6.6], act: 'shrug', expr: 'surprised', gaze: 'cam'}); P.push({who: 'woman', p: [0.9, 0, 6.6], act: 'shrug', expr: 'worried', gaze: 'cam'}); } break;
    case 'sozinho': hug(P, 'man', 'woman', [-0.9, 0, -1.9], 'happy', 'happy', 0.3); P.push({who: 'kid', p: [-0.35, 0, -1.75], act: 'push', expr: 'happy', view: 'side', dir: -1}); break;
    case 'escritorio': { const ring: [Who, number, number, 1 | -1][] = [['goldman', -0.55, -0.6, 1], ['preacher', 0.55, -0.6, -1], ['shopper', -0.3, -0.25, 1], ['rancher', 0.3, -0.25, -1], ['magee', 0, -0.9, 1]];
      ring.forEach(([who, x, z, d], i) => P.push({who, p: [x, 0, z], act: 'push', expr: i % 2 ? 'tired' : 'neutral', view: 'side', dir: d, seed: i})); break; }
    case 'gamer': P.push({who: 'kid', p: [-0.3, 0, 0.0], act: 'push', expr: 'happy', view: 'front', gaze: [-3.4, 1.2, -0.9]}); P.push({who: 'grandma', p: [0.05, 0, -0.18], act: 'push', expr: 'happy', view: 'side', dir: -1}); break;
    case 'aluguel': hug(P, 'cop', 'goldman', [BOOTH[0] - 0.6, 0, BOOTH[2] + 1.1], 'smug', 'closed'); P.push({who: 'shopper', p: [BOOTH[0] + 1.1, 0, BOOTH[2] + 1.2], act: 'idle', expr: 'happy', gaze: [BOOTH[0], 1.6, BOOTH[2]]}); break;
    case 'leo': leo([0.6, 0, 6.6], [[0, 'idle', 'neutral'], [30, 'cross', 'angry']], [-0.4, 1.3, 6.6]); P.push({who: 'woman', p: [-0.45, 0, 6.6], ...seq(lf, [[0, 'push', 'happy'], [40, 'shrug', 'sad']]), view: 'side', dir: 1}); break;
    case 'tabua': leo([0.6, 0, 6.6], [[0, 'cross', 'angry'], [30, 'idle', 'fake']], 'cam'); break;
    case 'tcc': leo([0.5, 0, -0.4], [[0, 'think', 'worried']], [1.25, 0.9, -1.4]); break;
    case 'onze': break;
    case 'mae': leo([0.5, 0, -0.4], [[0, 'idle', 'worried']], 'cam'); break;
    case 'gato': leo([0.4, 0, -0.2], [[0, 'push', 'fake'], [25, 'slump', 'sad']], [1.6, 0.2, 0.2], {view: 'side', dir: 1}); break;
    case 'ocupados': hug(P, 'cop', 'goldman', [BOOTH[0] - 0.6, 0, BOOTH[2] + 1.1], 'smug', 'closed'); hug(P, 'magee', 'rancher', [BOOTH[0] - 2.6, 0, BOOTH[2] + 1.5], 'closed', 'happy');
      leo([BOOTH[0] + 1.3, 0, BOOTH[2] + 1.4], [[0, 'idle', 'worried'], [40, 'slump', 'sad']], [BOOTH[0], 1.6, BOOTH[2]]); break;
    case 'notebook': { const k = Math.min(1, lf / 70); leo([-2.0 - 2.2 * k, 0, 6.3], k < 1 ? [[0, 'walk', 'worried']] : [[0, 'lookSide', 'worried']], undefined, k < 1 ? {dir: -1, view: 'side'} : {}); break; }
    case 'praca': leo([-4.2, 0, 6.4], [[0, 'idle', 'worried']], [BENCH[0], 1.0, BENCH[2]]); P.push({who: 'shopper', p: [BENCH[0], 0, BENCH[2] + 0.15], act: 'idle', expr: 'neutral', sit: true, gaze: [BENCH[0] + 1, 1.0, 7]}); break;
    case 'vizinha': case 'fim': leo([-4.6, 0, 6.6], s.name === 'fim' ? [[0, 'idle', 'worried']] : [[0, 'idle', 'worried'], [70, 'slump', 'worried']], s.name === 'fim' ? 'cam' : [BENCH[0], 1.0, BENCH[2]], {sweat: true});
      P.push({who: 'shopper', p: [BENCH[0], 0, BENCH[2] + 0.15], act: 'idle', expr: 'neutral', sit: true, gaze: [-4.6, 1.3, 6.6]}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: K, meters: [], things: {}, clock: t > 31 ? 23.5 : 14 + t / 120, nStoryCars: K.length, loc};
}
