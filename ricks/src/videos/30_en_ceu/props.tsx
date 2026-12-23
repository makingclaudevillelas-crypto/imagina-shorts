// Story props "This city has no ground" (EN): the cut-rope house (#2: intact until the morning it is found cut), the kid's hang bar,
// the zipline + the mailman's pulley and flying letters, the confiscated rope coil, the NEVER LOOK DOWN sign, the sleepy cloud that
// holds the chains (YOU SEE beat) + height marker, the giant eyes opening in the void, grandma's scissors.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {cv, T, sm, clamp01, RND} from '../../engine/kits/props/common';
import {hangingHouse, cloud, CEU_HOUSES} from '../../engine/kits/ceu/ceu';
import {stage, zipAt, ZIP_A, ZIP_B, CUT} from './stage';

const w = (shot: string, word: string, n = 1) => wordT(shot, word, n);
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
function signTex(lines: [string, string][], bg = '#f6efe0', W = 512, H = 256) { const [c, g] = cv(W, H); g.fillStyle = '#5a3a22'; g.fillRect(0, 0, W, H); g.fillStyle = bg; g.fillRect(12, 12, W - 24, H - 24);
  g.textAlign = 'center'; lines.forEach(([s, col], i) => { g.fillStyle = col; g.font = `900 ${Math.round(H * 0.3)}px "Archivo Black", Impact, sans-serif`; g.fillText(s, W / 2, H * (0.42 + i * 0.38)); }); return T(c); }
function faceTex(open: number) { const [c, g] = cv(512, 256); g.clearRect(0, 0, 512, 256);
  for (const x of [170, 342]) { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, 110, 46, 46 * Math.max(0.08, open), 0, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = '#2a2a40'; g.stroke();
    if (open > 0.3) { g.fillStyle = '#2a2a40'; g.beginPath(); g.arc(x, 112, 16 * open, 0, 7); g.fill(); } else { g.beginPath(); g.moveTo(x - 40, 110); g.quadraticCurveTo(x, 130, x + 40, 110); g.stroke(); } }
  g.fillStyle = 'rgba(255,130,150,.5)'; for (const x of [110, 402]) { g.beginPath(); g.ellipse(x, 160, 30, 14, 0, 0, 7); g.fill(); }
  g.strokeStyle = '#2a2a40'; g.lineWidth = 7; g.beginPath(); if (open > 0.5) g.ellipse(256, 185, 22, 26 * open, 0, 0, 7); else { g.moveTo(226, 180); g.quadraticCurveTo(256, 200, 286, 180); } g.stroke(); return T(c); }
function voidEyesTex(open: number) { const [c, g] = cv(1024, 512); g.clearRect(0, 0, 1024, 512);
  const glow = g.createRadialGradient(512, 256, 40, 512, 256, 500); glow.addColorStop(0, 'rgba(20,10,40,.55)'); glow.addColorStop(1, 'rgba(20,10,40,0)'); g.fillStyle = glow; g.fillRect(0, 0, 1024, 512);
  for (const x of [330, 694]) { g.save(); g.beginPath(); g.ellipse(x, 256, 150, 150 * open, 0, 0, 7); g.clip(); g.fillStyle = '#fff6d0'; g.fillRect(x - 160, 90, 320, 340);
    const ir = g.createRadialGradient(x, 256, 10, x, 256, 90); ir.addColorStop(0, '#000'); ir.addColorStop(0.35, '#1a0a2a'); ir.addColorStop(0.4, '#e8a020'); ir.addColorStop(1, '#7a3a0a'); g.fillStyle = ir; g.beginPath(); g.arc(x, 256, 90, 0, 7); g.fill(); g.restore();
    g.strokeStyle = '#1a1030'; g.lineWidth = 14; g.beginPath(); g.ellipse(x, 256, 150, 150 * Math.max(0.02, open), 0, 0, 7); g.stroke(); }
  return T(c); }
