// LUZ Lei 67: dia colorido; MEME do 67 = contraste e saturação estourados por ~1 s; sala quente; "Até que…" escuro; meia-noite azul;
// o dragãozinho nasce numa luz dourada.
import type {Tod} from '../../engine/look/look';
import {T as wordT} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const MEME = () => [wordT('lei', 'sessenta') - 0.05, wordT('lei', 'sete:') + 0.45];
export const LEI_T = () => wordT('lei', 'sete:') + 0.5;
export const TOD: [number, Tod][] = [[0, 'day'], [R.virada, 'golden'], [R.bordao, 'day']];
export const INTERIOR = {shots: ['pista'], centre: [0, -1] as [number, number], pool: [0, 0, -1] as [number, number, number], lamp: [-2.4, 2.3, -2.3] as [number, number, number], lampPt: [-2.4, 1.7, -2.3] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [0, 2, 0] as [number, number, number]};
export const MOOD = (f: number) => { const t = f / 30; return t >= R.ateque && t < R.virada ? 0.55 : t >= R.virada && t < wordT('virada', 'O') ? 0.6 : 0; };
export const STORE_FX = false;
export const FILTER = (t: number) => { const [m0, m1] = MEME(); if (t >= m0 && t < m1) return `contrast(${2.1 + 0.4 * Math.sin(t * 50)}) saturate(2.6) brightness(1.1)`; return t >= R.ateque && t < R.virada ? 'saturate(0.5)' : t >= R.dragao && t < R.bordao ? 'saturate(1.3) brightness(1.05)' : 'saturate(1.15)'; };
