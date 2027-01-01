// A câmera desta história é escrita à mão em look.ts (CAMERA); aqui só o mínimo que o motor pede.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL} from './timeline';
export const PROPS: Props = {casa: [[0, 3, 0], [3, 3, 2]]};
export const TAKES: Take[] = Object.entries(SHOT_REAL).map(([name, t]) => ({name, why: name, keys: [K(t, 'prop:casa', 'MS', 0, 5, 40, {})]}));
export const KICKS: Kick[] = []; export const WHIPS: Whip[] = []; export const FLASHES: Flash[] = [{t: 960 / 30, a: .9}, {t: 1329 / 30, a: .25}];
