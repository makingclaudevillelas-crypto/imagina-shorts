// CAMERA "A internet do abraço – Parte 1"
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  booth: [[3.2, 1.5, 5.4], [0.9, 1.1, 0.4]],
  boothSign: [[3.2, 2.5, 5.6], [0.8, 0.3, 0.1]],
  price: [[3.2, 0.62, 5.55], [0.6, 0.3, 0.1]],
  desk: [[0, 1.1, -1.2], [2.4, 0.8, 0.6]],
  tv: [[-3.3, 1.25, -0.9], [0.1, 0.4, 0.7]],
  lap: [[1.25, 0.92, -1.35], [0.22, 0.15, 0.18]],
  clock: [[-1.0, 1.6, -2.9], [0.4, 0.4, 0.05]],
  cat: [[1.8, 0.25, 0.35], [0.9, 0.3, 0.4]],
  plank: [[1.45, 0.9, 6.75], [0.3, 0.8, 0.1]],
  bench: [[-6.0, 0.8, 5.1], [0.9, 0.7, 0.4]],
} as any;
export const TAKES: Take[] = [
  {name: 'regra', why: 'HOOK: people hugging on the street, a full wi-fi signal over them', keys: [
    K(R.regra, ['man', 'woman'], 'MS', 20, 6, 36, {push: 1.06, settle: [0, 0.01]}),
    K(t('regra', 'abraçando'), ['man', 'woman', 'goldman', 'grandma'], 'FS', -15, 8, 40, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'soltou', why: 'they let go: the signal drops', keys: [
    K(R.soltou, ['man', 'woman'], 'MS', 10, 4, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('soltou', 'caiu'), ['man', 'woman'], 'MCU', -10, 3, 34, {move: 'dolly', lead: 0.05, dur: 0.3, push: 1.06})]},
  {name: 'sozinho', why: 'nobody lives alone: the family hug on the sofa', keys: [
    K(R.sozinho, ['man', 'woman', 'kid'], 'MS', 15, 8, 36, {push: 1.06, arc: 10, settle: [0.12, 0.25]})]},
  {name: 'escritorio', why: 'the office: an 8-hour group hug', keys: [
    K(R.escritorio, 'prop:desk', 'FS', 0, 10, 40, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('escritorio', 'coletivo'), ['goldman', 'preacher', 'shopper', 'rancher'], 'MS', 25, 8, 36, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'gamer', why: 'the pro gamer plays glued to grandma', keys: [
    K(R.gamer, ['kid', 'grandma'], 'MS', 30, 5, 36, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('gamer', 'grudado'), 'prop:tv', 'MCU', 70, 4, 34, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.05}),
    K(t('gamer', 'avó'), ['kid', 'grandma'], 'MCU', 15, 3, 34, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.05})]},
  {name: 'aluguel', why: 'the rent-a-hug booth: per minute, discount for long videos', keys: [
    K(R.aluguel, 'prop:boothSign', 'MCU', 0, -6, 36, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('aluguel', 'profissão'), ['cop', 'goldman', 'prop:booth'], 'FS', 20, 6, 40, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04}),
    K(t('aluguel', 'cobra'), 'prop:price', 'CU', 0, 4, 32, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.06})]},
  {name: 'leo', why: 'Léo: the only one who hates hugs (dodges one)', keys: [
    K(R.leo, ['shopper2', 'woman'], 'MS', 20, 5, 36, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('leo', 'odeia'), 'shopper2', 'MCU', 10, 3, 34, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.06})]},
  {name: 'tabua', why: 'red and stiff as a plank', keys: [
    K(R.tabua, 'shopper2', 'CU', 0, 2, 30, {push: 1.08, settle: [0.12, 0.25]}),
    K(t('tabua', 'tábua'), ['shopper2', 'prop:plank'], 'MS', -15, 4, 36, {move: 'pullpush', bump: 0.12, lead: 0.05, dur: 0.35, push: 1.04})]},
  {name: 'tcc', why: 'night: his final thesis due at midnight', keys: [
    K(R.tcc, ['shopper2', 'prop:lap'], 'MS', 30, 6, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('tcc', 'meia-noite') - 0.2, 'prop:lap', 'CU', 10, 14, 30, {move: 'dolly', lead: 0.1, dur: 0.45, push: 1.08})]},
  {name: 'onze', why: 'the clock: 11:30', keys: [K(R.onze, 'prop:clock', 'MCU', 0, 0, 34, {push: 1.1, settle: [0.12, 0.25]})]},
  {name: 'mae', why: 'mum has travelled (phone message)', keys: [K(R.mae, 'shopper2', 'MCU', 15, 3, 34, {push: 1.08, settle: [0.12, 0.25]})]},
  {name: 'gato', why: 'even the cat runs away from him', keys: [K(R.gato, ['shopper2', 'prop:cat'], 'MS', 25, 6, 36, {push: 1.04, arc: 12, settle: [0.12, 0.25]})]},
  {name: 'ocupados', why: 'every rent-a-hugger is busy: OCUPADO', keys: [
    K(R.ocupados, 'prop:booth', 'MS', 0, 6, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('ocupados', 'ocupados'), ['shopper2', 'cop', 'goldman'], 'MS', 25, 6, 36, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.04})]},
  {name: 'notebook', why: 'he grabs the laptop and walks out into the night street', keys: [
    K(R.notebook, 'shopper2', 'MS', 30, 6, 36, {push: 1.03, settle: [0.12, 0.25], track: 14}),
    K(t('notebook', 'olhou'), 'shopper2', 'MCU', -10, 3, 34, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.05})]},
  {name: 'praca', why: 'only one person in the square: on the bench under the lamp', keys: [
    K(R.praca, ['shopper', 'prop:bench'], 'FS', 10, 6, 40, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('praca', 'pessoa'), 'shopper', 'MS', 15, 5, 36, {move: 'dolly', lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'vizinha', why: 'the 4th-floor neighbour he never even dared to greet', keys: [
    K(R.vizinha, 'shopper', 'MCU', 10, 3, 34, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('vizinha', 'aquela'), 'shopper2', 'MCU', -15, 3, 34, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.04}),
    K(t('vizinha', 'coragem'), 'shopper2', 'CU', -5, 0, 30, {move: 'dolly', lead: 0.1, dur: 0.6, push: 1.05})]},
  {name: 'fim', why: 'end card', keys: [K(R.fim, ['shopper2', 'shopper'], 'MS', 10, 5, 36, {push: 1.06})]},
];
export const KICKS: Kick[] = [{t: t('soltou', 'caiu'), a: 0.6, z: 0.014}, {t: t('leo', 'odeia'), a: 0.5, z: 0.012}, {t: t('tabua', 'tábua'), a: 0.6, z: 0.014},
  {t: t('tcc', 'meia-noite'), a: 0.6, z: 0.014}, {t: t('onze', 'onze'), a: 0.5, z: 0.012}, {t: t('ocupados', 'ocupados'), a: 0.5, z: 0.012}];
export const WHIPS: Whip[] = [{t: R.sozinho, s: 1}, {t: R.aluguel, s: -1}, {t: R.tcc, s: 1}, {t: R.ocupados, s: -1}, {t: R.notebook, s: 1}];
export const FLASHES: Flash[] = [{t: t('tcc', 'meia-noite'), a: 0.2}];
