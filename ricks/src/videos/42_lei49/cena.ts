// CENA Lei 49: celular preso na mão (pose única para o 3D e para o espelhamento), janelas do SigmaBank e câmera da mansão.
import * as THREE from 'three';
import {camAt, applyCam, charPts, type Cam} from '../../engine/camera/camera';
import {shotAt, warp} from '../../engine/core/clock';
import {stage, MX} from './stage';
import {palavra as w, TM} from './timeline';
const c01 = (x: number) => Math.max(0, Math.min(1, x)), ss = (x: number) => { x = c01(x); return x * x * x * (x * (6 * x - 15) + 10); }, V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** onde a mão pega no aparelho (coordenadas do celular) */
export const PEGA = V(0, -0.082, -0.052);
const Q: Record<string, [string, number, number, number]> = {hook: ['beto', .95, -.16, -.08], exemplos: ['youngwoman', .95, -.16, -.08], mansao: ['cida', .95, -.08, -.05], audio: ['cida', .98, -.16, -.12], ninguem: ['cida', .95, -.14, -.06], ateque: ['cida', .95, -.10, -.06], vo: ['beto', .95, -.16, -.08]};
export type Pose = {p: THREE.Vector3; q: THREE.Quaternion; s: number; who: string};
export function poseFone(f: number, cam: THREE.Vector3): Pose | null { const sh = shotAt(f).name, t = f / 30, c = Q[sh]; if (!c) return null; if (sh === 'exemplos' && t >= w('Adorei') - .12) return null; if (sh === 'vo' && t < w('Comi') - .12) return null;
  const who = stage(f).people.find((p) => p.who === c[0]); if (!who) return null; const k = charPts(who, f, cam), rt = V(cam.x - k.hips.x, 0, cam.z - k.hips.z).normalize().cross(V(0, 1, 0)).negate(), h = k.handR.clone().sub(k.handL).dot(rt) > 0 ? k.handR : k.handL;
  let s = c[1], rz = c[3]; if (sh === 'mansao') { s *= ss((t - w('celular') + .12) / .2); if (s < .02) return null; rz += t > w('apitava') - .25 ? .035 * Math.sin(t * 33) : 0; }
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.atan2(cam.x - h.x, cam.z - h.z) + c[2], rz, 'YXZ')); return {p: h.clone().sub(PEGA.clone().multiplyScalar(s).applyQuaternion(q)), q, s, who: c[0]}; }
/** espelhamento: g 0..1 abre a tela, sai 0..1 desliza no corte */
export function espelho(t: number): {g: number; sai: number; cena: 'hook' | 'exemplos' | 'mansao' | 'vo' | ''} { const J = (a: number, b: number | null, fim: number, cena: any) => (t >= a && t < fim ? {g: ss((t - a) / .24) * (b === null ? 1 : 1 - ss((t - b) / .2)), sai: b === null ? Math.pow(c01((t - fim + .12) / .12), 2) : 0, cena} : null);
  return J(w('Pix') - .10, w('Pix') + .86, 3.74, 'hook') ?? J(w('Somem') - .10, w('Somem') + 1.02, w('Adorei') - .2, 'exemplos') ?? J(w('apitava') + .04, null, 20.299, 'mansao') ?? J(w('vó.') + .30, null, 39.751, 'vo') ?? {g: 0, sai: 0, cena: ''}; }
