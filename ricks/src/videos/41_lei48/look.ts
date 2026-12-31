// LUZ Lei 48: dia; a fila vira fim de tarde; MEIA-NOITE azul-escura (o Beto vira pedra); praça de dia; "Até que…" escuro e sem cor.
import type {Tod} from '../../engine/look/look';
import {T as wordT} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.fila, 'golden'], [R.praca, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 3, 0] as [number, number, number], lampPt: [0, 3, 0] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [0, 2, 0] as [number, number, number]};
export const MOOD = (f: number) => { const t = f / 30; return t >= R.meia && t < R.praca ? 0.85 : t >= R.ateque && t < R.virada ? 0.55 : 0; };
export const STORE_FX = false;
export const FILTER = (t: number) => XG('vgeo') ? (t >= R.ateque && t < R.virada ? 'saturate(0.45) brightness(0.72)' : 'saturate(1.08) contrast(1.05)') : t >= R.ateque && t < R.virada ? 'saturate(0.5)' : t >= R.virada && t < R.virada + 0.5 ? 'saturate(1.35) brightness(1.08)' : t >= R.meia && t < R.praca ? 'saturate(0.8) hue-rotate(-8deg)' : '';
export const LEI_T = () => wordT('lei', 'quarenta');
export const LEI2_T = () => wordT('nova', 'Idoso');
// ---- cenário real (vgeo + tec): sol, céu e luzes seguindo a história ----
import * as THREE from 'three';
import {X as XG, XV as XVG} from '../../engine/look/look';
export const NIGHT = (t: number) => (t >= R.meia && t < R.praca ? 1 : 0);
/** janelas, letreiros e lampiões: acendem no fim da tarde (fila) e brilham à meia-noite */
export const ACESA = (t: number) => (t >= R.meia && t < R.praca ? 1 : t >= R.fila && t < R.meia ? 0.3 : 0);
export const SUN = (t: number): {off: [number, number, number]; col: string; i: number} =>
  t >= R.meia && t < R.praca ? {off: [-7, 9, 3], col: '#8ea8ff', i: XVG('luar', 2.0)} : t >= R.fila && t < R.meia ? {off: [12, 6, 6], col: '#ffc58e', i: 14}
  : t >= R.praca && t < R.cida ? {off: [10, 8, 4], col: '#ffe2b8', i: 16} : t >= R.virada ? {off: [10, 6.6, 5], col: '#ffd7a2', i: 16} : {off: [9, 8, 4.6], col: '#fff0dc', i: 16};
export const CEU = (t: number) => { const s = SUN(t), n = NIGHT(t), g = t >= R.fila && t < R.meia ? 0.42 : t >= R.virada ? 0.25 : 0.05;
  return {dir: new THREE.Vector3(...s.off).normalize(), sunCol: new THREE.Color(s.col), sunI: s.i, env: n ? XVG('nenv', 3.6) : 1.9 + 0.5 * g, gold: n ? 0 : g, night: n, cloud: 0.5, t, ext: 15, vol: XVG('vol', 1) * (n ? 1.0 : t >= R.fila && t < R.meia ? 1.0 : t >= R.praca && t < R.cida ? 0.95 : 0.75)}; };
