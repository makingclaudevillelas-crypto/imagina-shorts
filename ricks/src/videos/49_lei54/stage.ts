// STAGE Lei 54 "quem buzina paga o IPVA de todo mundo": a rua de Sefossópolis (pista z ~10.2, calçada/praça z ~6).
// O Beto num carrinho aberto (fusquinha conversível, prop) com a buzina que dispara sozinha; a cidade em silêncio;
// engarrafamento + semáforo; lombadas; a buzina cai; à noite o alarme do carro dourado do prefeito toca a noite inteira.
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL as R} from './timeline';
export {TOTAL, shotAt};
export type Loc = 'rua' | 'casa';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc; beto?: {x: number; y: number; on: boolean}};
export const LANE = 10.2, LANE2 = 13.4, BUMP1 = -0.6, BUMP2 = 1.6;
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const fr = (shot: string, word: string, n = 1) => Math.max(0, (w(shot, word, n) - R[shot]) * 30);
const sm = (x: number) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };
/** onde está o carrinho do Beto (x) e o pulo da lombada (y) */
export function betoCar(t: number, shot: string): {x: number; y: number} {
  if (shot === 'dirigia') { const k = (t - R.dirigia) / (R.riu - R.dirigia); return {x: -1.2 + 2.0 * k, y: 0.05 * Math.abs(Math.sin(t * 9))}; }
  if (shot === 'riu') { const k = (t - R.riu) / (R.lombada - R.riu); return {x: -1.6 + 2.4 * k, y: 0.03 * Math.abs(Math.sin(t * 8))}; }
  if (shot === 'lombada') { const x = -2.6 + 5.2 * sm((t - R.lombada) / (R.quebrou - R.lombada) * 1.05); const b = (bx: number) => Math.max(0, 1 - Math.abs(x - bx) / 0.7);
    return {x, y: 0.32 * Math.sin(Math.PI * b(BUMP1)) * (b(BUMP1) > 0 ? 1 : 0) + 0.32 * Math.sin(Math.PI * b(BUMP2)) * (b(BUMP2) > 0 ? 1 : 0)}; }
  return {x: 0, y: 0};
}
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [], cars: CarP[] = []; const loc: Loc = 'rua';
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  let beto: Stage['beto'] = {x: 0, y: 0, on: false};
  const inCar = (list: [number, ActName, Expr?][], o: Partial<PersonP> = {}) => { const c = betoCar(t, s.name); beto = {...c, on: true}; who('beto', [c.x - 0.15, 0.3 + c.y, LANE - 0.05], list, 'cam', {sit: true, inCar: true, ...o}); };
  const traffic = (xs: number[], z = LANE, cols = ['#E63946', '#2a6fdb', '#2BB673', '#f0a030']) => xs.forEach((x, i) => cars.push({p: [x, 0, z], ry: 0, col: cols[i % cols.length], driver: '#556'}));
  switch (s.name) {
    case 'hook': inCar([[0, 'idle', 'shock'], [fr('hook', 'IPVA'), 'slump', 'cry']], {sweat: true}); traffic([-6.2, 6.0]); break;
    case 'perigo': inCar([[0, 'idle', 'worried'], [fr('perigo', 'dispara'), 'idle', 'shock']], {sweat: true}); break;
    case 'lei': who('prefeito', [-0.25, 0, 6.15], [[0, 'present', 'proud'], [fr('lei', 'carimbou'), 'flex', 'smug']], 'cam'); who('man', [1.4, 0, 5.4], [[0, 'idle', 'surprised']], [-0.25, 1.2, 6.15]); break;
    case 'silencio': who('woman', [-0.7, 0, 7.1], [[0, 'cross', 'worried']], 'cam'); who('man', [0.65, 0, 7.3], [[0, 'idle', 'surprised'], [fr('silencio', 'Ninguém'), 'cross', 'smirk']], 'cam');
      who('juju', [1.6, 0, 6.6], [[0, 'idle', 'worried']], 'cam'); break;
    case 'transito': traffic([-9.4, -4.8, -0.2, 4.4], LANE); traffic([-7, -2.3, 2.4, 7], LANE2, ['#9a6ad6', '#E63946', '#2a6fdb', '#f0a030']); break;
    case 'dirigia': inCar([[0, 'think', 'worried']], {sweat: true}); break;
    case 'riu': inCar([[0, 'think', 'worried']], {sweat: true}); who('prefeito', [1.0, 0, 7.55], [[0, 'idle', 'smug'], [fr('riu', 'riu:'), 'point', 'laugh']], [0, 1.0, LANE]); break;
    case 'lombada': inCar([[0, 'think', 'closed'], [fr('lombada', 'nada.'), 'idle', 'surprised'], [fr('lombada', 'segunda…'), 'think', 'closed'], [fr('lombada', 'nada.', 2), 'idle', 'surprised']]); break;
    case 'quebrou': inCar([[0, 'idle', 'surprised'], [fr('quebrou', 'quebrado'), 'eureka', 'surprised'], [fr('quebrou', 'naquele'), 'cheer', 'laugh']]); break;
    case 'alarme': cars.push({p: [0.7, 0, LANE], ry: 0, col: '#D4A62A'}); who('prefeito', [-1.1, 0, 11.7], [[0, 'tired', 'shock'], [fr('alarme', 'noite'), 'tired', 'cry'], [fr('alarme', 'Duzentos'), 'slump', 'cry']], [0.7, 1.0, LANE], {sweat: true}); break;
    case 'final': inCar([[0, 'cheer', 'laugh'], [fr('final', 'buzinou'), 'wink', 'wink']]); who('prefeito', [2.6, 0, 11.9], [[0, 'slump', 'cry']], [0, 1.0, LANE]); break;
    case 'bordao': inCar([[0, 'idle', 'shock']], {sweat: true}); traffic([-6.2, 6.0]); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars, meters: [], things: {}, clock: 10, nStoryCars: 0, loc, beto};
}
