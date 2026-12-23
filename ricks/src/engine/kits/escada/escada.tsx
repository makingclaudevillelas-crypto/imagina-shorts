// Stairwell kit: one landing (walk level y 0, x -1.2..1.6, z -1.9..1.2) with a flight UP on the left (x -1.2 -> -4.2, rises 1.8 m)
// and a flight DOWN on the right (x 1.6 -> 4.6, drops 1.8 m), back wall z -2.0 (the big painted floor number goes at (0.2, 1.9, -1.98)),
// apartment door at x 0.9, window, wall lamp, banister. `concrete` = the garage levels. Also a tall tower exterior at x 200 (hook shot).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {NOINK} from '../../look/ink';

const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
export type V3 = [number, number, number];
export const STEP = {rise: 0.18, run: 0.3, n: 10};
/** walk height on the landing / flights at x */
export const stairY = (x: number) => x < -1.2 ? Math.min(1.8, Math.ceil((-1.2 - x) / STEP.run) * STEP.rise) : x > 1.6 ? -Math.min(1.8, Math.ceil((x - 1.6) / STEP.run) * STEP.rise) : 0;
function wallTex(base: string, rnd: () => number, concrete: boolean) { const [c, g] = cv(512, 512); g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  if (concrete) { for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * 0.08})`; g.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 6, 2 + rnd() * 6); }
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 3; for (let y = 0; y < 512; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); } }
  else { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * 0.06})`; g.fillRect(rnd() * 512, rnd() * 512, 20 + rnd() * 50, 3); }
    g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, 380, 512, 132); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, 372, 512, 8); }
  return tex(c, 2, 1); }
function tileTex(a: string, b: string) { const [c, g] = cv(256, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * 64, j * 64, 64, 64); }
  g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 2; for (let k = 0; k <= 256; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 256); g.moveTo(0, k); g.lineTo(256, k); g.stroke(); } return tex(c, 2, 2); }
function doorTex(num: string, col: string) { const [c, g] = cv(256, 512); g.fillStyle = col; g.fillRect(0, 0, 256, 512); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 6;
  g.strokeRect(30, 40, 196, 180); g.strokeRect(30, 260, 196, 210); g.fillStyle = '#f2c23a'; g.beginPath(); g.arc(210, 280, 12, 0, 7); g.fill();
  g.fillStyle = '#f6efe0'; g.fillRect(88, 90, 80, 50); g.fillStyle = '#2a2a30'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText(num, 128, 130); return tex(c); }
function towerTex() { const [c, g] = cv(512, 2048); g.fillStyle = '#e8b07a'; g.fillRect(0, 0, 512, 2048);
  for (let f = 0; f < 32; f++) { const y = 2048 - (f + 1) * 64; g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, y + 60, 512, 4);
    for (let k = 0; k < 4; k++) { g.fillStyle = (f + k) % 5 === 0 ? '#ffe9a0' : '#5a7aa8'; g.fillRect(70 + k * 110, y + 14, 70, 38); g.strokeStyle = '#f6efe0'; g.lineWidth = 4; g.strokeRect(70 + k * 110, y + 14, 70, 38); }
    g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'left'; g.fillText(String(f + 1), 12, y + 46); }
  return tex(c); }
