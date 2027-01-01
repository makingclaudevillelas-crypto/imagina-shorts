// LUZ E CÂMERA do Devorador: noite de galáxia, luar frio de um lado, janela quente do outro, violeta do monstro no contraluz.
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {sm, PULO} from './monstro';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = null as any; export const STORE_FX = false, HALO = false;
export const MOOD = () => .30;
type T3 = [number, number, number]; const lp = (a: number, b: number, k: number) => a + (b - a) * k, l3 = (a: T3, b: T3, k: number): T3 => [lp(a[0], b[0], k), lp(a[1], b[1], k), lp(a[2], b[2], k)];
/** direção da luz principal por cena (sempre fixa dentro da cena: a sombra não corre) */
const LUZ: Record<string, {d: T3; i: number; ext: number; alvo?: T3; env?: number; vol?: number}> = {
  hook: {d: [-.52, .62, .58], i: 5.2, ext: 70, alvo: [0, -6, 0]}, beto: {d: [-.5, .62, .6], i: 5, ext: 16}, cabeca: {d: [-.35, .72, .35], i: 6.5, ext: 46, alvo: [8, 56, -44]}, lua: {d: [-.45, .55, .70], i: 4.6, ext: 48, alvo: [0, 6, -14]}, sobe: {d: [-.5, .6, .62], i: 4.4, ext: 16}, chinelo: {d: [.45, .78, .50], i: 3.0, ext: 9},
  encara: {d: [-.58, .70, .22], i: 6.2, ext: 36, alvo: [2, 8, -18]}, regra: {d: [-.55, .6, .58], i: 4.8, ext: 46, alvo: [0, 6, -16]}, empurra: {d: [-.50, .62, .60], i: 5.4, ext: 50, alvo: [8, 8, -14]}, barriga: {d: [-.70, .5, .30], i: 4.4, ext: 50, alvo: [0, 62, -60]}, soco: {d: [-.55, .55, .62], i: 5.2, ext: 64, alvo: [0, 30, -8]}, rabo: {d: [-.5, .62, .6], i: 5.2, ext: 60, alvo: [4, 10, -16]}, boca: {d: [-.60, .68, .30], i: 6.2, ext: 34, alvo: [1, 7, -14]}, estalo: {d: [-.5, .6, .62], i: 5, ext: 40, alvo: [0, 7, -14]}, fim: {d: [-.48, .6, .64], i: 5.2, ext: 44, alvo: [4, 6, -12]}};
