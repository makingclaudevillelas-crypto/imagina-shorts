// School kit: classroom at the origin (floor y 0, x -4..4, z -3..3; chalkboard on the back wall z -3, windows on the left wall x -4,
// school bell above the board, 3x3 desks), and the school yard at x 40 (court, hoop, fence, trees, sky). The yard buildings
// (cafeteria, teachers' lounge) are story props so they can be erased. `Branco` = the blank white world after the eraser.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {NOINK} from '../../look/ink';

const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
export type V3 = [number, number, number];
export const YARD: V3 = [40, 0, 0];
export const DESKS: V3[] = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) DESKS.push([-2.2 + c * 2.2, 0, -0.6 + r * 1.5]);
function woodFloor(rnd: () => number) { const [c, g] = cv(512, 512); for (let i = 0; i < 8; i++) { g.fillStyle = ['#c08a52', '#b47e48', '#c8955e', '#a87444'][i % 4]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, i * 64, 512, 2); }
  for (let i = 0; i < 200; i++) { g.strokeStyle = 'rgba(80,40,20,.15)'; g.beginPath(); const y = rnd() * 512; g.moveTo(rnd() * 512, y); g.lineTo(rnd() * 512, y + (rnd() - 0.5) * 4); g.stroke(); } return tex(c, 3, 3); }
function boardTex() { const [c, g] = cv(1024, 512); g.fillStyle = '#2f4a3a'; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(255,255,255,.04)'; g.fillRect(Math.random() * 1024, Math.random() * 512, 120, 30); }
  g.strokeStyle = '#f4f0e6'; g.fillStyle = '#f4f0e6'; g.lineWidth = 5; g.font = 'bold 64px "Comic Sans MS", sans-serif'; g.fillText('ART CLASS', 60, 100); g.font = '40px "Comic Sans MS", sans-serif'; g.fillText('Rule #1: draw carefully!', 60, 170);
  g.beginPath(); g.arc(800, 260, 90, 0, 7); g.stroke(); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; g.beginPath(); g.moveTo(800 + Math.cos(a) * 110, 260 + Math.sin(a) * 110); g.lineTo(800 + Math.cos(a) * 150, 260 + Math.sin(a) * 150); g.stroke(); }
  g.beginPath(); g.moveTo(100, 400); g.lineTo(220, 280); g.lineTo(340, 400); g.closePath(); g.stroke(); g.strokeRect(130, 400, 180, 90); return tex(c); }
function courtTex() { const [c, g] = cv(1024, 1024); g.fillStyle = '#3a7a9a'; g.fillRect(0, 0, 1024, 1024); g.fillStyle = '#d0703a'; g.fillRect(80, 80, 864, 864); g.strokeStyle = '#ffffff'; g.lineWidth = 10;
  g.strokeRect(80, 80, 864, 864); g.beginPath(); g.moveTo(80, 512); g.lineTo(944, 512); g.stroke(); g.beginPath(); g.arc(512, 512, 110, 0, 7); g.stroke(); g.beginPath(); g.arc(512, 80, 240, 0, Math.PI); g.stroke(); g.beginPath(); g.arc(512, 944, 240, Math.PI, 0); g.stroke(); return tex(c); }
