// LIGHT "Everyone is made of glass" (EN): bright downtown day, golden for the ending.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [36.6, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.7, 0] as [number, number, number], lampPt: [0, 2.3, 0] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [-2.6, 1.5, -2.4] as [number, number, number]};
export const MOOD = (f: number) => 0;
export const STORE_FX = false;
