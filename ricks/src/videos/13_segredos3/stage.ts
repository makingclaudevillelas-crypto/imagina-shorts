// STAGE "A loja dos segredos – Parte 3": Duda's house (sala kit), a flashback in the store (sepia), the street (Biscoito the dog).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Loc = 'loja' | 'rua' | 'sala';
const LOC: Record<string, Loc> = {abriu: 'loja', paginas: 'rua', biscoito: 'rua'};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const TABLE: V3 = [1.2, 0, -1.5];
export const VASE: V3 = [2.55, 0, 0.55];
export const DUDA: V3 = [0.35, 0, -0.55];
export const MAE: V3 = [1.55, 0, 0.25];
export const VO_SIT: V3 = [-0.9, 0, -2.3];
export const VO_UP: V3 = [-0.55, 0, -1.0];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], K: CarP[] = [], extra: string[] = [], loc: Loc = LOC[s.name] ?? 'sala';
  if (loc === 'rua') K.push({p: [9.0, 0, 9.45], ry: Math.PI, col: '#2f4f6a'});
  const duda = (list: Parameters<typeof seq>[1], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: 'youngwoman', p: DUDA, ...seq(lf, list), gaze, ...o});
  const mae = (p: V3, list: Parameters<typeof seq>[1], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: 'woman', p, ...seq(lf, list), gaze, ...o});
  const vo = (list: Parameters<typeof seq>[1], gaze?: PersonP['gaze'], up = false) => P.push({who: 'grandma', p: up ? VO_UP : VO_SIT, ...seq(lf, list), gaze, sit: !up});
  const dHead: V3 = [DUDA[0], 1.3, DUDA[2]], mHead: V3 = [MAE[0], 1.4, MAE[2]], vHead: V3 = [VO_UP[0], 1.3, VO_UP[2]];
  switch (s.name) {
    case 'cozinha': duda([[0, 'idle', 'surprised']], [TABLE[0], 0.85, TABLE[2]]); break;
    case 'mae': { const k = Math.min(1, lf / 45); mae([3.2 - 1.65 * k, 0, 1.6 - 1.35 * k], k < 1 ? [[0, 'walk', 'neutral']] : [[0, 'idle', 'neutral'], [40, 'slump', 'tired']], dHead, k < 1 ? {dir: -1, view: 'side'} : {});
      duda([[0, 'idle', 'worried']], mHead); break; }
    case 'sim': mae(MAE, [[0, 'idle', 'smug'], [30, 'present', 'proud']], 'cam'); duda([[0, 'idle', 'surprised'], [40, 'idle', 'surprised']], mHead); break;
    case 'abriu': P.push({who: 'woman', p: [0, 0, -1.2], ...seq(lf, [[0, 'present', 'happy'], [60, 'idle', 'sad']]), gaze: [0.15, 1.0, 0.4]}); P.push({who: 'kid', p: [0.15, 0, 0.4], act: 'cross', expr: 'closed', gaze: 'cam'}); extra.push('sepia'); break;
    case 'paginas': P.push({who: 'man', p: [0.5, 0, 6.8], act: 'shrug', expr: 'surprised', gaze: [0, 2, 7]}); break;
    case 'biscoito': P.push({who: 'shopper', p: [4.2, 0, 6.4], act: 'point', expr: 'happy', gaze: [1.5, 0.3, 7.0]}); break;
    case 'porta': duda([[0, 'idle', 'surprised']], [3.4, 1.2, 1.6], {sweat: true}); mae(MAE, [[0, 'idle', 'worried']], [3.4, 1.2, 1.6]); break;
    case 'tremeu': duda([[0, 'idle', 'worried'], [20, 'slump', 'worried']], 'cam', {sweat: true}); break;
    case 'leu': mae(MAE, [[0, 'idle', 'neutral'], [60, 'talk', 'neutral']], dHead); duda([[0, 'idle', 'worried'], [90, 'idle', 'surprised']], mHead); vo([[0, 'idle', 'neutral']], mHead); break;
    case 'silencio': mae(MAE, [[0, 'idle', 'surprised']], dHead); duda([[0, 'idle', 'closed']], 'cam'); vo([[0, 'idle', 'neutral']], dHead); break;
    case 'vo': { const up = t > 40.0; vo(up ? [[0, 'idle', 'smug']] : [[0, 'idle', 'neutral']], dHead, up); duda([[0, 'idle', 'worried']], vHead); mae(MAE, [[0, 'idle', 'surprised']], vHead); break; }
    case 'querida': vo([[0, 'present', 'happy'], [60, 'proud', 'smug'], [110, 'wink', 'wink']], dHead, true); duda([[0, 'idle', 'surprised'], [100, 'cheer', 'happy']], vHead); break;
    case 'dentadura': vo([[0, 'cheer', 'happy']], 'cam', true); duda([[0, 'idle', 'happy']], vHead); mae(MAE, [[0, 'idle', 'happy']], vHead); break;
    case 'bordao': vo([[0, 'proud', 'happy']], 'cam', true); duda([[0, 'idle', 'happy']], 'cam'); mae(MAE, [[0, 'idle', 'happy']], 'cam'); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: K, meters: [], things: {}, clock: 18 + f / 30 / 120, nStoryCars: K.length, loc};
}
