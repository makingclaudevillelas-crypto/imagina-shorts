// helpers comuns das histórias de Sefossópolis: mão de um personagem, "poof" de estrelas, brilho de revelação, pombo escondido.
import React from 'react';
import * as THREE from 'three';
import {charPts} from '../../camera/camera';
import {rays, stars, sm, clamp01} from '../props/common';
import type {PersonP} from '../../chars/rig';
import {pombo} from './sef';
import {X} from '../../look/look';

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const faceCam = (o: THREE.Object3D, cam: THREE.Vector3, extra = 0) => { o.rotation.y = Math.atan2(cam.x - o.position.x, cam.z - o.position.z) + extra; };
export function mkFx() { return {rs: rays(), stz: stars(8), pb: pombo()}; }
export type Fx = ReturnType<typeof mkFx>;
/** coleta de primitivas + utilidades por quadro */
export function kit(f: number, cam: THREE.Vector3, people: PersonP[], fx: Fx) {
  const t = f / 30, out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const who = (n: string) => people.find((p) => p.who === n);
  /** ponto da mão (dx > 0 = lado direito na tela), altura ~ peito */
  const hand = (n: string, dx = 0.34, dy = 0, up = 0.25) => { const c = who(n); if (!c) return null; const q = charPts(c, f, cam), side = V(cam.x - q.hips.x, 0, cam.z - q.hips.z).normalize().cross(V(0, 1, 0)).multiplyScalar(-dx); return {q, p: q.hips.clone().lerp(q.chin, up).add(side).add(V(0, dy, 0.12))}; };
  const head = (n: string) => { const c = who(n); if (!c) return null; const q = charPts(c, f, cam); return q.chin.clone().add(V(0, 0.35, 0)); };
  const glowAt = (p: THREE.Vector3, k: number, sc: number, key = 'g') => { if (k <= 0.01) return; fx.rs.position.copy(p); fx.rs.lookAt(cam); fx.rs.rotateZ(t * 0.6); fx.rs.scale.setScalar(Math.max(0.001, sc * k)); (fx.rs.material as THREE.MeshBasicMaterial).opacity = (X('vgeo') ? 0.32 : 0.75) * k; P(fx.rs, key + 'rays');
    fx.stz.slice(0, 5).forEach((s, i) => { const a = t * 3 + i * 1.3; s.position.set(p.x + Math.cos(a) * sc * 0.4, p.y + 0.3 * sc * Math.sin(a * 1.3), p.z + Math.sin(a) * sc * 0.15); s.scale.setScalar(0.12 * sc * k * (0.6 + 0.4 * Math.sin(t * 9 + i))); s.material.rotation = a; P(s, key + 'st' + i); }); };
  /** "poof": estrelas que explodem de um ponto em t0 (0.5 s) */
  const poof = (p: THREE.Vector3, t0: number, sc = 1, key = 'pf') => { const k = (t - t0) / 0.5; if (k < 0 || k > 1) return; fx.stz.forEach((s, i) => { const a = i / fx.stz.length * Math.PI * 2, r = 0.2 + 0.7 * sm(k) * sc;
    s.position.set(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r * 0.8, p.z + 0.2); s.scale.setScalar(0.22 * sc * (1 - k)); s.material.rotation = a + k * 3; P(s, key + i); }); };
  const pomboAt = (p: [number, number, number], ry = 0, sc = 1) => { fx.pb.position.set(...p); fx.pb.rotation.y = ry; fx.pb.scale.setScalar(sc); if (fx.pb.userData.anima) fx.pb.userData.anima(t); else fx.pb.children[1].position.y = 0.24 + 0.02 * Math.sin(t * 7); P(fx.pb, 'pombo'); };
  return {t, out, P, who, hand, head, glowAt, poof, pomboAt};
}
export {sm, clamp01};
