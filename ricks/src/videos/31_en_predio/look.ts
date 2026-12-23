// LIGHT "Every floor makes you one year older" (EN): tower exterior by day; warm stairwell; cold garage; living room.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['pizza', 'festa', 'pedro', 'yousee', 'sobe', 'doce', 'sessenta', 'desce', 'bebe', 'papinha', 'bordao'], centre: [0, -0.5] as [number, number], pool: [0, 0, -0.3] as [number, number, number],
  lamp: [-0.4, 3.0, -1.0] as [number, number, number], lampPt: [-0.4, 2.8, -0.6] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [-2.6, 1.5, -2.4] as [number, number, number]};
export const MOOD = (f: number) => { const t = f / 30; return t >= 34.9 && t < 37.6 ? 0.45 : 0; };
export const STORE_FX = false;
