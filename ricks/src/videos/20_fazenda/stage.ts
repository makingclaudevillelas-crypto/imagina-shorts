// STAGE "A fazenda dos aplausos": farm on the country road (campo kit) + the kitchen (sala kit).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Who} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Loc = 'campo' | 'sala';
const LOC: Record<string, Loc> = {lei: 'sala', panela: 'sala'};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; loc: Loc};
export const NEST: V3 = [0, 0, 6.0];
export const SHOP: V3 = [-7.5, 0, 5.6];
export const MACH: V3 = [10, 0, 5.7];
export const WELL: V3 = [4.6, 0, 5.8];
export const HOUSE: V3 = [17, 0, 6.8];
export const PILE: V3 = [9.0, 0, 6.9];
export const STOVE: V3 = [0.9, 0, -2.4];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], K: CarP[] = [], extra: string[] = [], loc: Loc = LOC[s.name] ?? 'campo';
  const nest = (dx = 0) => [NEST[0] + dx, 0, NEST[2] + 0.9] as V3;
  // background life: a pickup passing on the road + a far walker
  if (loc === 'campo' && s.name !== 'ladeira') { const x = -40 + ((t * 7) % 80); K.push({p: [x, 0, -1.7], ry: 0, col: '#3f6f9a'});
    const x2 = 30 - ((t * 5 + 20) % 60); K.push({p: [x2, 0, 1.7], ry: Math.PI, col: '#b8452f'}); }
  switch (s.name) {
    case 'hook': P.push({who: 'man', p: nest(-0.85), act: 'clap', expr: 'grin', gaze: [0, 0.9, 6.0], seed: 1}); break;
    case 'aplaude': P.push({who: 'man', p: nest(-0.85), act: 'clap', expr: 'laugh', gaze: [0, 0.9, 6.0], seed: 1}); P.push({who: 'woman', p: nest(0.9), act: 'clap', expr: 'happy', gaze: [0, 0.9, 6.0], seed: 2}); break;
    case 'cinco': P.push({who: 'man', p: [-1.2, 0, 7.0], act: 'tired', expr: 'tired', seed: 3}); P.push({who: 'woman', p: [1.1, 0, 7.1], act: 'tired', expr: 'tired', seed: 4}); break;
    case 'palmas': (['man', 'woman', 'youngman', 'grandma', 'kid'] as Who[]).forEach((who, i) => P.push({who, p: [[-2.4, -1.4, 1.4, 2.4, 0.95][i], 0, [7.0, 7.4, 7.3, 7.0, 7.9][i]], act: 'clap', expr: i % 2 ? 'happy' : 'grin', gaze: [0, 0.8, 6], seed: i})); break;
    case 'carteira': P.push({who: 'youngman', p: [2.6, 0, 6.9], ...seq(lf, [[0, 'present', 'proud'], [40, 'clap', 'smug']]), gaze: 'cam', seed: 5}); break;
    case 'luva': P.push({who: 'grandma', p: [SHOP[0] + 0.9, 0, SHOP[2] + 1.3], ...seq(lf, [[0, 'present', 'happy'], [30, 'clap', 'grin']]), gaze: 'cam', seed: 6}); break;
    case 'lei': P.push({who: 'woman', p: [-0.7, 0, -0.4], act: 'point', expr: 'angry', gaze: [0.4, 1.9, -2.9]}); break;
    case 'panela': P.push({who: 'woman', p: [-0.6, 0, -0.6], act: 'idle', expr: 'shock', gaze: [STOVE[0], 1.0, STOVE[2]]}); break;
    case 'tiao': P.push({who: 'rancher', p: [MACH[0] - 1.4, 0, MACH[2] + 1.2], ...seq(lf, [[0, 'clap', 'tired'], [22, 'slump', 'tired']]), gaze: 'cam', seed: 7}); break;
    case 'maquina': P.push({who: 'rancher', p: [MACH[0] - 1.4, 0, MACH[2] + 1.2], ...seq(lf, [[0, 'eureka', 'shock'], [24, 'present', 'proud']]), gaze: [MACH[0], 1, MACH[2]], seed: 7}); break;
    case 'maximo': P.push({who: 'rancher', p: [MACH[0] - 2.0, 0, MACH[2] + 0.5], act: 'point', expr: 'smug', gaze: [MACH[0] - 0.6, 0.9, MACH[2] + 0.3], seed: 7}); break;
    case 'dormir': P.push({who: 'rancher', p: [MACH[0] - 1.6, 0, MACH[2] + 1.4], act: 'idle', expr: 'closed', sit: true, seed: 7}); break;
    case 'vila': (['man', 'woman', 'youngman', 'grandma', 'kid', 'youngwoman', 'cop'] as Who[]).forEach((who, i) => {
      const x = -6 + i * 0.9 + lf / 30 * 2.2; P.push({who, p: [x, 0, 6.4 + (i % 3) * 0.55], act: 'walk', expr: i % 2 ? 'shock' : 'surprised', view: 'side', dir: 1, pace: 1.6, seed: i}); }); break;
    case 'aplauso': case 'minutos': {
      P.push({who: 'rancher', p: [MACH[0] - 1.0, 0, MACH[2] + 1.1], ...seq(lf, [[0, 'idle', 'surprised'], [30, 'proud', 'smug']]), gaze: 'cam', seed: 7});
      (['man', 'woman', 'youngman', 'grandma', 'kid', 'youngwoman', 'cop'] as Who[]).forEach((who, i) => { const a = -2.4 + i * 0.75;
        P.push({who, p: [MACH[0] - 1.0 + Math.sin(a) * 2.0, 0, MACH[2] + 1.1 + Math.cos(a) * 1.6 + 0.4], act: 'clap', expr: i % 2 ? 'laugh' : 'grin', gaze: [MACH[0] - 1.0, 1.2, MACH[2] + 1.1], seed: i}); }); break; }
    case 'galinhas': (['man', 'woman', 'kid'] as Who[]).forEach((who, i) => P.push({who, p: [MACH[0] - 3 + i * 2.2, 0, MACH[2] + 2.4], act: 'clap', expr: 'shock', gaze: 'cam', seed: i})); break;
    case 'pilha': (['man', 'youngman'] as Who[]).forEach((who, i) => P.push({who, p: [PILE[0] + (i ? 1.25 : -1.25), 0, PILE[2] + 0.3], act: 'pull', expr: i ? 'worried' : 'tired', view: 'side', dir: i ? 1 : -1, seed: i})); break;
    case 'bordao': P.push({who: 'man', p: nest(-0.85), act: 'clap', expr: 'grin', gaze: [0, 0.9, 6.0], seed: 1}); extra.push('sepia'); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: K, meters: [], things: {}, clock: 5, nStoryCars: K.length, loc};
}
