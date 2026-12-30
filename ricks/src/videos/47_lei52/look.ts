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
  if (XG('vgeo')) return t >= R.centavo && t < R.faisca ? 'saturate(0.72) contrast(1.04)' : t >= R.bordao ? 'saturate(0.92) contrast(1.03)' : 'saturate(1.06) contrast(1.04)';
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
  if (XG('vgeo')) return SUNV(t, n);
  if (n > 0) { const dusk = {off: [13, 2.6, -3] as [number, number, number], col: '#ff9a50'}; return n >= 1 ? {off: MOON, col: '#8fa8ff', i: 0.38, moon: 1} : {off: lerp3(dusk.off, MOON, n), col: n < 0.5 ? dusk.col : '#8fa8ff', i: 1 - 0.62 * n, moon: n}; }
  if (t < R.lei) return {off: [7, 9, 6], col: '#fff3e2'};                                   // manhã
  if (t < R.padaria) { const k = Math.min(1, (t - R.lei) / 4); return {off: lerp3([9, 6, 4], [13, 2.6, -3], k), col: k > 0.5 ? '#ff9a50' : '#ffd8a0', i: 1 - 0.25 * k}; }   // a tarde cai até o pôr do sol
  if (t >= WAKE() && t < R.insonia) return {off: [-10, 4.5, 6], col: '#ffd9a8', i: 0.95};   // a Cida acorda: manhã baixa do outro lado
  if (t >= R.centavo && t < R.faisca) return {off: [0.6, 15, 1.2], col: '#ffffff', i: 1.05}; // fim do mês, meio-dia: sol a pino
  if (t >= R.gente && t < R.final) return {off: [11, 4.5, 1.8], col: '#fff0d0'};            // tarde: sol de lado
  if (t >= R.final && t < R.bordao) return {off: [12, 3.2, 2.5], col: '#ffb46c', i: 0.95};  // fim de tarde dourado
  return {off: [7, 9, 6], col: '#fff3e2'};
};
// ---- VGEO: céu, sol e IBL reais seguindo a mesma hora da história ----
import * as THREE from 'three';
import {X as XG, XV as XVG} from '../../engine/look/look';
const sst = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** sol do fundo real: precisa passar por cima das casas da frente (z = 21,6, 7 m) para bater na calçada e na fachada */
const SUNV = (t: number, n: number): {off: [number, number, number]; col?: string; i?: number; moon?: number} => { const dusk = [13, 4.6, 5.2], moon = [-7, 9, 3];
  if (n > 0) return n >= 1 ? {off: moon as any, col: '#9fb4ff', i: 1, moon: 1} : {off: lerp3(dusk, moon, n), col: n < 0.5 ? '#ff9a50' : '#9fb4ff', i: 1, moon: n};
  if (t < R.lei) return {off: [7, 9, 6], col: '#fff0dc'};
  if (t < R.padaria) { const k = Math.min(1, (t - R.lei) / 4); return {off: lerp3([9, 6.4, 6], dusk, k), col: '#' + new THREE.Color('#ffdcae').lerp(new THREE.Color('#ff9a50'), k).getHexString(), i: 1}; }
  if (t >= WAKE() && t < R.insonia) return {off: [-10, 5.5, 6.5], col: '#ffd9a8'};
  if (t >= R.centavo && t < R.faisca) return {off: [-6.5, 9.5, 6.5], col: '#fffaf2'};
  if (t >= R.faisca && t < R.gente) return {off: [-4, 5, 5], col: '#ffc58a'};
  if (t >= R.gente && t < R.final) return {off: [10, 6, 5], col: '#ffefd2'};
  if (t >= R.final && t < R.bordao) return {off: [12, 5, 5.5], col: '#ffb870'};
  return {off: [7, 9, 6], col: '#fff0dc'}; };
/** ABERTURA ALT ZOOM: em 1,0 s a câmera sobe como grua até a cidade inteira no pôr do sol e volta em 2,65 s */
export const ALT = (t: number) => { const u = sst(1.0, 1.75, t), d = sst(2.05, 2.65, t), k = XG('vgeo') ? u * (1 - d) : 0; return {k, h: Math.pow(k, 0.55), g: Math.pow(k, 1.9), p: [175, 150, 150] as const, l: [-70, 55, -70] as const, fov: 52}; };
export const CEU = (t: number) => { const s = SUN(t), n = NIGHT(t), a = ALT(t).k, casa = t >= R.faisca && t < R.gente, dir = new THREE.Vector3(...s.off).normalize(), cinza = t >= R.centavo && t < R.faisca, col = new THREE.Color(s.col ?? '#fff0dc'); let gold = cinza ? 0 : 1 - sst(0.3, 0.62, dir.y);
  if (a > 0) { dir.lerp(new THREE.Vector3(0.66, 0.42, -0.10).normalize(), a).normalize(); col.lerp(new THREE.Color('#ffbf8a'), a); gold += (1 - gold) * a; }
  return {dir, ceuDir: a > 0 ? new THREE.Vector3(-0.66, 0.05, -0.62).normalize() : undefined, sunCol: col, sunI: casa ? 1.2 : n >= 1 ? XVG('luar', 3.2) : (cinza ? 17 : t >= R.bordao ? 12 : 16 - 2 * gold) * (1 - 0.8 * n), env: casa ? 1 : (cinza ? 2.0 : 1.9 + 0.7 * gold) * (1 - n) + XVG('nenv', 11) * n, gold: gold * (1 - n), night: n, cloud: cinza ? 0.3 : 0.5, t, ext: 15 + 245 * Math.pow(a, 1.5)}; };
