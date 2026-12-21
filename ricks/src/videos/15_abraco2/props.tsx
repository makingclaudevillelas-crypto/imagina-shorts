// Story props "A internet do abraço – Parte 2": bench + laptop with the upload %, the floating signal/progress HUD, clock, joke and heart bubbles,
// a straw scarecrow pop for "espantalho", dead-battery screen.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {rays, stars, cv, T, sm, clamp01, laptop, screenTex} from '../../engine/kits/props/common';
import {bubble, setBubble, type Icon} from '../../engine/kits/props/bubbles';
import {stage, BOOTH, BENCH, HUG} from './stage';

const w = (shot: string, word: string, n = 1) => wordT(shot, word, n);
/** upload % over time (the voice's numbers) */
export const prog = (t: number) => { const K: [number, number][] = [[0, 0], [23.0, 0], [24.53, 0.03], [34.32, 0.05], [37.29, 0.12], [41.75, 0.4], [44.97, 0.7], [51.32, 0.99]];
  let v = 0; for (let i = 0; i < K.length; i++) if (t >= K[i][0]) v = K[i][1]; const i = K.findIndex(([a]) => a > t); if (i > 0) { const [a0, v0] = K[i - 1], [a1, v1] = K[i]; if (t > a1 - 0.35) v = v0 + (v1 - v0) * sm((t - (a1 - 0.35)) / 0.35); } return v; };
