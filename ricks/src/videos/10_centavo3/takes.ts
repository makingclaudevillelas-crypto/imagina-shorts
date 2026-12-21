// CAMERA "A cidade do centavo – Parte 3": the camera never rests (push / arc / dolly on the word), every named thing gets an insert,
// hits get a kick, location jumps get a whip.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const PROPS: Props = {
  drain: [[2.0, 0.1, 8.75], [0.5, 0.18, 0.3]],
  coinRoll: [[1.6, 0.15, 8.35], [0.45, 0.18, 0.3]],
  crowd: [[1.3, 0.9, 7.5], [3.6, 0.9, 0.5]],
  ladder: [[-3, 1.6, -2.4], [0.6, 1.7, 0.2]],
  note: [[0.95, 1.05, 1.75], [0.2, 0.24, 0.05]],
  wall: [[0, 1.2, -2.3], [3.0, 1.0, 0.2]],
  dog: [[2.3, 0.35, 1.25], [0.45, 0.32, 0.2]],
  snork: [[4.62, 0.0, -0.55], [0.4, 0.28, 0.2]],
  ball: [[7.4, 0.85, 1.05], [0.3, 0.22, 0.2]],
  grate: [[3.2, 0.32, -1.66], [0.3, 0.24, 0.05]],
  drawer: [[2.25, 0.8, -2.26], [0.5, 0.15, 0.25]],
  jar: [[2.05, 0.18, 7.95], [0.25, 0.25, 0.15]],
  pick: [[1.05, 0.3, 7.95], [0.2, 0.32, 0.1]],
  street: [[1.0, 1.0, 9.0], [5.0, 1.2, 0.5]],
} as any;
export const TAKES: Take[] = [
  {name: 'bueiro', why: 'HOOK: the 1-real coin rolls off the curb and drops into the drain; Caio reaches too late', keys: [
    K(R.bueiro, 'prop:coinRoll', 'CU', 18, 16, 34, {push: 1.1, settle: [0, 0.01]}),
    K(1.55, 'prop:drain', 'CU', 0, 38, 34, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.08}),
    K(t('bueiro', 'caiu'), ['youngman', 'grandma'], 'MS', 14, 6, 36, {move: 'pullpush', bump: 0.12, lead: 0.1, dur: 0.5, push: 1.05})]},
  {name: 'parou', why: 'the whole city frozen around the drain: high wide craning down', keys: [
    K(R.parou, ['goldman', 'youngman', 'preacher', 'man'], 'FS', 6, 22, 40, {push: 1.08, arc: -14, settle: [0.1, 0.25]})]},
  {name: 'gente', why: 'roll call: one punch-in per name', keys: [
    K(R.gente, 'goldman', 'MCU', 18, 3, 34, {push: 1.06, settle: [0.12, 0.25]}),
    K(t('gente', 'bombeiro'), 'cop', 'MCU', 6, 3, 34, {move: 'dolly', lead: 0.05, dur: 0.25, push: 1.06}),
    K(t('gente', 'padre'), 'preacher', 'MCU', -8, 3, 34, {move: 'dolly', lead: 0.05, dur: 0.25, push: 1.06}),
    K(t('gente', 'vizinho'), 'man', 'MCU', -18, 3, 34, {move: 'dolly', lead: 0.05, dur: 0.25, push: 1.08})]},
  {name: 'esgoto', why: 'down the ladder into the sewer: tilt down the light shaft, then track the torch party', keys: [
    K(R.esgoto, ['prop:ladder', 'cop'], 'FS', 10, -4, 40, {push: 1.04, settle: [0.1, 0.25]}),
    K(t('esgoto', 'descendo') - 0.3, ['cop', 'goldman', 'youngman', 'preacher'], 'FS', 30, 6, 38, {move: 'arc', lead: 0.1, dur: 0.8, push: 1.04})]},
  {name: 'divida', why: 'Caio worried -> the debt notebook: castle, plane, zoo, FIADO', keys: [
    K(R.divida, 'youngman', 'MCU', -12, 2, 34, {push: 1.06, settle: [0.1, 0.25]}),
    K(t('divida', 'castelo') - 0.15, 'prop:note', 'CU', 0, 2, 32, {move: 'dolly', lead: 0.05, dur: 0.3, push: 1.05}),
    K(t('divida', 'avião'), 'prop:note', 'CU', 10, 4, 32, {move: 'arc', lead: 0.05, dur: 0.25, push: 1.05}),
    K(t('divida', 'zoológico'), 'prop:note', 'CU', -10, 2, 32, {move: 'arc', lead: 0.05, dur: 0.25, push: 1.05}),
    K(t('divida', 'tudo'), ['youngman', 'prop:note'], 'MS', 6, 4, 36, {move: 'pullpush', bump: 0.1, lead: 0.05, dur: 0.35, push: 1.05})]},
  {name: 'busca', why: 'three days of search: wide track along the tunnel full of torches', keys: [
    K(R.busca, ['cop', 'man'], 'FS', -20, 6, 38, {push: 1.04, settle: [0.1, 0.25]}),
    K(R.busca + 0.9, ['goldman', 'youngman'], 'FS', 20, 4, 38, {move: 'arc', lead: 0.1, dur: 0.7})]},
  {name: 'cachorro', why: 'the sniffer dog', keys: [
    K(R.cachorro, ['cop', 'prop:dog'], 'MS', 30, 6, 36, {push: 1.05, settle: [0.1, 0.2]}),
    K(R.cachorro + 0.6, 'prop:dog', 'CU', 8, 4, 32, {move: 'dolly', lead: 0.05, dur: 0.3, push: 1.06})]},
  {name: 'mergulho', why: 'the diver: only a snorkel cruising through the sewer water', keys: [
    K(R.mergulho, 'prop:snork', 'CU', 18, 16, 34, {push: 1.08, arc: 10, settle: [0.1, 0.2]})]},
  {name: 'vidente', why: 'even a fortune teller with a crystal ball', keys: [
    K(R.vidente, ['woman', 'prop:ball'], 'MS', -14, 6, 36, {push: 1.06, settle: [0.1, 0.2]}),
    K(R.vidente + 0.5, 'prop:ball', 'CU', 0, 8, 32, {move: 'dolly', lead: 0.05, dur: 0.3, push: 1.06})]},
  {name: 'achei', why: 'day four: the kid spots it and yells ACHEI', keys: [
    K(R.achei, ['kid', 'cop'], 'FS', -18, 5, 38, {push: 1.04, settle: [0.1, 0.25]}),
    K(t('achei', 'menino'), 'kid', 'MS', 10, 3, 36, {move: 'arc', lead: 0.1, dur: 0.5, push: 1.04}),
    K(t('achei', 'achei'), 'kid', 'MCU', 0, 0, 32, {move: 'dolly', lead: 0.05, dur: 0.2, push: 1.1})]},
  {name: 'grade', why: 'INSERT: the coin stuck in the grate, glowing; punch in on Dourada / Redonda', keys: [
    K(R.grade, 'prop:grate', 'MCU', 25, 10, 36, {push: 1.06, settle: [0.15, 0.3]}),
    K(t('grade', 'ela'), 'prop:grate', 'CU', -10, 6, 32, {move: 'arc', lead: 0.1, dur: 0.4, push: 1.05}),
    K(t('grade', 'dourada'), 'prop:grate', 'CU', 8, 2, 28, {move: 'dolly', lead: 0.05, dur: 0.2, push: 1.04}),
    K(t('grade', 'redonda'), 'prop:grate', 'ECU', 0, 0, 26, {move: 'dolly', lead: 0.05, dur: 0.2, push: 1.04})]},
  {name: 'beijo', why: 'he kisses the coin... it melts in his mouth: chocolate', keys: [
    K(R.beijo, 'youngman', 'MS', -16, 4, 36, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('beijo', 'beijo') - 0.2, 'youngman', 'MCU', 8, 2, 32, {move: 'dolly', lead: 0.05, dur: 0.4, push: 1.06}),
    K(t('beijo', 'derreteu'), 'youngman', 'CU', 0, 0, 30, {move: 'dolly', lead: 0.05, dur: 0.3, push: 1.06}),
    K(t('beijo', 'chocolate'), 'youngman', 'MCU', -10, 3, 34, {move: 'pullpush', bump: 0.1, lead: 0.05, dur: 0.3, push: 1.06})]},
  {name: 'gaveta', why: "grandma's drawer: full of gold-foil chocolate coins", keys: [
    K(R.gaveta, ['grandma', 'prop:drawer'], 'MS', -20, 8, 36, {push: 1.04, settle: [0.1, 0.25]}),
    K(t('gaveta', 'chocolate'), 'prop:drawer', 'CU', 0, 30, 32, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.06})]},
  {name: 'silencio', why: 'silence: the crowd stares, a tumbleweed rolls by', keys: [
    K(R.silencio, ['youngman', 'goldman', 'man'], 'FS', 8, 8, 38, {push: 1.05, settle: [0.1, 0.25]}),
    K(R.silencio + 1.1, 'youngman', 'MS', 12, 4, 36, {move: 'dolly', lead: 0.1, dur: 0.6, push: 1.03})]},
  {name: 'desmaio', why: 'the castle owner faints', keys: [
    K(R.desmaio, 'rancher', 'MCU', -15, 3, 34, {push: 1.06, settle: [0.1, 0.2]}),
    K(t('desmaio', 'desmaiou'), ['rancher', 'youngman'], 'MS', 15, 8, 36, {move: 'pullpush', bump: 0.12, lead: 0.05, dur: 0.4})]},
  {name: 'hoje', why: 'today: he picks cents off the sidewalk with tweezers', keys: [
    K(R.hoje, 'prop:pick', 'CU', 20, 14, 32, {push: 1.1, arc: 12, settle: [0.1, 0.2]}),
    K(48.6, 'youngman', 'MS', -14, 6, 36, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.05})]},
  {name: 'tres', why: 'the jar with three cents... the castle is still owed', keys: [
    K(R.tres, 'prop:jar', 'MCU', 10, 12, 34, {push: 1.08, settle: [0.1, 0.2]}),
    K(t('tres', 'falta'), 'youngman', 'MCU', -8, 2, 34, {move: 'dolly', lead: 0.05, dur: 0.35, push: 1.06})]},
  {name: 'avo', why: 'grandma winks: two more in the drawer', keys: [
    K(R.avo, ['grandma', 'youngman'], 'MS', 18, 5, 36, {push: 1.05, settle: [0.1, 0.25]}),
    K(t('avo', 'duas'), 'grandma', 'MCU', 6, 2, 32, {move: 'dolly', lead: 0.05, dur: 0.35, push: 1.07})]},
  {name: 'bordao', why: 'sign-off: sepia, slow pull back', keys: [
    K(R.bordao, ['grandma', 'youngman'], 'MCU', 0, 4, 34, {push: 0.9, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [
  {t: 2.0, a: 0.6, z: 0.014}, {t: t('parou', 'parou'), a: 0.4, z: 0.01}, {t: t('divida', 'tudo'), a: 0.5, z: 0.012},
  {t: t('achei', 'achei'), a: 0.7, z: 0.016}, {t: t('grade', 'dourada'), a: 0.4, z: 0.01}, {t: t('grade', 'redonda'), a: 0.4, z: 0.01},
  {t: t('beijo', 'derreteu'), a: 0.6, z: 0.014}, {t: t('beijo', 'chocolate'), a: 0.7, z: 0.016}, {t: t('desmaio', 'desmaiou'), a: 0.6, z: 0.014},
  {t: t('tres', 'três'), a: 0.4, z: 0.01}, {t: t('avo', 'duas'), a: 0.5, z: 0.012}];
export const WHIPS: Whip[] = [{t: R.parou, s: 1}, {t: R.esgoto, s: -1}, {t: R.busca, s: 1}, {t: R.achei, s: -1}, {t: R.gaveta, s: 1}, {t: R.silencio, s: -1}, {t: R.hoje, s: 1}, {t: R.avo, s: -1}];
export const FLASHES: Flash[] = [{t: t('grade', 'ela'), a: 0.3}, {t: t('beijo', 'chocolate'), a: 0.25}, {t: t('gaveta', 'chocolate'), a: 0.2}];
