// CAMERA "Everyone is made of glass" (EN)
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  sign: [[0, 2.7, 4.17], [1.6, 0.4, 0.1]],
  cup: [[-0.2, 1.0, 6.0], [0.35, 0.3, 0.2]],
  dog: [[1.3, 0.4, 6.4], [0.4, 0.3, 0.3]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: everyone in this city is made of glass - you can see right through them', keys: [
    K(R.hook, ['woman', 'man'], 'MS', 10, 4, 40, {push: 1.06, settle: [0, 0.01], track: 8}),
    K(t('hook', 'literally') - 0.1, 'woman', 'MCU', 15, 3, 34, {move: 'dolly', lead: 0.05, dur: 0.35, push: 1.06})]},
  {name: 'bebes', why: 'glass babies and crystal dogs', keys: [K(R.bebes, ['baby', 'prop:dog'], 'MS', 10, 8, 38, {push: 1.07, settle: [0.1, 0.25]})]},
  {name: 'regra', why: 'the rule: never show strong emotions in public', keys: [
    K(R.regra, ['grandma', 'kid'], 'MS', 15, 4, 38, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('regra', 'never') - 0.1, ['grandma', 'prop:sign'], 'MS', 10, -6, 42, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.04})]},
  {name: 'yousee', why: 'YOU SEE: anger, sadness, fear crack you like hot water on a cold cup', keys: [
    K(R.yousee, 'man', 'MCU', 10, 3, 34, {push: 1.06, settle: [0.1, 0.25]}),
    K(18.05, 'man', 'MCU', -10, 3, 32, {move: 'whip', lead: 0.05, dur: 0.25, blur: 1, push: 1.06}),
    K(19.1, 'woman', 'MCU', 12, 3, 32, {move: 'whip', lead: 0.05, dur: 0.25, blur: 1, push: 1.06}),
    K(20.5, 'kid', 'MCU', -12, 6, 32, {move: 'whip', lead: 0.05, dur: 0.25, blur: 1, push: 1.06}),
    K(22.2, 'prop:cup', 'MCU', 5, 10, 34, {move: 'whip', lead: 0.05, dur: 0.25, blur: 1, push: 1.08})]},
  {name: 'todos', why: 'almost everyone already has a few cracks', keys: [K(R.todos, ['woman', 'grandma'], 'MS', 10, 4, 40, {push: 1.05, settle: [0.1, 0.25], arc: 10})]},
  {name: 'menino', why: 'a boy starts laughing nonstop in the square', keys: [
    K(R.menino, ['pedro', 'man'], 'MS', 15, 6, 42, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('menino', 'laughing') - 0.1, 'pedro', 'MCU', 5, 3, 32, {move: 'pullpush', bump: 0.15, lead: 0.05, dur: 0.35, push: 1.06})]},
  {name: 'recuam', why: 'everybody backs off, waiting for him to shatter', keys: [K(R.recuam, ['pedro', 'woman'], 'MS', 10, 16, 42, {push: 1.03, settle: [0.1, 0.25]})]},
  {name: 'sumindo', why: 'but his cracks are disappearing', keys: [K(R.sumindo, 'pedro', 'MCU', -10, 3, 32, {push: 1.08, settle: [0.05, 0.2]})]},
  {name: 'ninguem', why: 'nobody knew how to fix glass - he was doing the opposite', keys: [
    K(R.ninguem, ['grandma', 'pedro'], 'MS', 20, 4, 40, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('ninguem', 'opposite.') - 0.2, 'pedro', 'MCU', 0, 3, 32, {move: 'dolly', lead: 0.05, dur: 0.35, push: 1.06})]},
  {name: 'inquebravel', why: 'he was becoming unbreakable', keys: [K(R.inquebravel, 'pedro', 'MS', 15, -8, 36, {push: 1.08, settle: [0.05, 0.2]})]},
  {name: 'bordao', why: 'sign-off (sepia)', keys: [K(R.bordao, 'pedro', 'MS', 5, 3, 38, {push: 0.93, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'glass.'), a: 0.6, z: 0.014}, {t: t('regra', 'never'), a: 0.6, z: 0.014}, {t: t('yousee', 'cracks'), a: 0.8, z: 0.02}, {t: t('menino', 'laughing'), a: 0.6, z: 0.014},
  {t: t('recuam', 'shatter'), a: 0.7, z: 0.016}, {t: t('inquebravel', 'unbreakable.'), a: 0.8, z: 0.02}];
export const WHIPS: Whip[] = [{t: R.bebes, s: 1}, {t: R.regra, s: -1}, {t: R.todos, s: 1}, {t: R.menino, s: -1}, {t: R.recuam, s: 1}, {t: R.sumindo, s: -1}, {t: R.inquebravel, s: 1}];
export const FLASHES: Flash[] = [{t: t('yousee', 'cracks'), a: 0.3}, {t: t('inquebravel', 'unbreakable.'), a: 0.35}];