const luzDe = (t: number) => { const s = shotAt(t * 30).name, f = t * 30; return s === 'rabo' && f < 1158 ? {...LUZ.rabo, ext: 44} : LUZ[s]; };
export const SUN = (t: number) => { const L = luzDe(t); return {off: L.d.map((x) => x * 14) as T3, col: '#c3cfff', i: 1}; };
export const CEU = (t: number) => { const L = luzDe(t), f = t * 30, ecl = sm(292, 312, f) * (f < 350 ? 1 : 0); return {dir: new THREE.Vector3(...L.d).normalize(), sunCol: new THREE.Color('#b9c8ff'), sunI: L.i * (1 - .45 * ecl), env: L.env ?? 2.6, gold: 0, night: 1, cloud: .5, t, ext: L.ext, vol: L.vol ?? .55, gal: 1, alvo: L.alvo ? new THREE.Vector3(...L.alvo) : undefined}; };
export const FILTER = () => 'saturate(1.10) contrast(1.06)';
// ---------- câmera ----------
/** tremores: [quadro, força, duração, velocidade] (velocidade baixa = balanço pesado, sem pular de um quadro para o outro) */
const TR: [number, number, number, number?][] = [[199, .55, 7], [300, .13, 14, .52], [411, .016, 5, .6], [458, .10, 14, .52], [666, .45, 9], [960, 1.3, 11], [1104, .06, 7, .55], [1186, 1.2, 10], [1262, .11, 14, .52], [1329, .05, 6]];
type C = {p: T3; l: T3; fov: number; foco: number; cInf?: number; near?: number; roll?: number; anc?: T3};
const quadro = (f: number): C => { const s = shotAt(f), u = s.t, n = s.name;
  switch (n) {
    case 'hook': { const k = sm(14, 82, f), d = Math.exp(lp(Math.log(5.6), Math.log(136), k)), dir = new THREE.Vector3(lp(.10, .17, k), lp(-.03, .16, k), 1).normalize(), l = l3([.10, 1.22, 1], [3, -4, 0], sm(20, 76, f)), z = 1 - .22 * sm(84, 136, f), l2 = l3(l, [7, 10, 8], .55 * sm(84, 136, f)); return {p: [l2[0] + dir.x * d * z, l2[1] + dir.y * d * z + 0, l2[2] + dir.z * d * z], l: l2, fov: lp(46, 50, k), foco: d * z, cInf: lp(.4, 0, k), near: lp(.06, .8, k), anc: [0, 0, 0]}; }
    case 'beto': return {p: [lp(1.3, .7, u), lp(4.6, 4.8, u), lp(4.9, 4.1, u)], l: [.15, lp(5.35, 5.25, u), CZ], fov: 40, foco: lp(5.6, 4.8, u), cInf: .8};
    case 'cabeca': return {p: [lp(-17, -13.5, u), lp(56, 57.5, u), lp(-12, -16, u)], l: [lp(.5, 1.5, u), lp(61, 61.5, u), -42], fov: 42, foco: 32, near: .3, cInf: .15, anc: [1, 60, -40]};
    case 'lua': return {p: [lp(-1.0, -.35, u), lp(1.5, 1.7, u), lp(10.6, 9.8, u)], l: [lp(-.5, .0, u), lp(5.3, 5.8, u), -6], fov: 50, foco: 9, cInf: .22, near: .1};
    case 'sobe': return {p: [lp(2.5, 2.1, u), lp(1.5, 3.3, u), lp(6.4, 6.0, u)], l: [1.25, lp(1.38, 3.88, u), .8], fov: 44, foco: 4.8, cInf: .45};
    case 'chinelo': return {p: [lp(.78, .66, u), 4.02 + lp(.24, .20, u), lp(.10, .04, u)], l: [.06, 4.02 - .005, -.56], fov: 34, foco: .95, cInf: 1.1, near: .05};
    case 'encara': return {p: [lp(.7, .35, u), lp(5.5, 5.7, u), lp(6.2, 5.4, u)], l: [lp(.55, .6, u), lp(8.6, 7.9, u), -16], fov: 48, foco: 20, cInf: .2, near: .1};
    case 'regra': { const c = sm(545, 560, f), z = sm(574, 584, f); return {p: [lp(.45, .18, u), lp(5.2, 5.25, u), lp(2.75, 2.35, u) + .55 * c + .25 * z], l: [.02, lp(5.06, 5.13, c) - .02 * z, CZ], fov: 36, foco: 3.3 + .5 * c, cInf: .75}; }
    case 'empurra': { const k = sm(668, 700, f), z = sm(620, 652, f) * (1 - k); return {p: [lp(lp(3.6, 4.6, u), 2.2, z), lp(lp(7.2, 8.4, u), 5.5, z), lp(lp(23.5, 27, k), 10.2, z)], l: [lp(lp(2.5, 4.2, k), 1.45, z), lp(lp(9.2, 10.6, k), 5.15, z), lp(-3, -1, z)], fov: 50, foco: lp(25, 10.5, z), cInf: lp(.05, .15, z), near: .3, anc: [0, 5, 0]}; }
    case 'barriga': { const k = sm(736, 800, f), z = sm(806, 866, f); return {p: [lp(lp(-7, 2, k), 3, z), lp(lp(68, 72, k), 70, z), lp(lp(-34, -31, k), 1, z)], l: [lp(lp(-3, 0, k), 0, z), lp(lp(70, 75.5, k), 74.5, z), -60], fov: 50, foco: lp(26, 60, z), cInf: .05, near: .3, anc: [0, 62, -60]}; }
    case 'soco': if (f < 960) { const y = TETO + PULO(f), k = sm(924, 940, f), a = sm(884, 926, f); return {p: [lp(lp(3.4, 2.4, a), 3.4, k), lp(lp(8.4, 8.0, a), y + .4, k), lp(lp(25, 21.5, a), 9.6, k)], l: [lp(.6, 1.5, k), lp(lp(11.6, 11.2, a), y + 1.9, k), -2], fov: 50, foco: 20, cInf: .05, near: .2, anc: [0, 5, 0]}; }
      return {p: [lp(17, 11, u), lp(33, 36, u), lp(80, 102, sm(0, .5, (f - 960) / 74))], l: [1, lp(31, 34, u), -6], fov: 50, foco: 100, cInf: 0, near: .8, anc: [0, 30, 0]};
    case 'rabo': if (f < 1158) { const k = sm(1034, 1100, f); return {p: [lp(5.4, 3.3, k), lp(5.6, 5.3, k), lp(10.5, 7.6, k)], l: [lp(1.2, .75, k), lp(6.0, 5.55, k), -2], fov: 48, foco: lp(12, 8.6, k), cInf: .3, near: .1, anc: [0, 5, 0]}; }
      { const k = sm(1158, 1176, f); return {p: [lp(10, 14, k), lp(20, 34, k), lp(60, 124, k)], l: [lp(2, 8, sm(1186, 1210, f)), lp(12, 26, sm(1160, 1206, f)), -8], fov: 50, foco: 110, cInf: 0, near: .9, anc: [0, 5, 0]}; }
    case 'boca': return {p: [lp(.95, .55, u), lp(5.5, 5.65, u), lp(6.0, 4.7, u)], l: [lp(.35, .45, u), lp(5.9, 5.75, u), -13], fov: 50, foco: lp(20, 14, u), cInf: .2, near: .1};
    case 'estalo': { const k = sm(1306, 1330, f); return {p: [lp(.35, .12, u), 5.25, lp(3.5, 2.95, k)], l: [.06, 5.16, CZ], fov: 36, foco: lp(4.2, 3.6, k), cInf: .6}; }
    default: return {p: [lp(6.5, 5.2, u), lp(8.0, 8.4, u), lp(25, 23.4, u)], l: [lp(3.1, 3.3, u), 11.6, -3], fov: 50, foco: 26, cInf: .05, near: .3, anc: [0, 5, 0]}; } };
