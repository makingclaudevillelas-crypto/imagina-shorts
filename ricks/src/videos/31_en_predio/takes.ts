// CAMERA "Every floor makes you one year older" (EN)
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  tower: [[200, 14, -2], [4, 14, 4]],
  towerTop: [[200, 40, -2], [4, 10, 4]],
  number: [[0.2, 1.9, -1.9], [0.8, 0.7, 0.1]],
  upFlight: [[-2.6, 1.3, -1.0], [1.7, 1.3, 0.7]],
  downFlight: [[3.0, -0.2, -1.0], [1.7, 1.3, 0.7]],
  landing: [[0.2, 1.0, -0.4], [1.5, 1.1, 1.2]],
  bag: [[0.5, 0.4, 0.6], [0.4, 0.4, 0.25]],
  chair: [[0.2, 0.8, -1.6], [0.6, 0.7, 0.5]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: the tower where every floor is a year; then Pedro on the stairs', keys: [
    K(R.hook, 'pedro', 'FS', 10, 2, 50, {push: 1.05, settle: [0, 0.01]}),
    K(2.0, 'prop:towerTop', 'FS', 10, -30, 50, {move: 'arc', lead: 0.1, dur: 1.2, push: 1.03}),
    K(3.4, 'pedro', 'MS', 20, 4, 38, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.05})]},
  {name: 'pizza', why: 'the pizza guy reaches the top floor with a cane', keys: [K(R.pizza, 'pizzaguy', 'MS', 15, 4, 36, {push: 1.07, settle: [0.1, 0.25]})]},
  {name: 'festa', why: 'birthday parties on the stairs, one step per candle', keys: [K(R.festa, ['girl', 'boy2'], 'MS', 30, 6, 40, {push: 1.05, settle: [0.1, 0.25], arc: 10})]},
  {name: 'pedro', why: 'Pedro, 9, wants candy without asking his mom', keys: [
    K(R.pedro, ['pedro', 'woman'], 'MS', 10, 4, 40, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('pedro', 'asking'), 'pedro', 'MCU', 10, 2, 32, {move: 'dolly', lead: 0.05, dur: 0.35, push: 1.06})]},
  {name: 'yousee', why: 'YOU SEE: adults need no permission', keys: [K(R.yousee, 'pedro', 'MCU', -15, 2, 32, {push: 1.08, settle: [0.05, 0.2]})]},
  {name: 'sobe', why: 'he climbs nine floors... boom, eighteen', keys: [
    K(R.sobe, 'pedro', 'MS', 25, 4, 38, {push: 1.04, settle: [0.05, 0.2], track: 10}),
    K(t('sobe', 'boom,') - 0.05, 'pedro18', 'MS', 10, 3, 36, {move: 'pullpush', bump: 0.2, lead: 0.05, dur: 0.35, push: 1.06})]},
  {name: 'doce', why: 'a whole bag of candy', keys: [K(R.doce, ['pedro18', 'prop:bag'], 'MS', -15, 4, 38, {push: 1.08, settle: [0.05, 0.2]})]},
  {name: 'sessenta', why: 'keeps climbing... floor sixty, dentures, can\'t chew', keys: [
    K(R.sessenta, 'pedro18', 'MS', 25, 4, 38, {push: 1.04, settle: [0.05, 0.2], track: 10}),
    K(t('sessenta', 'sixty') - 0.05, 'pedro60', 'MS', 10, 3, 36, {move: 'pullpush', bump: 0.2, lead: 0.05, dur: 0.35, push: 1.05}),
    K(t('sessenta', 'chew') - 0.2, 'pedro60', 'MCU', 0, 2, 30, {move: 'dolly', lead: 0.05, dur: 0.3, push: 1.06})]},
  {name: 'desce', why: 'runs down so fast he blows past the lobby into the garage', keys: [K(R.desce, 'pedro60', 'MS', -25, 6, 40, {push: 1.03, settle: [0.05, 0.2], track: 16})]},
  {name: 'bebe', why: 'nine floors down: a baby again', keys: [K(R.bebe, 'baby', 'MS', 10, 8, 38, {push: 1.08, settle: [0.05, 0.2]})]},
  {name: 'papinha', why: 'now he eats baby food... and still has to ask', keys: [
    K(R.papinha, ['baby', 'woman'], 'MS', 15, 6, 40, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('papinha', 'still') - 0.1, 'baby', 'MCU', 5, 4, 30, {move: 'dolly', lead: 0.05, dur: 0.35, push: 1.06})]},
  {name: 'bordao', why: 'sign-off (sepia)', keys: [K(R.bordao, ['baby', 'woman'], 'MS', 10, 5, 40, {push: 0.93, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'older.'), a: 0.6, z: 0.014}, {t: t('pizza', 'cane.'), a: 0.6, z: 0.014}, {t: t('sobe', 'boom,'), a: 0.8, z: 0.02}, {t: t('sessenta', 'sixty'), a: 0.7, z: 0.016},
  {t: t('desce', 'garage.'), a: 0.6, z: 0.014}, {t: t('bebe', 'baby'), a: 0.7, z: 0.016}];
export const WHIPS: Whip[] = [{t: R.pizza, s: 1}, {t: R.festa, s: -1}, {t: R.sobe, s: 1}, {t: R.sessenta, s: -1}, {t: R.desce, s: 1}, {t: R.bebe, s: -1}, {t: R.papinha, s: 1}];
export const FLASHES: Flash[] = [{t: t('sobe', 'boom,'), a: 0.35}, {t: t('sessenta', 'sixty'), a: 0.3}, {t: R.bebe, a: 0.3}];
