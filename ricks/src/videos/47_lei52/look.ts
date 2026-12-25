// LUZ Lei 52: dia colorido no gancho; a cidade dorme = céu dourado -> noite azul (padaria, ônibus, Cida dormindo);
// a Cida ACORDA = dia de novo; a insônia do Beto = noite fria; o centavo = dia cinza; Faísca dormindo = sala com abajur quente;
// a virada (a lei não dizia que tinha que ser gente) = flash; rico = dia saturado e dourado.
import type {Tod} from '../../engine/look/look';
import {T as wordT} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const LEI_T = () => wordT('lei', 'dois,') + 0.15;
const SLEEP0 = () => wordT('lei', 'dormir.'), WAKE = () => wordT('cida', 'acordou') - 0.1;
export const TOD: [number, Tod][] = [[0, 'day'], [R.lei + 2.6, 'golden'], [R.padaria, 'golden'], [R.centavo, 'day'], [R.final, 'golden'], [R.bordao, 'day']];
export const INTERIOR = {shots: ['faisca'], centre: [0, -1] as [number, number], pool: [0, 0, -1] as [number, number, number], lamp: [-2.4, 2.3, -2.3] as [number, number, number], lampPt: [-2.4, 1.7, -2.3] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [0, 2, 0] as [number, number, number]};
export const MOOD = (f: number) => { const t = f / 30;
  if (t >= SLEEP0() && t < WAKE()) return Math.min(0.85, (t - SLEEP0()) / 1.2 * 0.85);
  if (t >= R.insonia && t < R.centavo) return 0.85;
  if (t >= R.faisca && t < R.gente) return 0.35;
  return 0; };
export const STORE_FX = false;
export const FILTER = (t: number) => {
  if (t >= SLEEP0() && t < WAKE()) return 'saturate(0.95) brightness(0.88) contrast(1.08)';
  if (t >= R.insonia && t < R.centavo) return 'saturate(0.9) brightness(0.86) contrast(1.1)';
  if (t >= R.centavo && t < R.faisca) return 'saturate(0.55) brightness(0.97)';
  if (t >= R.rico && t < R.bordao) return 'saturate(1.35) brightness(1.06) contrast(1.05)';
  return 'saturate(1.18)'; };
// LUZ v3 (pedido do dono 25/12): o sol segue a hora da história. Manhã = sol de lado alto; pôr do sol = baixo e laranja,
// sombra comprida; noite = lua azul vindo de trás/esquerda (contraluz) + postes acesos; "fim do mês" ao meio-dia = sol a pino,
// quase sem sombra; tarde = sol de lado (um lado do rosto iluminado, sombra pro outro).
export const NIGHT = (t: number) => { const a = wordT('lei', 'dormir.') + 0.4, b = WAKE();
  if (t >= a && t < b) return Math.min(1, (t - a) / 0.9); if (t >= R.insonia && t < R.centavo) return 1; return 0; };
export const MOON: [number, number, number] = [-7, 9, -6];
const lerp3 = (p: number[], q: number[], k: number) => p.map((v, i) => v + (q[i] - v) * k) as [number, number, number];
export const SUN = (t: number): {off: [number, number, number]; col?: string; i?: number; moon?: number} => {
  const n = NIGHT(t);
  if (n > 0) { const dusk = {off: [13, 2.6, -3] as [number, number, number], col: '#ff9a50'}; return n >= 1 ? {off: MOON, col: '#8fa8ff', i: 0.38, moon: 1} : {off: lerp3(dusk.off, MOON, n), col: n < 0.5 ? dusk.col : '#8fa8ff', i: 1 - 0.62 * n, moon: n}; }
  if (t < R.lei) return {off: [7, 9, 6], col: '#fff3e2'};                                   // manhã
  if (t < R.padaria) { const k = Math.min(1, (t - R.lei) / 4); return {off: lerp3([9, 6, 4], [13, 2.6, -3], k), col: k > 0.5 ? '#ff9a50' : '#ffd8a0', i: 1 - 0.25 * k}; }   // a tarde cai até o pôr do sol
  if (t >= WAKE() && t < R.insonia) return {off: [-10, 4.5, 6], col: '#ffd9a8', i: 0.95};   // a Cida acorda: manhã baixa do outro lado
  if (t >= R.centavo && t < R.faisca) return {off: [0.6, 15, 1.2], col: '#ffffff', i: 1.05}; // fim do mês, meio-dia: sol a pino
  if (t >= R.gente && t < R.final) return {off: [11, 4.5, 1.8], col: '#fff0d0'};            // tarde: sol de lado
  if (t >= R.final && t < R.bordao) return {off: [12, 3.2, 2.5], col: '#ffb46c', i: 0.95};  // fim de tarde dourado
  return {off: [7, 9, 6], col: '#fff3e2'};
};
