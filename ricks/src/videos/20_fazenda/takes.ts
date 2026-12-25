// CAMERA "A fazenda dos aplausos": low, wide, always moving; a new framing every ~2 s; extreme close on every object named.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  hen: [[0, 0.75, 6.0], [0.32, 0.3, 0.3]],
  nest: [[0, 0.55, 6.2], [0.6, 0.45, 0.5]],
  clk: [[1.1, 1.75, 5.3], [0.36, 0.36, 0.1]],
  coop: [[0, 1.1, 4.7], [1.8, 1.1, 0.7]],
  card: [[2.9, 1.15, 7.0], [0.3, 0.35, 0.2]],
  gloves: [[-7.95, 1.35, 5.8], [0.7, 0.45, 0.3]],
  stall: [[-7.5, 1.2, 5.8], [1.4, 1.2, 0.5]],
  law: [[-0.3, 1.75, -2.9], [0.6, 0.5, 0.1]],
  pot: [[0.65, 1.15, -2.35], [0.35, 0.3, 0.3]],
  mach: [[10, 1.1, 5.8], [1.1, 1.1, 0.5]],
  dial: [[8.75, 1.02, 6.0], [0.22, 0.22, 0.1]],
  roof: [[17, 3.2, 7.2], [2.1, 1.0, 1.4]],
  house: [[17, 2.0, 6.8], [2.4, 2.0, 1.6]],
  well: [[4.6, 1.0, 5.8], [0.8, 0.6, 0.8]],
  road: [[2, 0.3, 0], [4.0, 0.4, 2.5]],
  csign: [[-3.2, 1.5, 4.3], [0.8, 0.5, 0.2]],
  crowd: [[9.0, 1.1, 7.2], [2.4, 1.1, 1.6]],
  timer: [[9.0, 2.75, 6.9], [0.65, 0.35, 0.1]],
  field: [[9.5, 1.2, 7.2], [3.6, 1.4, 1.8]],
  pile: [[9.0, 1.0, 6.9], [1.5, 1.0, 1.3]],
  hand: [[9.1, 1.6, 7.1], [0.3, 0.35, 0.2]],
} as any;
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: extreme close on the hen, an egg pops at the clap', keys: [
    K(R.hook, 'prop:hen', 'MCU', 25, 4, 44, {push: 1.14, settle: [0, 0.01]}),
    K(1.2, ['man', 'prop:nest'], 'MS', 30, 5, 48, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.06})]},
  {name: 'aplaude', why: 'two farmers clapping, eggs keep coming', keys: [K(R.aplaude, ['man', 'woman', 'prop:nest'], 'MS', 10, 3, 46, {push: 1.08, settle: [0.12, 0.2]})]},
  {name: 'cinco', why: '5 a.m. clock, dawn', keys: [
    K(R.cinco, 'prop:clk', 'CU', 10, 2, 40, {push: 1.1, settle: [0.12, 0.25]}),
    K(t('cinco', 'cinco'), ['man', 'woman'], 'MS', -15, 4, 46, {move: 'pullpush', bump: 0.12, lead: 0.1, dur: 0.5, push: 1.05})]},
  {name: 'palmas', why: 'the whole farm clapping in the coop', keys: [
    K(R.palmas, ['man', 'woman', 'youngman', 'grandma', 'kid'], 'FS', 25, 5, 48, {push: 1.06, arc: 10, settle: [0.12, 0.25]}),
    K(t('palmas', 'galinheiro.') - 0.3, 'prop:nest', 'MCU', -10, 4, 44, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.06})]},
  {name: 'carteira', why: 'work card: APLAUDIDOR', keys: [
    K(R.carteira, 'youngman', 'MS', -20, 4, 44, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('carteira', 'carteira'), 'prop:card', 'CU', 5, 3, 40, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.08})]},
  {name: 'luva', why: 'village stall: padded gloves on sale', keys: [
    K(R.luva, 'prop:stall', 'FS', 20, 5, 46, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('luva', 'luva'), 'prop:gloves', 'CU', -5, 3, 42, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.08})]},
  {name: 'lei', why: 'kitchen law sign', keys: [
    K(R.lei, ['woman', 'prop:law'], 'MS', 25, 4, 46, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('lei', 'proibido'), 'prop:law', 'CU', 5, 3, 40, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.08})]},
  {name: 'panela', why: 'the hen lays inside the pot', keys: [
    K(R.panela, 'prop:pot', 'CU', 15, 18, 42, {push: 1.12, settle: [0.12, 0.25]}),
    K(t('panela', 'panela.'), ['woman', 'prop:pot'], 'MS', -25, 6, 46, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.05})]},
  {name: 'tiao', why: 'Tiao tired of clapping', keys: [K(R.tiao, 'rancher', 'MCU', -20, 3, 42, {push: 1.1, settle: [0.12, 0.25]})]},
  {name: 'maquina', why: 'the applause machine reveal (low, wide)', keys: [
    K(R.maquina, ['rancher', 'prop:mach'], 'FS', 20, 2, 48, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('maquina', 'máquina') + 0.2, 'prop:mach', 'MS', -10, 3, 44, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.06})]},
  {name: 'maximo', why: 'dial to MAX at night', keys: [K(R.maximo, 'prop:dial', 'CU', 10, 3, 40, {push: 1.14, settle: [0.12, 0.2]})]},
  {name: 'dormir', why: 'Tiao asleep, machine going wild under the moon', keys: [K(R.dormir, ['rancher', 'prop:mach'], 'MS', 25, 4, 46, {push: 1.06, settle: [0.12, 0.25]})]},
  {name: 'telhado', why: 'morning: eggs on the roof', keys: [
    K(R.telhado, 'prop:house', 'FS', 15, 2, 48, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('telhado', 'telhado,') - 0.15, 'prop:roof', 'MS', 5, 12, 42, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.06})]},
  {name: 'poco', why: 'eggs in the well', keys: [K(R.poco, 'prop:well', 'MCU', -15, 22, 42, {push: 1.12, settle: [0.12, 0.25]})]},
  {name: 'ladeira', why: 'egg avalanche rolling down the road to the city', keys: [
    K(R.ladeira, 'prop:road', 'MS', -40, 9, 50, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('ladeira', 'cidade.') - 0.2, 'prop:csign', 'MCU', 20, 2, 44, {move: 'whip', lead: 0.05, dur: 0.3, push: 1.05})]},
  {name: 'vila', why: 'the whole village running to see', keys: [K(R.vila, ['man', 'woman', 'youngman', 'grandma', 'kid', 'youngwoman', 'cop'], 'FS', -35, 3, 50, {push: 1.05, arc: 12, settle: [0.12, 0.25]})]},
  {name: 'aplauso', why: 'standing ovation for Tiao', keys: [
    K(R.aplauso, 'prop:crowd', 'FS', 15, 4, 50, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('aplauso', 'aplaudiu'), 'rancher', 'MCU', -10, 3, 42, {move: 'pullpush', bump: 0.12, lead: 0.1, dur: 0.5, push: 1.06})]},
  {name: 'minutos', why: 'five minutes timer', keys: [K(R.minutos, ['prop:timer', 'rancher'], 'MS', 5, 4, 44, {push: 1.08, settle: [0.12, 0.25]})]},
  {name: 'galinhas', why: 'REVEAL: every hen in the region laying at once (freeze-slam)', keys: [
    K(R.galinhas, 'prop:field', 'FS', 0, 7, 50, {push: 1.0, settle: [0, 0.01]}),
    K(t('galinhas', 'galinhas'), 'prop:field', 'FS', 20, 10, 50, {move: 'pullpush', bump: 0.22, lead: 0.05, dur: 0.15, push: 1.06})]},
  {name: 'pilha', why: 'the egg pile with the hand poking out', keys: [
    K(R.pilha, 'prop:pile', 'MS', -15, 6, 46, {push: 1.05, settle: [0.12, 0.25]}),
    K(t('pilha', 'debaixo'), 'prop:hand', 'CU', 10, 5, 40, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.08})]},
  {name: 'bordao', why: 'sign-off (sepia) back on the hook framing (loop)', keys: [K(R.bordao, ['man', 'prop:nest'], 'MS', 30, 5, 48, {push: 0.95, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('aplaude', 'aplaude.'), a: 0.6, z: 0.014}, {t: t('carteira', 'assinada.'), a: 0.4, z: 0.01}, {t: t('panela', 'panela.'), a: 0.6, z: 0.014},
  {t: t('maximo', 'máximo'), a: 0.6, z: 0.014}, {t: t('telhado', 'telhado,'), a: 0.5, z: 0.012}, {t: t('minutos', 'minutos.'), a: 0.5, z: 0.012}, {t: t('galinhas', 'galinhas'), a: 0.9, z: 0.02}, {t: t('pilha', 'ovos.'), a: 0.6, z: 0.014}];
export const WHIPS: Whip[] = [{t: R.luva, s: 1}, {t: R.lei, s: -1}, {t: R.tiao, s: 1}, {t: R.telhado, s: -1}, {t: R.poco, s: 1}, {t: R.ladeira, s: -1}, {t: R.vila, s: 1}];
export const FLASHES: Flash[] = [{t: R.telhado, a: 0.35}, {t: t('galinhas', 'galinhas'), a: 0.4}];
