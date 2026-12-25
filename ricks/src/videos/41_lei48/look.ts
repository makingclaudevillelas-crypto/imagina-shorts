// LUZ Lei 48: dia; a fila vira fim de tarde; MEIA-NOITE azul-escura (o Beto vira pedra); praça de dia; "Até que…" escuro e sem cor.
import type {Tod} from '../../engine/look/look';
import {T as wordT} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.fila, 'golden'], [R.praca, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 3, 0] as [number, number, number], lampPt: [0, 3, 0] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [0, 2, 0] as [number, number, number]};
export const MOOD = (f: number) => { const t = f / 30; return t >= R.meia && t < R.praca ? 0.85 : t >= R.ateque && t < R.virada ? 0.55 : 0; };
export const STORE_FX = false;
export const FILTER = (t: number) => t >= R.ateque && t < R.virada ? 'saturate(0.5)' : t >= R.virada && t < R.virada + 0.5 ? 'saturate(1.35) brightness(1.08)' : t >= R.meia && t < R.praca ? 'saturate(0.8) hue-rotate(-8deg)' : '';
export const LEI_T = () => wordT('lei', 'quarenta');
export const LEI2_T = () => wordT('nova', 'Idoso');
