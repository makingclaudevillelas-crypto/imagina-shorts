// CÂMERA Lei 47 — manual de retenção: gancho já em ação (troca de idade no quadro 1), carimbo da lei com SLAM, pista (cadeira de praia) em close,
// montagem das filas com whip a cada "fila", FREEZE no "Até que…", virada com push forte, final = enquadramento do gancho (loop).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {LEI_T} from './look';
const t = T;
export const PROPS: Props = {
  painel: [[7.4, 2.7, 4.4], [0.75, 0.45, 0.1]],
  ponto: [[13.6, 1.4, 7.8], [0.5, 1.2, 0.3]],
  bus: [[13.0, 1.5, 9.6], [3.0, 1.3, 1.2]],
  car: [[0.9, 0.8, 5.9], [0.5, 0.5, 0.4]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'GANCHO: a moça pega a senha e vira criança', keys: [
    K(R.hook, ['youngwoman', 'beto'], 'MS', 14, 4, 38, {push: 1.07, settle: [0, 0.01]}),
    K(t('hook', 'idade') - 0.1, ['girl', 'beto'], 'MS', 18, 3, 36, {move: 'pullpush', bump: 0.18, lead: 0.05, dur: 0.3, push: 1.05})]},
  {name: 'senha', why: 'o painel de senha não para', keys: [K(R.senha, ['beto', 'prop:painel'], 'MS', 18, 10, 40, {push: 1.06, settle: [0.05, 0.2]})]},
  {name: 'lei', why: 'LEI 47 carimbada pelo prefeito', keys: [K(R.lei, 'prefeito', 'MCU', 8, 4, 34, {push: 1.08, settle: [0.05, 0.2]}),
    K(LEI_T() - 0.05, 'prefeito', 'MS', 8, 4, 38, {move: 'pullpush', bump: 0.2, lead: 0.03, dur: 0.25, push: 1.04})]},
  {name: 'beto', why: 'Beto chega às 5h e pega a senha 18', keys: [K(R.beto, ['beto', 'prop:painel'], 'MS', -12, 6, 40, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('beto', 'dezoito.') - 0.08, 'beto', 'MCU', -6, 4, 32, {move: 'pullpush', bump: 0.18, lead: 0.04, dur: 0.25, push: 1.05})]},
  {name: 'cida', why: 'Dona Cida chega por último, sem pressa, com a CADEIRA DE PRAIA (pista)', keys: [
    K(R.cida, 'cida', 'MS', 20, 5, 38, {push: 1.05, settle: [0.05, 0.25], track: 8}),
    K(t('cida', 'cadeira') - 0.1, 'cida', 'MCU', 30, 6, 32, {move: 'dolly', lead: 0.05, dur: 0.4, push: 1.06}),
    K(t('cida', 'noventa.') - 0.1, 'cida', 'MS', 15, 6, 36, {move: 'pullpush', bump: 0.15, lead: 0.04, dur: 0.25, push: 1.04})]},
  {name: 'espera', why: 'jovem e lindo... passou o dia nas filas (banco, padaria, ônibus)', keys: [
    K(R.espera, 'beto', 'MCU', 10, 4, 34, {push: 1.07, settle: [0.05, 0.2]}),
    K(t('espera', 'passou') - 0.12, 'beto', 'MS', 25, 6, 40, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.05}),
    K(t('espera', 'padaria,') - 0.12, 'beto', 'MS', -20, 6, 40, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.05}),
    K(t('espera', 'ônibus.') - 0.12, 'beto', 'MS', 15, 5, 40, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.05})]},
  {name: 'ateque', why: 'FREEZE: até que...', keys: [K(R.ateque, 'beto', 'MCU', 5, 2, 30, {push: 1.0, settle: [0, 0.05]})]},
  {name: 'virada', why: 'SLAM: a Cida passa na frente de todo mundo', keys: [K(R.virada, ['cida', 'beto'], 'MS', 20, 5, 40, {push: 1.06, settle: [0.05, 0.2], track: 8}),
    K(t('virada', 'mundo.') - 0.1, 'cida', 'MCU', 15, 4, 32, {move: 'pullpush', bump: 0.2, lead: 0.04, dur: 0.25, push: 1.05})]},
  {name: 'pref', why: 'preferencial em tudo + ônibus da praia de graça', keys: [K(R.pref, ['cida', 'beto'], 'MS', 15, 6, 34, {push: 1.05, settle: [0.05, 0.25]}),
    K(t('pref', 'ônibus') - 0.1, 'cida', 'MS', 172, 6, 42, {move: 'whip', lead: 0.05, dur: 0.25, blur: 1, push: 1.04}),
    K(t('pref', 'graça.') - 0.15, 'cida', 'MCU', 168, 4, 34, {move: 'pullpush', bump: 0.18, lead: 0.04, dur: 0.25, push: 1.05})]},
  {name: 'bebe', why: 'o prefeito pegou a senha 1: o dia no carrinho', keys: [K(R.bebe, 'prop:car', 'MCU', 12, 6, 34, {push: 1.07, settle: [0.05, 0.2]})]},
  {name: 'bordao', why: 'bordão em sépia, mesmo quadro do gancho (loop)', keys: [K(R.bordao, ['girl', 'beto'], 'MS', 18, 3, 36, {push: 1.03, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'idade'), a: 0.8, z: 0.02}, {t: LEI_T(), a: 1.0, z: 0.035}, {t: t('beto', 'dezoito.'), a: 0.6, z: 0.015},
  {t: t('cida', 'noventa.'), a: 0.6, z: 0.015}, {t: R.virada, a: 1.0, z: 0.03}, {t: t('pref', 'graça.'), a: 0.7, z: 0.02}, {t: t('bebe', 'carrinho.'), a: 0.6, z: 0.015}];
export const WHIPS: Whip[] = [{t: R.senha, s: 1}, {t: R.beto, s: -1}, {t: R.cida, s: 1}, {t: R.espera, s: -1}, {t: R.pref, s: 1}, {t: R.bebe, s: -1}];
export const FLASHES: Flash[] = [{t: LEI_T(), a: 0.3}, {t: R.virada, a: 0.35}, {t: t('hook', 'idade'), a: 0.25}];
