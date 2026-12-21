// STAGE "A loja dos segredos – Parte 1": inside the corner store (grocery kit at origin: walls x ±4, front z 4, counter at x -2.4 z 1.6)
// and the street outside (sidewalk z 4.3..8.3).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export const CASHIER: V3 = [0, 0, -1.2];      // behind the counter
export const CUST: V3 = [0.15, 0, 0.4];        // customer spot in front of the counter
export const CASE: V3 = [-1.3, 0, 2.5];           // glass display case with the phone
export const DESK: V3 = [0, 0, -0.55];          // our own counter (open floor in front of the aisles)
export const BIKE: V3 = [-2.6, 0, -1.1];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], extra: string[] = [];
  K.push({p: [7.0, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-7.5, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  const cashier = (list: Parameters<typeof seq>[1], gaze?: PersonP['gaze']) => P.push({who: 'magee', p: CASHIER, ...seq(lf, list), gaze, view: 'front'});
  const duda = (p: V3, list: Parameters<typeof seq>[1], gaze?: PersonP['gaze']) => P.push({who: 'youngwoman', p, ...seq(lf, list), gaze});
  const head: V3 = [CASHIER[0], 1.4, CASHIER[2]];   // desk top at 0.78
  switch (s.name) {
    case 'loja': P.push({who: 'shopper', p: [1.6, 0, 6.2], act: 'walk', dir: -1, view: 'side', expr: 'happy'}); P.push({who: 'man', p: [-2.3, 0, 6.6], act: 'idle', expr: 'surprised', gaze: [0, 3.3, 4.3]}); break;
    case 'paga': cashier([[0, 'idle', 'smug']], [CUST[0], 1.3, CUST[2]]); P.push({who: 'shopper2', p: CUST, ...seq(lf, [[0, 'talk', 'worried']]), gaze: head}); break;
    case 'chiclete': cashier([[0, 'present', 'smug']], [CUST[0], 1.3, CUST[2]]); P.push({who: 'kid', p: [0.2, 0, 0.35], ...seq(lf, [[0, 'idle', 'happy'], [55, 'talk', 'closed']]), gaze: head}); break;
    case 'bici': P.push({who: 'man', p: [-1.7, 0, -0.2], ...seq(lf, [[0, 'think', 'worried'], [30, 'talk', 'worried']]), gaze: [BIKE[0], 0.8, BIKE[2]]}); break;
    case 'celular': P.push({who: 'shopper', p: [-0.45, 0, 3.05], act: 'idle', expr: 'surprised', gaze: [CASE[0], 1.1, CASE[2]]}); break;
    case 'caixa': cashier([[0, 'think', 'smug'], [40, 'talk', 'smug']], [-0.35, 1.0, -0.55]); break;
    case 'baixo': P.push({who: 'woman', p: [-1.2, 0, 6.4], act: 'talk', expr: 'worried', gaze: [-0.4, 1.4, 6.5]}); P.push({who: 'goldman', p: [-0.4, 0, 6.6], act: 'idle', expr: 'worried', gaze: [-1.2, 1.4, 6.4]});
      P.push({who: 'kid', p: [1.5, 0, 6.9], act: 'idle', expr: 'surprised', gaze: 'cam'}); break;
    case 'dono': break;
    case 'duda': duda([-0.45, 0, 3.05], [[0, 'idle', 'happy'], [30, 'cheer', 'happy']], [CASE[0], 1.1, CASE[2]]); break;
    case 'pequenos': cashier([[0, 'idle', 'neutral']], [CUST[0], 1.3, CUST[2]]); duda(CUST, [[0, 'talk', 'worried'], [70, 'shrug', 'worried'], [130, 'talk', 'worried']], head); break;
    case 'naodeu': cashier([[0, 'lookSide', 'smug'], [20, 'shrug', 'smug']], [CUST[0], 1.3, CUST[2]]); duda(CUST, [[0, 'slump', 'sad']], head); break;
    case 'fundo': cashier([[0, 'idle', 'neutral']], [CUST[0], 1.3, CUST[2]]); duda([CUST[0] - 0.05, 0, CUST[2] - 0.15], [[0, 'idle', 'worried'], [40, 'talk', 'closed']], head); break;
    case 'arregalou': cashier([[0, 'idle', 'surprised'], [55, 'think', 'surprised'], [95, 'present', 'happy']], [CUST[0], 1.3, CUST[2]]); duda(CUST, [[0, 'idle', 'worried'], [100, 'cheer', 'happy']], head); break;
    case 'sumiu': cashier([[0, 'shrug', 'surprised']], 'cam'); extra.push('morning'); break;
    case 'fim': cashier([[0, 'shrug', 'worried']], 'cam'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: K, meters: [], things: {}, clock: 10 + f / 30 / 120, nStoryCars: K.length};
}
