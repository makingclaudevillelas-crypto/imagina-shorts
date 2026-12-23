// River kit: a calm river flowing toward +x (water surface y -0.25, z -3..3), grassy banks (walk level y 0) on both sides,
// a wooden footbridge across at x 9, a big rock in the water at x -1 (z -0.6), trees, cottages far on the banks, painted sky.
// The sea at x 200: sand beach (y 0, z > 2), open sea toward -z, a small pier at x 200.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../look/look';
import {NOINK} from '../../look/ink';

const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
export const WATER_Y = -0.25, BRIDGE_X = 9, ROCK: [number, number, number] = [-1, -0.1, -0.6], SEA_X = 200;
export function waterTex(seed: number, deep = '#3a8ac0', light = '#9ad4f0') { const rnd = R(seed), [c, g] = cv(512, 512); g.fillStyle = deep; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) { g.strokeStyle = i % 3 ? light : '#ffffff'; g.globalAlpha = 0.25 + rnd() * 0.4; g.lineWidth = 2 + rnd() * 3; const x = rnd() * 512, y = rnd() * 512, l = 20 + rnd() * 60;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 6, x + l, y); g.stroke(); } g.globalAlpha = 1; return tex(c, 8, 2); }
function grassTex(seed: number) { const rnd = R(seed), [c, g] = cv(512, 512); g.fillStyle = '#6f9a3c'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 7000; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(40,70,20,.4)' : 'rgba(190,210,110,.35)'; g.fillRect(rnd() * 512, rnd() * 512, 1.5, 3 + rnd() * 5); } return tex(c, 30, 30); }
function sandTex(seed: number) { const rnd = R(seed), [c, g] = cv(256, 256); g.fillStyle = '#ecd49a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2500; i++) { g.fillStyle = ['#d8bc80', '#f6e2b0', '#c8a870'][i % 3]; g.fillRect(rnd() * 256, rnd() * 256, 2, 2); } return tex(c, 40, 40); }
function skyTex() { const [c, g] = cv(64, 512), gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#3f7fd0'); gr.addColorStop(0.55, '#a8d0f2'); gr.addColorStop(0.75, '#e8f2fa'); gr.addColorStop(1, '#e8f2fa'); g.fillStyle = gr; g.fillRect(0, 0, 64, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export const Rio: React.FC<{tod?: Tod; seed?: number}> = ({seed = 41}) => {
  const objs = useMemo(() => {
    const rnd = R(seed), out: THREE.Object3D[] = [], add = (m: THREE.Object3D) => { m.traverse((o: any) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); out.push(m); return m; };
    const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 16), new THREE.MeshBasicMaterial({map: skyTex(), side: THREE.BackSide, fog: false, depthWrite: false})); sky.layers.set(NOINK); out.push(sky);
    const gm = lookToon({color: '#ffffff', map: grassTex(seed)});
    for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(400, 1, 120), gm); b.position.set(60, -0.5, s * (3 + 60)); add(b);
      const edge = new THREE.Mesh(new THREE.BoxGeometry(400, 0.5, 0.6), lookToon({color: '#7a6a50'})); edge.position.set(60, -0.25, s * 3.1); add(edge); }
    const bed = new THREE.Mesh(new THREE.PlaneGeometry(400, 7), lookToon({color: '#2a5a7a'})); bed.rotation.x = -Math.PI / 2; bed.position.set(60, -0.9, 0); add(bed);
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 1), lookToon({color: '#8a8478'})); rock.scale.set(1.3, 0.7, 1); rock.position.set(...ROCK); add(rock);
    for (let i = 0; i < 30; i++) { const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.15 + rnd() * 0.25, 0), lookToon({color: ['#8a8478', '#9c958a', '#6a6458'][i % 3]})); st.position.set(-20 + rnd() * 60, -0.15, (rnd() < 0.5 ? -1 : 1) * (2.7 + rnd() * 0.6)); add(st); }
    // footbridge across the river at x 9
    const wood = lookToon({color: '#9a6a3e'}), dark = lookToon({color: '#5a3a22'});
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 7.6), wood); deck.position.set(BRIDGE_X, 0.25, 0); add(deck);
    for (const s of [-1, 1]) { const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 7.6), dark); rail.position.set(BRIDGE_X + s * 0.75, 1.15, 0); add(rail);
      for (let k = -3; k <= 3; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 0.08), dark); p.position.set(BRIDGE_X + s * 0.75, 0.7, k * 1.2); add(p); } }
    for (const z of [-1.6, 1.6]) { const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.4, 8), dark); pil.position.set(BRIDGE_X, -0.4, z); add(pil); }
    // trees + cottages
    for (let i = 0; i < 40; i++) { const x = -40 + rnd() * 120, z = (rnd() < 0.5 ? -1 : 1) * (7 + rnd() * 30), s = 1 + rnd() * 1.4;
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.15 * s, 0.22 * s, 1.8 * s, 6), dark); tr.position.set(x, 0.9 * s, z); add(tr);
      const cp = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3 * s, 1), lookToon({color: ['#3f6a2a', '#4f7a32', '#5a8a3a'][i % 3]})); cp.position.set(x, 2.5 * s, z); add(cp); }
    for (let i = 0; i < 6; i++) { const x = -12 + i * 9, z = (i % 2 ? -1 : 1) * (9 + rnd() * 3), h = new THREE.Group();
      const b = new THREE.Mesh(new THREE.BoxGeometry(3, 2.2, 2.6), lookToon({color: ['#f2e0b8', '#e8b07a', '#c8d8e8'][i % 3]})); b.position.y = 1.1; h.add(b);
      const r = new THREE.Mesh(new THREE.ConeGeometry(2.3, 1.4, 4), lookToon({color: ['#c0402a', '#3a5a8a', '#5a7a3a'][i % 3]})); r.position.y = 2.9; r.rotation.y = Math.PI / 4; h.add(r); h.position.set(x, 0, z); add(h); }
    // the sea (x 200): beach + ocean + pier
    const sand = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), lookToon({color: '#ffffff', map: sandTex(seed)})); sand.rotation.x = -Math.PI / 2; sand.position.set(SEA_X, 0, 30); add(sand);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(600, 400), lookToon({color: '#ffffff', map: waterTex(seed + 3, '#1f6aa8', '#7ac0f0')})); sea.rotation.x = -Math.PI / 2; sea.position.set(SEA_X, -0.2, -200); out.push(sea);
    const pier = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.14, 10), wood); pier.position.set(SEA_X, 0.3, -3); add(pier);
    for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.4, 8), dark); p.position.set(SEA_X + s * 0.7, -0.4, -7 + k * 2); add(p); }
    return out;
  }, [seed]);
  return <>{objs.map((o, i) => <primitive key={i} object={o} dispose={null} />)}</>;
};
