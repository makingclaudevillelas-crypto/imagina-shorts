// CAMERA "This city has no ground" (EN)
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  city: [[0, 1.5, -6], [22, 9, 12]],
  street: [[0, 0.6, 1.4], [8, 2.0, 1.5]],
  eastHouse: [[7.0, 1.8, -0.5], [3.4, 3.8, 3.0]],
  chains: [[7.0, 9.0, -0.5], [3.4, 12, 3.0]],
  ceiling: [[6.0, 15.5, -2], [10, 4, 6]],
  bar: [[-6.3, -0.5, 2.25], [1.6, 1.0, 0.6]],
  zip: [[-4, 3.0, -2], [12, 6, 6]],
  sign: [[-8.3, 1.8, 2.2], [1.8, 1.2, 0.4]],
  cloudFace: [[0.5, 14.5, -4], [6, 4, 3]],
  void: [[0.3, -30, 4], [30, 4, 30]],
  cut: [[-2.5, 4.0, -11], [4.0, 5.0, 3.0]],
  scissors: [[-6.2, 1.1, 2.3], [0.8, 0.6, 0.3]],
} as any;
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: a whole town hanging in the sky; a guy strolls across a rope bridge', keys: [
    K(R.hook, 'man', 'FS', 8, 3, 48, {push: 1.08, settle: [0, 0.01]}),
    K(t('hook', 'nobody') - 0.15, ['man', 'prop:street'], 'MS', 18, 4, 40, {move: 'pullpush', bump: 0.12, lead: 0.1, dur: 0.5, push: 1.05})]},
  {name: 'vertis', why: 'Vertis: houses on chains hooked to the clouds', keys: [
    K(R.vertis, ['woman', 'prop:eastHouse'], 'MS', -20, 2, 40, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('vertis', 'chains') - 0.1, 'prop:chains', 'FS', -25, -25, 46, {move: 'arc', lead: 0.1, dur: 0.8, push: 1.04})]},
  {name: 'pontes', why: 'the streets are rope bridges swinging in the wind', keys: [
    K(R.pontes, ['grandma', 'woman'], 'MS', 15, 6, 40, {push: 1.06, settle: [0.1, 0.25], track: 8})]},
  {name: 'criancas', why: 'kids learn to hang before they walk', keys: [
    K(R.criancas, 'kid', 'MS', 20, -6, 38, {push: 1.07, settle: [0.1, 0.25]})]},
  {name: 'carteiro', why: 'the mailman rides a zipline', keys: [
    K(R.carteiro, 'youngman', 'MS', 25, 0, 44, {push: 1.04, settle: [0.05, 0.2], track: 14})]},
  {name: 'castigo', why: 'the worst punishment: losing your rope', keys: [
    K(R.castigo, ['rancher', 'cop'], 'MS', 15, 4, 42, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('castigo', 'losing') - 0.1, 'rancher', 'MCU', -10, 3, 34, {move: 'dolly', lead: 0.05, dur: 0.35, push: 1.06})]},
  {name: 'regra', why: 'the one rule: NEVER LOOK DOWN', keys: [
    K(R.regra, ['grandma', 'prop:sign'], 'MS', 25, 4, 40, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('regra', 'never') - 0.1, 'grandma', 'MCU', 15, 2, 32, {move: 'pullpush', bump: 0.15, lead: 0.05, dur: 0.4, push: 1.08})]},
  {name: 'yousee', why: 'YOU SEE: the clouds hold the city up only while nobody notices the height', keys: [
    K(R.yousee, 'prop:cloudFace', 'MS', 0, -6, 40, {push: 1.06, settle: [0.1, 0.25]}),
    K(26.2, 'man', 'MS', 25, 18, 40, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.05})]},
  {name: 'vazio', why: 'stare too long and the emptiness stares back', keys: [
    K(R.vazio, 'prop:void', 'FS', 0, 82, 50, {push: 1.1, settle: [0.05, 0.2]}),
    K(t('vazio', 'stares') - 0.1, 'man', 'MCU', 10, -20, 34, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.06})]},
  {name: 'corda', why: 'once a year a house wakes up with its rope cut', keys: [
    K(R.corda, 'prop:cut', 'MS', 10, 2, 44, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('corda', 'nobody') - 0.1, ['woman', 'man', 'kid', 'grandma'], 'MS', 160, 4, 44, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'creepy', why: 'kinda creepy, right? (grandma, scissors behind her back)', keys: [
    K(R.creepy, ['grandma', 'prop:scissors'], 'MCU', 30, 2, 34, {push: 1.08, settle: [0.05, 0.2]})]},
  {name: 'bordao', why: 'sign-off (sepia)', keys: [K(R.bordao, 'prop:city', 'FS', 6, -4, 50, {push: 0.93, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'fallen.'), a: 0.6, z: 0.014}, {t: t('castigo', 'rope.'), a: 0.6, z: 0.014}, {t: t('regra', 'down.'), a: 0.7, z: 0.016},
  {t: t('vazio', 'back.'), a: 0.7, z: 0.016}, {t: t('corda', 'cut…'), a: 0.6, z: 0.014}];
export const WHIPS: Whip[] = [{t: R.vertis, s: 1}, {t: R.pontes, s: -1}, {t: R.criancas, s: 1}, {t: R.carteiro, s: -1}, {t: R.regra, s: 1}, {t: R.vazio, s: -1}, {t: R.corda, s: 1}];
export const FLASHES: Flash[] = [{t: R.vazio + 1.6, a: 0.2}];
