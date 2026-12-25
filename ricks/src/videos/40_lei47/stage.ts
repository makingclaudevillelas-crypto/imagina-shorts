// STAGE Lei 47 "a senha da fila decide sua idade": tudo na rua de Sefossópolis (town kit, calçada z 4.3-8.3).
// Fila do BANCO (x 4.5-9), fila da PADARIA (x -8..-5), ponto do ÔNIBUS 047 (x 12-15).
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL as R} from './timeline';
export {TOTAL, shotAt};
export type Loc = 'rua';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const Q = (i: number, x0 = 8.4): V3 => [x0 - i * 0.78, 0, 5.5 + (i % 2) * 0.18];
export const PAINEL: V3 = [7.4, 2.75, 4.3], PONTO: V3 = [13.2, 0, 7.6];
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [];
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  const fila = (n: number, x0 = 8.4, skip = 0, acts: ActName[] = ['idle', 'tired', 'idle', 'lookSide'], ex: Expr[] = ['neutral', 'tired', 'sad', 'neutral']) => {
    const cast: Who[] = ['man', 'woman', 'shopper', 'shopper2', 'rancher', 'youngwoman', 'magee', 'teacher'];
    for (let i = skip; i < n; i++) who(cast[i % cast.length], Q(i, x0), [[0, acts[i % acts.length], ex[i % ex.length]]], [x0 + 1.2, 1.6, 4.6], {seed: i, dir: -1}); };
  switch (s.name) {
    case 'hook': { const tw = w('hook', 'idade');
      if (t < tw) who('youngwoman', Q(0), [[0, 'present', 'grin']], 'cam'); else who('girl', Q(0), [[0, 'cheer', 'laugh']], 'cam');
      who('beto', Q(1), [[0, 'idle', 'surprised']], Q(0)); fila(5, 8.4, 2); break; }
    case 'senha': who('beto', Q(0), [[0, 'present', 'grin']], [7.4, 2.4, 4.4]); fila(4, 8.4, 1); break;
    case 'lei': who('prefeito', [1.6, 0, 5.4], [[0, 'present', 'proud'], [50, 'proud', 'smug']], 'cam'); break;
    case 'beto': { const td = w('beto', 'dezoito.'); who('beto', Q(0), t < td ? [[0, 'tired', 'tired']] : [[0, 'cheer', 'laugh']], t < td ? 'cam' : [7.4, 2.4, 4.4]); break; }
    case 'cida': { const tn = w('cida', 'noventa.'), ts = w('cida', 'com'), walkK = Math.min(1, (t - R.cida) / (ts - R.cida + 1.6));
      const x = 2.6 + walkK * 5.8; who('cida', [x, 0, 5.6], walkK < 1 ? [[0, 'walk', 'smug']] : t < tn ? [[0, 'idle', 'smug']] : [[0, 'wink', 'wink']], walkK < 1 ? [x + 2, 1.5, 5.6] : 'cam', {dir: 1});
      fila(6, 6.4, 0, ['idle', 'lookSide'], ['neutral', 'surprised']); break; }
    case 'espera': { const tj = w('espera', 'passou') - 0.12, tb = w('espera', 'banco,'), tp = w('espera', 'padaria,') - 0.12, to = w('espera', 'ônibus.') - 0.12;
      if (t < tj) who('beto', [6.2, 0, 6.2], [[0, 'flex', 'smug']], 'cam');
      else if (t < tp) { who('beto', Q(5), [[0, 'tired', 'tired']], 'cam', {sweat: t > tb}); fila(5); }
      else if (t < to) { who('beto', Q(4, -5.0), [[0, 'tired', 'sad']], 'cam', {sweat: true}); fila(4, -5.0); }
      else { who('beto', [PONTO[0] - 2.6, 0, 6.6], [[0, 'tired', 'cry']], 'cam', {sweat: true}); fila(3, PONTO[0] - 0.1, 0, ['tired', 'idle'], ['tired', 'sad']); } break; }
    case 'ateque': who('beto', [PONTO[0] - 2.6, 0, 6.6], [[0, 'tired', 'shock']], 'cam'); fila(3, PONTO[0] - 0.1, 0, ['tired', 'idle'], ['tired', 'sad']); break;
    case 'virada': { const x = 7.2 + Math.min(1, lf / 30 / 1.6) * 5.2; who('cida', [x, 0, 7.0], x < 12.3 ? [[0, 'walk', 'smug']] : [[0, 'wink', 'wink']], x < 12.3 ? [x + 2, 1.5, 7] : 'cam', {dir: 1});
      who('beto', [PONTO[0] - 2.6, 0, 6.2], [[0, 'idle', 'shock']], [x, 1.4, 7.0]); fila(3, PONTO[0] - 0.1, 0, ['idle'], ['shock']); break; }
    case 'pref': { const tg = w('pref', 'graça.'); who('cida', [PONTO[0] + 0.6, 0, 7.4], t < tg ? [[0, 'present', 'smug']] : [[0, 'cheer', 'laugh']], 'cam');
      who('beto', [PONTO[0] - 1.1, 0, 6.9], [[0, 'slump', 'cry']], [PONTO[0] + 0.6, 1.4, 7.4]); break; }
    case 'bebe': who('prefeitoBebe', [0.85, 0.58, 5.9], [[0, 'cheer', 'cry']], 'cam'); who('beto', [-0.4, 0, 5.4], [[0, 'idle', 'shock']], [0.9, 1.0, 5.9]); break;
    case 'bordao': who('beto', Q(1), [[0, 'wink', 'wink']], 'cam'); who('girl', Q(0), [[0, 'cheer', 'laugh']], 'cam'); fila(5, 8.4, 2); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, loc: 'rua'};
}