export const Escada: React.FC<{concrete?: boolean; seed?: number}> = ({concrete = false, seed = 21}) => {
  const objs = useMemo(() => {
    const rnd = R(seed), out: THREE.Object3D[] = [], add = (m: THREE.Object3D) => { m.traverse((o: any) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); out.push(m); return m; };
    const wall = lookToon({color: '#ffffff', map: wallTex(concrete ? '#8a8a90' : '#e8d4a8', rnd, concrete)}), floor = lookToon({color: '#ffffff', map: concrete ? wallTex('#6a6a70', rnd, true) : tileTex('#c8563a', '#efe2c8')});
    const stepM = lookToon({color: concrete ? '#7a7a80' : '#b8865a'}), nose = lookToon({color: concrete ? '#e8c020' : '#7a4a2a'});
    const back = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), wall); back.position.set(0, 0.8, -2.0); add(back);
    const low = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), floor); low.rotation.x = -Math.PI / 2; low.position.set(0, -1.9, 2.5); add(low);
    const under = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.7, 0.2), wall); under.position.set(0.2, -1.05, 1.05); add(under);
    for (const s of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), wall); sw.position.set(s * 5.2, 0.8, 2.5); sw.rotation.y = -s * Math.PI / 2; add(sw); }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), lookToon({color: concrete ? '#5a5a60' : '#f6efe0'})); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 3.6, 3); add(ceil);
    const land = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.2, 3.1), floor); land.position.set(0.2, -0.1, -0.45); add(land);
    // flight UP (left) and DOWN (right), with nosings + banister
    for (let i = 0; i < STEP.n; i++) { const up = new THREE.Mesh(new THREE.BoxGeometry(STEP.run, (i + 1) * STEP.rise + 0.2, 1.3), stepM); up.position.set(-1.2 - (i + 0.5) * STEP.run, ((i + 1) * STEP.rise - 0.2) / 2, -1.25); add(up);
      const n1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 1.3), nose); n1.position.set(-1.2 - i * STEP.run - 0.03, (i + 1) * STEP.rise + 0.015, -1.25); add(n1);
      const dn = new THREE.Mesh(new THREE.BoxGeometry(STEP.run, 0.2, 1.3), stepM); dn.position.set(1.6 + (i + 0.5) * STEP.run, -(i + 1) * STEP.rise - 0.1, -1.25); add(dn); }
    const upLand = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.2, 1.8), floor); upLand.position.set(-5.3, 1.7, -1.0); add(upLand);
    const rail = lookToon({color: concrete ? '#e8c020' : '#5a3a22'}, 0.5), bal = lookToon({color: concrete ? '#8a8a90' : '#2a2a30'}, 0.6);
    const railLine = (a: THREE.Vector3, b: THREE.Vector3) => { const L = a.distanceTo(b), m = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, L, 8), rail); m.position.copy(a).lerp(b, 0.5); m.lookAt(b); m.rotateX(Math.PI / 2); add(m);
      const n = Math.round(L / 0.25); for (let k = 0; k <= n; k++) { const p = a.clone().lerp(b, k / n), v = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.9, 5), bal); v.position.set(p.x, p.y - 0.45, p.z); add(v); } };
    railLine(new THREE.Vector3(-1.2, 0.95, -0.55), new THREE.Vector3(-4.2, 2.75, -0.55)); railLine(new THREE.Vector3(1.6, 0.95, -0.55), new THREE.Vector3(4.6, -0.85, -0.55)); railLine(new THREE.Vector3(-1.2, 0.95, -0.55), new THREE.Vector3(1.6, 0.95, -0.55));
    // door, window, lamp, plant, mailbox
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 2.1), lookToon({color: '#ffffff', map: doorTex(concrete ? 'P' : '9B', concrete ? '#6a7a8a' : '#2f6f73')})); door.position.set(0.95, 1.05, -1.98); add(door);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 0.04), lookToon({color: '#f6efe0'})); frame.position.set(0.95, 1.1, -1.995); add(frame);
    if (!concrete) { const win = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.2), new THREE.MeshBasicMaterial({color: '#bfe0ff', toneMapped: false})); win.position.set(-2.6, 2.6, -1.97); add(win);
      const wf = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.35, 0.03), lookToon({color: '#f6efe0'})); wf.position.set(-2.6, 2.6, -1.985); add(wf);
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.35, 12), lookToon({color: '#c0603a'})); pot.position.set(-0.8, 0.17, -1.6); add(pot);
      for (let i = 0; i < 6; i++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), lookToon({color: ['#3f7a3a', '#5a9a4a'][i % 2]})); lf.position.set(-0.8 + (rnd() - 0.5) * 0.3, 0.5 + rnd() * 0.4, -1.6 + (rnd() - 0.5) * 0.3); add(lf); } }
    else { for (let i = 0; i < 3; i++) { const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 14, 8).rotateZ(Math.PI / 2), lookToon({color: ['#c0402a', '#3a6aa0', '#8a8a90'][i]}, 0.4)); pipe.position.set(0, 3.2 - i * 0.22, -1.85); add(pipe); }
      const stripes = new THREE.Mesh(new THREE.PlaneGeometry(14, 0.3), lookToon({color: '#e8c020'})); stripes.position.set(0, 0.15, -1.97); add(stripes); }
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshBasicMaterial({color: concrete ? '#d8f0ff' : '#fff0c0', toneMapped: false})); lamp.position.set(-0.4, 3.2, -1.85); lamp.layers.set(NOINK); out.push(lamp);
    // tower exterior (hook): far away at x 200
    const tw = new THREE.Mesh(new THREE.BoxGeometry(8, 64, 8), [lookToon({color: '#d8a06a'}), lookToon({color: '#d8a06a'}), lookToon({color: '#a8784a'}), lookToon({color: '#a8784a'}), lookToon({color: '#ffffff', map: towerTex()}), lookToon({color: '#d8a06a'})]);
    tw.position.set(200, 32, -6); add(tw);
    const gnd = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), lookToon({color: '#8a9a6a'})); gnd.rotation.x = -Math.PI / 2; gnd.position.set(200, 0, 0); add(gnd);
    const walk = new THREE.Mesh(new THREE.PlaneGeometry(20, 6), lookToon({color: '#c8c0b0'})); walk.rotation.x = -Math.PI / 2; walk.position.set(200, 0.01, 1); add(walk);
    const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.MeshBasicMaterial({color: '#8ec2ee', side: THREE.BackSide, fog: false, depthWrite: false})); sky.position.set(200, 0, 0); sky.layers.set(NOINK); out.push(sky);
    return out;
  }, [concrete, seed]);
  return <>{objs.map((o, i) => <primitive key={i} object={o} dispose={null} />)}</>;
};