const CZ = -.7, TETO = 4.02, rui = (t: number, o: number) => Math.sin(t * 1.7 + o) * .5 + Math.sin(t * 2.9 + o * 2.1) * .3 + Math.sin(t * 4.7 + o * 3.7) * .2;
/** câmera na mão (respira) + tremor nos impactos */
export const CAMERA = (t: number) => { const f = t * 30, c = quadro(f), p = new THREE.Vector3(...c.p), l = new THREE.Vector3(...c.l), d = p.distanceTo(l), h = .0042 * d; let sx = 0, sy = 0, sr = 0; for (const [a, k, q, v = 1] of TR) { const u = f - a; if (u < 0 || u > q * 6 || shotAt(a).name !== shotAt(f).name) continue; const e = k * Math.exp(-u / q); sx += e * Math.sin(u * 1.9 * v + a); sy += e * Math.sin(u * 2.5 * v + a * 2); sr += e / Math.max(8, d) * .25 * Math.sin(u * 1.5 * v); }
  p.x += h * rui(t, 0) + sx; p.y += h * rui(t, 5) + sy; l.x += h * .6 * rui(t, 9) + sx * .6; l.y += h * .6 * rui(t, 3) + sy * .6; const s = shotAt(f);
  return {p, l, fov: c.fov, roll: (c.roll ?? 0) + sr + .004 * rui(t * .7, 2), yaw: 0, pitch: 0, blur: 0, key: s.name, focus: c.foco, cInf: (c.cInf ?? .2) * 20, setup: {}, shot: s.name, anchor: new THREE.Vector3(...(c.anc ?? [0, 4, 0])), near: c.near ?? .05}; };
