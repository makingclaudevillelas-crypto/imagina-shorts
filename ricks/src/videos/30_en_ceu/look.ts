// LIGHT "This city has no ground" (EN): bright sky; golden dawn for the cut-rope morning.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [32.0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.7, 0] as [number, number, number], lampPt: [0, 2.3, 0] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [-2.6, 1.5, -2.4] as [number, number, number]};
export const MOOD = (f: number) => { const t = f / 30; return t >= 29.0 && t < 32.0 ? 0.35 : 0; };
export const STORE_FX = false;
