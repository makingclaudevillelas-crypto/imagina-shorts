// CAMERA "cidade do centavo" v3: the camera NEVER rests. Every setup pushes or arcs; inside a shot the camera travels on the
// spoken word (dolly / arc / pullpush), every named object gets its own insert, hits get a kick, location jumps get a whip.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {POS} from './props';
const t = T;
export const PROPS: Props = {
  cent: [[POS.cent[0], 0.6, POS.cent[2]], [0.2, 0.2, 0.06]],
  centLow: [[POS.cent[0], 0.15, POS.cent[2]], [0.16, 0.16, 0.08]],
  car: [[POS.car[0], 0.85, POS.car[2]], [2.2, 0.8, 1.0]],
  hood: [[POS.hood[0], POS.hood[1] + 0.1, POS.hood[2]], [0.3, 0.2, 0.3]],
  wallet: [[-4.6, 1.1, 7.8], [0.45, 0.3, 0.2]],
  bin: [[POS.bin[0], 0.55, POS.bin[2]], [0.35, 0.45, 0.35]],
  pinch: [[POS.pinch[0], 0.12, POS.pinch[2]], [0.12, 0.14, 0.08]],
  pinchUp: [[POS.pinch[0], 0.32, POS.pinch[2]], [0.2, 0.3, 0.1]],
  pile: [[POS.pile[0], 0.3, POS.pile[2]], [0.8, 0.35, 0.6]],
  coins: [[POS.pile[0] + 0.1, 0.4, POS.pile[2] + 0.2], [0.22, 0.16, 0.1]],
  real: [[POS.real[0], 0.08, POS.real[2]], [0.13, 0.11, 0.08]],
} as any;
export const TAKES: Take[] = [
  {name: 'intro', why: 'establishing: high wide over the golden street, craning down and arcing onto Caio', keys: [
    K(R.intro, ['youngman', 'shopper2'], 'WS', 35, 22, 40, {push: 1.08, settle: [0, 0.01]}),
    K(0.45, ['youngman', 'shopper2'], 'MS', 18, 6, 36, {move: 'arc', lead: 0.05, dur: 0.45, push: 1.05})]},
  {name: 'centavo', why: 'INSERT: the cent pops up spinning -> pull back to both faces', keys: [
    K(R.centavo, 'prop:centLow', 'CU', 10, 6, 34, {sy: -0.3, push: 1.06, settle: [0.12, 0.25]}),
    K(t('centavo', 'centavo'), 'prop:cent', 'CU', -8, -6, 34, {sy: -0.3, move: 'dolly', lead: 0.05, dur: 0.3, push: 1.08})]},
  {name: 'carro', why: 'coin drops on the gold car: arc round the car, punch into the hood, sparkle', keys: [
    K(R.carro, ['man', 'prop:car'], 'FS', 28, 12, 38, {push: 1.04, settle: [0.1, 0.25]}),
    K(t('carro', 'um'), 'prop:hood', 'CU', -15, 18, 34, {sy: -0.3, move: 'dolly', lead: 0.1, dur: 0.35, push: 1.06}),
    K(t('carro', 'carro'), ['man', 'prop:car'], 'MS', 20, 4, 36, {move: 'arc', lead: 0.05, dur: 0.4, push: 1.05})]},
  {name: 'carteira', why: 'he tosses his useless wallet: MCU -> follow the wallet into the bin', keys: [
    K(R.carteira, 'man', 'MCU', 18, 2, 36, {push: 1.07, settle: [0.1, 0.25]}),
    K(3.35, ['man', 'prop:bin'], 'MS', -12, 6, 36, {move: 'arc', lead: 0.1, dur: 0.4, push: 1.03}),
    K(3.9, 'prop:bin', 'MCU', -20, 14, 36, {move: 'dolly', lead: 0.1, dur: 0.35, push: 1.08})]},
  {name: 'pinca', why: 'INSERT macro: tweezers come down and pinch a tiny coin, camera rises with it', keys: [
    K(R.pinca, ['prop:pinch', 'prop:pinchUp'], 'CU', 25, 10, 32, {sy: 0.1, push: 1.12, arc: 18, settle: [0.15, 0.25]})]},
  {name: 'gari', why: 'reveal: CU on the coins -> pull back up the mountain to the rich sweeper -> push on GARI', keys: [
    K(R.gari, 'prop:coins', 'CU', 0, 10, 34, {sy: -0.3, push: 1.05, settle: [0.12, 0.25]}),
    K(t('gari', 'mais'), ['cop', 'prop:pile'], 'FS', -18, 8, 38, {move: 'pullpush', bump: 0.15, lead: 0.1, dur: 0.7, push: 1.03}),
    K(t('gari', 'gari'), 'cop', 'MCU', 12, 2, 34, {move: 'dolly', lead: 0.1, dur: 0.3, push: 1.08})]},
  {name: 'caio', why: 'Caio walking past: slow arc, then he spots something -> dolly in on his face', keys: [
    K(R.caio, 'youngman', 'MS', -35, 4, 36, {push: 1.04, settle: [0.1, 0.25]}),
    K(t('caio', 'caio'), 'youngman', 'MS', 10, 3, 36, {move: 'arc', lead: 0.2, dur: 0.6, push: 1.04}),
    K(t('caio', 'achou'), 'youngman', 'MCU', 0, 0, 34, {move: 'dolly', lead: 0.05, dur: 0.3, push: 1.06})]},
  {name: 'moeda', why: 'INSERT: the 1-real coin glowing with rays -> whip back to Caio in shock', keys: [
    K(R.moeda, 'prop:real', 'CU', 5, 20, 32, {sy: 0.1, push: 1.1, settle: [0.15, 0.3]}),
    K(t('moeda', 'um'), ['youngman', 'grandma'], 'MS', 16, 4, 36, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1}),
    K(11.3, 'youngman', 'MCU', 6, 2, 32, {move: 'dolly', lead: 0.0, dur: 0.35, push: 1.08})]},
];
export const KICKS: Kick[] = [
  {t: t('centavo', 'centavo'), a: 0.5, z: 0.012}, {t: t('carro', 'carro') + 0.05, a: 0.6, z: 0.014}, {t: 4.1, a: 0.5, z: 0.01},
  {t: 5.0, a: 0.6, z: 0.012}, {t: t('gari', 'gari'), a: 0.7, z: 0.016}, {t: t('moeda', 'moeda'), a: 0.6, z: 0.014}, {t: 11.33, a: 0.6, z: 0.014}];
export const WHIPS: Whip[] = [{t: R.carro, s: 1}, {t: R.carteira, s: -1}, {t: R.gari, s: 1}, {t: R.moeda, s: -1}];
export const FLASHES: Flash[] = [{t: t('moeda', 'moeda'), a: 0.35}, {t: t('carro', 'carro') + 0.05, a: 0.2}];