/** câmera: zoom no rosto da Cida -> mesma moldura na boia -> abre até a mansão -> mergulha no celular; e a aproximação da tela em cada Pix */
export function CAMERA(rt: number): Cam { const f = warp(rt) * 30, sh = shotAt(f).name; let c = camAt(rt);
  const rosto = (cam: THREE.Vector3) => { const p = stage(f).people.find((x) => x.who === 'cida')!; return charPts(p, f, cam).head; };
  if (sh === 'cida') { const k = ss((rt - 16.12) / (TM - 16.12)); if (k > 0) { const h = rosto(c.p), d = c.p.clone().sub(h); d.y = 0; d.normalize(); const p1 = h.clone().addScaledVector(d, 1.62).add(V(0, .05, 0)), l0 = c.p.clone().addScaledVector(c.l.clone().sub(c.p).normalize(), c.p.distanceTo(h)); c = {...c, p: c.p.clone().lerp(p1, k), l: l0.lerp(h, k), fov: c.fov + (30 - c.fov) * k, yaw: c.yaw * (1 - k), pitch: c.pitch * (1 - k), roll: c.roll * (1 - k), blur: 0, focus: c.focus + (1.62 - c.focus) * k, cInf: c.cInf}; } return c; }
  if (sh === 'mansao') { const u = rt - TM, ap = V(MX, 3, 22), h = rosto(ap), fo = poseFone(f, ap)?.p ?? h, K: [number, number, THREE.Vector3, number, number][] = [[0, 1.62, h, 2, 30], [.32, 5.0, V(MX + .18, 1.12, 0), 9, 31], [.60, 6.6, V(MX + .15, 1.0, 0), 13, 32], [1.18, 55, V(MX, 1.9, -14), 23, 40], [1.78, 58, V(MX, 1.9, -14), 23, 40], [2.10, .95, fo, 2, 30], [9, .88, fo, 2, 30]];
    let i = 0; while (i + 2 < K.length && u >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], k = i === 3 || i === 5 ? c01((u - A[0]) / (B[0] - A[0])) : ss((u - A[0]) / (B[0] - A[0])), d = Math.exp(Math.log(A[1]) + (Math.log(B[1]) - Math.log(A[1])) * k), kl = (d - A[1]) / (B[1] - A[1]), l = A[2].clone().lerp(B[2], c01(kl)), el = (A[3] + (B[3] - A[3]) * k) * Math.PI / 180;
    const p = l.clone().add(V(0, Math.sin(el), Math.cos(el)).multiplyScalar(d)), vel = i === 4 ? Math.sin(Math.PI * c01((u - A[0]) / (B[0] - A[0]))) ** 2 : 0; return {...c, p, l, fov: A[4] + (B[4] - A[4]) * k, roll: 0, yaw: 0, pitch: 0, blur: 5 * vel, focus: d, cInf: d > 12 ? 0 : 2.2, key: 'mansao', anchor: V(MX, 0, -11), near: Math.max(.05, d * .03)} as any; }
  const g = espelho(rt).g; if (g > 0) { const o = poseFone(f, c.p); if (o) { const fw = c.l.clone().sub(c.p).normalize(), to = o.p.clone().sub(c.p), d = to.length(); fw.lerp(to.normalize(), g * .9).normalize(); c = {...c, l: c.p.clone().addScaledVector(fw, d), fov: c.fov * (1 - .5 * g), yaw: c.yaw * (1 - g), pitch: c.pitch * (1 - g), roll: c.roll * (1 - g)}; } }
  return c; }
/** retângulo da tela do celular projetado no quadro (px) */
export function quadFone(f: number, width: number, height: number) { const c = CAMERA(f / 30), o = poseFone(f, shotAt(f).name === 'mansao' ? V(MX, 3, 22) : c.p); if (!o) return null; const cam = new THREE.PerspectiveCamera(38, width / height, .05, 500); applyCam(cam, c); const P = (x: number, y: number) => { const v = V(x, y, .011).multiplyScalar(o.s).applyQuaternion(o.q).add(o.p).project(cam); return V((v.x * .5 + .5) * width, (.5 - v.y * .5) * height, 0); }, a = P(-.078, 0), b = P(.078, 0), e = P(0, .163), h = P(0, -.163), m = P(0, 0); return {x: m.x, y: m.y, w: a.distanceTo(b), h: e.distanceTo(h), r: Math.atan2(b.y - a.y, b.x - a.x)}; }
