// CÂMERA Especial 300: gancho = o prefeito sozinho na placa POP. 1 e, no "trezentos", a cidade lota (pullpush + flash); carimbo; a placa
// sobe 10/50/180 em close; PISTA = sininho no bolso; procura; FREEZE; a Cida vira pra câmera (SLAM) e aponta o botão; festa; metas; loop.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {LEI_T} from './look';
import {T300} from './stage';
const t = T;
export const PROPS: Props = {placa: [[0.4, 1.75, 5.0], [1.0, 0.6, 0.1]], rua: [[0.3, 1.2, 6.0], [2.4, 1.0, 0.8]]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'GANCHO: um morador só... e hoje tem trezentos (a cidade lota)', keys: [K(R.hook, ['prefeito', 'prop:placa'], 'MS', 10, 6, 38, {push: 1.07, settle: [0, 0.01]}),
    K(T300() - 0.08, 'prop:placa', 'MS', 8, 8, 48, {move: 'pullpush', bump: 0.25, lead: 0.04, dur: 0.3, push: 1.04})]},
  {name: 'lei', why: 'LEI 300: quem aperta um certo botão vira morador', keys: [K(R.lei, 'prefeito', 'MCU', 10, 4, 34, {push: 1.08, settle: [0.05, 0.2]}),
    K(LEI_T() - 0.05, 'prefeito', 'MS', 10, 4, 38, {move: 'pullpush', bump: 0.2, lead: 0.03, dur: 0.25, push: 1.04}),
    K(t('lei', 'vira') - 0.1, ['prefeito', 'youngwoman'], 'MS', 15, 5, 38, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.05})]},
  {name: 'placa', why: 'a placa não para: 10, 50, 180', keys: [K(R.placa, 'prop:placa', 'MCU', 0, 6, 32, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('placa', 'Dez.') - 0.08, 'prop:placa', 'MCU', -10, 6, 30, {move: 'pullpush', bump: 0.15, lead: 0.03, dur: 0.2, push: 1.04}),
    K(t('placa', 'Cinquenta.') - 0.08, 'prop:placa', 'MS', 10, 8, 36, {move: 'pullpush', bump: 0.15, lead: 0.03, dur: 0.2, push: 1.04}),
    K(t('placa', 'Cento') - 0.08, 'prop:placa', 'MS', 0, 8, 48, {move: 'pullpush', bump: 0.18, lead: 0.03, dur: 0.2, push: 1.04})]},
  {name: 'pista', why: 'PISTA: todo morador novo chega com um sininho tocando no bolso', keys: [K(R.pista, 'beto', 'MCU', 12, 4, 34, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('pista', 'todo') - 0.1, ['beto', 'girl'], 'MS', 15, 5, 38, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.04}),
    K(t('pista', 'sininho') - 0.1, 'girl', 'MCU', 20, 6, 30, {move: 'dolly', lead: 0.05, dur: 0.4, push: 1.06})]},
  {name: 'procura', why: 'ninguém acha o botão', keys: [K(R.procura, ['beto', 'juju'], 'MS', 0, 6, 42, {push: 1.04, settle: [0.05, 0.25], arc: 12})]},
  {name: 'ateque', why: 'FREEZE: até que...', keys: [K(R.ateque, 'cida', 'MCU', 30, 2, 30, {push: 1.0, settle: [0, 0.05]})]},
  {name: 'virada', why: 'SLAM: a Dona Cida vira pra câmera: o botão é o de se inscrever', keys: [K(R.virada, 'cida', 'MCU', 0, 4, 32, {push: 1.08, settle: [0.05, 0.2]}),
    K(t('virada', 'inscrever,') - 0.1, 'cida', 'MS', 0, 6, 36, {move: 'pullpush', bump: 0.15, lead: 0.04, dur: 0.25, push: 1.04})]},
  {name: 'inscrito', why: 'cada inscrito vira morador; a placa marca 300 INSCRITOS (festa)', keys: [K(R.inscrito, 'prop:placa', 'MS', -8, 8, 48, {push: 1.05, settle: [0.05, 0.25], arc: 10}),
    K(t('inscrito', 'trezentos') - 0.08, 'prop:placa', 'MS', 0, 8, 38, {move: 'pullpush', bump: 0.25, lead: 0.04, dur: 0.3, push: 1.05})]},
  {name: 'metas', why: 'meta de comentários (lei) e de curtidas (bolsa)', keys: [K(R.metas, 'prefeito', 'MS', 10, 10, 44, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('metas', 'E') - 0.12, 'cida', 'MS', -10, 10, 44, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.06})]},
  {name: 'bordao', why: 'bordão em sépia, a festa no quadro do gancho (loop)', keys: [K(R.bordao, 'prop:placa', 'MS', 8, 8, 48, {push: 1.03, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: T300(), a: 1.0, z: 0.035}, {t: LEI_T(), a: 1.0, z: 0.035}, {t: t('placa', 'Dez.'), a: 0.6, z: 0.015}, {t: t('placa', 'Cinquenta.'), a: 0.7, z: 0.02}, {t: t('placa', 'Cento'), a: 0.8, z: 0.02},
  {t: R.virada, a: 1.0, z: 0.03}, {t: t('inscrito', 'trezentos'), a: 1.0, z: 0.035}];
export const WHIPS: Whip[] = [{t: R.lei, s: 1}, {t: R.placa, s: -1}, {t: R.pista, s: 1}, {t: R.procura, s: -1}, {t: R.inscrito, s: 1}, {t: R.metas, s: -1}];
export const FLASHES: Flash[] = [{t: T300(), a: 0.45}, {t: LEI_T(), a: 0.3}, {t: R.virada, a: 0.35}, {t: t('inscrito', 'trezentos'), a: 0.45}];