export const Escola: React.FC<{seed?: number}> = ({seed = 33}) => {
  const objs = useMemo(() => {
    const rnd = R(seed), out: THREE.Object3D[] = [], add = (m: THREE.Object3D) => { m.traverse((o: any) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); out.push(m); return m; };
    // ---- classroom
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(10, 24), lookToon({color: '#ffffff', map: woodFloor(rnd)})); fl.rotation.x = -Math.PI / 2; fl.position.z = 8; add(fl);
    const wallM = lookToon({color: '#f2e0b8'}), dado = lookToon({color: '#7aa8a0'});
    const back = new THREE.Mesh(new THREE.PlaneGeometry(10, 4), wallM); back.position.set(0, 2, -3); add(back);
    const dd = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.0), dado); dd.position.set(0, 0.5, -2.99); add(dd);
    for (const s of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(24, 4), wallM); sw.position.set(s * 4.5, 2, 9); sw.rotation.y = -s * Math.PI / 2; add(sw); }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(10, 24), lookToon({color: '#f8f2e4'})); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 3.8, 9); add(ceil);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.0), lookToon({color: '#ffffff', map: boardTex()})); board.position.set(0, 1.85, -2.95); add(board);
    const bf = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.2, 0.04), lookToon({color: '#8a5a32'})); bf.position.set(0, 1.85, -2.995); add(bf);
    const bell = new THREE.Group(); { const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 10, 0, 6.29, 0, Math.PI / 2), lookToon({color: '#e0302a'}, 0.6)); b.rotation.x = Math.PI / 2; bell.add(b); const k = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), lookToon({color: '#c0c0c8'}, 1)); k.position.z = 0.06; bell.add(k); }
    bell.position.set(2.9, 3.1, -2.95); add(bell);
    for (let i = 0; i < 2; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({color: '#bfe2ff', toneMapped: false})); w.position.set(-4.48, 1.9, -1 + i * 2.6); w.rotation.y = Math.PI / 2; w.layers.set(NOINK); out.push(w);
      const wf = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.75, 1.75), lookToon({color: '#f6efe0'})); wf.position.set(-4.49, 1.9, -1 + i * 2.6); add(wf); }
    const deskM = lookToon({color: '#d8a868'}), legM = lookToon({color: '#3a4a6a'}, 0.6), chairM = lookToon({color: '#e8703a'});
    for (const [x, , z] of DESKS) { const d = new THREE.Group(); const top = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.6), deskM); top.position.y = 0.72; d.add(top);
      for (const dx of [-0.4, 0.4]) for (const dz of [-0.25, 0.25]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.72, 6), legM); l.position.set(dx, 0.36, dz); d.add(l); }
      const ch = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.42), chairM); ch.position.set(0, 0.45, 0.55); d.add(ch); 
      for (const dx of [-0.18, 0.18]) for (const dz of [0.37, 0.73]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 6), legM); l.position.set(dx, 0.22, dz); d.add(l); }
      d.position.set(x, 0, z); add(d); }
    const tdesk = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 0.7), lookToon({color: '#8a5a32'})); tdesk.position.set(-2.6, 0.4, -2.2); add(tdesk);
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 0.4), lookToon({color: '#a87444'})); shelf.position.set(3.4, 0.6, -2.7); add(shelf);
    for (let i = 0; i < 12; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.32, 0.24), lookToon({color: ['#d0302a', '#3a8ad0', '#f2b234', '#3fa05a'][i % 4]})); b.position.set(2.8 + (i % 6) * 0.11, 0.85 + Math.floor(i / 6) * 0.42, -2.62); add(b); }
    // ---- yard at x 40
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(100, 160), lookToon({color: '#7fae4a'})); gr.rotation.x = -Math.PI / 2; gr.position.set(70, -0.01, 0); add(gr);
    const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.MeshBasicMaterial({color: '#8ec8f2', side: THREE.BackSide, fog: false, depthWrite: false})); sky.position.set(40, 0, 0); sky.layers.set(NOINK); out.push(sky);
    const fm = lookToon({color: '#e8e2d0'});
    for (let i = 0; i < 40; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 0.1), fm); p.position.set(20 + i * 1.0, 0.6, -16); add(p); }
    for (const y of [0.4, 1.0]) { const r = new THREE.Mesh(new THREE.BoxGeometry(40, 0.08, 0.06), fm); r.position.set(39.5, y, -16); add(r); }
    for (let i = 0; i < 10; i++) { const x = 18 + rnd() * 44, z = -22 - rnd() * 14, s = 1.2 + rnd(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.15 * s, 0.2 * s, 1.6 * s, 6), lookToon({color: '#5a3a22'})); tr.position.set(x, 0.8 * s, z); add(tr);
      const cp = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3 * s, 1), lookToon({color: ['#3f7a3a', '#5a9a4a'][i % 2]})); cp.position.set(x, 2.3 * s, z); add(cp); }
    return out;
  }, [seed]);
  return <>{objs.map((o, i) => <primitive key={i} object={o} dispose={null} />)}</>;
};
/** the blank white world (after the eraser): white floor + white sky */
export const Branco: React.FC = () => {
  const objs = useMemo(() => { const f = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), lookToon({color: '#fbfbf8'})); f.rotation.x = -Math.PI / 2; f.receiveShadow = true;
    const s = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 12), new THREE.MeshBasicMaterial({color: '#ffffff', side: THREE.BackSide, fog: false, toneMapped: false})); s.layers.set(NOINK); return [f, s]; }, []);
  return <>{objs.map((o, i) => <primitive key={i} object={o} dispose={null} />)}</>;
};
export {courtTex};
