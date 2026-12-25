// CÂMERA Lei 48: gancho com a moça virando pedra no quadro; carimbo; fila parada; meia-noite com o relógio; PISTA na praça (pombo + conta
// de luz em close); Cida paga e o Beto volta; FREEZE; a bolsa abre e o carimbo sobe (SLAM); a lei nova 48-B; loop no quadro do gancho.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {LEI_T, LEI2_T} from './look';
import {STONE_T, UNSTONE_T} from './stage';
const t = T;
export const PROPS: Props = {
  painel: [[7.4, 2.7, 4.4], [0.75, 0.45, 0.1]],
  clock: [[10.6, 3.2, 7.75], [0.4, 0.5, 0.2]],
  estatua: [[-2.4, 2.1, 6.3], [0.5, 1.0, 0.4]],
  topo: [[-2.4, 2.75, 6.3], [0.35, 0.35, 0.3]],
  luz: [[-2.0, 2.0, 6.5], [0.3, 0.3, 0.2]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'GANCHO: a moça com o boleto vencido vira pedra na frente do Beto', keys: [
    K(R.hook, ['woman', 'beto'], 'MS', 12, 4, 38, {push: 1.07, settle: [0, 0.01]}),
    K(t('hook', 'estátua.') - 0.1, 'woman', 'MCU', 18, 4, 32, {move: 'pullpush', bump: 0.2, lead: 0.05, dur: 0.3, push: 1.05})]},
  {name: 'lei', why: 'LEI 48 carimbada', keys: [K(R.lei, 'prefeito', 'MCU', -8, 4, 34, {push: 1.08, settle: [0.05, 0.2]}),
    K(LEI_T() - 0.05, 'prefeito', 'MS', -8, 4, 38, {move: 'pullpush', bump: 0.2, lead: 0.03, dur: 0.25, push: 1.04})]},
  {name: 'fila', why: 'a fila do banco não anda', keys: [K(R.fila, ['beto', 'prop:painel'], 'MS', 20, 8, 40, {push: 1.06, settle: [0.05, 0.25]})]},
  {name: 'meia', why: 'meia-noite: o Beto vira pedra', keys: [K(R.meia, ['beto', 'prop:clock'], 'MS', -25, 8, 40, {push: 1.06, settle: [0.05, 0.25]}),
    K(STONE_T() - 0.08, 'beto', 'MCU', -15, 4, 32, {move: 'pullpush', bump: 0.22, lead: 0.04, dur: 0.25, push: 1.06})]},
  {name: 'praca', why: 'PISTA: a estátua do prefeito, pombo na cabeça, conta de luz na mão', keys: [
    K(R.praca, 'prop:estatua', 'MS', 20, 10, 40, {push: 1.06, settle: [0.05, 0.25], arc: 10}),
    K(t('praca', 'pombo') - 0.1, 'prop:topo', 'MCU', 15, 8, 30, {move: 'dolly', lead: 0.05, dur: 0.4, push: 1.06}),
    K(t('praca', 'conta') - 0.1, 'prop:luz', 'MCU', 30, 4, 30, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.06})]},
  {name: 'cida', why: 'Dona Cida paga o boleto, o Beto volta a se mexer, assustado', keys: [
    K(R.cida, ['cida', 'beto'], 'MS', 10, 5, 38, {push: 1.05, settle: [0.05, 0.25]}),
    K(UNSTONE_T() - 0.08, 'beto', 'MCU', 20, 4, 32, {move: 'pullpush', bump: 0.18, lead: 0.04, dur: 0.25, push: 1.05}),
    K(t('cida', 'perguntou') - 0.1, ['beto', 'cida'], 'MS', -10, 5, 38, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.04})]},
  {name: 'ateque', why: 'FREEZE: até que...', keys: [K(R.ateque, 'cida', 'MCU', 5, 2, 30, {push: 1.0, settle: [0, 0.05]})]},
  {name: 'virada', why: 'SLAM: a bolsa abre, o carimbo mora ali', keys: [K(R.virada, 'cida', 'MS', 10, 6, 34, {push: 1.07, settle: [0.05, 0.2]}),
    K(t('virada', 'Desde') - 0.1, ['cida', 'prop:estatua'], 'MS', 30, 8, 42, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.04}),
    K(t('virada', 'carimbo') - 0.1, 'cida', 'MS', 10, 6, 32, {move: 'pullpush', bump: 0.2, lead: 0.04, dur: 0.25, push: 1.05})]},
  {name: 'nova', why: 'a lei mais nova: idoso não paga boleto (48-B)', keys: [K(R.nova, ['cida', 'grandma'], 'MS', 12, 5, 38, {push: 1.05, settle: [0.05, 0.2]}),
    K(LEI2_T() - 0.05, ['cida', 'grandma'], 'MS', 12, 5, 40, {move: 'pullpush', bump: 0.2, lead: 0.03, dur: 0.25, push: 1.04})]},
  {name: 'bordao', why: 'bordão em sépia, mesmo quadro do gancho (loop)', keys: [K(R.bordao, ['woman', 'beto'], 'MS', 12, 4, 38, {push: 1.03, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'estátua.'), a: 0.9, z: 0.025}, {t: LEI_T(), a: 1.0, z: 0.035}, {t: STONE_T(), a: 0.9, z: 0.03}, {t: UNSTONE_T(), a: 0.6, z: 0.015},
  {t: t('virada', 'bolsa.'), a: 1.0, z: 0.03}, {t: LEI2_T(), a: 1.0, z: 0.035}];
export const WHIPS: Whip[] = [{t: R.lei, s: 1}, {t: R.fila, s: -1}, {t: R.praca, s: 1}, {t: R.cida, s: -1}, {t: R.nova, s: 1}];
export const FLASHES: Flash[] = [{t: LEI_T(), a: 0.3}, {t: STONE_T(), a: 0.45}, {t: t('hook', 'estátua.'), a: 0.35}, {t: UNSTONE_T(), a: 0.3}, {t: t('virada', 'bolsa.'), a: 0.35}, {t: LEI2_T(), a: 0.3}];
