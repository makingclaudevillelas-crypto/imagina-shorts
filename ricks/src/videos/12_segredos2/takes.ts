// CAMERA "A loja dos segredos – Parte 2"
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  dust: [[-0.05, 0.85, -0.5], [0.25, 0.12, 0.25]],
  sky: [[0, 2.4, 6.5], [2.2, 1.2, 1.0]],
  mural: [[-6.0, 1.9, 4.2], [1.2, 0.8, 0.1]],
  muralPage: [[-5.75, 1.82, 4.2], [0.35, 0.4, 0.05]],
  pigeon: [[-4.3, 0.15, 5.6], [0.25, 0.15, 0.15]],
  busPage: [[6.4, 1.2, 13.1], [0.5, 0.5, 0.1]],
  ring: [[0.3, 1.6, 6.8], [0.6, 0.5, 0.3]],
  crumbs: [[0.6, 0.05, 6.9], [0.5, 0.12, 0.15]],
  paws: [[2.6, 0.05, 6.9], [0.6, 0.12, 0.15]],
  lavender: [[4.6, 0.6, 7.0], [0.6, 0.5, 0.2]],
  table: [[1.2, 0.85, -1.5], [0.6, 0.25, 0.45]],
  book: [[1.05, 0.83, -1.45], [0.2, 0.1, 0.2]],
  cup: [[1.38, 0.86, -1.42], [0.12, 0.12, 0.1]],
  door: [[3.4, 1.2, 1.6], [0.1, 1.1, 0.6]],
} as any;
export const TAKES: Take[] = [
  {name: 'sumiu', why: 'HOOK: the empty counter, only the dust outline of the red book', keys: [
    K(R.sumiu, 'prop:dust', 'CU', 0, 40, 32, {push: 1.1, settle: [0, 0.01]}),
    K(t('sumiu', 'sumiu') - 0.2, ['magee', 'prop:dust'], 'MS', -25, 10, 36, {move: 'pullpush', bump: 0.12, lead: 0.05, dur: 0.4, push: 1.04})]},
  {name: 'segredo', why: 'Duda panics: her biggest secret was in it', keys: [
    K(R.segredo, 'youngwoman', 'MS', 15, 4, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('segredo', 'maior'), 'youngwoman', 'MCU', -10, 2, 32, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.06})]},
  {name: 'cidade', why: 'and the whole city: everyone worried', keys: [
    K(R.cidade, ['goldman', 'woman', 'man', 'shopper', 'rancher', 'kid'], 'FS', 10, 20, 40, {push: 1.06, arc: 10, settle: [0.12, 0.25]})]},
  {name: 'tarde', why: 'secret pages raining over the street', keys: [
    K(R.tarde, ['shopper', 'man'], 'FS', 25, -10, 42, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('tarde', 'páginas'), ['shopper', 'man'], 'MS', 20, 4, 38, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'mural', why: 'the page on the school mural -> the principal vs a pigeon', keys: [
    K(R.mural, 'prop:mural', 'MS', 10, 4, 38, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('mural', 'diretor'), 'prop:muralPage', 'CU', 0, 2, 32, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.05}),
    K(t('mural', 'pombo'), ['goldman', 'prop:pigeon'], 'MS', 25, 4, 36, {move: 'arc', lead: 0.05, dur: 0.4, push: 1.05})]},
  {name: 'onibus', why: 'the bus passes with the bakery page stuck on it', keys: [
    K(R.onibus, ['man', 'prop:busPage'], 'FS', 160, 6, 42, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('onibus', 'padeiro'), 'man', 'MCU', 10, 2, 34, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.06})]},
  {name: 'caos', why: 'chaos: everybody yelling', keys: [
    K(R.caos, ['goldman', 'woman', 'shopper2', 'rancher', 'preacher'], 'FS', -15, 18, 40, {push: 1.06, arc: 12, settle: [0.12, 0.25]})]},
  {name: 'noivado', why: 'one beat each: the ring thrown, angry neighbours, the teacher quitting', keys: [
    K(R.noivado, ['woman', 'goldman'], 'MS', 10, 4, 36, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('noivado', 'vizinho'), ['shopper2', 'rancher'], 'MS', -10, 4, 36, {move: 'whip', lead: 0.05, dur: 0.25, blur: 1}),
    K(t('noivado', 'professor'), 'preacher', 'MCU', 10, 3, 34, {move: 'whip', lead: 0.05, dur: 0.25, blur: 1, push: 1.05})]},
  {name: 'panico', why: 'Duda in panic, sweating', keys: [
    K(R.panico, 'youngwoman', 'MCU', -15, 3, 34, {push: 1.08, settle: [0.12, 0.25]}),
    K(t('panico', 'esperando'), 'youngwoman', 'CU', 5, 0, 30, {move: 'dolly', lead: 0.1, dur: 0.8, push: 1.04, ease: 'lin'})]},
  {name: 'investigar', why: 'detective mode: magnifier', keys: [
    K(R.investigar, 'youngwoman', 'MS', 25, 6, 36, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('investigar', 'pistas'), 'youngwoman', 'MCU', -10, 3, 34, {move: 'arc', lead: 0.1, dur: 0.4, push: 1.05})]},
  {name: 'farelo', why: 'clue 1: biscuit crumbs', keys: [K(R.farelo, 'prop:crumbs', 'CU', 15, 30, 32, {push: 1.08, arc: 10, settle: [0.12, 0.2]})]},
  {name: 'pegadas', why: 'clue 2: little paw prints', keys: [K(R.pegadas, 'prop:paws', 'CU', -10, 34, 32, {push: 1.08, arc: -10, settle: [0.12, 0.2]})]},
  {name: 'lavanda', why: 'clue 3: lavender scent wisps', keys: [K(R.lavanda, 'prop:lavender', 'CU', 10, 8, 32, {push: 1.08, arc: 10, settle: [0.12, 0.2]})]},
  {name: 'lugar', why: 'all leading to the same place: her own house', keys: [
    K(R.lugar, 'youngwoman', 'MS', 20, 4, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('lugar', 'casa'), ['youngwoman', 'prop:door'], 'FS', 0, 6, 40, {move: 'pullpush', bump: 0.12, lead: 0.1, dur: 0.5, push: 1.04})]},
  {name: 'entrou', why: 'tiptoeing in, camera follows', keys: [
    K(R.entrou, 'youngwoman', 'FS', 10, 6, 38, {push: 1.03, settle: [0.12, 0.25], track: 14}),
    K(t('entrou', 'sem'), 'youngwoman', 'MS', -15, 4, 36, {move: 'arc', lead: 0.1, dur: 0.8, track: 14})]},
  {name: 'livro', why: 'THE RED BOOK on the kitchen table', keys: [
    K(R.livro, ['youngwoman', 'prop:table'], 'MS', 30, 8, 36, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('livro', 'livrinho'), 'prop:book', 'CU', 10, 35, 30, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.08})]},
  {name: 'xicara', why: "...next to mum's tea cup", keys: [
    K(R.xicara, 'prop:cup', 'CU', 20, 20, 30, {push: 1.08, settle: [0.12, 0.25]}),
    K(t('xicara', 'mãe'), 'youngwoman', 'MCU', 15, 3, 34, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.06})]},
  {name: 'fim', why: 'end card', keys: [K(R.fim, 'youngwoman', 'MCU', 10, 3, 34, {push: 1.06})]},
];
export const KICKS: Kick[] = [{t: t('sumiu', 'sumiu'), a: 0.6, z: 0.014}, {t: t('mural', 'pombo'), a: 0.6, z: 0.014}, {t: t('caos', 'caos'), a: 0.5, z: 0.012},
  {t: t('lugar', 'casa'), a: 0.7, z: 0.016}, {t: t('livro', 'livrinho'), a: 0.6, z: 0.014}, {t: t('xicara', 'mãe'), a: 0.7, z: 0.016}];
export const WHIPS: Whip[] = [{t: R.segredo, s: 1}, {t: R.tarde, s: -1}, {t: R.mural, s: 1}, {t: R.onibus, s: -1}, {t: R.panico, s: 1}, {t: R.lugar, s: -1}];
export const FLASHES: Flash[] = [{t: t('livro', 'livrinho'), a: 0.25}, {t: t('xicara', 'mãe'), a: 0.3}];
