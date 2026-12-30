// CÂMERA Lei 52 (anim2): cada plano revela profundidade (arco/dolly lateral com frente-meio-fundo), punch-in nas reações,
// whip nas trocas de lugar, gancho = dinheiro chovendo na Cida dormindo + Beto em pânico; loop no bordão.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {LEI_T} from './look';
import {BUS, CAR, CAR_T} from './stage';
import {X as XG} from '../../engine/look/look';
const t = T, VG = XG('vgeo');
export const PROPS: Props = {bus: [[BUS[0] + 0.6, 1.5, BUS[2]], [2.6, 1.3, 1.2]], car: [[CAR[0], 0.7, CAR[2]], [1.1, 0.7, 0.6]], fence: [[0.15, 0.4, 7.2], [0.9, 0.4, 0.2]],
  placa: [[-0.35, 1.3, 6.3], [0.6, 0.7, 0.1]], fsk: [[0.2, 0.4, 6.75], [0.3, 0.35, 0.3]]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'GANCHO: dinheiro chovendo na Cida dormindo; o Beto acordado em pânico', keys: [VG ? K(R.hook, 'beto', 'CU', 10, 4, 28, {push: 1.05, settle: [0, 0.01], arc: 5}) : K(R.hook, ['cida', 'beto'], 'MS', 2, 6, 38, {push: 1.08, settle: [0, 0.01], arc: 8}),
    K(t('hook', 'dorme') - 0.1, 'beto', 'MS', 22, 4, 34, {move: 'pullpush', bump: 0.2, lead: 0.05, dur: 0.28, push: 1.05})]},
  {name: 'lei', why: 'o prefeito carimba a LEI 52 e a cidade inteira dorme', keys: [K(R.lei, 'prefeito', 'MS', -8, 5, 38, {push: 1.06, settle: [0.05, 0.2], arc: 10}),
    K(LEI_T() - 0.05, 'prefeito', 'MCU', 0, 3, 30, {move: 'pullpush', bump: 0.28, lead: 0.02, dur: 0.2, push: 1.03}),
    K(t('lei', 'cidade') - 0.1, ['prefeito', 'kid', 'woman'], 'MS', 18, 10, 46, {move: 'dolly', lead: 0.05, dur: 0.5, push: 1.05})]},
  {name: 'padaria', why: 'a padaria fechou (placa) e o padeiro ronca', keys: [K(R.padaria, ['man', 'prop:placa'], 'MS', 14, 6, 40, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.08, arc: 8})]},
  {name: 'onibus', why: 'o ônibus parado no meio da rua, o motorista roncando', keys: [K(R.onibus, 'prop:bus', 'MS', 165, 9, 46, {push: 1.06, settle: [0.05, 0.2], arc: 12})]},
  {name: 'cida', why: 'a Cida dorme 12 horas e acorda com um CARRO NOVO', keys: [K(R.cida, 'cida', 'MCU', 10, 4, 34, {push: 1.07, settle: [0.05, 0.2]}),
    K(CAR_T() - 0.12, 'cida', 'MS', 12, 8, 44, {move: 'pullpush', bump: 0.25, lead: 0.04, dur: 0.25, push: 1.05, arc: 10})]},
  {name: 'insonia', why: 'o Beto não dorme: carneiros pulando, chá', keys: [K(R.insonia, 'beto', 'MCU', 10, 4, 32, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('insonia', 'Contou') - 0.12, ['beto', 'prop:fence'], 'MS', 22, 10, 42, {move: 'dolly', lead: 0.04, dur: 0.4, push: 1.05}),
    K(t('insonia', 'tomou') - 0.1, 'beto', 'MCU', 0, 4, 30, {move: 'pullpush', bump: 0.15, lead: 0.04, dur: 0.25, push: 1.05})]},
  {name: 'discurso', why: 'nem o discurso do prefeito faz o Beto dormir', keys: [K(R.discurso, ['prefeito', 'beto'], 'MS', 8, 6, 42, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.05, arc: 14}),
    K(t('discurso', 'nada.') - 0.15, 'beto', 'MCU', 18, 3, 30, {move: 'pullpush', bump: 0.22, lead: 0.03, dur: 0.22, push: 1.04})]},
  {name: 'centavo', why: 'salário do Beto: UM CENTAVO', keys: [K(R.centavo, 'beto', 'MS', 6, 5, 38, {push: 1.08, settle: [0.05, 0.2]}),
    K(t('centavo', 'centavo.') - 0.1, 'beto', 'MCU', 0, 3, 28, {move: 'pullpush', bump: 0.3, lead: 0.02, dur: 0.2, push: 1.03})]},
  {name: 'faisca', why: 'o Faísca dorme 30 horas na barriga do Beto (sala, abajur)', keys: [K(R.faisca, 'beto', 'MS', 15, 6, 38, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.06, arc: 10}),
    K(t('faisca', 'barriga') - 0.2, 'beto', 'MCU', 5, 8, 30, {move: 'dolly', lead: 0.04, dur: 0.45, push: 1.05})]},
  {name: 'gente', why: 'VIRADA: a lei não dizia que tinha que ser GENTE (o Faísca)', keys: [K(R.gente, ['prefeito', 'cida'], 'MS', -10, 5, 40, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.05}),
    K(t('gente', 'gente.') - 0.12, 'prop:fsk', 'MCU', 0, 12, 32, {move: 'pullpush', bump: 0.3, lead: 0.02, dur: 0.2, push: 1.04})]},
  {name: 'rico', why: 'o salário da cidade inteira chove no Beto', keys: [K(R.rico, 'beto', 'MS', 10, 7, 40, {push: 1.07, settle: [0.05, 0.2], arc: 10}),
    K(t('rico', 'Beto.') - 0.1, ['beto', 'prefeito'], 'MS', -15, 8, 44, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.05})]},
  {name: 'final', why: 'o mais azarado fica rico sem pregar o olho', keys: [K(R.final, 'beto', 'MS', 5, 6, 40, {push: 1.08, settle: [0.05, 0.2], arc: 12}),
    K(t('final', 'pregar') - 0.12, 'beto', 'MCU', 0, 2, 26, {move: 'pullpush', bump: 0.25, lead: 0.03, dur: 0.2, push: 1.04})]},
  {name: 'bordao', why: 'bordão em sépia, quadro do gancho (loop)', keys: [K(R.bordao, ['cida', 'beto'], 'MS', 12, 6, 40, {push: 1.03, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'mais.'), a: 0.8, z: 0.02}, {t: LEI_T(), a: 1.2, z: 0.045}, {t: t('padaria', 'fechou.'), a: 0.6, z: 0.015}, {t: CAR_T(), a: 0.9, z: 0.03},
  {t: t('discurso', 'nada.'), a: 0.6, z: 0.015}, {t: t('centavo', 'centavo.'), a: 1.0, z: 0.035}, {t: t('gente', 'gente.'), a: 1.2, z: 0.045}, {t: t('rico', 'Beto.'), a: 1.0, z: 0.035}, {t: t('final', 'olho.'), a: 0.7, z: 0.02}];
export const WHIPS: Whip[] = [{t: R.lei, s: 1}, {t: R.padaria, s: -1}, {t: R.onibus, s: 1}, {t: R.cida, s: -1}, {t: R.insonia, s: 1}, {t: R.discurso, s: -1}, {t: R.faisca, s: 1}, {t: R.gente, s: -1}, {t: R.rico, s: 1}];
export const FLASHES: Flash[] = [{t: LEI_T(), a: 0.35}, {t: CAR_T(), a: 0.35}, {t: t('gente', 'gente.'), a: 0.5}, {t: t('rico', 'Beto.'), a: 0.4}];
