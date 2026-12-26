// LUZ Lei 53: a virada é NOITE (lua azul por trás + postes acesos + fogos); dia 1 = manhã; dia 2 = manhã baixa;
// dia 3 = almoço, sol a pino; o Beto ri = tarde de lado; flashback da virada = noite; o contrato chega = fim de tarde;
// o ano em pânico = o sol gira rápido (o ano passando); a Cida lê a letra miúda = dourado.
import type {Tod} from '../../engine/look/look';
import {T as wordT} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const LEI_T = () => wordT('lei', 'três') + 0.12;
const nightShot = (t: number) => t < R.academia || (t >= R.virada && t < R.contrato) || t >= R.bordao;
export const NIGHT = (t: number) => nightShot(t) ? 1 : 0;
export const MOON: [number, number, number] = [-7, 9, -6];
export const TOD: [number, Tod][] = [[0, 'golden'], [R.academia, 'day'], [R.virada, 'golden'], [R.contrato, 'day'], [R.cida, 'golden'], [R.bordao, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, -1] as [number, number], pool: [0, 0, -1] as [number, number, number], lamp: [-2.4, 2.3, -2.3] as [number, number, number], lampPt: [-2.4, 1.7, -2.3] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [0, 2, 0] as [number, number, number]};
export const MOOD = (f: number) => (nightShot(f / 30) ? 0.85 : 0);
export const STORE_FX = false;
export const FILTER = (t: number) => {
  if (nightShot(t)) return 'saturate(1.05) brightness(0.88) contrast(1.08)';
  if (t >= R.neide && t < R.betori) return 'saturate(1.1) brightness(1.04)';
  if (t >= R.panico && t < R.cida) return 'saturate(0.8) contrast(1.06)';
  if (t >= R.cida && t < R.bordao) return 'saturate(1.3) brightness(1.05) contrast(1.05)';
  return 'saturate(1.18)'; };
const lerp3 = (p: number[], q: number[], k: number) => p.map((v, i) => v + (q[i] - v) * k) as [number, number, number];
export const SUN = (t: number): {off: [number, number, number]; col?: string; i?: number; moon?: number} => {
  if (nightShot(t)) return {off: MOON, col: '#8fa8ff', i: 0.38, moon: 1};
  if (t < R.escada) return {off: [7, 9, 6], col: '#fff3e2'};                       // manhã do dia 1
  if (t < R.neide) return {off: [-9, 5, 6], col: '#ffe2bc', i: 0.95};              // manhã baixa do dia 2
  if (t < R.betori) return {off: [0.6, 15, 1.2], col: '#ffffff', i: 1.05};         // almoço: sol a pino
  if (t < R.virada) return {off: [11, 4.5, 1.8], col: '#fff0d0'};                  // tarde
  if (t < R.panico) return {off: [12, 3.2, 2.5], col: '#ffb46c', i: 0.95};         // fim de tarde
  if (t < R.cida) { const k = (t - R.panico) / (R.cida - R.panico); const a = Math.PI * (0.15 + 0.7 * ((k * 3) % 1));   // o ano passando: o sol cruza o céu 3 vezes
    return {off: [12 * Math.cos(a), 2.5 + 11 * Math.sin(a), 3], col: '#ffe0b0'}; }
  return {off: lerp3([12, 3.2, 2.5], [12, 3.2, 2.5], 0), col: '#ffb46c', i: 0.95};  // letra miúda: dourado
};
