// ELENCO: Beto (calmo, forte sem esforço) e Dona Cida (com medo). Quadros = quadros do vídeo enviado.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_START as F} from './timeline';
import {TETO, CZ, ESC} from '../../engine/kits/sef/real/medidas';
import {PULO} from './monstro';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export const BX: V3 = [-.45, TETO, CZ];
export function stage(f: number): Stage { const s = shotAt(f), lf = s.lf, P: PersonP[] = [], n = s.name, q = (abs: number) => Math.max(0, abs - F[n]);
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  switch (n) {
    case 'hook': who('cida', [-.35, 0, 2.5], [[0, 'pasma', 'shock'], [q(70), 'treme', 'worried']], [3, 9, 6]); break;
    case 'beto': who('beto', [.15, TETO, CZ], [[0, 'braco', 'neutral'], [q(152), 'braco', 'smirk']], 'cam'); break;
    case 'lua': who('cida', [-1.45, 0, 3.0], [[0, 'espia', 'worried'], [q(262), 'pasma', 'shock'], [q(316), 'treme', 'sad']], [-3, 12, -20]);
      who('beto', [.95, TETO, CZ], [[0, 'braco', 'neutral'], [q(285), 'encara', 'smirk']], f < 276 ? [-8, 16, -30] : [2, 12, -20]); break;
    case 'sobe': { const k = Math.min(1, (f - 350) / 50), y = .22 + 2.35 * k, z = ESC.z0 + (ESC.z1 - ESC.z0) * (y / (ESC.y1 + .5)); who('beto', [ESC.x, y, z + .22], [[-20, 'sobe', 'neutral']], undefined, {view: 'back'}); break; }
    case 'encara': who('beto', [-.55, TETO, CZ], [[-20, 'encara', 'neutral']], undefined, {view: 'back'}); break;
    case 'regra': who('beto', [0, TETO, CZ], [[0, 'braco', 'neutral'], [q(505), 'braco', 'smug'], [q(536), 'encara', 'smirk'], [q(579), 'torce', 'grin']], 'cam'); break;
    case 'empurra': who('beto', BX, [[0, 'encara', 'neutral'], [q(655), 'empurra', 'neutral'], [q(706), 'braco', 'smirk']], [6, 6, 0]); break;
    case 'soco': if (f < 960) { const y = PULO(f); who('beto', [BX[0] + .12 * y, TETO + y, CZ], [[0, 'encara', 'neutral'], [q(904), 'soco', 'angry'], [q(929), 'voa', 'angry']], [1, 20, 0], {view: 'front'}); } else who('beto', BX, [[-20, 'encara', 'smirk']], [3, 40, 0]); break;
    case 'rabo': who('beto', BX, f < 1158 ? [[0, 'encara', 'neutral'], [q(1096), 'agarra', 'smirk'], [q(1138), 'agarra', 'smug']] : [[q(1150), 'joga', 'smug'], [q(1190), 'braco', 'smirk']], [4, 8, 0]); break;
    case 'boca': who('beto', [-.50, TETO, CZ], [[-20, 'encara', 'neutral']], undefined, {view: 'back'}); break;
    case 'estalo': who('beto', [0, TETO, CZ], [[0, 'encara', 'neutral'], [q(1318), 'estala', 'smug']], 'cam'); break;
    case 'fim': who('beto', BX, [[0, 'braco', 'smirk']], [8, 7, -4]); who('cida', [-1.5, 0, 2.6], [[0, 'torce', 'happy']], [1, 5, 0]); break; }
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0}; }
