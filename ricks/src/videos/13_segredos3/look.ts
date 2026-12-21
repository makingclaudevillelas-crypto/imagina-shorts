// TEMPLATE light story: [start seconds, 'day' | 'golden' | 'workshop'] and an optional practical-lit interior.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['cozinha', 'mae', 'sim', 'abriu', 'porta', 'tremeu', 'leu', 'silencio', 'vo', 'querida', 'dentadura', 'bordao'], centre: [0, -0.5] as [number, number], pool: [0, 0, -0.3] as [number, number, number],
  lamp: [0.6, 2.7, 1.8] as [number, number, number], lampPt: [0, 2.35, 0.3] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [-2.6, 1.5, -2.4] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
