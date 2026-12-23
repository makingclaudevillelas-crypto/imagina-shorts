// LIGHT "Everything you draw comes to life" (EN): sunny classroom + yard, bright white void.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['hook', 'domador', 'ruim', 'lucas'], centre: [0, -0.5] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 3.4, 0.5] as [number, number, number], lampPt: [0, 3.2, 0.5] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [-3.6, 2.2, -1.0] as [number, number, number]};
export const MOOD = (f: number) => 0;
export const STORE_FX = false;
