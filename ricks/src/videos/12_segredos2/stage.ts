// STAGE "A loja dos segredos – Parte 2": store (counter), the street (sidewalk z 4.3..8.3, facades at z 4.12), Duda's house (sala kit).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Loc = 'loja' | 'rua' | 'sala';
const LOC: Record<string, Loc> = {sumiu: 'loja', lugar: 'sala', entrou: 'sala', livro: 'sala', xicara: 'sala', fim: 'sala'};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const CASHIER: V3 = [0, 0, -1.2];
export const DESK: V3 = [0, 0, -0.55];
export const MURAL: V3 = [-6.0, 1.9, 4.16];
export const TABLE: V3 = [1.2, 0, -1.5];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], extra: string[] = [], loc: Loc = LOC[s.name] ?? 'rua';
  if (loc === 'rua') K.push({p: [9.0, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-11.5, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  const duda = (p: V3, list: Parameters<typeof seq>[1], gaze?: PersonP['gaze'], extra2: Partial<PersonP> = {}) => P.push({who: 'youngwoman', p, ...seq(lf, list), gaze, ...extra2});
  switch (s.name) {
    case 'sumiu': P.push({who: 'magee', p: CASHIER, ...seq(lf, [[0, 'shrug', 'surprised']]), gaze: 'cam'}); break;
    case 'segredo': duda([0.6, 0, 6.6], [[0, 'idle', 'worried'], [40, 'slump', 'worried']], 'cam', {sweat: true}); break;
    case 'cidade': (['goldman', 'woman', 'man', 'shopper', 'rancher', 'kid'] as PersonP['who'][]).forEach((who, i) => P.push({who, p: [-3 + i * 1.2, 0, 6.2 + (i % 2) * 0.8], act: i % 2 ? 'think' : 'idle', expr: 'worried', gaze: 'cam', seed: i})); break;
    case 'tarde': P.push({who: 'shopper', p: [-0.8, 0, 6.6], act: 'point', expr: 'surprised', gaze: [0, 2.5, 7]}); P.push({who: 'man', p: [0.5, 0, 6.9], act: 'idle', expr: 'surprised', gaze: [0, 2.5, 7]}); break;
    case 'mural': P.push({who: 'goldman', p: [-5.3, 0, 5.4], ...seq(lf, [[0, 'idle', 'neutral'], [50, 'cheer', 'surprised']]), gaze: [-4.7, 0.1, 5.6]}); P.push({who: 'kid', p: [-6.8, 0, 5.6], act: 'point', expr: 'happy', gaze: [MURAL[0], 1.8, 4.2]}); break;
    case 'onibus': P.push({who: 'man', p: [6.6, 0, 6.8], ...seq(lf, [[0, 'idle', 'neutral'], [40, 'shrug', 'surprised']]), gaze: [6.6, 1.2, 10.5]}); break;
    case 'caos': (['goldman', 'woman', 'shopper2', 'rancher', 'preacher'] as PersonP['who'][]).forEach((who, i) => P.push({who, p: [-2.5 + i * 1.25, 0, 6.3 + (i % 2) * 0.6], act: (['cheer', 'point', 'flex', 'shrug', 'talk'] as const)[i], expr: (['angry', 'angry', 'angry', 'worried', 'sad'] as const)[i], seed: i * 2})); break;
    case 'noivado': {
      const k = lf;
      if (k < 35) { P.push({who: 'woman', p: [-0.6, 0, 6.6], act: 'point', expr: 'angry', gaze: [0.3, 1.3, 6.6]}); P.push({who: 'goldman', p: [0.3, 0, 6.6], act: 'shrug', expr: 'worried', gaze: [-0.6, 1.3, 6.6]}); }
      else if (k < 70) { P.push({who: 'shopper2', p: [2.2, 0, 6.4], act: 'flex', expr: 'angry', gaze: [3.2, 1.3, 6.5]}); P.push({who: 'rancher', p: [3.2, 0, 6.5], act: 'cross', expr: 'angry', gaze: [2.2, 1.3, 6.4]}); }
      else P.push({who: 'preacher', p: [5.0, 0, 6.5], act: 'present', expr: 'sad', gaze: 'cam'});
      break; }
    case 'panico': duda([0.6, 0, 6.6], [[0, 'idle', 'surprised'], [25, 'slump', 'worried']], 'cam', {sweat: true}); break;
    case 'investigar': duda([0.0, 0, 6.4], [[0, 'think', 'neutral'], [40, 'point', 'neutral']], [1.0, 0, 6.6]); break;
    case 'farelo': case 'pegadas': case 'lavanda': duda([-0.6 + (f / 30 - 33.8) * 0.35, 0, 6.5], [[0, 'walk', 'neutral']], undefined, {dir: 1, view: 'side'}); break;
    case 'lugar': duda([2.4, 0, 2.6], [[0, 'idle', 'surprised']], [2.9, 1.0, 1.6]); break;
    case 'entrou': duda([2.4 - Math.min(1, lf / 80) * 1.4, 0, 1.6 - Math.min(1, lf / 80) * 0.8], [[0, 'walk', 'worried']], undefined, {dir: -1, view: 'side', pace: 0.5}); break;
    case 'livro': duda([0.4, 0, -0.6], [[0, 'idle', 'surprised']], [TABLE[0], 0.9, TABLE[2]]); break;
    case 'xicara': duda([0.4, 0, -0.6], [[0, 'idle', 'surprised'], [40, 'slump', 'worried']], [TABLE[0], 0.9, TABLE[2]]); break;
    case 'fim': duda([0.4, 0, -0.6], [[0, 'idle', 'worried']], 'cam'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: K, meters: [], things: {}, clock: 15 + f / 30 / 120, nStoryCars: K.length, loc};
}
