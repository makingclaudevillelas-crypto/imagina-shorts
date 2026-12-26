// STAGE Lei 53 "toda promessa de Ano Novo vira contrato": praça de Sefossópolis (town, centro x 0 z 6).
// Noite da virada (fogos) -> dia 1 academia lotada -> dia 2 ninguém sobe escada -> dia 3 Dona Neide multada pelo pastel ->
// Beto ri -> flashback da virada ("esse ano eu fico rico!") -> o contrato chega -> o ano inteiro em pânico -> Cida lê a letra miúda.
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL as R} from './timeline';
export {TOTAL, shotAt};
export type Loc = 'rua' | 'casa';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const STAIRS: V3 = [-0.9, 0, 5.0];
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const fr = (shot: string, word: string, n = 1) => Math.max(0, (w(shot, word, n) - R[shot]) * 30);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], extra: string[] = []; const loc: Loc = 'rua';
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  switch (s.name) {
    case 'hook': who('beto', [0.35, 0, 6.2], [[0, 'cheer', 'happy'], [fr('hook', 'contrato.') - 2, 'idle', 'shock'], [fr('hook', 'multa.'), 'slump', 'worried']], 'cam', {sweat: true});
      who('cida', [-1.05, 0, 5.7], [[0, 'wave', 'happy'], [fr('hook', 'multa.'), 'idle', 'smirk']], [0.35, 1.2, 6.2]); break;
    case 'lei': who('prefeito', [-0.25, 0, 6.15], [[0, 'present', 'proud'], [fr('lei', 'carimbou'), 'flex', 'smug'], [fr('lei', 'meia-noite,'), 'cheer', 'laugh']], 'cam');
      who('juju', [1.3, 0, 5.4], [[0, 'cheer', 'laugh']], [-0.25, 1.2, 6.15]); who('man', [-1.65, 0, 5.2], [[0, 'wave', 'happy']], [-0.25, 1.2, 6.15]); break;
    case 'academia': who('woman', [-0.75, 0, 6.0], [[0, 'flex', 'proud']], 'cam'); who('man', [0.55, 0, 6.3], [[0, 'flex', 'smug'], [fr('academia', 'lotou.'), 'cheer', 'laugh']], 'cam');
      who('juju', [1.55, 0, 5.5], [[0, 'bounce', 'happy']], 'cam'); who('grandma', [-1.9, 0, 5.3], [[0, 'flex', 'happy']], 'cam'); break;
    case 'escada': who('man', [STAIRS[0] + 0.9, 0, 5.9], [[0, 'tiredWalk', 'cry']], [STAIRS[0], 1.0, STAIRS[2]]); who('woman', [0.9, 0, 6.3], [[0, 'tired', 'worried'], [fr('escada', 'escada.'), 'slump', 'cry']], 'cam', {sweat: true}); break;
    case 'neide': who('grandma', [0.1, 0, 6.2], [[0, 'idle', 'happy'], [fr('neide', 'pagou'), 'idle', 'shock'], [fr('neide', 'pastel.'), 'slump', 'cry']], 'cam'); break;
    case 'betori': who('beto', [0.55, 0, 6.2], [[0, 'point', 'laugh'], [fr('betori', 'ele'), 'proud', 'smug'], [fr('betori', 'nada.'), 'cross', 'smirk']], [-0.7, 1.2, 5.9]);
      who('grandma', [-0.7, 0, 5.9], [[0, 'slump', 'cry']], [0.55, 1.2, 6.2]); break;
    case 'virada': who('beto', [0.1, 0, 6.2], [[0, 'idle', 'happy'], [fr('virada', 'empolgado,'), 'bounce', 'laugh'], [fr('virada', 'gritou:'), 'cheer', 'laugh']], 'cam'); break;
    case 'contrato': who('beto', [0.15, 0, 6.2], [[0, 'idle', 'surprised'], [fr('contrato', 'ficar'), 'idle', 'shock'], [fr('contrato', 'milhão.'), 'slump', 'shock']], 'cam', {sweat: true}); break;
    case 'panico': who('beto', [0.15, 0, 6.2], [[0, 'slump', 'worried'], [fr('panico', 'pânico…') - 4, 'tiredWalk', 'cry']], 'cam', {sweat: true}); break;
    case 'cida': who('cida', [-0.55, 0, 6.1], [[0, 'think', 'smirk'], [fr('cida', 'miúda:'), 'eureka', 'surprised'], [fr('cida', 'mesmo.'), 'wink', 'wink']], [0.6, 1.2, 6.25]);
      who('beto', [0.6, 0, 6.25], [[0, 'slump', 'worried'], [fr('cida', 'paga'), 'idle', 'surprised'], [fr('cida', 'mesmo.'), 'cheer', 'laugh']], [-0.55, 1.2, 6.1], {sweat: false}); break;
    case 'bordao': who('beto', [0.35, 0, 6.2], [[0, 'cheer', 'happy']], 'cam'); who('cida', [-1.05, 0, 5.7], [[0, 'wink', 'wink']], [0.35, 1.2, 6.2]); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [] as CarP[], meters: [], things: {}, clock: 10, nStoryCars: 0, loc};
}
