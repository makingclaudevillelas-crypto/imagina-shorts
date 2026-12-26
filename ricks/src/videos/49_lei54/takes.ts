// CÂMERA Lei 54: na pista olhando para a calçada (az ~0, árvores e postes da calçada atrás do carro), travelling
// acompanhando o carrinho, punch-in na buzina e nas reações, whip nas trocas.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {LEI_T} from './look';
import {LANE, BUMP1, BUMP2} from './stage';
const t = T;
export const PROPS: Props = {car0: [[0.1, 0.9, LANE], [1.3, 0.7, 0.7]], horn: [[1.05, 0.95, LANE - 0.55], [0.35, 0.3, 0.3]], sem: [[2.7, 2.2, 8.05], [0.3, 1.1, 0.3]],
  lomb: [[(BUMP1 + BUMP2) / 2, 0.7, LANE], [2.4, 0.7, 0.7]], ouro: [[0.7, 0.9, LANE], [2.2, 0.8, 0.9]], traf: [[-1.5, 0.9, LANE + 1.5], [3.0, 0.8, 1.8]]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'GANCHO: a buzina do Beto dispara (BIIII!) e ele já sabe que vai pagar o IPVA de todo mundo', keys: [K(R.hook, 'beto', 'MS', 8, 6, 36, {push: 1.08, settle: [0, 0.01], arc: 8}),
    K(t('hook', 'IPVA') - 0.1, 'beto', 'MCU', 14, 4, 30, {move: 'pullpush', bump: 0.25, lead: 0.03, dur: 0.22, push: 1.05})]},
  {name: 'perigo', why: 'close na buzina que dispara sozinha', keys: [K(R.perigo, ['beto', 'prop:horn'], 'MS', 25, 6, 34, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.06}),
    K(t('perigo', 'sozinha.') - 0.1, 'beto', 'MCU', 0, 3, 28, {move: 'pullpush', bump: 0.3, lead: 0.02, dur: 0.2, push: 1.04})]},
  {name: 'lei', why: 'o prefeito carimba a LEI 54', keys: [K(R.lei, 'prefeito', 'MS', -8, 5, 38, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.06, arc: 10}),
    K(LEI_T() - 0.05, 'prefeito', 'MCU', 0, 3, 30, {move: 'pullpush', bump: 0.28, lead: 0.02, dur: 0.2, push: 1.03})]},
  {name: 'silencio', why: 'a cidade em silêncio (SHHH…), ninguém buzina', keys: [K(R.silencio, ['woman', 'man', 'juju'], 'MS', 5, 8, 44, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.05, arc: 14})]},
  {name: 'transito', why: 'engarrafamento e o semáforo abrindo, ninguém buzina', keys: [K(R.transito, 'prop:traf', 'MS', 18, 34, 50, {move: 'dolly', lead: 0.04, dur: 0.6, push: 1.05}),
    K(t('transito', 'sinal') - 0.12, 'prop:sem', 'MCU', 10, 4, 32, {move: 'pullpush', bump: 0.2, lead: 0.03, dur: 0.22, push: 1.04})]},
  {name: 'dirigia', why: 'o Beto dirige rezando (travelling junto do carro)', keys: [K(R.dirigia, 'beto', 'MS', 10, 5, 36, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.05, arc: 8})]},
  {name: 'riu', why: 'o prefeito ri do Beto', keys: [K(R.riu, ['prefeito', 'beto'], 'MS', 172, 6, 46, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.05}),
    K(t('riu', 'riu:') - 0.1, 'prefeito', 'MCU', 168, 3, 30, {move: 'pullpush', bump: 0.25, lead: 0.03, dur: 0.22, push: 1.04})]},
  {name: 'lombada', why: 'duas lombadas... nada', keys: [K(R.lombada, 'beto', 'MS', 12, 7, 40, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.04}),
    K(t('lombada', 'nada.', 2) - 0.12, 'beto', 'MCU', 0, 3, 30, {move: 'pullpush', bump: 0.25, lead: 0.03, dur: 0.22, push: 1.04})]},
  {name: 'quebrou', why: 'a buzina cai (BOING!): tinha quebrado justo naquele dia', keys: [K(R.quebrou, 'beto', 'MS', 18, 6, 36, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.05}),
    K(t('quebrou', 'naquele') - 0.12, 'beto', 'MCU', 0, 3, 28, {move: 'pullpush', bump: 0.25, lead: 0.03, dur: 0.22, push: 1.04})]},
  {name: 'alarme', why: 'VIRADA: à noite o alarme do carro do prefeito toca a noite inteira', keys: [K(R.alarme, 'prefeito', 'MS', 14, 6, 42, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.06, arc: 10}),
    K(t('alarme', 'Duzentos') - 0.12, 'prefeito', 'MCU', 0, 3, 28, {move: 'pullpush', bump: 0.3, lead: 0.02, dur: 0.2, push: 1.04})]},
  {name: 'final', why: 'a sorte bateu na porta do Beto e buzinou na do prefeito', keys: [K(R.final, ['beto', 'prefeito'], 'MS', 6, 6, 44, {move: 'whip', lead: 0.04, dur: 0.2, blur: 1, push: 1.07, arc: 12}),
    K(t('final', 'buzinou') - 0.12, 'beto', 'MCU', 0, 3, 28, {move: 'pullpush', bump: 0.25, lead: 0.03, dur: 0.22, push: 1.04})]},
  {name: 'bordao', why: 'bordão em sépia, volta pro gancho (loop)', keys: [K(R.bordao, 'beto', 'MS', 8, 6, 36, {push: 1.03, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: 0.1, a: 0.8, z: 0.02}, {t: t('perigo', 'dispara'), a: 1.0, z: 0.035}, {t: LEI_T(), a: 1.2, z: 0.045}, {t: t('lombada', 'lombada…'), a: 0.6, z: 0.02},
  {t: t('lombada', 'segunda…'), a: 0.6, z: 0.02}, {t: t('quebrou', 'quebrado') + 0.35, a: 0.9, z: 0.03}, {t: R.alarme + 0.2, a: 1.1, z: 0.04}, {t: t('final', 'buzinou'), a: 1.0, z: 0.035}];
export const WHIPS: Whip[] = [{t: R.perigo, s: 1}, {t: R.lei, s: -1}, {t: R.silencio, s: 1}, {t: R.dirigia, s: -1}, {t: R.riu, s: 1}, {t: R.lombada, s: -1}, {t: R.quebrou, s: 1}, {t: R.alarme, s: -1}, {t: R.final, s: 1}];
export const FLASHES: Flash[] = [{t: LEI_T(), a: 0.35}, {t: R.alarme + 0.2, a: 0.4}, {t: t('final', 'buzinou'), a: 0.4}];
