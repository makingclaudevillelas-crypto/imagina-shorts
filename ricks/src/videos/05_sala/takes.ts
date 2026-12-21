import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'intro', why: 'gancho: rapaz apresenta o carro', keys: [K(R.intro, ['youngman', 'shopper2'], 'MCU', 15, 5, 34, {push: 1.08, dof: 2})]},
  {name: 'carro', why: 'homem aponta o carro', keys: [K(R.carro, 'man', 'MCU', -20, 4, 36, {push: 1.06, dof: 2})]},
  {name: 'rico', why: 'o mais rico se exibe', keys: [K(R.rico, ['cop', 'kid'], 'MCU', 25, 4, 34, {push: 1.07, dof: 2})]},
  {name: 'moeda', why: 'susto: achou uma moeda', keys: [K(R.moeda, 'youngman', 'MCU', -25, 3, 36, {push: 1.1, dof: 2})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
