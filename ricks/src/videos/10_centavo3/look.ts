// TEMPLATE light story: [start seconds, 'day' | 'golden' | 'workshop'] and an optional practical-lit interior.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: ['esgoto', 'divida', 'busca', 'cachorro', 'mergulho', 'vidente', 'achei', 'grade', 'beijo', 'gaveta', 'avo', 'bordao'], centre: [1.5, 0] as [number, number], pool: [1.5, 0, 0.6] as [number, number, number],
  lamp: [1.5, 2.9, 2.2] as [number, number, number], lampPt: [1.0, 2.4, 0.8] as [number, number, number], cool: [0, 30, 60] as [number, number, number], warm: [-2.6, 1.5, -2.2] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
