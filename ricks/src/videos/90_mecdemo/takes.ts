import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {walk: [[-1.0, 0.9, 18.6], [2.6, 0.9, 1.6]]} as any;
export const TAKES: Take[] = [{name: 'demo', why: 'mechanics + light demo', keys: [K(0, 'prop:walk', 'FS', 195, 9, 48, {push: 1.04, arc: 14, settle: [0.05, 0.3]})]}];
export const KICKS: Kick[] = []; export const WHIPS: Whip[] = []; export const FLASHES: Flash[] = [];
