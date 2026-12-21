// STAGE "A internet do abraço – Parte 3": the night square -> the next day (street + sala kit).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Loc = 'rua' | 'sala';
const LOC: Record<string, Loc> = {geladeira: 'sala', prefeitura: 'sala'};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const BOOTH: V3 = [3.2, 0, 5.2];
export const BENCH: V3 = [-6.0, 0, 5.0];
export const HUG: V3 = [-6.0, 0, 6.35];
export const DAYHUG: V3 = [0.2, 0, 6.4];
export const hug = (P: PersonP[], a: Who, b: Who, c: V3, ea: Expr = 'closed', eb: Expr = 'happy', gap = 0.3, act: ActName = 'push') => {
  P.push({who: a, p: [c[0] - gap / 2, 0, c[2]], act, expr: ea, view: 'side', dir: 1, seed: 3});
  P.push({who: b, p: [c[0] + gap / 2, 0, c[2]], act, expr: eb, view: 'side', dir: -1, seed: 5}); };
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], K: CarP[] = [], extra: string[] = [], loc: Loc = LOC[s.name] ?? 'rua';
  if (loc === 'rua') K.push({p: [-11.5, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    case 'bateria': case 'meianoite': hug(P, 'shopper', 'shopper2', HUG, 'surprised', 'surprised'); break;
    case 'sincero': case 'naocaiu': hug(P, 'shopper', 'shopper2', HUG, 'closed', 'closed'); break;
    case 'cidade': (['cop', 'woman', 'goldman', 'kid', 'rancher'] as Who[]).forEach((who, i) => P.push({who, p: [-2 + i * 1.3, 0, 6.2 + (i % 2) * 0.7], act: i % 2 ? 'cheer' : 'present', expr: 'surprised', gaze: 'cam', seed: i})); break;
    case 'filme': P.push({who: 'cop', p: [0.4, 0, 6.6], act: 'present', expr: 'happy', gaze: 'cam'}); break;
    case 'musica': P.push({who: 'woman', p: [0.4, 0, 6.6], act: 'bounce', expr: 'happy', gaze: 'cam'}); break;
    case 'geladeira': P.push({who: 'grandma', p: [-0.6, 0, -0.2], act: 'idle', expr: 'surprised', gaze: [0.9, 1.2, -1.6]}); break;
    case 'antenas': P.push({who: 'kid', p: [1.0, 0, 6.8], act: 'point', expr: 'happy', gaze: [2.6, 4, 4.6]}); break;
    case 'enviado': hug(P, 'shopper', 'shopper2', HUG, 'closed', 'closed'); break;
    case 'nota': hug(P, 'shopper', 'shopper2', HUG, 'happy', 'happy'); break;
    case 'prefeitura': P.push({who: 'goldman', p: [2.6, 0, 1.6], ...seq(lf, [[0, 'push', 'smug'], [40, 'present', 'proud']]), gaze: [1.4, 1.3, 1.0]}); hug(P, 'shopper', 'shopper2', [1.2, 0, 0.9], 'surprised', 'surprised'); break;
    case 'contrato': P.push({who: 'goldman', p: [DAYHUG[0] + 1.3, 0, DAYHUG[2] + 0.2], act: 'present', expr: 'proud', gaze: 'cam'}); hug(P, 'shopper', 'shopper2', DAYHUG, 'happy', 'happy'); break;
    case 'horario': hug(P, 'shopper', 'shopper2', DAYHUG, 'tired', 'tired'); break;
    case 'pago': hug(P, 'shopper', 'shopper2', DAYHUG, 'happy', 'proud'); break;
    case 'soltar': { const wig = Math.sin(t * 14) > 0; hug(P, 'shopper', 'shopper2', DAYHUG, 'worried', 'worried', 0.3, wig ? 'pull' : 'push'); break; }
    case 'bordao': hug(P, 'shopper', 'shopper2', DAYHUG, 'happy', 'happy'); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: K, meters: [], things: {}, clock: t < 36.8 ? 0 + t / 3600 : 9.5, nStoryCars: K.length, loc};
}
