// CAMERA "Everything you draw comes to life" (EN)
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  room: [[0, 1.2, -0.5], [3, 1.2, 1.5]],
  desk: [[0, 0.9, 2.9], [0.7, 0.6, 0.6]],
  lion: [[0.55, 0.8, 2.9], [0.6, 0.7, 0.2]],
  dog: [[0, 0.45, 4.3], [0.8, 0.4, 0.3]],
  yard: [[40, 1.6, -2], [4.5, 1.5, 2.5]],
  worm: [[40, 3.2, -2], [1.5, 1.1, 1]],
  eraser: [[37.2, 0.9, 0.8], [1.9, 0.9, 1]],
  bldgs: [[40, 2.0, -9], [8, 2, 2]],
  white: [[0, 0.6, 0.6], [2.2, 0.6, 0.75]],
  school: [[0, 2.6, -6], [4, 2.75, 1.5]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: a classroom where drawings come alive at the bell', keys: [
    K(R.hook, ['boy2', 'prop:desk'], 'MS', 15, 8, 40, {push: 1.07, settle: [0, 0.01]}),
    K(3.3, 'prop:room', 'MS', 10, 6, 46, {move: 'pullpush', bump: 0.12, lead: 0.05, dur: 0.4, push: 1.04})]},
  {name: 'domador', why: 'art class has a lion tamer', keys: [K(R.domador, ['rancher', 'prop:lion'], 'MS', 10, 4, 38, {push: 1.06, settle: [0.1, 0.25]})]},
  {name: 'ruim', why: 'bad drawing = a dog with six legs walking sideways', keys: [
    K(R.ruim, 'prop:dog', 'MS', 0, 8, 36, {push: 1.05, settle: [0.1, 0.25], track: 8}),
    K(t('ruim', 'six'), ['girl', 'prop:dog'], 'MS', 20, 8, 42, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'lucas', why: 'Lucas, terrible at drawing, draws a dragon', keys: [
    K(R.lucas, 'boy2', 'MCU', 15, 6, 34, {push: 1.06, settle: [0.1, 0.25]}),
    K(t('lucas', 'dragon.') - 0.15, 'boy2', 'MCU', -10, 4, 32, {move: 'dolly', lead: 0.05, dur: 0.35, push: 1.06})]},
  {name: 'sinal', why: 'the bell: a worm with wings spitting confetti', keys: [
    K(R.sinal, 'prop:worm', 'MS', 10, -4, 44, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('sinal', 'spitting'), ['boy2', 'girl', 'pedro'], 'MS', 15, 6, 42, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.05})]},
  {name: 'borracha', why: 'Lucas draws an eraser... way too big', keys: [
    K(R.borracha, 'boy2', 'MS', 15, 4, 38, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('borracha', 'way') - 0.1, ['boy2', 'prop:eraser'], 'MS', 20, 6, 44, {move: 'pullpush', bump: 0.15, lead: 0.05, dur: 0.4, push: 1.03})]},
  {name: 'yousee', why: 'YOU SEE: an eraser does not pick what it erases', keys: [K(R.yousee, ['boy2', 'prop:eraser'], 'MS', -20, 6, 42, {push: 1.06, settle: [0.1, 0.25]})]},
  {name: 'apaga', why: 'it erases the worm, the court, the cafeteria, the lounge', keys: [
    K(R.apaga, 'prop:yard', 'FS', 10, 14, 52, {push: 1.03, settle: [0.05, 0.2]}),
    K(t('apaga', 'cafeteria.') - 0.1, 'prop:bldgs', 'FS', 0, 10, 52, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.03})]},
  {name: 'branco', why: 'only the class is left on a blank white floor with one notebook', keys: [K(R.branco, ['girl', 'pedro'], 'MS', 10, 14, 40, {push: 1.06, settle: [0.1, 0.25]})]},
  {name: 'nova', why: 'they draw a new school: crooked, with a slide instead of stairs', keys: [
    K(R.nova, 'prop:school', 'MS', 10, 2, 46, {push: 1.04, settle: [0.1, 0.25]}),
    K(t('nova', 'slide') - 0.1, ['boy2', 'girl', 'prop:school'], 'FS', 25, 4, 50, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.03})]},
  {name: 'prova', why: 'nobody remembered to draw the exam room', keys: [K(R.prova, ['boy2', 'girl'], 'MS', 5, 4, 40, {push: 1.06, settle: [0.1, 0.25]})]},
  {name: 'bordao', why: 'sign-off (sepia)', keys: [K(R.bordao, ['boy2', 'girl', 'prop:school'], 'FS', 10, 4, 48, {push: 0.93, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'rings.'), a: 0.6, z: 0.014}, {t: t('domador', 'tamer.'), a: 0.6, z: 0.014}, {t: t('ruim', 'six'), a: 0.6, z: 0.014}, {t: t('sinal', 'worm'), a: 0.6, z: 0.014},
  {t: t('borracha', 'big.'), a: 0.7, z: 0.016}, {t: t('apaga', 'court.'), a: 0.5, z: 0.012}, {t: t('apaga', 'cafeteria.'), a: 0.5, z: 0.012}, {t: t('apaga', 'lounge.'), a: 0.5, z: 0.012}, {t: t('prova', 'exam'), a: 0.6, z: 0.014}];
export const WHIPS: Whip[] = [{t: R.domador, s: 1}, {t: R.ruim, s: -1}, {t: R.lucas, s: 1}, {t: R.sinal, s: -1}, {t: R.apaga, s: 1}, {t: R.branco, s: -1}, {t: R.nova, s: 1}];
export const FLASHES: Flash[] = [{t: 3.4, a: 0.3}, {t: t('sinal', 'rang…'), a: 0.3}, {t: R.branco, a: 0.5}];
