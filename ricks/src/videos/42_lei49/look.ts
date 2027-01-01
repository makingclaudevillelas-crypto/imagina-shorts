// LUZ Lei 49: dia; a cidade falida fica sem cor; a Cida rica brilha dourada; "Até que…" escuro.
import type {Tod} from '../../engine/look/look';
import {T as wordT} from '../../engine/core/clock';
import {SHOT_START} from './timeline';
const R = Object.fromEntries(Object.entries(SHOT_START).map(([k, v]) => [k, v / 30])) as Record<string, number>;   // luz troca no MESMO quadro do corte (sem 1 quadro com a luz errada)
export const TOD: [number, Tod][] = [[0, 'day'], [R.cida, 'golden'], [R.ninguem, 'day'], [R.vo, 'golden'], [R.prefeito, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 3, 0] as [number, number, number], lampPt: [0, 3, 0] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [0, 2, 0] as [number, number, number]};
export const MOOD = (f: number) => { const t = f / 30; return t >= R.ateque && t < R.virada ? 0.55 : t >= R.falida && t < R.cida ? 0.3 : 0; };
export const STORE_FX = false;
export const FILTER = (t: number) => XG('vgeo') ? (t >= R.ateque && t < R.virada ? 'saturate(0.45) brightness(0.74)' : t >= R.falida && t < R.cida ? 'saturate(0.5) brightness(0.96)' : 'saturate(1.08) contrast(1.05)') : t >= R.ateque && t < R.virada ? 'saturate(0.5)' : t >= R.falida && t < R.cida ? 'saturate(0.45)' : t >= R.virada && t < R.virada + 0.5 ? 'saturate(1.35) brightness(1.08)' : '';
export const LEI_T = () => wordT('lei', 'quarenta');

// ---- cenário real (vgeo + tec): manhã -> meio do dia nublado (falida) -> fim de tarde dourado (Cida) -> dia -> fim de tarde (vó) ----
import * as THREE from 'three';
import {X as XG, XV as XVG} from '../../engine/look/look';
const MAN = (t: number) => !!R.mansao && t >= R.mansao && t < R.audio;
const OURO = (t: number) => (t >= R.cida && t < R.ninguem && !MAN(t)) || (t >= R.vo && t < R.prefeito), FALI = (t: number) => t >= R.falida && t < R.cida;
export const ACESA = (t: number) => (OURO(t) ? 0.35 : 0);
export const SUN = (t: number): {off: [number, number, number]; col: string; i: number} => MAN(t) ? {off: [8, 8.5, 9], col: '#ffdcaa', i: 16} : OURO(t) ? {off: [11, 6.4, 6.5], col: '#ffc890', i: 14} : FALI(t) ? {off: [6, 9, 6], col: '#e6ebf2', i: 8} : t >= R.ninguem ? {off: [10, 7.4, 5], col: '#ffe4bc', i: 15} : {off: [9, 8, 4.6], col: '#fff0dc', i: 16};
export const CEU = (t: number) => { const s = SUN(t), g = OURO(t) ? 0.4 : t >= R.ninguem ? 0.15 : 0.05; return {dir: new THREE.Vector3(...s.off).normalize(), sunCol: new THREE.Color(s.col), sunI: s.i, env: MAN(t) ? 1.0 : 1.9 + 0.5 * g, haze: MAN(t) ? 0.0003 : undefined, gold: g, night: 0, cloud: FALI(t) ? 0.95 : MAN(t) ? 0.25 : 0.5, t, ext: MAN(t) ? 27 : 15, vol: XVG('vol', 1) * (MAN(t) ? 0.04 : OURO(t) ? 0.95 : FALI(t) ? 0.35 : 0.75)}; };
