// CÂMERA Lei 51: gancho = moço cantando e o ônibus freando; carimbo; o Beto desafina e o ônibus passa direto (2x, câmera do lado da
// fachada pra ver o ônibus); na esquina da Cida o ônibus para; PISTA = gaiola com pano de prato em close; o Beto levanta o pano; FREEZE;
// o papagaio do prefeito cantando o jingle (SLAM); a letra da lei; o prefeito no ponto errado; loop.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {LEI_T} from './look';
import {P_CIDA} from './stage';
const t = T;
const G: [number, number, number] = [P_CIDA[0] + 0.5, 0.8, P_CIDA[2] - 0.3];
export const PROPS: Props = {cage: [G, [0.35, 0.45, 0.35]], bus: [[P_CIDA[0] + 1.0, 1.5, 9.6], [3, 1.3, 1.2]]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'GANCHO: ele canta e o ônibus para', keys: [K(R.hook, 'shopper2', 'MS', 160, 5, 42, {push: 1.07, settle: [0, 0.01]}),
    K(t('hook', 'canta.') - 0.1, 'shopper2', 'MCU', 165, 4, 34, {move: 'pullpush', bump: 0.2, lead: 0.05, dur: 0.3, push: 1.05})]},
  {name: 'lei', why: 'LEI 51 carimbada', keys: [K(R.lei, 'prefeito', 'MCU', 8, 4, 34, {push: 1.08, settle: [0.05, 0.2]}),
    K(LEI_T() - 0.05, 'prefeito', 'MS', 8, 4, 38, {move: 'pullpush', bump: 0.2, lead: 0.03, dur: 0.25, push: 1.04})]},
  {name: 'beto', why: 'o Beto canta desafinado, o ônibus passa direto. Duas vezes.', keys: [K(R.beto, 'beto', 'MCU', 165, 4, 34, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('beto', 'passou') - 0.6, 'beto', 'MS', 160, 6, 46, {move: 'dolly', lead: 0.05, dur: 0.4, push: 1.03}),
    K(t('beto', 'Duas') - 0.1, 'beto', 'MCU', 170, 4, 32, {move: 'pullpush', bump: 0.15, lead: 0.04, dur: 0.25, push: 1.05})]},
  {name: 'cida', why: 'na esquina de baixo, todo ônibus para no ponto da Dona Cida', keys: [K(R.cida, 'cida', 'MS', 160, 6, 44, {push: 1.05, settle: [0.05, 0.25]})]},
  {name: 'gaiola', why: 'PISTA: ela nem abre a boca; tricô; gaiola coberta com pano de prato', keys: [K(R.gaiola, 'cida', 'MCU', 20, 4, 32, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('gaiola', 'gaiola') - 0.1, 'prop:cage', 'MCU', 25, 10, 30, {move: 'dolly', lead: 0.05, dur: 0.45, push: 1.06})]},
  {name: 'pano', why: 'o Beto, sem voz, levanta o pano', keys: [K(R.pano, ['beto', 'cida'], 'MS', 15, 6, 40, {push: 1.05, settle: [0.05, 0.25], track: 8}),
    K(t('pano', 'levantou') - 0.1, ['beto', 'prop:cage'], 'MS', 20, 8, 36, {move: 'pullpush', bump: 0.15, lead: 0.04, dur: 0.25, push: 1.05})]},
  {name: 'ateque', why: 'FREEZE: até que...', keys: [K(R.ateque, 'prop:cage', 'MCU', 10, 6, 30, {push: 1.0, settle: [0, 0.05]})]},
  {name: 'virada', why: 'SLAM: o papagaio sumido do prefeito cantando o jingle', keys: [K(R.virada, 'prop:cage', 'MCU', 15, 8, 30, {push: 1.07, settle: [0.05, 0.2]}),
    K(t('virada', 'jingle') - 0.1, ['beto', 'prop:cage'], 'MS', 25, 8, 38, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.04})]},
  {name: 'lei2', why: 'a lei diz quem canta, não quem embarca', keys: [K(R.lei2, 'cida', 'MS', 160, 5, 40, {push: 1.05, settle: [0.05, 0.2]})]},
  {name: 'prefeito', why: 'o prefeito no ponto errado cantando pro papagaio voltar', keys: [K(R.prefeito, 'prefeito', 'MS', 12, 5, 36, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('prefeito', 'voltar.') - 0.1, 'prefeito', 'MCU', 8, 4, 32, {move: 'pullpush', bump: 0.18, lead: 0.04, dur: 0.25, push: 1.05})]},
  {name: 'bordao', why: 'bordão em sépia, quadro do gancho (loop)', keys: [K(R.bordao, 'shopper2', 'MS', 160, 5, 42, {push: 1.03, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'canta.'), a: 0.8, z: 0.02}, {t: LEI_T(), a: 1.0, z: 0.035}, {t: t('beto', 'passou'), a: 0.7, z: 0.02}, {t: t('beto', 'Duas'), a: 0.7, z: 0.02},
  {t: t('pano', 'levantou'), a: 0.6, z: 0.015}, {t: R.virada, a: 1.0, z: 0.03}, {t: t('prefeito', 'voltar.'), a: 0.7, z: 0.02}];
export const WHIPS: Whip[] = [{t: R.lei, s: 1}, {t: R.beto, s: -1}, {t: R.cida, s: 1}, {t: R.gaiola, s: -1}, {t: R.lei2, s: 1}, {t: R.prefeito, s: -1}];
export const FLASHES: Flash[] = [{t: LEI_T(), a: 0.3}, {t: R.virada, a: 0.35}];
