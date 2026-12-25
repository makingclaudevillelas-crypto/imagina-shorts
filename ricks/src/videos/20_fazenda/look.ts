// LIGHT "A fazenda dos aplausos": dawn golden sun all along (5 a.m. farm), moonlit night for the machine left on, kitchen interior.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: ['lei', 'panela'], centre: [0, -0.5] as [number, number], pool: [0, 0, -0.3] as [number, number, number],
  lamp: [0.6, 2.7, 1.8] as [number, number, number], lampPt: [0, 2.35, 0.3] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [-2.6, 1.5, -2.4] as [number, number, number]};
/** night mood 0..1: the machine is switched on at night (maximo .. dormir) */
export const MOOD = (f: number) => { const t = f / 30; return t >= R.maximo && t < R.telhado ? 0.85 : 0; };
export const STORE_FX = false;
export const HALO = false;
