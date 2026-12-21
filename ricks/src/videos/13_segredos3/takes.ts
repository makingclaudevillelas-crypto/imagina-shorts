// CAMERA "A loja dos segredos – Parte 3"
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  book: [[1.05, 0.83, -1.45], [0.2, 0.1, 0.2]],
  cup: [[1.38, 0.86, -1.42], [0.12, 0.12, 0.1]],
  table: [[1.2, 0.85, -1.5], [0.6, 0.25, 0.45]],
  portrait: [[3.45, 1.75, -0.25], [0.05, 0.45, 0.4]],
  desk: [[0, 1.0, -0.55], [1.0, 0.4, 0.4]],
  dog: [[0.1, 0.35, 7.0], [0.55, 0.3, 0.25]],
  door: [[3.4, 1.2, 1.6], [0.1, 1.0, 0.6]],
  vase: [[2.55, 1.05, 0.55], [0.25, 0.3, 0.25]],
  sky: [[0, 2.4, 6.5], [2.2, 1.2, 1.0]],
} as any;
export const TAKES: Take[] = [
  {name: 'cozinha', why: 'HOOK: the red book on the kitchen table next to mum’s cup', keys: [
    K(R.cozinha, 'prop:book', 'CU', 15, 35, 30, {push: 1.1, settle: [0, 0.01]}),
    K(t('cozinha', 'xícara'), ['youngwoman', 'prop:table'], 'MS', 30, 6, 36, {move: 'pullpush', bump: 0.12, lead: 0.1, dur: 0.5, push: 1.04})]},
  {name: 'mae', why: 'mum walks in, sees her daughter, sighs', keys: [
    K(R.mae, ['woman', 'youngwoman'], 'FS', 20, 6, 38, {push: 1.04, settle: [0.12, 0.25], track: 12}),
    K(t('mae', 'suspirou'), 'woman', 'MCU', 5, 3, 34, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.06})]},
  {name: 'sim', why: 'SIM: the owner portrait flips from ? to mum', keys: [
    K(R.sim, 'woman', 'MCU', -10, 3, 34, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('sim', 'dona'), 'prop:portrait', 'MCU', -80, 4, 34, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.08})]},
  {name: 'abriu', why: 'flashback (sepia): mum opening the store; little Duda never told her anything', keys: [
    K(R.abriu, ['woman', 'prop:desk'], 'MS', 15, 8, 38, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('abriu', 'porque'), 'kid', 'MCU', -15, 2, 34, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.06})]},
  {name: 'paginas', why: 'and the pages all over town?', keys: [K(R.paginas, 'man', 'FS', 20, -10, 42, {push: 1.05, arc: 10, settle: [0.12, 0.25]})]},
  {name: 'biscoito', why: 'Biscoito the dog trots by with a page in his mouth', keys: [
    K(R.biscoito, 'prop:dog', 'MS', 20, 10, 38, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('biscoito', 'cachorro'), 'prop:dog', 'MCU', -10, 6, 34, {move: 'arc', lead: 0.1, dur: 0.8, push: 1.04})]},
  {name: 'porta', why: 'the whole town knocking at the door', keys: [
    K(R.porta, 'prop:door', 'MS', -40, 4, 38, {push: 1.06, settle: [0.12, 0.25]}),
    K(25.6, ['youngwoman', 'woman'], 'MS', 30, 6, 36, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.04})]},
  {name: 'tremeu', why: 'Duda shaking: her secret is on the last page', keys: [
    K(R.tremeu, 'youngwoman', 'MCU', -15, 3, 34, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('tremeu', 'última'), 'youngwoman', 'CU', 5, 0, 30, {move: 'dolly', lead: 0.1, dur: 0.8, push: 1.04, ease: 'lin'})]},
  {name: 'leu', why: 'mum reads it aloud: I broke grandma’s vase', keys: [
    K(R.leu, ['woman', 'youngwoman'], 'MS', 25, 6, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('leu', 'fui'), 'woman', 'MCU', 10, 3, 34, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.05}),
    K(t('leu', 'vaso'), 'prop:vase', 'MCU', 20, 6, 34, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.06})]},
  {name: 'silencio', why: 'silence', keys: [K(R.silencio, ['woman', 'youngwoman', 'grandma'], 'FS', 0, 8, 40, {push: 1.04, settle: [0.12, 0.25]})]},
  {name: 'vo', why: 'grandma gets up from the sofa, slowly', keys: [
    K(R.vo, 'grandma', 'MS', -20, 6, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('vo', 'devagar'), 'grandma', 'MCU', -5, 3, 34, {move: 'dolly', lead: 0.1, dur: 0.9, push: 1.05, ease: 'lin'})]},
  {name: 'querida', why: "it's fine, dear: I had already broken it. Twice.", keys: [
    K(R.querida, 'grandma', 'MCU', -15, 3, 34, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('querida', 'eu'), ['grandma', 'youngwoman'], 'MS', 15, 5, 36, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04}),
    K(t('querida', 'duas'), 'grandma', 'CU', 0, 0, 30, {move: 'dolly', lead: 0.05, dur: 0.25, push: 1.06})]},
  {name: 'dentadura', why: 'the store delivers grandma new dentures, for free', keys: [
    K(R.dentadura, ['grandma', 'youngwoman', 'woman'], 'MS', 10, 6, 38, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('dentadura', 'dentadura') - 0.2, 'grandma', 'MCU', -10, 4, 34, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.06})]},
  {name: 'bordao', why: 'sign-off (sepia)', keys: [K(R.bordao, ['grandma', 'youngwoman'], 'MS', 5, 5, 36, {push: 0.94, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('sim', 'sim'), a: 0.6, z: 0.014}, {t: t('sim', 'era'), a: 0.6, z: 0.014}, {t: 24.3, a: 0.4, z: 0.01}, {t: 25.0, a: 0.4, z: 0.01}, {t: 25.7, a: 0.4, z: 0.01},
  {t: t('leu', 'vaso'), a: 0.6, z: 0.014}, {t: t('querida', 'duas'), a: 0.7, z: 0.016}, {t: t('dentadura', 'dentadura'), a: 0.6, z: 0.014}];
export const WHIPS: Whip[] = [{t: R.abriu, s: 1}, {t: R.paginas, s: -1}, {t: R.porta, s: 1}];
export const FLASHES: Flash[] = [{t: t('sim', 'era'), a: 0.3}, {t: t('dentadura', 'dentadura'), a: 0.25}];
