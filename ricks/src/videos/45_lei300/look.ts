// LUZ Especial 300: começo vazio e sem cor (1 morador) -> EXPLOSÃO de cor dourada no "trezentos"; dia colorido; "Até que…" escuro;
// festa final em luz dourada e saturação alta (felicidade).
import type {Tod} from '../../engine/look/look';
import {T as wordT} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.inscrito, 'golden'], [R.metas, 'day'], [R.bordao, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 3, 0] as [number, number, number], lampPt: [0, 3, 0] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [0, 2, 0] as [number, number, number]};
const T300 = () => wordT('hook', 'trezentos.');
export const MOOD = (f: number) => { const t = f / 30; return t >= R.ateque && t < R.virada ? 0.55 : t < T300() - 0.05 ? 0.3 : 0; };
export const STORE_FX = false;
export const FILTER = (t: number) => t < T300() - 0.05 ? 'saturate(0.45)' : t >= R.ateque && t < R.virada ? 'saturate(0.5)' : (t >= R.inscrito && t < R.metas) || (t >= T300() - 0.05 && t < R.lei) ? 'saturate(1.35) brightness(1.06)' : 'saturate(1.15)';
export const LEI_T = () => wordT('lei', 'trezentos,');
