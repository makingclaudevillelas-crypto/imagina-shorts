// TEMPLATE light story: [start seconds, 'day' | 'golden' | 'workshop'] and an optional practical-lit interior.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['paga', 'chiclete', 'bici', 'celular', 'caixa', 'dono', 'duda', 'pequenos', 'naodeu', 'fundo', 'arregalou', 'sumiu', 'fim'], centre: [-0.5, 1.0] as [number, number], pool: [-1.2, 0, 1.4] as [number, number, number],
  lamp: [-0.8, 3.4, 2.6] as [number, number, number], lampPt: [-1.6, 2.6, 1.6] as [number, number, number], cool: [0, 2.6, 3.6] as [number, number, number], warm: [2.0, 2.8, -2.0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
