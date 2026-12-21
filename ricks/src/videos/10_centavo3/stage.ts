// STAGE "A cidade do centavo – Parte 3": street (downtown), sewer (esgoto kit at origin), grandma's living room (sala kit at origin).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Loc = 'rua' | 'esgoto' | 'sala';
export const LOC: Record<string, Loc> = {bueiro: 'rua', parou: 'rua', gente: 'rua', esgoto: 'esgoto', divida: 'esgoto', busca: 'esgoto', cachorro: 'esgoto', mergulho: 'esgoto',
  vidente: 'esgoto', achei: 'esgoto', grade: 'esgoto', beijo: 'esgoto', gaveta: 'sala', silencio: 'rua', desmaio: 'rua', hoje: 'rua', tres: 'rua', avo: 'sala', bordao: 'sala'};
export const locAt = (f: number): Loc => LOC[shotAt(f).name];
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const DRAIN: V3 = [2.0, 0, 8.75];        // street drain grate (street side of the curb)
export const GRATE: V3 = [3.2, 0.32, -1.66];    // sewer grate where the coin is stuck
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], extra: string[] = [], loc = LOC[s.name];
  const caio = (p: V3, list: Parameters<typeof seq>[1], gaze?: PersonP['gaze']) => P.push({who: 'youngman', p, ...seq(lf, list), gaze});
  if (loc === 'rua') K.push({p: [9.0, 0, 9.45], ry: Math.PI, col: '#c9a24a'}, {p: [-4.6, 0, 9.45], ry: Math.PI, col: '#a8443a'}, {p: [-14.2, 0, 13.6], ry: 0, col: '#2f4f6a'});
  const drainUp: V3 = [DRAIN[0], 0.3, DRAIN[2]];
  switch (s.name) {
    case 'bueiro': caio([1.2, 0, 7.6], [[0, 'point', 'surprised'], [40, 'cheer', 'surprised']], drainUp); P.push({who: 'grandma', p: [0.2, 0, 7.2], act: 'idle', expr: 'surprised', gaze: drainUp}); break;
    case 'parou': {
      const ring: [PersonP['who'], number, number][] = [['goldman', -0.6, 7.6], ['cop', 0.4, 7.3], ['preacher', 3.4, 7.4], ['man', 4.3, 7.7], ['woman', -1.6, 7.3], ['kid', 2.8, 7.95], ['shopper', 5.4, 7.2], ['rancher', -2.6, 7.6]];
      caio([1.3, 0, 7.75], [[0, 'idle', 'sad']], drainUp);
      for (const [who, x, z] of ring) P.push({who, p: [x, 0, z], act: 'idle', expr: 'surprised', gaze: drainUp, seed: x * 10});
      extra.push('freeze'); break; }
    case 'gente': {
      const cast: PersonP['who'][] = ['goldman', 'cop', 'preacher', 'man'];
      cast.forEach((who, i) => P.push({who, p: [-1.2 + i * 1.15, 0, 7.4 + (i % 2) * 0.25], ...seq(lf, [[0, 'idle', 'worried'], [8 + i * 22, 'proud', 'smug']]), gaze: 'cam'})); break; }
    case 'esgoto': {
      const k = Math.min(1, lf / 90);
      (['cop', 'goldman', 'youngman', 'preacher'] as PersonP['who'][]).forEach((who, i) => P.push({who, p: [-5.2 + i * 1.0 + 2.4 * k, 0, 0.95 + (i % 2) * 0.45], act: 'walk', expr: 'worried', dir: 1, view: 'side', seed: i}));
      break; }
    case 'divida': caio([0.4, 0, 1.1], [[0, 'think', 'worried'], [40, 'slump', 'sad']], 'cam'); break;
    case 'busca': (['cop', 'man', 'preacher', 'goldman', 'youngman'] as PersonP['who'][]).forEach((who, i) => P.push({who, p: [-6 + i * 2.4, 0, 0.9 + (i % 2) * 0.5], act: i % 2 ? 'lookSide' : 'think', expr: 'tired', seed: i * 3})); break;
    case 'cachorro': P.push({who: 'cop', p: [1.1, 0, 1.05], act: 'point', expr: 'happy', gaze: [2.4, 0.2, 1.2]}); break;
    case 'mergulho': P.push({who: 'man', p: [7.4, 0, 1.0], act: 'idle', expr: 'surprised', gaze: [4.8, -0.2, -0.6]}); break;
    case 'vidente': P.push({who: 'woman', p: [7.4, 0, 0.55], ...seq(lf, [[0, 'think', 'closed'], [16, 'present', 'surprised']]), gaze: 'cam'}); P.push({who: 'goldman', p: [8.5, 0, 1.25], act: 'idle', expr: 'worried', gaze: [7.4, 0.9, 1.0]}); break;
    case 'achei': P.push({who: 'kid', p: [3.9, 0, 1.0], ...seq(lf, [[0, 'lookSide', 'neutral'], [60, 'point', 'surprised'], [80, 'cheer', 'happy']]), gaze: lf < 60 ? undefined : GRATE});
      P.push({who: 'cop', p: [5.3, 0, 1.4], act: 'idle', expr: 'tired'}); break;
    case 'grade': break;
    case 'beijo': caio([3.0, 0, 1.0], [[0, 'cheer', 'happy'], [40, 'proud', 'happy'], [100, 'idle', 'surprised'], [140, 'slump', 'worried']], 'cam'); break;
    case 'gaveta': P.push({who: 'grandma', p: [1.15, 0, -1.9], act: 'idle', expr: 'happy', gaze: [2.3, 0.8, -2.6]}); break;
    case 'silencio': {
      caio([1.3, 0, 7.6], [[0, 'idle', 'sad']], 'cam');
      ([['goldman', -0.4, 7.4], ['cop', 0.4, 7.25], ['preacher', 2.3, 7.4], ['man', 3.1, 7.7], ['woman', -1.4, 7.6], ['rancher', 4.1, 7.3]] as [PersonP['who'], number, number][]).forEach(([who, x, z]) => P.push({who, p: [x, 0, z], act: 'idle', expr: 'neutral', gaze: [1.3, 1.2, 7.6]})); break; }
    case 'desmaio': P.push({who: 'rancher', p: [4.1, 0, 7.3], ...seq(lf, [[0, 'idle', 'surprised'], [20, 'slump', 'closed']]), gaze: 'cam'}); caio([2.9, 0, 7.6], [[0, 'idle', 'worried']], [4.1, 1.0, 7.3]); break;
    case 'hoje': caio([1.6, 0, 7.4], [[0, 'tired', 'tired'], [70, 'think', 'tired']], [1.1, 0, 7.9]); break;
    case 'tres': caio([1.6, 0, 7.4], [[0, 'present', 'proud'], [40, 'slump', 'sad']], 'cam'); break;
    case 'avo': P.push({who: 'grandma', p: [0.55, 0, 0.2], ...seq(lf, [[0, 'present', 'happy'], [40, 'wink', 'wink']]), gaze: 'cam'}); caio([-0.35, 0, 0.0], [[0, 'idle', 'surprised'], [30, 'slump', 'worried']], [0.55, 1.0, 0.2]); break;
    case 'bordao': P.push({who: 'grandma', p: [0.55, 0, 0.2], act: 'proud', expr: 'happy', gaze: 'cam'}); caio([-0.35, 0, 0.0], [[0, 'idle', 'sad']], 'cam'); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: K, meters: [], things: {}, clock: 17 + f / 30 / 120, nStoryCars: K.length, loc};
}