export const bars = (t: number) => (t < 16.6 ? 0 : t < 17.69 ? 0 : t < 18.86 ? 1 : t < 41.7 ? 2 : t < 44.9 ? 3 : 4);
const hudCache = new Map<string, THREE.Texture>();
function hudTex(b: number, p: number | null, dead = false) { const key = b + ':' + (p === null ? 'n' : Math.round(p * 100)) + dead; if (hudCache.has(key)) return hudCache.get(key)!;
  const [c, g] = cv(320, 200); g.fillStyle = 'rgba(20,16,30,.82)'; g.beginPath(); g.roundRect(4, 4, 312, 192, 30); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.stroke();
  for (let i = 0; i < 4; i++) { g.fillStyle = i < b ? '#7ae07a' : 'rgba(255,255,255,.25)'; g.fillRect(40 + i * 34, 90 - i * 18, 24, 26 + i * 18); }
  g.fillStyle = '#fff'; g.font = 'bold 30px Arial'; g.textAlign = 'left'; g.fillText(dead ? '' : 'Wi-Fi', 190, 80);
  if (dead) { g.strokeStyle = '#d02a2a'; g.lineWidth = 8; g.strokeRect(170, 50, 100, 46); g.fillStyle = '#d02a2a'; g.fillRect(272, 64, 10, 18); g.fillRect(176, 56, 10, 34); }
  if (p !== null) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(30, 140, 260, 26); g.fillStyle = dead ? '#d02a2a' : '#7ae07a'; g.fillRect(30, 140, 260 * p, 26); g.fillStyle = '#fff'; g.font = 'bold 26px Arial'; g.textAlign = 'center'; g.fillText(Math.round(p * 100) + '%', 160, 190 - 4); }
  const t = T(c); hudCache.set(key, t); return t; }
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const bench = new THREE.Group(); { const sl = lookToon({color: '#9a6a3c'}), ir = lookToon({color: '#2b2b30'});
      for (let i = 0; i < 3; i++) { const s2 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.04, 0.12), sl); s2.position.set(0, 0.45, -0.15 + i * 0.14); bench.add(s2); }
      for (let i = 0; i < 2; i++) { const s2 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.04), sl); s2.position.set(0, 0.68 + i * 0.16, -0.24); bench.add(s2); }
      for (const x of [-0.7, 0.7]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.4), ir); l.position.set(x, 0.22, -0.05); bench.add(l); } }
    const booth = new THREE.Group(); { const c = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.0, 0.6), lookToon({color: '#e8483a'})); c.position.y = 0.5; booth.add(c); }
    const lap = laptop(), hud = new THREE.Sprite(new THREE.SpriteMaterial({transparent: true, depthWrite: false, depthTest: false})); hud.layers.set(NOINK); hud.renderOrder = 11;
    const scrs: Record<string, THREE.Texture> = {};
    // scarecrow (straw hat + stick cross)
    const crow = new THREE.Group(); { const st = lookToon({color: '#8a5a32'}); const v = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 6), st); v.position.y = 0.7; crow.add(v);
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.1, 6), st); h.rotation.z = Math.PI / 2; h.position.y = 1.05; crow.add(h);
      const sh2 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.16), lookToon({color: '#c8432a'})); sh2.position.y = 0.95; crow.add(sh2);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), lookToon({color: '#d9b25a'})); hd.position.y = 1.35; crow.add(hd);
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.2, 16), lookToon({color: '#e8c878'})); hat.position.y = 1.52; crow.add(hat); }
    const rs = rays(), stz = stars(3), bubs = Array.from({length: 3}, () => bubble());
    return {bench, booth, lap, hud, scrs, crow, rs, stz, bubs};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f), who = (n: string) => st.people.find((p) => p.who === n);
  const glowAt = (p: THREE.Vector3, k: number, sc: number) => { R.rs.position.copy(p); R.rs.lookAt(cam); R.rs.rotateZ(t * 0.6); R.rs.scale.setScalar(Math.max(0.001, sc * k)); (R.rs.material as THREE.MeshBasicMaterial).opacity = 0.75 * k; P(R.rs, 'rays');
    R.stz.forEach((s, i) => { const a = t * 3 + i * 2.1; s.position.set(p.x + Math.cos(a) * sc * 0.3, p.y + 0.15 * sc * Math.sin(a * 1.3), p.z + Math.sin(a) * sc * 0.1); s.scale.setScalar(0.16 * sc * k * (0.6 + 0.4 * Math.sin(t * 9 + i))); s.material.rotation = a; P(s, 'rst' + i); }); };
  let nb = 0;
  const say = (n: string, icon: Icon, t0: number, t1: number, thought = false, txt = '', size = 0.42, side = 0.48) => { const c = who(n); if (!c || t < t0 || t > t1) return; const q = charPts(c, f, cam), b = R.bubs[nb++ % 3];
    const k = sm((t - t0) / 0.18), sv = cam.clone().sub(q.top).setY(0).normalize().cross(new THREE.Vector3(0, 1, 0)).multiplyScalar(-side);
    b.position.copy(q.top).add(new THREE.Vector3(0, -0.12, 0)).add(sv); setBubble(b, icon, thought, txt); b.scale.setScalar(size * (0.6 + 0.4 * k)); b.material.opacity = k; P(b, 'bub' + nb); };
  R.bench.position.set(...BENCH); P(R.bench, 'bench'); R.booth.position.set(...BOOTH); P(R.booth, 'booth');
  // laptop on the bench (in Léo's hands before he puts it down)
  const dead = t > w('bateria', 'acabou.') - 0.05, p = prog(t);
  const key = dead ? 'dead' : t < 8.6 ? 'faltam' : 'p' + Math.round(p * 100);
  if (!R.scrs[key]) R.scrs[key] = dead ? screenTex('', null, '', '#050505') : t < 8.6 ? screenTex('FALTAM', null, '28 min', '#b3222a') : screenTex('Enviando TCC…', p);
  R.lap.screen.map = R.scrs[key]; R.lap.screen.needsUpdate = true;
  const l = who('shopper2');
  if (t < 11.1 && l) { const q = charPts(l, f, cam); R.lap.g.position.copy(q.chin).add(new THREE.Vector3(0, -0.45, 0.22)); R.lap.g.rotation.set(-0.2, 0, 0); }
  else { R.lap.g.position.set(BENCH[0] + 0.45, 0.47, BENCH[2] - 0.02); R.lap.g.rotation.set(0, 0.3, 0); }
  P(R.lap.g, 'lap');
  // HUD: signal bars + upload % floating over the hug
  if (t > 16.3) { const b = bars(t); R.hud.material.map = hudTex(b, t > 22.8 ? p : null, dead); R.hud.material.needsUpdate = true;
    R.hud.position.set(HUG[0] + 0.05, 2.05, HUG[2]); const pulse = 1 + 0.08 * Math.max(0, Math.sin((t - 16.3) * 3)) * (dead ? 0 : 1); R.hud.scale.set(0.8 * pulse, 0.5 * pulse, 1); P(R.hud, 'hud'); }
  if (sh === 'faltam') glowAt(R.lap.g.position.clone().add(new THREE.Vector3(0, 0.15, 0)), 0.4, 0.35);
  if (sh === 'espantalho') { const u = sm((t - 11.6) / 0.3); R.crow.position.set(-4.4, 0, 6.0); R.crow.scale.setScalar(u); if (u > 0) P(R.crow, 'crow'); }
  if (sh === 'clara') say('shopper', 'text', 7.2, 8.6, false, 'oi?', 0.4);
  if (sh === 'piada') say('shopper2', 'text', 35.9, 37.4, false, 'HAHA', 0.45, 0.3);
  if (sh === 'confessou') say('shopper', 'hug', 38.7, 41.6, false, '', 0.42, -0.3);
  if (sh === 'riram') { say('shopper', 'text', 43.0, 44.9, false, 'HAHA', 0.4, -0.3); say('shopper2', 'heart', 43.4, 46.3, true, '', 0.4, 0.3); }
  if (sh === 'meianoite') say('shopper', 'heart', 49.0, 51.3, true, '', 0.4, -0.3);
  if (sh === 'noventa') glowAt(new THREE.Vector3(HUG[0], 2.05, HUG[2] + 0.05), 0.6, 0.8);
  return <>{out}</>;
};
