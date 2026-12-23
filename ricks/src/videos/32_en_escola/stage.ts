// STAGE "Everything you draw comes to life" (EN): classroom at the origin (escola kit), the yard at x 40, the blank white world.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {DESKS} from '../../engine/kits/escola/escola';
export {TOTAL, shotAt};
export type Loc = 'sala' | 'patio' | 'branco';
const LOC: Record<string, Loc> = {sinal: 'patio', borracha: 'patio', yousee: 'patio', apaga: 'patio', branco: 'branco', nova: 'branco', prova: 'branco', bordao: 'branco'};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
const seat = (i: number): V3 => [DESKS[i][0], 0.02, DESKS[i][2] + 0.55];
export const Y = (x: number, z: number): V3 => [40 + x, 0, z];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [], loc: Loc = LOC[s.name] ?? 'sala';
  const who = (w: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: w, p, ...seq(lf, list), gaze, ...o});
  const kidsAtDesks = (ex: Expr, act: ActName = 'idle', gz: PersonP['gaze'] = [0, 1.8, -2.9]) => { who('girl', seat(6), [[0, act, ex]], gz, {sit: true}); who('pedro', seat(8), [[0, act, ex]], gz, {sit: true, seed: 2}); who('kid', seat(4), [[0, act, ex]], gz, {sit: true, seed: 3}); };
  switch (s.name) {
    case 'hook': kidsAtDesks('grin'); who('boy2', seat(7), [[0, 'think', 'neutral'], [100, 'cheer', 'shock']], [0, 0.8, 0.6], {sit: true}); who('teacher', [-2.6, 0, -1.4], [[0, 'present', 'smug']], 'cam'); break;
    case 'domador': who('rancher', [-0.55, 0, 3.4], [[0, 'point', 'rage']], [0.55, 0.9, 2.9]); kidsAtDesks('shock', 'idle', [0.55, 0.9, 2.9]); break;
    case 'ruim': who('girl', [1.0, 0, 4.6], [[0, 'point', 'laugh']], [0, 0.4, 4.3]); who('teacher', [-1.2, 0, 3.9], [[0, 'idle', 'shock'], [60, 'shrug', 'worried']], [0, 0.4, 4.3]); break;
    case 'lucas': who('boy2', seat(7), [[0, 'think', 'worried'], [110, 'think', 'neutral'], [150, 'proud', 'grin']], t < 18.0 ? [0, 0.8, 0.6] : 'cam', {sit: true}); who('girl', seat(6), [[0, 'idle', 'smug']], [0, 1.0, 2.95], {sit: true}); break;
    case 'sinal': who('boy2', Y(-1.2, 3.2), [[0, 'idle', 'shock'], [40, 'shrug', 'worried']], [40, 3.2, -2]); who('girl', Y(0.6, 3.6), [[0, 'cheer', 'laugh']], [40, 3.2, -2]); who('pedro', Y(1.8, 3.0), [[0, 'point', 'laugh']], [40, 3.2, -2]); break;
    case 'borracha': who('boy2', Y(-1.2, 3.2), [[0, 'think', 'smug'], [40, 'proud', 'grin'], [75, 'idle', 'shock']], [38.4, 1.6, 0.6]); break;
    case 'yousee': who('boy2', Y(-1.2, 3.2), [[0, 'shrug', 'worried']], 'cam'); break;
    case 'apaga': (['boy2', 'girl', 'pedro', 'kid'] as Who[]).forEach((w, i) => who(w, Y(-1.8 + i * 1.1, 4.6), [[0, 'idle', 'shock'], [30 + i * 8, 'cheer', i % 2 ? 'cry' : 'shock']], [40, 1.5, -6], {seed: i})); break;
    case 'branco': (['boy2', 'girl', 'pedro', 'kid'] as Who[]).forEach((w, i) => who(w, [-1.5 + i * 1.0, 0.0, 0.4 + (i % 2) * 0.3], [[0, 'slump', i % 2 ? 'sad' : 'worried']], [0, 0.1, 1.0], {sit: true, seed: i})); who('teacher', [1.8, 0, -0.3], [[0, 'tired', 'cry']], 'cam'); break;
    case 'nova': (['boy2', 'girl', 'pedro', 'kid'] as Who[]).forEach((w, i) => who(w, [-1.5 + i * 1.0, 0, 1.6], [[0, 'cheer', i % 2 ? 'laugh' : 'grin']], [0, 2, -6], {seed: i})); break;
    case 'prova': (['boy2', 'girl', 'pedro', 'kid'] as Who[]).forEach((w, i) => who(w, [-1.5 + i * 1.0, 0, 1.6], [[0, 'cheer', 'laugh']], 'cam', {seed: i})); who('teacher', [2.4, 0, 1.0], [[0, 'think', 'shock']], [0, 2, -6]); break;
    case 'bordao': who('boy2', [-0.4, 0, 1.6], [[0, 'wink', 'wink']], 'cam'); who('girl', [0.6, 0, 1.6], [[0, 'cheer', 'laugh']], 'cam'); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, loc};
}
