// CAMERA "A loja dos segredos – Parte 1"
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  front: [[0, 3.0, 4.3], [2.0, 1.1, 0.2]],
  hang: [[0, 2.4, -0.55], [0.7, 0.4, 0.1]],
  gum: [[-0.7, 1.06, -0.5], [0.2, 0.28, 0.2]],
  bike: [[-2.6, 0.55, -1.1], [0.6, 0.55, 0.3]],
  vit: [[-1.3, 0.95, 2.5], [0.5, 0.35, 0.3]],
  phone: [[-1.3, 1.0, 2.5], [0.15, 0.15, 0.1]],
  book: [[-0.05, 0.86, -0.5], [0.22, 0.12, 0.22]],
  portrait: [[3.9, 1.85, 0.2], [0.1, 0.5, 0.4]],
  counter: [[0, 1.0, -0.55], [1.0, 0.5, 0.5]],
} as any;
export const TAKES: Take[] = [
  {name: 'loja', why: 'HOOK: the storefront LOJA DOS SEGREDOS, crane down to the door', keys: [
    K(R.loja, 'prop:front', 'MS', 10, -8, 40, {push: 1.08, settle: [0, 0.01]}),
    K(t('loja', 'tudo'), ['man', 'prop:front'], 'FS', -14, 4, 40, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'paga', why: 'inside: the PAGUE COM SEGREDOS sign -> a customer whispering to the cashier', keys: [
    K(R.paga, 'prop:hang', 'MCU', 0, 6, 36, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('paga', 'paga'), ['shopper2', 'magee'], 'MS', 25, 6, 38, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.04})]},
  {name: 'chiclete', why: 'gumball machine tag 1 SEGREDINHO -> kid whispers about singing in the shower', keys: [
    K(R.chiclete, 'prop:gum', 'CU', 30, 6, 32, {push: 1.08, settle: [0.12, 0.25]}),
    K(t('chiclete', 'segredinho'), ['kid', 'magee'], 'MS', 30, 6, 38, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.04}),
    K(t('chiclete', 'tipo'), 'kid', 'MCU', 20, 4, 34, {move: 'dolly', lead: 0.05, dur: 0.35, push: 1.05})]},
  {name: 'bici', why: 'the bicycle with the SEGREDO MÉDIO tag', keys: [
    K(R.bici, 'prop:bike', 'MS', 30, 8, 38, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('bici', 'segredo'), ['man', 'prop:bike'], 'MS', 10, 5, 38, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.04})]},
  {name: 'celular', why: 'the newest phone glowing in the glass case: THE BIGGEST SECRET OF YOUR LIFE', keys: [
    K(R.celular, ['shopper', 'prop:vit'], 'MS', 150, 6, 38, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('celular', 'vitrine'), 'prop:vit', 'MCU', 170, 14, 34, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.05}),
    K(t('celular', 'maior'), 'prop:phone', 'CU', 185, 18, 30, {move: 'dolly', lead: 0.1, dur: 0.6, push: 1.08})]},
  {name: 'caixa', why: 'the cashier writes it all in the little red book', keys: [
    K(R.caixa, 'magee', 'MCU', 20, 14, 34, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('caixa', 'livrinho'), 'prop:book', 'CU', 10, 40, 32, {move: 'dolly', lead: 0.1, dur: 0.45, push: 1.06})]},
  {name: 'baixo', why: 'outside: the whole street whispers near the store', keys: [
    K(R.baixo, ['woman', 'goldman'], 'MS', -20, 5, 38, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('baixo', 'baixo'), ['woman', 'goldman', 'kid'], 'FS', 15, 6, 40, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.04})]},
  {name: 'dono', why: 'the owner: a portrait with a question mark', keys: [
    K(R.dono, 'prop:portrait', 'MCU', -90, 4, 36, {push: 1.1, settle: [0.12, 0.25]})]},
  {name: 'duda', why: 'Duda in love with the phone', keys: [
    K(R.duda, ['youngwoman', 'prop:vit'], 'MS', 150, 5, 38, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('duda', 'celular'), 'youngwoman', 'MCU', 140, 3, 34, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.06})]},
  {name: 'pequenos', why: 'she pays with small secrets: sock, clown, the cheat note - one bubble per secret', keys: [
    K(R.pequenos, ['youngwoman', 'magee'], 'MS', 40, 6, 38, {push: 1.04, settle: [0.12, 0.25]}),
    K(t('pequenos', 'dorme'), 'youngwoman', 'MCU', 50, 4, 34, {move: 'arc', lead: 0.1, dur: 0.4, push: 1.04}),
    K(t('pequenos', 'que', 2), 'youngwoman', 'MCU', 25, 2, 34, {move: 'arc', lead: 0.1, dur: 0.4, push: 1.04}),
    K(t('pequenos', 'que', 3), ['youngwoman', 'magee'], 'MS', -35, 6, 36, {move: 'arc', lead: 0.1, dur: 0.4, push: 1.04})]},
  {name: 'naodeu', why: 'NÃO DEU: the cashier shakes his head', keys: [
    K(R.naodeu, 'magee', 'MCU', -35, 8, 34, {push: 1.08, settle: [0.12, 0.25]}),
    K(t('naodeu', 'caixa'), ['magee', 'youngwoman'], 'MS', 45, 6, 38, {move: 'arc', lead: 0.1, dur: 0.5})]},
  {name: 'fundo', why: 'deep breath, she leans in and whispers THE secret: slow push in', keys: [
    K(R.fundo, 'youngwoman', 'MCU', 40, 3, 34, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('fundo', 'chegou'), ['youngwoman', 'magee'], 'MCU', -40, 6, 34, {move: 'dolly', lead: 0.2, dur: 1.0, push: 1.1, ease: 'lin'})]},
  {name: 'arregalou', why: 'his eyes pop -> he writes it down -> hands her the phone', keys: [
    K(R.arregalou, 'magee', 'CU', -30, 6, 30, {push: 1.05, settle: [0.15, 0.25]}),
    K(t('arregalou', 'anotou'), 'prop:book', 'CU', 20, 40, 32, {move: 'dolly', lead: 0.05, dur: 0.35, push: 1.05}),
    K(t('arregalou', 'entregou'), ['youngwoman', 'magee'], 'MS', 40, 6, 38, {move: 'pullpush', bump: 0.12, lead: 0.05, dur: 0.4, push: 1.04})]},
  {name: 'sumiu', why: 'next morning: the book is gone, only a dust outline', keys: [
    K(R.sumiu, 'prop:counter', 'MS', 10, 6, 38, {push: 1.04, settle: [0.1, 0.25]}),
    K(t('sumiu', 'livrinho'), 'prop:book', 'CU', 0, 45, 32, {move: 'dolly', lead: 0.1, dur: 0.6, push: 1.08})]},
  {name: 'fim', why: 'end card', keys: [K(R.fim, 'magee', 'MCU', 10, 3, 34, {push: 1.06})]},
];
export const KICKS: Kick[] = [{t: t('celular', 'maior'), a: 0.5, z: 0.012}, {t: t('naodeu', 'não'), a: 0.6, z: 0.014}, {t: R.arregalou + 0.05, a: 0.7, z: 0.016},
  {t: t('arregalou', 'entregou'), a: 0.4, z: 0.01}, {t: t('sumiu', 'sumido'), a: 0.7, z: 0.016}];
export const WHIPS: Whip[] = [{t: R.paga, s: 1}, {t: R.baixo, s: -1}, {t: R.dono, s: 1}, {t: R.sumiu, s: -1}];
export const FLASHES: Flash[] = [{t: t('celular', 'maior'), a: 0.25}, {t: R.arregalou + 0.05, a: 0.3}];
