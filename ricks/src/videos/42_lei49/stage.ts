// STAGE Lei 49 "mentir custa um Pix": rua de Sefossópolis. Palanque do prefeito em x 2.2; banco da praça da Cida em x -2.
import {TOTAL, shotAt, T as wordT, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import {X} from '../../engine/look/look';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL as R, palavra} from './timeline';
import {mansaoBoia} from './boia';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: 'rua'};
/** a mansão fica longe da rua */
export const MX = 300;
export const CIDA: V3 = [-2.0, 0, 6.0], PAL: V3 = [2.2, 0, 5.4];
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const fr = (shot: string, word: string, n = 1) => Math.max(0, (w(shot, word, n) - R[shot]) * 30);
/** HUMANO: cada um com atuação própria, na palavra que a provoca; quem escuta reage */
function stageHumano(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], n = s.name;
  const q = (word: string, d = 0, k = 1) => Math.max(0, (w(n, word, k) + d - R[n]) * 30), fala = (a: string, b: string, d = 0.3) => t >= w(n, a) - 0.05 && t < w(n, b) + d;
  const who = (wh: Who, p: V3, list: [number, string, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list as [number, ActName, Expr?][]), gaze, ...o});
  switch (n) {
    case 'hook': who('beto', [0.3, 0, 6.0], [[-20, 'fone', 'fake'], [q('Pix', -0.05), 'tela', 'shock'], [q('Pix', 0.9), 'tela', 'worried']], 'cam', {talk: t < w('hook', 'um'), seed: 0.4});
      who('man', [-1.0, 0, 5.4], [[-20, 'ouve', 'neutral'], [q('mentira', 0.1), 'espia', 'surprised'], [q('Pix', 0.15), 'pasma', 'shock']], [0.3, 1.2, 6.0], {seed: 1.3}); break;
    case 'lei': who('prefeito', [PAL[0] - 0.45, 0, PAL[2]], [[0, 'discursa', 'proud'], [q('carimbou', -0.05), 'peito', 'proud'], [q('quarenta', -0.03), 'tranco', 'surprised'], [q('e', -0.2), 'encara', 'smug']], 'cam', {talk: t < w('lei', 'quarenta') - 0.1}); break;
    case 'exemplos': if (t < w(n, 'Adorei') - 0.12) who('youngwoman', [0.3, 0, 6.0], [[-20, 'fone', 'fake'], [q('Somem', -0.05), 'tela', 'shock'], [q('reais.'), 'tela', 'worried']], 'cam', {talk: fala('Falou', 'chegando?', 0.35), seed: 2.2});
      else { const t0 = q('Adorei', -0.12); who('kid', [0.4, 0, 6.1], [[t0 - 20, 'abraca', 'fake'], [q('Cinco', -0.05), 'abraca', 'shock']], 'cam', {talk: fala('Adorei', 'presente?', 0.35), seed: 0.7});
        who('grandma', [-0.7, 0, 5.6], [[t0 - 20, 'ouve', 'happy'], [q('o'), 'palmas', 'laugh'], [q('Cinco', 0.25), 'pasma', 'surprised']], [0.4, 1, 6.1], {seed: 1.9}); } break;
    case 'falida': (['man', 'woman', 'shopper2', 'kid'] as Who[]).forEach((x, i) => who(x, [-1.1 + i * 0.72, 0, 5.8 - (i % 2) * 0.35], [[[0, 4, 2, 6][i], ['bolso', 'apalpa', 'bolso', 'bolso'][i], (['sad', 'worried', 'sad', 'sad'] as Expr[])[i]], [q('falida.', [0, 0.1, 0.05, 0.15][i]), 'faliu', 'sad']], i === 1 ? [-1.1, 1.3, 5.8] : 'cam', {seed: 0.6 + i * 1.7})); break;
    case 'cida': who('cida', CIDA, [[-20, 'colhe', 'laugh']], 'cam', {seed: 0.9}); break;
    case 'mansao': { const z = (p: string, d: number) => (palavra(p) + d - R.mansao) * 30; who('cida', [MX, mansaoBoia(t) - 0.28, 0], [[-20, 'colhe', 'laugh'], [z('celular', -0.2), 'mostra', 'laugh'], [z('apitava', 0), 'mostra', 'smug']], 'cam', {seed: 0.9}); break; }
    case 'audio': who('cida', CIDA, [[-20, 'audio', 'happy']], 'cam', {talk: fala('Já', 'filho?', 0.3) || fala('Tá', 'casaco?', 0.4), seed: 0.9}); break;
    case 'ninguem': who('cida', CIDA, [[-20, 'digita', 'smug'], [q('tanto'), 'ouve', 'smirk']], 'cam', {seed: 0.9}); who('man', [-1.0, 0, 6.6], [[0, 'think', 'worried'], [q('de'), 'espia', 'worried']], CIDA, {seed: 1.3}); who('woman', [-0.3, 0, 6.2], [[0, 'pergunta', 'worried'], [q('tanto'), 'shrug', 'worried']], CIDA, {seed: 2.8}); break;
    case 'ateque': who('cida', CIDA, [[-20, 'ouve', 'smirk']], 'cam', {seed: 0.9}); break;
    case 'virada': who('beto', [0.2, 0, 6.2], [[-20, 'confere', 'neutral'], [q('o', 0, 2), 'confere', 'surprised'], [q('ouviu', -0.1), 'confere', 'shock']], 'cam', {seed: 0.4}); break;
    case 'vo': if (t < w('vo', 'Comi') - 0.12) who('cida', CIDA, [[-10, 'peito', 'happy'], [q('pessoa'), 'ouve', 'smug'], [q('enganada'), 'wink', 'wink']], 'cam', {seed: 0.9});
      else { const t0 = q('Comi', -0.12); who('beto', [0.2, 0, 6.2], [[t0 - 20, 'fone', 'fake'], [q('Pix.', -0.05), 'tela', 'shock']], 'cam', {talk: fala('Comi', 'vó.', 0.3), seed: 0.4}); who('cida', [-1.3, 0, 5.2], [[t0 - 20, 'ouve', 'happy'], [q('Pix.', -0.1), 'colhe', 'laugh']], [0.2, 1.4, 6.2], {seed: 0.9}); } break;
    case 'prefeito': who('prefeito', [PAL[0] - 0.45, 0, PAL[2]], [[0, 'peito', 'proud'], [q('Discursou.', -0.1), 'discursa', 'proud'], [q('Faliu.', -0.05), 'faliu', 'cry']], 'cam', {talk: fala('Discursou.', 'Discursou.', 0.85)}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, loc: 'rua'};
}
export function stage(f: number): Stage {
  if (X('humano') && shotAt(f).name !== 'bordao') return stageHumano(f);
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], extra: string[] = [];
  const who = (wh: Who, p: V3, list: [number, ActName, Expr?][], gaze?: PersonP['gaze'], o: Partial<PersonP> = {}) => P.push({who: wh, p, ...seq(lf, list), gaze, ...o});
  switch (s.name) {
    case 'hook': who('beto', [0.3, 0, 6.0], [[0, 'talk', 'fake'], [fr('hook', 'Pix'), 'idle', 'shock']], 'cam'); who('man', [-1.0, 0, 5.4], [[0, 'idle', 'surprised']], [0.3, 1.2, 6.0]); break;
    case 'lei': who('prefeito', [PAL[0] - 0.45, 0, PAL[2]], [[0, 'present', 'proud'], [fr('lei', 'nove.'), 'proud', 'smug']], 'cam'); break;
    case 'exemplos': if (t < w('exemplos', 'Adorei') - 0.12) who('youngwoman', [0.4, 0, 6.0], [[0, 'talk', 'fake'], [fr('exemplos', 'Somem'), 'idle', 'shock']], 'cam');
      else { who('kid', [0.4, 0, 6.1], [[0, 'present', 'fake'], [fr('exemplos', 'Cinco'), 'idle', 'shock']], 'cam'); who('grandma', [-0.7, 0, 5.6], [[0, 'idle', 'happy']], [0.4, 1, 6.1]); } break;
    case 'falida': (['man', 'woman', 'shopper2', 'kid'] as Who[]).forEach((x, i) => who(x, [-1.1 + i * 0.72, 0, 5.8 - (i % 2) * 0.35], [[0, 'shrug', 'sad']], 'cam', {seed: i})); break;
    case 'cida': who('cida', CIDA, [[0, 'cheer', 'laugh'], [fr('cida', 'celular'), 'present', 'smug']], 'cam'); break;
    case 'audio': who('cida', CIDA, [[0, 'talk', 'happy']], 'cam'); break;
    case 'ninguem': who('cida', CIDA, [[0, 'idle', 'smug']], 'cam'); who('man', [-1.0, 0, 6.6], [[0, 'think', 'worried']], CIDA); who('woman', [-0.3, 0, 6.2], [[0, 'shrug', 'worried']], CIDA); break;
    case 'ateque': who('cida', CIDA, [[0, 'idle', 'smirk']], 'cam'); who('man', [-0.6, 0, 6.4], [[0, 'think', 'worried']], CIDA); break;
    case 'virada': who('beto', [0.2, 0, 6.2], [[0, 'think', 'neutral'], [fr('virada', 'Pix'), 'eureka', 'shock']], [0.5, 1.2, 6.5]); break;
    case 'vo': if (t < w('vo', 'Comi') - 0.12) who('cida', CIDA, [[0, 'wink', 'wink']], 'cam');
      else { who('beto', [0.2, 0, 6.2], [[0, 'talk', 'fake']], 'cam'); who('cida', [-1.3, 0, 5.2], [[0, 'cheer', 'laugh']], [0.2, 1.4, 6.2]); } break;
    case 'prefeito': who('prefeito', [PAL[0] - 0.45, 0, PAL[2]], [[0, 'talk', 'proud'], [fr('prefeito', 'Faliu.'), 'slump', 'cry']], 'cam'); break;
    case 'bordao': who('beto', [0.3, 0, 6.0], [[0, 'wink', 'wink']], 'cam'); who('man', [-1.0, 0, 5.4], [[0, 'idle', 'surprised']], [0.3, 1.2, 6.0]); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, loc: 'rua'};
}
