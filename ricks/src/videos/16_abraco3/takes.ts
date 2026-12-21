// CAMERA "A internet do abraço – Parte 3"
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  lap: [[-5.55, 0.6, 5.0], [0.22, 0.15, 0.18]],
  hud: [[-6.0, 2.0, 6.35], [0.45, 0.3, 0.1]],
  hugHud: [[-6.0, 1.5, 6.35], [0.6, 0.85, 0.3]],
  clock: [[10.6, 3.2, 7.75], [0.5, 0.6, 0.3]],
  fridge: [[0.9, 1.2, -1.9], [0.5, 0.7, 0.4]],
  mast: [[2.6, 8.5, 9.3], [1.0, 3.0, 0.6]],
  cable: [[-6.2, 0.6, 6.4], [1.0, 0.7, 1.4]],
  day: [[0.2, 1.4, 6.4], [1.2, 1.3, 0.6]],
  hsign: [[1.4, 1.5, 6.5], [0.7, 0.3, 0.1]],
  door: [[3.4, 1.2, 1.6], [0.1, 1.0, 0.6]],
} as any;
export const TAKES: Take[] = [
  {name: 'bateria', why: 'HOOK: dead laptop at 1 %', keys: [
    K(R.bateria, 'prop:lap', 'CU', 10, 22, 28, {push: 1.1, settle: [0, 0.01]}),
    K(t('bateria', 'um'), 'prop:hugHud', 'MS', 15, 5, 36, {move: 'pullpush', bump: 0.12, lead: 0.1, dur: 0.5, push: 1.04})]},
  {name: 'meianoite', why: 'midnight on the street clock', keys: [K(R.meianoite, 'prop:clock', 'MCU', 0, -8, 36, {push: 1.08, settle: [0.12, 0.25]})]},
  {name: 'sincero', why: 'the hug got so sincere something strange happens: hearts', keys: [
    K(R.sincero, 'prop:hugHud', 'MS', -10, 5, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('sincero', 'estranha') - 0.4, ['shopper', 'shopper2'], 'MCU', 15, 3, 34, {move: 'arc', lead: 0.1, dur: 0.8, push: 1.04})]},
  {name: 'naocaiu', why: 'the signal did not drop: it went UP', keys: [
    K(R.naocaiu, 'prop:hud', 'CU', 0, 3, 32, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('naocaiu', 'subiu.'), 'prop:hugHud', 'MS', 0, -10, 38, {move: 'pullpush', bump: 0.15, lead: 0.05, dur: 0.35, push: 1.05})]},
  {name: 'cidade', why: 'the whole city downloads everything at once', keys: [K(R.cidade, ['cop', 'woman', 'goldman', 'kid', 'rancher'], 'FS', 10, 14, 40, {push: 1.06, arc: 12, settle: [0.12, 0.25]})]},
  {name: 'filme', why: 'films', keys: [K(R.filme, 'cop', 'MCU', 15, 3, 34, {push: 1.1, settle: [0.12, 0.2]})]},
  {name: 'musica', why: 'music', keys: [K(R.musica, 'woman', 'MCU', -15, 3, 34, {push: 1.1, settle: [0.12, 0.2]})]},
  {name: 'geladeira', why: 'even a fridge update', keys: [
    K(R.geladeira, ['grandma', 'prop:fridge'], 'MS', 20, 6, 36, {push: 1.04, settle: [0.12, 0.2]}),
    K(t('geladeira', 'geladeira'), 'prop:fridge', 'MCU', 10, 6, 34, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.06})]},
  {name: 'antenas', why: 'antennas lit up like a christmas tree: low angle tilt up', keys: [
    K(R.antenas, 'kid', 'MS', 20, 4, 36, {push: 1.04, settle: [0.12, 0.2]}),
    K(t('antenas', 'acenderam'), 'prop:mast', 'MS', 10, -22, 42, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'enviado', why: 'the thesis sends itself, pulling power from the lamp post', keys: [
    K(R.enviado, 'prop:cable', 'MS', 25, 14, 38, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('enviado', 'enviado'), 'prop:lap', 'CU', 10, 25, 30, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.06})]},
  {name: 'nota', why: 'grade: 10', keys: [K(R.nota, 'prop:lap', 'CU', 0, 25, 28, {push: 1.12, settle: [0.12, 0.25]})]},
  {name: 'prefeitura', why: 'next day: the mayor knocks on the door', keys: [
    K(R.prefeitura, ['goldman', 'prop:door'], 'MS', -30, 5, 38, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('prefeitura', 'porta'), ['goldman', 'shopper', 'shopper2'], 'MS', 20, 5, 38, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.04})]},
  {name: 'contrato', why: 'official contract: Léo + Clara = the city internet', keys: [
    K(R.contrato, ['goldman', 'shopper', 'shopper2'], 'MS', 15, 6, 38, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('contrato', 'internet'), 'prop:day', 'FS', -10, 8, 40, {move: 'pullpush', bump: 0.1, lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'horario', why: 'hugging 8 to 6, lunch break', keys: [
    K(R.horario, 'prop:hsign', 'MCU', 10, 4, 34, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('horario', 'almoço') - 0.2, ['shopper', 'shopper2'], 'MCU', -10, 3, 34, {move: 'arc', lead: 0.1, dur: 0.4, push: 1.05})]},
  {name: 'pago', why: 'best-paid hugger in the country: money rain', keys: [
    K(R.pago, ['shopper', 'shopper2'], 'MS', 15, -6, 36, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('pago', 'pago'), 'prop:day', 'FS', -15, -8, 40, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'soltar', why: 'and he could never let go again', keys: [
    K(R.soltar, ['shopper', 'shopper2'], 'MCU', 10, 3, 34, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('soltar', 'soltar.'), ['shopper', 'shopper2'], 'CU', 0, 0, 30, {move: 'dolly', lead: 0.05, dur: 0.3, push: 1.04})]},
  {name: 'bordao', why: 'sign-off (sepia)', keys: [K(R.bordao, ['shopper', 'shopper2'], 'MS', 0, 6, 36, {push: 0.93, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('bateria', 'acabou'), a: 0.5, z: 0.012}, {t: t('meianoite', 'ponto.'), a: 0.6, z: 0.014}, {t: t('naocaiu', 'subiu.'), a: 0.8, z: 0.018},
  {t: t('filme', 'filme,'), a: 0.4, z: 0.01}, {t: t('musica', 'música,'), a: 0.4, z: 0.01}, {t: t('geladeira', 'geladeira.'), a: 0.4, z: 0.01}, {t: t('nota', 'dez.'), a: 0.7, z: 0.016}, {t: t('soltar', 'soltar.'), a: 0.6, z: 0.014}];
export const WHIPS: Whip[] = [{t: R.cidade, s: 1}, {t: R.filme, s: -1}, {t: R.musica, s: 1}, {t: R.geladeira, s: -1}, {t: R.antenas, s: 1}, {t: R.prefeitura, s: -1}, {t: R.contrato, s: 1}];
export const FLASHES: Flash[] = [{t: t('naocaiu', 'subiu.'), a: 0.35}, {t: t('nota', 'dez.'), a: 0.3}];
