// CAMERA "Words float down this river" (EN)
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  water: [[-1.5, -0.1, 1.6], [1.2, 0.3, 0.8]],
  rock: [[-1.4, 0.0, 0.0], [0.7, 0.4, 0.6]],
  bridge: [[8.0, 0.4, 0.0], [1.6, 0.8, 2.0]],
  ship: [[3.0, 0.6, 0.0], [3.5, 1.0, 1.0]],
  yes: [[21.5, -0.1, 1.0], [1.0, 0.3, 0.5]],
  sea: [[200, 0.6, -6.5], [1.4, 0.8, 0.8]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: whatever you say near the river falls in as floating letters', keys: [
    K(R.hook, 'woman', 'MS', 30, 10, 38, {push: 1.06, settle: [0, 0.01]}),
    K(t('hook', 'floats') - 0.1, 'prop:water', 'MS', 40, 25, 40, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.05})]},
  {name: 'segredo', why: 'nobody tells secrets on the bank', keys: [K(R.segredo, ['grandma', 'woman'], 'MS', 15, 4, 38, {push: 1.06, settle: [0.1, 0.25]})]},
  {name: 'pescador', why: 'fishermen catch gossip; the mailman went broke', keys: [
    K(R.pescador, 'rancher', 'MS', 25, 8, 40, {push: 1.05, settle: [0.1, 0.25]}),
    K(11.8, 'cop', 'MS', 10, 4, 38, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.05})]},
  {name: 'nate', why: 'Nate has a crush on Bea downstream - too shy', keys: [
    K(R.nate, 'youngman', 'MCU', 15, 3, 34, {push: 1.06, settle: [0.1, 0.25]}),
    K(15.1, 'youngwoman', 'MS', 10, 4, 38, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.05}),
    K(17.0, 'youngman', 'MCU', -10, 3, 32, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.06})]},
  {name: 'sussurro', why: 'he whispers "Bea, I love you" - the tiny letters snag on a rock', keys: [
    K(R.sussurro, 'youngman', 'MS', 30, 8, 38, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('sussurro', 'tiny') - 0.1, 'prop:rock', 'MS', 20, 30, 36, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.06})]},
  {name: 'alto', why: 'louder: the letters grow and jam the bridge', keys: [
    K(R.alto, 'youngman', 'MS', 20, 6, 38, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('alto', 'jammed') - 0.15, 'prop:bridge', 'MS', 30, 18, 44, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.04})]},
  {name: 'grito', why: 'he yells: a love letter the size of a ship - the whole town reads it', keys: [
    K(R.grito, 'youngman', 'MCU', 10, 0, 32, {push: 1.08, settle: [0.05, 0.2]}),
    K(t('grito', 'ship') - 0.2, 'prop:ship', 'FS', 25, 22, 50, {move: 'pullpush', bump: 0.15, lead: 0.05, dur: 0.5, push: 1.03}),
    K(t('grito', 'read') - 0.1, ['woman', 'man'], 'MS', 200, 6, 40, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.04})]},
  {name: 'sim', why: 'Bea runs to the bank and shouts YES', keys: [K(R.sim, 'youngwoman', 'MS', 15, 4, 38, {push: 1.07, settle: [0.05, 0.2]})]},
  {name: 'yousee', why: 'YOU SEE: rivers only flow one way - her YES drifts to the sea', keys: [
    K(R.yousee, ['youngwoman', 'prop:yes'], 'MS', 20, 14, 44, {push: 1.04, settle: [0.1, 0.25], track: 12}),
    K(41.2, 'prop:yes', 'MS', 0, 35, 40, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.03, track: 16}),
    K(44.6, 'man', 'MS', 25, 8, 38, {move: 'whip', lead: 0.05, dur: 0.3, blur: 1, push: 1.04})]},
  {name: 'noivo', why: 'a fisherman across the ocean is engaged... to nobody knows whom', keys: [
    K(R.noivo, 'man', 'MS', 20, 6, 36, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('noivo', 'engaged…') - 0.15, 'man', 'MCU', 5, 3, 32, {move: 'dolly', lead: 0.05, dur: 0.35, push: 1.06})]},
  {name: 'bordao', why: 'sign-off (sepia)', keys: [K(R.bordao, 'man', 'MS', 10, 4, 38, {push: 0.93, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'letters.'), a: 0.6, z: 0.014}, {t: t('pescador', 'broke.'), a: 0.6, z: 0.014}, {t: t('sussurro', 'rock.'), a: 0.5, z: 0.012}, {t: t('alto', 'bridge.'), a: 0.6, z: 0.014},
  {t: t('grito', 'yelled.'), a: 0.8, z: 0.02}, {t: t('sim', '"Yes!"'), a: 0.7, z: 0.016}, {t: t('noivo', 'engaged…'), a: 0.6, z: 0.014}];
export const WHIPS: Whip[] = [{t: R.segredo, s: 1}, {t: R.pescador, s: -1}, {t: R.nate, s: 1}, {t: R.sussurro, s: -1}, {t: R.alto, s: 1}, {t: R.grito, s: -1}, {t: R.sim, s: 1}, {t: R.noivo, s: -1}];
export const FLASHES: Flash[] = [{t: t('grito', 'yelled.'), a: 0.3}];
