// CÂMERA Lei 53: gancho com fogos e o contrato surgindo, punch-in em toda reação, whip entre os "dias", loop no bordão.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {LEI_T} from './look';
import {STAIRS} from './stage';
const t = T;
export const PROPS: Props = {esc: [[STAIRS[0], 0.6, STAIRS[2] - 0.75], [0.7, 0.6, 0.9]]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'GANCHO: virada com fogos, o contrato aparece na mão do Beto', keys: [K(R.hook, ['beto', 'cida'], 'MS', 6, 6, 38, {push: 1.08, settle: [0, 0.01], arc: 8}),
    K(t('hook', 'contrato.') - 0.15, 'beto', 'MS', 14, 4, 32, {move: 'pullpush', bump: 0.25, lead: 0.03, dur: 0.22, push: 1.05})]},
  {name: 'lei', why: 'o prefeito carimba a LEI 53 à meia-noite', keys: [K(R.lei, 'prefeito', 'MS', -8, 5, 38, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.06, arc: 10}),
    K(LEI_T() - 0.05, 'prefeito', 'MCU', 0, 3, 30, {move: 'pullpush', bump: 0.28, lead: 0.02, dur: 0.2, push: 1.03})]},
  {name: 'academia', why: 'dia 1: academia lotada na praça', keys: [K(R.academia, ['woman', 'man', 'juju'], 'MS', 12, 8, 46, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.06, arc: 12})]},
  {name: 'escada', why: 'dia 2: ninguém sobe a escada', keys: [K(R.escada, ['man', 'prop:esc'], 'MS', 25, 8, 42, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.05, arc: 10}),
    K(t('escada', 'escada.') - 0.1, 'woman', 'MCU', 0, 3, 30, {move: 'pullpush', bump: 0.2, lead: 0.03, dur: 0.22, push: 1.04})]},
  {name: 'neide', why: 'dia 3: a Dona Neide multada por um pastel', keys: [K(R.neide, 'grandma', 'MS', 6, 6, 36, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.07}),
    K(t('neide', 'pagou') - 0.12, 'grandma', 'MCU', 0, 3, 28, {move: 'pullpush', bump: 0.3, lead: 0.02, dur: 0.2, push: 1.04})]},
  {name: 'betori', why: 'o Beto ri de todo mundo', keys: [K(R.betori, ['beto', 'grandma'], 'MS', -12, 6, 40, {push: 1.06, settle: [0.05, 0.2], arc: 12}),
    K(t('betori', 'ele') - 0.1, 'beto', 'MCU', 8, 3, 30, {move: 'dolly', lead: 0.04, dur: 0.4, push: 1.04})]},
  {name: 'virada', why: 'flashback da virada: "esse ano eu fico rico!"', keys: [K(R.virada, 'beto', 'MS', 10, 10, 40, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.06, arc: 10}),
    K(t('virada', 'gritou:') - 0.1, 'beto', 'MCU', 0, 2, 28, {move: 'pullpush', bump: 0.3, lead: 0.02, dur: 0.2, push: 1.05})]},
  {name: 'contrato', why: 'o contrato voa até ele: multa de um milhão', keys: [K(R.contrato, 'beto', 'MS', 15, 6, 38, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.05}),
    K(t('contrato', 'multa') - 0.12, 'beto', 'MCU', 0, 3, 28, {move: 'pullpush', bump: 0.3, lead: 0.02, dur: 0.2, push: 1.04})]},
  {name: 'panico', why: 'o ano inteiro em pânico (o sol gira, os meses passam)', keys: [K(R.panico, 'beto', 'MS', -20, 8, 40, {move: 'dolly', lead: 0.04, dur: 0.6, push: 1.08, arc: 30})]},
  {name: 'cida', why: 'VIRADA: a Cida lê a letra miúda, a multa é paga pra ele mesmo', keys: [K(R.cida, ['cida', 'beto'], 'MS', 6, 5, 38, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.06}),
    K(t('cida', 'paga') - 0.12, 'beto', 'MCU', 0, 4, 30, {move: 'pullpush', bump: 0.3, lead: 0.02, dur: 0.2, push: 1.04})]},
  {name: 'bordao', why: 'bordão em sépia, volta pra virada (loop)', keys: [K(R.bordao, ['beto', 'cida'], 'MS', 6, 6, 38, {push: 1.03, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'contrato.'), a: 0.9, z: 0.03}, {t: LEI_T(), a: 1.2, z: 0.045}, {t: t('academia', 'lotou.'), a: 0.6, z: 0.015}, {t: t('neide', 'pastel.'), a: 0.8, z: 0.025},
  {t: t('virada', 'rico!".'), a: 1.0, z: 0.035}, {t: t('contrato', 'milhão.'), a: 1.1, z: 0.04}, {t: t('cida', 'mesmo.'), a: 1.2, z: 0.045}];
export const WHIPS: Whip[] = [{t: R.lei, s: 1}, {t: R.academia, s: -1}, {t: R.escada, s: 1}, {t: R.neide, s: -1}, {t: R.virada, s: 1}, {t: R.contrato, s: -1}, {t: R.cida, s: 1}];
export const FLASHES: Flash[] = [{t: LEI_T(), a: 0.35}, {t: t('virada', 'gritou:'), a: 0.3}, {t: t('cida', 'mesmo.'), a: 0.5}];
