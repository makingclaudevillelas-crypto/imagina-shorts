import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {carA: {c: [11.25, 0.8, 9.45], r: 2.2}, carB: {c: [-9.6, 0.8, 9.45], r: 2.2}} as any;
export const TAKES: Take[] = [
  {name: 'intro', why: 'gancho: rapaz apresenta o carro', keys: [K(R.intro, ['youngman', 'shopper2'], 'MS', 20, 2, 36, {push: 1.08, dof: 2})]},
  {name: 'carro', why: 'homem aponta o carro', keys: [K(R.carro, 'man', 'MCU', -40, -4, 36, {push: 1.06, dof: 2})]},
  {name: 'rico', why: 'o mais rico se exibe', keys: [K(R.rico, ['cop', 'kid'], 'MS', -25, 2, 36, {push: 1.07, dof: 2})]},
  {name: 'moeda', why: 'susto: achou uma moeda', keys: [K(R.moeda, 'youngman', 'MCU', -30, -2, 36, {push: 1.1, dof: 2})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
