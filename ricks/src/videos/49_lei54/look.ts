// LUZ Lei 54: manhã no gancho; a lei = manhã; o silêncio = meio-dia (sol a pino); engarrafamento e o Beto dirigindo = tarde
// de lado; lombadas e a buzina quebrada = fim de tarde dourado; o alarme = NOITE (lua + postes + giroflex do alarme);
// final = manhã seguinte dourada; bordão = gancho.
import type {Tod} from '../../engine/look/look';
import {T as wordT} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const LEI_T = () => wordT('lei', 'quatro,') + 0.12;
const nightShot = (t: number) => t >= R.alarme && t < R.final;
export const NIGHT = (t: number) => (nightShot(t) ? 1 : 0);
export const MOON: [number, number, number] = [-7, 9, -6];
export const TOD: [number, Tod][] = [[0, 'day'], [R.lombada, 'golden'], [R.alarme, 'golden'], [R.final, 'golden'], [R.bordao, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, -1] as [number, number], pool: [0, 0, -1] as [number, number, number], lamp: [-2.4, 2.3, -2.3] as [number, number, number], lampPt: [-2.4, 1.7, -2.3] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [0, 2, 0] as [number, number, number]};
export const MOOD = (f: number) => (nightShot(f / 30) ? 0.85 : 0);
export const STORE_FX = false;
export const FILTER = (t: number) => {
  if (nightShot(t)) return 'saturate(1.05) brightness(0.88) contrast(1.08)';
  if (t >= R.final && t < R.bordao) return 'saturate(1.3) brightness(1.05) contrast(1.05)';
  return 'saturate(1.18)'; };
export const SUN = (t: number): {off: [number, number, number]; col?: string; i?: number; moon?: number} => {
  if (nightShot(t)) return {off: MOON, col: '#8fa8ff', i: 0.38, moon: 1};
  if (t < R.silencio || t >= R.bordao) return {off: [7, 9, 6], col: '#fff3e2'};        // manhã
  if (t < R.transito) return {off: [0.6, 15, 1.2], col: '#ffffff', i: 1.05};           // meio-dia: sol a pino
  if (t < R.lombada) return {off: [11, 4.5, 3], col: '#fff0d0'};                      // tarde, sol de lado
  if (t < R.alarme) return {off: [12, 3.2, 3], col: '#ffb46c', i: 0.95};               // fim de tarde
  return {off: [-10, 4.5, 6], col: '#ffd9a8', i: 0.95};                               // manhã seguinte
};
