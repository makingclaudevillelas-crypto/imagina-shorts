// LUZ Lei 51: dia; a esquina da Cida em fim de tarde dourado; "Até que…" escuro; o prefeito no ponto errado ao entardecer.
import type {Tod} from '../../engine/look/look';
import {T as wordT} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.cida, 'golden'], [R.virada, 'day'], [R.prefeito, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 3, 0] as [number, number, number], lampPt: [0, 3, 0] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [0, 2, 0] as [number, number, number]};
export const MOOD = (f: number) => { const t = f / 30; return t >= R.ateque && t < R.virada ? 0.55 : t >= R.prefeito && t < R.bordao ? 0.25 : 0; };
export const STORE_FX = false;
export const FILTER = (t: number) => t >= R.ateque && t < R.virada ? 'saturate(0.5)' : t >= R.virada && t < R.virada + 0.5 ? 'saturate(1.35) brightness(1.08)' : '';
export const LEI_T = () => wordT('lei', 'cinquenta');
