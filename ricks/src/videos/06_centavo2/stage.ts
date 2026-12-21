import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [11.25, 0, 9.45], ry: Math.PI, col: '#c9a24a'}, {p: [-9.6, 0, 9.45], ry: Math.PI, col: '#a8443a'}, {p: [-20.25, 0, 9.45], ry: Math.PI, col: '#2f4f6a'});
  const coin: V3 = [4.0, 0.5, 7.85], real: V3 = [4.05, 0.05, 7.85], car: V3 = [10.6, 0.9, 9.4], bin: V3 = [-4.25, 0.7, 7.95], pinch: V3 = [0.9, 0.2, 6.7];
  switch (s.name) {
    case 'intro': P.push({who: 'youngman', p: [4.6, 0, 7.4], ...seq(lf, [[0, 'wave', 'happy'], [20, 'present', 'proud']]), gaze: 'cam'}); P.push({who: 'shopper2', p: [5.4, 0, 7.2], act: 'talk', expr: 'smug'}); break;
    case 'centavo': P.push({who: 'youngman', p: [4.6, 0, 7.4], ...seq(lf, [[0, 'point', 'surprised'], [12, 'eureka', 'surprised']]), gaze: coin}); P.push({who: 'grandma', p: [3.1, 0, 7.2], act: 'idle', expr: 'surprised', gaze: coin}); break;
    case 'carro': P.push({who: 'man', p: [8.9, 0, 7.7], ...seq(lf, [[0, 'point', 'surprised'], [20, 'cheer', 'grin']]), gaze: car}); break;
    case 'carteira': P.push({who: 'man', p: [-5.2, 0, 7.5], ...seq(lf, [[0, 'talk', 'smug'], [20, 'wave', 'grin'], [40, 'proud', 'happy']]), gaze: lf < 18 ? 'cam' : bin}); P.push({who: 'grandma', p: [-6.3, 0, 7.25], act: 'idle', expr: 'surprised', gaze: bin}); break;
    case 'pinca': P.push({who: 'kid', p: [1.35, 0, 6.55], act: 'idle', expr: 'proud', gaze: pinch}); break;
    case 'gari': P.push({who: 'cop', p: [0.2, 0, 7.4], ...seq(lf, [[0, 'proud', 'smug'], [45, 'flex', 'grin']]), gaze: 'cam'}); P.push({who: 'kid', p: [1.45, 0, 7.95], act: 'idle', expr: 'surprised', gaze: [0.2, 1.2, 7.4]}); break;
    case 'caio': P.push({who: 'youngman', p: [4.6, 0, 7.4], ...seq(lf, [[0, 'lookSide', 'neutral'], [28, 'think', 'worried'], [44, 'point', 'surprised']]), gaze: lf < 44 ? undefined : real}); break;
    case 'moeda': P.push({who: 'youngman', p: [4.6, 0, 7.4], ...seq(lf, [[0, 'point', 'surprised'], [26, 'eureka', 'surprised']]), gaze: lf < 30 ? real : 'cam'}); P.push({who: 'grandma', p: [3.75, 0, 7.1], act: 'idle', expr: 'surprised', gaze: real}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 17 + f / 30 / 120, nStoryCars: K.length};
}
