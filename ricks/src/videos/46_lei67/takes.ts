// CÂMERA Lei 67: gancho com ovos chocando nas mãos; MEME 67 (punch-in + tremida forte); ninho gigante; PISTA no sofá (ovo fumegando,
// almofada queimada); o mago; o desenho de dragão; FREEZE; meia-noite: o ovo dourado vira TARTARUGA (SLAM); o do Beto vira FAÍSCA; loop.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {LEI_T, MEME} from './look';
import {CRACK_P, CRACK_B} from './stage';
const t = T;
export const PROPS: Props = {nest: [[0.3, 0.4, 5.3], [1.2, 0.4, 0.6]], sofa: [[-0.6, 0.85, -2.3], [0.3, 0.3, 0.3]], ovos: [[0.35, 0.5, 6.55], [0.9, 0.4, 0.3]], drg: [[1.0, 0.6, 6.6], [0.35, 0.4, 0.3]]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'GANCHO: todo mundo chocou um ovo (cachorro, gato saindo nas mãos)', keys: [K(R.hook, ['beto', 'kid'], 'MS', 12, 5, 40, {push: 1.07, settle: [0, 0.01]}),
    K(t('hook', 'bicho') - 0.1, ['kid', 'youngwoman'], 'MS', 18, 5, 40, {move: 'pullpush', bump: 0.18, lead: 0.05, dur: 0.3, push: 1.05})]},
  {name: 'lei', why: 'o prefeito e o amigo MAGO: LEI 67 (meme)', keys: [K(R.lei, ['prefeito', 'mago'], 'MS', 8, 5, 38, {push: 1.06, settle: [0.05, 0.2]}),
    K(MEME()[0], 'prefeito', 'MCU', 0, 3, 28, {move: 'pullpush', bump: 0.3, lead: 0.02, dur: 0.18, push: 1.02}),
    K(MEME()[1], ['prefeito', 'mago'], 'MS', 8, 5, 38, {move: 'whip', lead: 0.03, dur: 0.2, blur: 1, push: 1.04})]},
  {name: 'praca', why: 'a praça virou um ninho gigante; a coruja de óculos da Cida', keys: [K(R.praca, 'prop:nest', 'MS', 10, 14, 46, {push: 1.05, settle: [0.05, 0.25], arc: 10}),
    K(t('praca', 'Dona') - 0.1, 'cida', 'MCU', 15, 4, 32, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.06})]},
  {name: 'pista', why: 'PISTA: o ovo do Beto não choca e esquenta até queimar a almofada', keys: [K(R.pista, ['beto', 'prop:sofa'], 'MS', 20, 6, 40, {push: 1.05, settle: [0.05, 0.25]}),
    K(t('pista', 'esquentava') - 0.1, 'prop:sofa', 'MCU', 15, 12, 30, {move: 'dolly', lead: 0.05, dur: 0.45, push: 1.07})]},
  {name: 'mago', why: 'o mago: o bicho que você PRECISA, não o que você quer', keys: [K(R.mago, 'mago', 'MCU', 10, 4, 32, {push: 1.07, settle: [0.05, 0.2]})]},
  {name: 'quer', why: 'o prefeito só queria um dragão (desenho)', keys: [K(R.quer, 'prefeito', 'MS', -10, 5, 36, {push: 1.06, settle: [0.05, 0.2]})]},
  {name: 'ateque', why: 'FREEZE: até que...', keys: [K(R.ateque, 'prop:ovos', 'MS', 5, 8, 36, {push: 1.0, settle: [0, 0.05]})]},
  {name: 'virada', why: 'SLAM: meia-noite: o ovo do prefeito racha... uma TARTARUGA', keys: [K(R.virada, 'prop:ovos', 'MS', 10, 8, 38, {push: 1.06, settle: [0.05, 0.2]}),
    K(CRACK_P() - 0.08, ['prefeito', 'prop:ovos'], 'MS', -10, 8, 38, {move: 'pullpush', bump: 0.22, lead: 0.04, dur: 0.25, push: 1.05})]},
  {name: 'dragao', why: 'o do Beto: um dragãozinho, guarda-costas do mais azarado', keys: [K(R.dragao, ['beto', 'prop:drg'], 'MS', 15, 8, 36, {push: 1.07, settle: [0.05, 0.2]}),
    K(CRACK_B() - 0.08, 'prop:drg', 'MS', 10, 10, 34, {move: 'pullpush', bump: 0.25, lead: 0.04, dur: 0.25, push: 1.05}),
    K(t('dragao', 'guarda-costas.') - 0.3, ['beto', 'prop:drg'], 'MS', 15, 6, 38, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.05})]},
  {name: 'bordao', why: 'bordão em sépia, quadro do gancho (loop)', keys: [K(R.bordao, ['beto', 'kid'], 'MS', 12, 5, 40, {push: 1.03, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'bicho'), a: 0.8, z: 0.02}, {t: MEME()[0], a: 1.4, z: 0.06}, {t: t('lei', 'sete:'), a: 1.4, z: 0.06}, {t: LEI_T(), a: 1.0, z: 0.035}, {t: t('praca', 'coruja'), a: 0.6, z: 0.015},
  {t: t('pista', 'queimou'), a: 0.7, z: 0.02}, {t: CRACK_P(), a: 1.0, z: 0.03}, {t: CRACK_B(), a: 1.0, z: 0.035}];
export const WHIPS: Whip[] = [{t: R.lei, s: 1}, {t: R.praca, s: -1}, {t: R.pista, s: 1}, {t: R.mago, s: -1}, {t: R.quer, s: 1}, {t: R.dragao, s: -1}];
export const FLASHES: Flash[] = [{t: MEME()[0], a: 0.5}, {t: t('lei', 'sete:'), a: 0.5}, {t: LEI_T(), a: 0.3}, {t: CRACK_P(), a: 0.35}, {t: CRACK_B(), a: 0.45}];
