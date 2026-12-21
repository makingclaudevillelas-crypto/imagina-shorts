import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  
  switch (s.name) {
    case 'intro': P.push({who: 'youngman', p: [0.25, 0, 0.3], ...seq(lf, [[0, 'idle', 'happy'], [25, 'present', 'proud']]), gaze: 'cam'}); P.push({who: 'shopper2', p: [0.85, 0, -0.15], act: 'idle', expr: 'smug'}); break;
    case 'carro': P.push({who: 'man', p: [0.0, 0, 0.3], ...seq(lf, [[0, 'point', 'surprised'], [45, 'cheer', 'grin']]), gaze: 'cam'}); P.push({who: 'grandma', p: [0.62, 0, -0.15], act: 'idle', expr: 'happy'}); break;
    case 'rico': P.push({who: 'cop', p: [0.0, 0, 0.3], ...seq(lf, [[0, 'proud', 'smug'], [40, 'flex', 'grin']]), gaze: 'cam'}); P.push({who: 'kid', p: [0.6, 0, 0.1], act: 'idle', expr: 'surprised'}); break;
    case 'moeda': P.push({who: 'youngman', p: [0.25, 0, 0.3], ...seq(lf, [[0, 'think', 'worried'], [30, 'eureka', 'shock']]), gaze: 'cam'}); P.push({who: 'grandma', p: [-0.42, 0, -0.15], act: 'idle', expr: 'surprised'}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 17 + f / 30 / 120, nStoryCars: K.length};
}
