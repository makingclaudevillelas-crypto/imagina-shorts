// CÂMERA Lei 50: gancho = selfie com flash e "-1 MIN"; carimbo; ninguém tira selfie; prefeito em toda foto envelhecendo; churrasco com a Cida
// tirando a foto (+1 MIN voa pra ela); PISTA = cabelo nascendo preto; FREEZE; a Juju lê a lei (SLAM); juventude; prefeito velho; loop.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {LEI_T} from './look';
import {OLD_T, HAIR_T} from './stage';
const t = T;
export const PROPS: Props = {grill: [[-2.6, 0.8, 5.2], [0.6, 0.6, 0.4]]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'GANCHO: selfie, flash, -1 minuto de vida', keys: [K(R.hook, ['youngwoman', 'beto'], 'MS', 12, 4, 38, {push: 1.07, settle: [0, 0.01]}),
    K(t('hook', 'minuto') - 0.1, 'youngwoman', 'MCU', 18, 4, 32, {move: 'pullpush', bump: 0.2, lead: 0.05, dur: 0.3, push: 1.05})]},
  {name: 'lei', why: 'LEI 50 carimbada', keys: [K(R.lei, 'prefeito', 'MCU', -8, 4, 34, {push: 1.08, settle: [0.05, 0.2]}),
    K(LEI_T() - 0.05, 'prefeito', 'MS', -8, 4, 38, {move: 'pullpush', bump: 0.2, lead: 0.03, dur: 0.25, push: 1.04})]},
  {name: 'ninguem', why: 'ninguém mais tirava selfie', keys: [K(R.ninguem, ['beto', 'man'], 'MS', 0, 6, 42, {push: 1.05, settle: [0.05, 0.25], arc: 10})]},
  {name: 'pref', why: 'o prefeito em toda foto, toda inauguração... e envelhecia', keys: [K(R.pref, 'prefeito', 'MS', 15, 6, 38, {push: 1.06, settle: [0.05, 0.25]}),
    K(OLD_T() - 0.08, 'prefeitoVelho', 'MCU', 10, 4, 32, {move: 'pullpush', bump: 0.2, lead: 0.04, dur: 0.25, push: 1.06})]},
  {name: 'cida', why: 'churrasco: "deixa que a vó tira!"', keys: [K(R.cida, ['cida', 'woman'], 'MS', 30, 8, 42, {push: 1.05, settle: [0.05, 0.25]}),
    K(t('cida', 'Deixa') - 0.1, 'cida', 'MCU', 20, 4, 32, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.06})]},
  {name: 'cabelo', why: 'PISTA: o cabelo branco nasce preto', keys: [K(R.cabelo, 'cida', 'MCU', 10, 8, 28, {push: 1.08, settle: [0.05, 0.2]})]},
  {name: 'ateque', why: 'FREEZE: até que...', keys: [K(R.ateque, 'cidaJovem', 'MCU', 5, 2, 30, {push: 1.0, settle: [0, 0.05]})]},
  {name: 'virada', why: 'SLAM: a Juju lê a lei: o minuto vai pra quem aperta o botão', keys: [K(R.virada, 'juju', 'MCU', 12, 8, 34, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('virada', 'O') - 0.08, 'juju', 'MCU', 5, 6, 28, {move: 'pullpush', bump: 0.22, lead: 0.04, dur: 0.25, push: 1.05}),
    K(t('virada', 'botão.') - 0.1, ['juju', 'cidaJovem'], 'MS', 20, 6, 38, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.04})]},
  {name: 'juventude', why: 'a Dona Cida tá colecionando juventude', keys: [K(R.juventude, 'cidaJovem', 'MCU', 15, 4, 32, {push: 1.07, settle: [0.05, 0.2]})]},
  {name: 'prefeito', why: 'e o prefeito? não sai de uma foto', keys: [K(R.prefeito, 'prefeitoVelho', 'MS', -10, 5, 36, {push: 1.06, settle: [0.05, 0.2]})]},
  {name: 'bordao', why: 'bordão em sépia, quadro do gancho (loop)', keys: [K(R.bordao, ['youngwoman', 'beto'], 'MS', 12, 4, 38, {push: 1.03, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'foto') + 0.1, a: 0.8, z: 0.02}, {t: LEI_T(), a: 1.0, z: 0.035}, {t: OLD_T(), a: 0.8, z: 0.02}, {t: t('cida', 'tira!"'), a: 0.7, z: 0.02},
  {t: HAIR_T(), a: 0.8, z: 0.02}, {t: t('virada', 'O'), a: 1.0, z: 0.03}];
export const WHIPS: Whip[] = [{t: R.lei, s: 1}, {t: R.ninguem, s: -1}, {t: R.pref, s: 1}, {t: R.cida, s: -1}, {t: R.juventude, s: 1}, {t: R.prefeito, s: -1}];
export const FLASHES: Flash[] = [{t: LEI_T(), a: 0.3}, {t: t('virada', 'O'), a: 0.3}];
