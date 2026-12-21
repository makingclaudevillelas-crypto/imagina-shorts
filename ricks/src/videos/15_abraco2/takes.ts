// CAMERA "A internet do abraço – Parte 2"
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  lapHand: [[-4.6, 1.0, 6.85], [0.25, 0.2, 0.2]],
  lap: [[-5.55, 0.6, 5.0], [0.22, 0.15, 0.18]],
  hud: [[-5.95, 2.05, 6.35], [0.45, 0.3, 0.1]],
  hugHud: [[-6.0, 1.5, 6.35], [0.6, 0.85, 0.3]],
  clock: [[10.6, 3.2, 7.75], [0.5, 0.6, 0.3]],
  crow: [[-4.4, 0.9, 6.0], [0.6, 0.8, 0.2]],
} as any;
export const TAKES: Take[] = [
  {name: 'faltam', why: 'HOOK: 28 minutes left on the laptop', keys: [
    K(R.faltam, 'prop:lapHand', 'CU', 10, 20, 30, {push: 1.1, settle: [0, 0.01]}),
    K(1.6, 'shopper2', 'MCU', -10, 3, 34, {move: 'pullpush', bump: 0.1, lead: 0.1, dur: 0.4, push: 1.05})]},
  {name: 'clara', why: 'the only person: Clara on the bench', keys: [
    K(R.clara, ['shopper2', 'shopper'], 'MS', 30, 6, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('clara', 'clara'), 'shopper', 'MCU', 10, 3, 34, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.06})]},
  {name: 'perto', why: 'he gets close, stiff', keys: [K(R.perto, ['shopper2', 'shopper'], 'MS', 20, 5, 36, {push: 1.05, arc: 10, settle: [0.12, 0.25], track: 12})]},
  {name: 'espantalho', why: 'arms open like a scarecrow', keys: [
    K(R.espantalho, 'shopper2', 'MS', 0, 4, 36, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('espantalho', 'espantalho'), ['shopper2', 'prop:crow'], 'MS', 15, 5, 36, {move: 'pullpush', bump: 0.1, lead: 0.05, dur: 0.35, push: 1.04})]},
  {name: 'abracou', why: 'she laughs and hugs him', keys: [K(R.abracou, ['shopper', 'shopper2'], 'MS', 10, 5, 36, {push: 1.08, arc: 12, settle: [0.12, 0.25]})]},
  {name: 'sinal', why: 'the signal comes: one bar, two', keys: [
    K(R.sinal, 'prop:hugHud', 'MS', -10, 6, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('sinal', 'uma'), 'prop:hud', 'MCU', 0, 4, 34, {move: 'dolly', lead: 0.1, dur: 0.3, push: 1.05}),
    K(t('sinal', 'duas.'), 'prop:hud', 'CU', 5, 3, 32, {move: 'dolly', lead: 0.05, dur: 0.25, push: 1.04})]},
  {name: 'ruim', why: 'awkward hug = bad internet: stuck at 3 %', keys: [
    K(R.ruim, 'prop:hugHud', 'MS', 20, 5, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('ruim', 'arquivo'), 'prop:lap', 'CU', 10, 25, 30, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.06})]},
  {name: 'explicou', why: 'Clara explains: the more sincere the hug, the faster the internet', keys: [
    K(R.explicou, 'shopper', 'MCU', 25, 3, 34, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('explicou', 'sincero'), 'prop:hugHud', 'MS', 15, 6, 36, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'relaxar', why: 'he tries to relax: 5 %', keys: [
    K(R.relaxar, 'shopper2', 'MCU', 25, 3, 34, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('relaxar', 'cinco'), 'prop:hud', 'CU', 0, 3, 32, {move: 'dolly', lead: 0.05, dur: 0.25, push: 1.04})]},
  {name: 'piada', why: 'a joke: 12 %', keys: [
    K(R.piada, 'prop:hugHud', 'MS', 15, 5, 36, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('piada', 'doze.'), 'prop:hud', 'CU', 0, 3, 32, {move: 'dolly', lead: 0.05, dur: 0.25, push: 1.04})]},
  {name: 'confessou', why: 'she confesses she hated hugs too: 40 %', keys: [
    K(R.confessou, 'shopper', 'MCU', 20, 3, 34, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('confessou', 'quarenta.'), 'prop:hud', 'CU', 0, 3, 32, {move: 'dolly', lead: 0.05, dur: 0.25, push: 1.04})]},
  {name: 'riram', why: 'they laugh together: 70 %', keys: [
    K(R.riram, 'prop:hugHud', 'MS', 20, 5, 36, {push: 1.05, arc: -10, settle: [0.12, 0.25]}),
    K(t('riram', 'setenta.'), 'prop:hud', 'CU', 0, 3, 32, {move: 'dolly', lead: 0.05, dur: 0.25, push: 1.04})]},
  {name: 'meianoite', why: 'one minute to midnight: they forgot the laptop', keys: [
    K(R.meianoite, 'prop:clock', 'MCU', 0, -6, 36, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('meianoite', 'eles'), ['shopper', 'shopper2', 'prop:lap'], 'FS', 25, 6, 40, {move: 'arc', lead: 0.1, dur: 0.7, push: 1.04})]},
  {name: 'noventa', why: '99 %', keys: [K(R.noventa, 'prop:hud', 'CU', 0, 3, 30, {push: 1.12, settle: [0.12, 0.25]})]},
  {name: 'bateria', why: 'and right then: the battery dies', keys: [
    K(R.bateria, 'prop:lap', 'MCU', 15, 20, 32, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('bateria', 'acabou.') - 0.1, 'prop:lap', 'CU', 5, 25, 28, {move: 'dolly', lead: 0.05, dur: 0.2, push: 1.08})]},
  {name: 'fim', why: 'end card', keys: [K(R.fim, ['shopper', 'shopper2'], 'MS', 10, 5, 36, {push: 1.06})]},
];
export const KICKS: Kick[] = [{t: t('espantalho', 'espantalho'), a: 0.5, z: 0.012}, {t: t('abracou', 'abraçou.'), a: 0.5, z: 0.012}, {t: t('sinal', 'uma'), a: 0.3, z: 0.008}, {t: t('sinal', 'duas.'), a: 0.3, z: 0.008},
  {t: t('ruim', 'três'), a: 0.5, z: 0.012}, {t: t('confessou', 'quarenta.'), a: 0.5, z: 0.012}, {t: t('riram', 'setenta.'), a: 0.5, z: 0.012}, {t: t('noventa', 'noventa'), a: 0.6, z: 0.014}, {t: t('bateria', 'acabou.'), a: 0.8, z: 0.018}];
export const WHIPS: Whip[] = [{t: R.sinal, s: 1}, {t: R.meianoite, s: -1}];
export const FLASHES: Flash[] = [{t: t('bateria', 'acabou.'), a: 0.35}];