function letterTex() { const [c, g] = cv(64, 44); g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, 64, 44); g.strokeStyle = '#c0a070'; g.lineWidth = 3; g.strokeRect(1, 1, 62, 42); g.beginPath(); g.moveTo(1, 1); g.lineTo(32, 26); g.lineTo(63, 1); g.stroke(); g.fillStyle = '#d0302a'; g.fillRect(48, 6, 10, 12); return T(c); }
function heightTex() { const [c, g] = cv(512, 256); g.clearRect(0, 0, 512, 256); g.fillStyle = 'rgba(20,20,30,.75)'; g.beginPath(); g.roundRect(8, 40, 496, 176, 30); g.fill();
  g.fillStyle = '#ffe032'; g.font = '900 120px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText('10,000 ft', 256, 175); return T(c); }

export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const h = CEU_HOUSES[2];
    const intact = hangingHouse({wall: h.wall, roof: h.roof, trim: h.trim, seed: 17 + 14, top: h.top - h.p[1]});
    const broken = hangingHouse({wall: h.wall, roof: h.roof, trim: h.trim, seed: 17 + 14, top: h.top - h.p[1], cut: 0});
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 10).rotateZ(Math.PI / 2), lookToon({color: '#c8a86a'}, 0.4));
    const barRopes = [0, 1].map(() => new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 6), lookToon({color: '#c8a86a'})));
    const zpts = Array.from({length: 33}, (_, k) => V(...zipAt(k / 32))); zpts.unshift(V(...ZIP_A).add(V(-6, 2, -3))); zpts.push(V(...ZIP_B).add(V(2, -0.5, 1)));
    const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(zpts), 80, 0.025, 6), lookToon({color: '#3a3a44'}, 0.8));
    const pulley = new THREE.Group(); const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 16).rotateX(Math.PI / 2), lookToon({color: '#8f9aa6'}, 1)); pulley.add(wh);
    const hd = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.05), lookToon({color: '#2a2a30'})); hd.position.y = -0.45; pulley.add(hd);
    for (const s of [-1, 1]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 6), lookToon({color: '#2a2a30'})); st.position.set(s * 0.2, -0.22, 0); st.rotation.z = s * 0.4; pulley.add(st); }
    const lt = letterTex(), letters = Array.from({length: 7}, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: lt})); s.scale.set(0.32, 0.22, 1); return s; });
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 20), lookToon({color: '#c8a86a'}));
    const sign = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.9, 0.06), [lookToon({color: '#5a3a22'}), lookToon({color: '#5a3a22'}), lookToon({color: '#5a3a22'}), lookToon({color: '#5a3a22'}), lookToon({color: '#ffffff', map: signTex([['NEVER', '#d0302a'], ['LOOK DOWN', '#1a1a24']])}), lookToon({color: '#5a3a22'})]); b.position.y = 1.75; sign.add(b);
      for (const x of [-0.6, 0.6]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.4, 0.08), lookToon({color: '#5a3a22'})); p.position.set(x, 0.7, -0.05); sign.add(p); } }
    const cl = cloud([0, 0, 0], 4.2, 909); const face = new THREE.Sprite(new THREE.SpriteMaterial({transparent: true, depthTest: false})); face.renderOrder = 8; face.layers.set(NOINK);
    const fT = [0, 0.15, 0.6, 1].map(faceTex); const cch = [0, 1, 2].map(() => new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 7, 6), lookToon({color: '#4a4a56'}, 0.7)));
    const hT = heightTex(), hgt = new THREE.Sprite(new THREE.SpriteMaterial({map: hT, depthTest: false, transparent: true})); hgt.renderOrder = 9; hgt.layers.set(NOINK);
    const arrowS = new THREE.Shape(); arrowS.moveTo(-0.08, 0); arrowS.lineTo(0.08, 0); arrowS.lineTo(0.08, -2.4); arrowS.lineTo(0.25, -2.4); arrowS.lineTo(0, -2.9); arrowS.lineTo(-0.25, -2.4); arrowS.lineTo(-0.08, -2.4);
    const arrow = new THREE.Mesh(new THREE.ShapeGeometry(arrowS), new THREE.MeshBasicMaterial({color: '#ffe032', toneMapped: false, transparent: true, depthTest: false, side: THREE.DoubleSide})); arrow.renderOrder = 9; arrow.layers.set(NOINK);
    const eT = [0.02, 0.25, 0.55, 0.85, 1].map(voidEyesTex);
    const eyes = new THREE.Mesh(new THREE.PlaneGeometry(90, 45), new THREE.MeshBasicMaterial({map: eT[0], transparent: true, depthWrite: false, toneMapped: false, fog: false})); eyes.rotation.x = -Math.PI / 2; eyes.layers.set(NOINK);
    const sc = new THREE.Group(), steel = lookToon({color: '#b8c0cc'}, 1), handle = lookToon({color: '#d0302a'});
    for (const s of [-1, 1]) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.62, 0.015), steel); bl.position.y = 0.36; bl.rotation.z = s * 0.18; sc.add(bl);
      const rg = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 6, 14), handle); rg.position.set(s * 0.07, -0.02, 0); sc.add(rg); }
    const rnd = RND(5);
    return {intact, broken, bar, barRopes, cable, pulley, letters, coil, sign, cl, face, fT, cch, hgt, arrow, eT, eyes, sc, rnd};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f), who = (n: string) => st.people.find((p) => p.who === n);
  const h2 = CEU_HOUSES[2];
  // house #2: intact until the morning it is found cut (shot corda on) - then tilted, swinging slowly
  if (t < 32.0) { R.intact.position.set(...h2.p); R.intact.rotation.set(0, h2.ry, 0); P(R.intact, 'h2'); }
  else { const sw = Math.sin(t * 1.3) * 0.03; R.broken.position.set(CUT[0], CUT[1] - 0.6, CUT[2]); R.broken.rotation.set(0.1 + sw, h2.ry, 0.16 + sw); P(R.broken, 'h2b'); }
  // kid's hang bar under the WEST porch
  if (sh === 'criancas') { const k = who('kid'); if (k) { const q = charPts(k, f, cam), y = q.top.y + 0.32; R.bar.position.set(q.top.x, y, q.top.z); P(R.bar, 'bar');
    R.barRopes.forEach((r, i) => { const top = -0.05, len = top - y; r.scale.y = len; r.position.set(q.top.x + (i ? 0.75 : -0.75), y + len / 2, q.top.z); P(r, 'br' + i); }); } }
  // zipline (always in the world) + pulley/letters while the mailman rides
  P(R.cable, 'cable');
  if (sh === 'carteiro') { const s0 = shotAt(f), k = Math.min(1, s0.lf / Math.max(1, s0.len - 6)), p = zipAt(k); R.pulley.position.set(p[0], p[1] + 0.12, p[2]); R.pulley.rotation.set(0, Math.atan2(ZIP_B[0] - ZIP_A[0], ZIP_B[2] - ZIP_A[2]) - Math.PI / 2, 0); P(R.pulley, 'pul');
    R.letters.forEach((l, i) => { const d = ((t * 0.9 + i * 0.37) % 1.6); const back = zipAt(Math.max(0, k - 0.02 * (1 + i)));
      l.position.set(back[0] + Math.sin(i * 2.3 + t * 3) * 0.3, back[1] - 1.5 - d * 1.6, back[2] + Math.cos(i * 1.7) * 0.3); l.material.rotation = t * 2 + i; P(l, 'lt' + i); }); }
  // the rope coil: on the rancher's porch, then confiscated by the cop
  if (sh === 'castigo') { const taken = t > w('castigo', 'losing') - 0.1, c = who(taken ? 'cop' : 'rancher'); if (c) { const q = charPts(c, f, cam); R.coil.position.copy(q.hips.clone().lerp(q.chin, 0.35).add(V(0, 0, 0.3))); R.coil.rotation.set(0.3, 0.4, 0); P(R.coil, 'coil'); } }
  // NEVER LOOK DOWN sign on the WEST house wall
  { R.sign.position.set(-8.3, 0, 2.2); R.sign.rotation.set(0, 0.35, 0); P(R.sign, 'sign'); }
  // YOU SEE: a sleepy cloud holding the chains; the height marker when the man peeks down
  if (sh === 'yousee') { R.cl.position.set(0.5, 14.5, -4); P(R.cl, 'cl'); const wake = t < 25.6 ? 0 : t < 26.0 ? 1 : 2; const ft = R.fT[[0, 2, 3][wake]];
    if (R.face.material.map !== ft) { R.face.material.map = ft; R.face.material.needsUpdate = true; } R.face.position.set(0.5, 14.2, 0.2); R.face.scale.set(6.4, 3.2, 1); P(R.face, 'face');
    R.cch.forEach((c, i) => { c.position.set(-1.2 + i * 1.6, 10.8, -3.6 + (i % 2) * 0.6); P(c, 'cc' + i); });
    if (t > 27.3) { const k = sm((t - 27.3) / 0.3), m = who('man'); if (m) { const q = charPts(m, f, cam); R.arrow.position.copy(q.hips.clone().add(V(0.75, 0.3, 0.4))); R.arrow.lookAt(cam); R.arrow.scale.setScalar(k); P(R.arrow, 'arr');
      R.hgt.position.copy(q.chin.clone().add(V(0.2, 0.55, 0.5))); R.hgt.scale.set(1.8 * k, 0.9 * k, 1); P(R.hgt, 'hgt'); } } }
  // the void stares back
  if (sh === 'vazio') { const k = clamp01((t - (w('vazio', 'emptiness') - 0.2)) / 0.9), et = R.eT[Math.min(4, Math.floor(k * 4.99))]; const em = R.eyes.material as THREE.MeshBasicMaterial;
    if (em.map !== et) { em.map = et; em.needsUpdate = true; } R.eyes.position.set(0.3, -32, 6); P(R.eyes, 'eyes'); }
  // grandma's scissors (behind her back) from the morning on
  if (sh === 'creepy' || sh === 'bordao') { const g = who('grandma'); if (g) { const q = charPts(g, f, cam), side = V(cam.x - q.hips.x, 0, cam.z - q.hips.z).normalize().cross(V(0, 1, 0)).multiplyScalar(-0.42);
    R.sc.position.copy(q.hips).add(side).add(V(0, -0.05, -0.12)); R.sc.lookAt(cam.x, R.sc.position.y, cam.z); R.sc.rotateZ(-0.35 + Math.sin(t * 4) * 0.05); R.sc.scale.setScalar(1.1); P(R.sc, 'sc'); } }
  return <>{out}</>;
};
