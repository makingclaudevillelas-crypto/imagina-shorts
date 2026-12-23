// Sky-city kit ("Vertis"): no ground. Houses hang from chains hooked into a cloud ceiling (y ~ 15..19), the "streets" are
// plank rope bridges. Walk level (decks + bridges) is y = 0; the void below fades into a cloud floor at y -70.
// Main street: bridge along x (z 0, x -4.2..4.2) between house WEST (x -7) and house EAST (x +7). Camera usually on +z.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../look/look';
import {NOINK} from '../../look/ink';

const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
export type V3 = [number, number, number];

function paintSky(rnd: () => number, golden: boolean) {
  const [c, g] = cv(2048, 1024), gr = g.createLinearGradient(0, 0, 0, 1024);
  (golden ? [[0, '#4a62b0'], [0.4, '#a890c8'], [0.52, '#f6b48a'], [0.6, '#ffe0b0'], [0.75, '#f0c8c0'], [1, '#6a7ab8']] : [[0, '#2f6fd0'], [0.42, '#86b8ee'], [0.55, '#dcecf8'], [0.7, '#a8c8ec'], [1, '#3a5a9a']] as any)
    .forEach(([k, col]: any) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 60; i++) { const x = rnd() * 2048, y = 380 + rnd() * 420, w = 120 + rnd() * 360, h = w * 0.25;
    for (let k = 0; k < 22; k++) { const px = x + (rnd() - 0.5) * w, py = y - rnd() * h, r = w * (0.07 + rnd() * 0.12), rg = g.createRadialGradient(px - r * 0.2, py - r * 0.3, r * 0.05, px, py, r);
      rg.addColorStop(0, golden ? 'rgba(255,238,220,.9)' : 'rgba(255,255,255,.95)'); rg.addColorStop(0.6, golden ? 'rgba(232,190,190,.6)' : 'rgba(220,230,246,.7)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t;
}
function paintCloudFloor(rnd: () => number) {   // the void: soft cloud sea seen from far above
  const [c, g] = cv(1024, 1024); g.fillStyle = '#9fb8dc'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 900; i++) { const x = rnd() * 1024, y = rnd() * 1024, r = 12 + rnd() * 60, rg = g.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
    rg.addColorStop(0, 'rgba(255,255,255,.85)'); rg.addColorStop(0.7, 'rgba(206,220,240,.5)'); rg.addColorStop(1, 'rgba(160,184,220,0)'); g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  return tex(c, 6, 6);
}
function paintPlank(rnd: () => number) { const [c, g] = cv(128, 512); g.fillStyle = '#9a6a3e'; g.fillRect(0, 0, 128, 512);
  for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(${60 + rnd() * 40},${36 + rnd() * 20},20,.45)`; g.lineWidth = 1 + rnd() * 2; g.beginPath(); const x = rnd() * 128; g.moveTo(x, 0); g.bezierCurveTo(x + 8, 170, x - 8, 340, x + 4, 512); g.stroke(); }
  g.fillStyle = '#3a2a1e'; for (const y of [40, 472]) for (const x of [30, 98]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } return tex(c); }
export function houseTex(wall: string, trim: string, seed: number) {   // facade: siding, two windows with curtains + flower box, door
  const rnd = R(seed), [c, g] = cv(512, 512); g.fillStyle = wall; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 22) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, y, 512, 3); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(0, y + 3, 512, 2); }
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(0,0,0,${0.03 + rnd() * 0.05})`; g.fillRect(rnd() * 512, rnd() * 512, 20 + rnd() * 60, 4 + rnd() * 10); }
  const win = (x: number, y: number) => { g.fillStyle = trim; g.fillRect(x - 8, y - 8, 116, 136); g.fillStyle = '#ffe9b0'; g.fillRect(x, y, 100, 120);
    g.fillStyle = 'rgba(80,120,180,.35)'; g.fillRect(x, y, 100, 120); g.fillStyle = '#e8665a'; g.fillRect(x, y, 26, 120); g.fillRect(x + 74, y, 26, 120);
    g.fillStyle = trim; g.fillRect(x + 47, y, 6, 120); g.fillRect(x, y + 57, 100, 6); g.fillStyle = '#7a4a2a'; g.fillRect(x - 10, y + 124, 120, 18);
    for (let k = 0; k < 8; k++) { g.fillStyle = ['#f2c23a', '#e0302a', '#f6f0e6', '#d050a0'][k % 4]; g.beginPath(); g.arc(x + 4 + k * 13, y + 122, 7, 0, 7); g.fill(); } };
  win(40, 120); win(372, 120); g.fillStyle = trim; g.fillRect(196, 250, 120, 262); g.fillStyle = '#7a3b22'; g.fillRect(206, 260, 100, 252);
  g.fillStyle = '#f2c23a'; g.beginPath(); g.arc(290, 390, 7, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(216, 272, 34, 90);
  return tex(c);
}
function chainTex() { const [c, g] = cv(32, 256); g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, 32, 256);
  for (let y = 0; y < 256; y += 32) { g.strokeStyle = '#4a4a56'; g.lineWidth = 6; g.beginPath(); g.ellipse(16, y + 16, 9, 15, 0, 0, 7); g.stroke(); g.strokeStyle = '#9a9aa8'; g.lineWidth = 2; g.beginPath(); g.ellipse(14, y + 14, 7, 12, 0, 3.6, 5.2); g.stroke(); }
  const t = tex(c, 1, 1); return t; }

/** one hanging house: body + gable roof + porch deck (top at local y 0) + 4 chains up to `top` (world y). Origin = deck centre. */
export function hangingHouse(o: {wall: string; roof: string; trim: string; seed: number; w?: number; top?: number; deck?: number; cut?: number}) {
  const g = new THREE.Group(), w = o.w ?? 3.0, d = 2.6, h = 2.5, top = o.top ?? 17;
  const facade = houseTex(o.wall, o.trim, o.seed), plain = lookToon({color: o.wall});
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [plain, plain, plain, plain, lookToon({color: '#ffffff', map: facade}), plain]); body.position.set(0, h / 2 + 0.12, -d / 2 - 0.2); body.castShadow = body.receiveShadow = true; g.add(body);
  const roofS = new THREE.Shape(); roofS.moveTo(-w / 2 - 0.25, 0); roofS.lineTo(0, 1.3); roofS.lineTo(w / 2 + 0.25, 0); roofS.lineTo(-w / 2 - 0.25, 0);
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(roofS, {depth: d + 0.5, bevelEnabled: false}), lookToon({color: o.roof})); roof.position.set(0, h + 0.12, -d - 0.45); roof.castShadow = true; g.add(roof);
  const chim = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.8, 0.35), lookToon({color: '#a05a3a'})); chim.position.set(w * 0.25, h + 1.2, -d * 0.6); g.add(chim);
  // porch deck (walk level y = 0) + under-floor beams
  const dk = o.deck ?? 1.4, plank = lookToon({color: '#ffffff', map: paintPlank(R(o.seed + 5))});
  const deck = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.16, d + dk + 0.2), plank); deck.position.set(0, -0.08, -d / 2 + dk / 2 - 0.1); deck.receiveShadow = deck.castShadow = true; g.add(deck);
  const beamM = lookToon({color: '#5a3a22'});
  for (const x of [-w / 2, 0, w / 2]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.3, d + dk + 0.2), beamM); b.position.set(x, -0.3, deck.position.z); g.add(b); }
  const railM = lookToon({color: '#e8dcc0'});
  for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, dk), railM); r.position.set(s * (w / 2 + 0.25), 0.9, dk / 2 - 0.2); g.add(r);
    for (let k = 0; k <= 3; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.06), railM); p.position.set(s * (w / 2 + 0.25), 0.45, -0.2 + k * dk / 3); g.add(p); } }
  // underside: hanging flower pots + a lantern, so the house reads as floating
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.22, 10), lookToon({color: '#c0603a'})); pot.position.set(-w / 2 + 0.3, -0.75, 0.4); g.add(pot);
  const lan = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), new THREE.MeshBasicMaterial({color: '#ffd890', toneMapped: false})); lan.position.set(w / 2 - 0.3, -0.7, 0.4); g.add(lan);
  // chains: from the 4 roof/deck corners up into the cloud ceiling
  const cm = new THREE.MeshBasicMaterial({map: chainTex(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide});
  const corners: [number, number][] = [[-w / 2 - 0.15, 0.5], [w / 2 + 0.15, 0.5], [-w / 2 - 0.15, -d - 0.3], [w / 2 + 0.15, -d - 0.3]];
  corners.forEach(([x, z], i) => { const len = (i === o.cut ? 2.2 : top) ; const mt = cm.clone(); mt.map = cm.map!.clone(); mt.map.repeat.set(1, len / 0.5); mt.map.needsUpdate = true;
    for (const ry of [0, Math.PI / 2]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.14, len), mt); p.position.set(x, i === o.cut ? len / 2 + (i < 2 ? 0.9 : 2.6) : len / 2, z); p.rotation.y = ry; p.layers.set(NOINK); g.add(p); } });
  return g;
}
/** plank rope bridge from a to b (walk level), sag in metres; returns group (static geometry) */
export function ropeBridge(a: V3, b: V3, sag = 0.25, seed = 3, width = 1.2) {
  const g = new THREE.Group(), A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B), n = Math.max(6, Math.round(L / 0.32));
  const dir = B.clone().sub(A).normalize(), side = new THREE.Vector3(0, 1, 0).cross(dir).normalize(), plank = lookToon({color: '#ffffff', map: paintPlank(R(seed))});
  const at = (u: number) => A.clone().lerp(B, u).add(new THREE.Vector3(0, -sag * 4 * u * (1 - u), 0));
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, p = at(u), m = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.06, width), plank);
    m.position.copy(p).add(new THREE.Vector3(0, -0.03, 0)); m.lookAt(p.clone().add(side)); m.rotateY(Math.PI / 2); m.rotation.z += (i % 3 - 1) * 0.02; m.castShadow = m.receiveShadow = true; g.add(m); }
  const ropeM = lookToon({color: '#c8a86a'});
  for (const s of [-1, 1]) for (const hy of [0, 1.0]) { const pts = Array.from({length: 17}, (_, k) => at(k / 16).add(side.clone().multiplyScalar(s * width / 2)).add(new THREE.Vector3(0, hy - (hy ? sag * 0.3 * 4 * (k / 16) * (1 - k / 16) : 0), 0)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, hy ? 0.035 : 0.03, 6), ropeM)); }
  for (let i = 0; i <= n; i += 2) { const p = at(i / n); for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.0, 4), ropeM); h.position.copy(p).add(side.clone().multiplyScalar(s * width / 2)).add(new THREE.Vector3(0, 0.5, 0)); g.add(h); } }
  return g;
}
/** puffy cloud cluster (toon, lit top) centred at p, radius r */
export function cloud(p: V3, r: number, seed: number, col = '#ffffff') {
  const rnd = R(seed), g = new THREE.Group(), m = lookToon({color: col});
  for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r * (0.45 + rnd() * 0.4), 2), m); s.position.set((rnd() - 0.5) * r * 2.2, (rnd() - 0.3) * r * 0.6, (rnd() - 0.5) * r * 1.2); s.scale.y = 0.75; s.receiveShadow = true; g.add(s); }
  g.position.set(...p); return g;
}
export const CEU = {WEST: [-7.0, 0, 0] as V3, EAST: [7.0, 0, 0] as V3, TOP: 17};
export const CEU_HOUSES: {p: V3; ry: number; wall: string; roof: string; trim: string; top: number}[] = [
  {p: [-7.0, 0, 1.0], ry: 0.25, wall: '#e8a64a', roof: '#c0402e', trim: '#f6efe0', top: 17},
  {p: [7.0, 0, 1.0], ry: -0.25, wall: '#6aa8c8', roof: '#3a4a8a', trim: '#f6efe0', top: 17},
  {p: [-2.5, 2.2, -11], ry: 0.1, wall: '#e6d06a', roof: '#3a7a4a', trim: '#ffffff', top: 15},
  {p: [6.5, -2.5, -14], ry: -0.3, wall: '#d07aa0', roof: '#5a3a6a', trim: '#ffffff', top: 20},
  {p: [-11, -1.5, -9], ry: 0.5, wall: '#8ac07a', roof: '#a0402a', trim: '#fff6e0', top: 19},
  {p: [13, 3.0, -6], ry: -0.6, wall: '#f0e6d0', roof: '#2a5a8a', trim: '#c0402e', top: 14},
  {p: [-16, 4.0, -22], ry: 0.3, wall: '#c8904a', roof: '#4a6a3a', trim: '#ffffff', top: 13},
  {p: [2, -5, -26], ry: 0, wall: '#7aa0d8', roof: '#c0402e', trim: '#ffffff', top: 23},
  {p: [18, -1, -24], ry: -0.4, wall: '#e8c0a0', roof: '#6a3a2a', trim: '#ffffff', top: 18},
  {p: [-24, 1, -36], ry: 0.4, wall: '#a0c8a0', roof: '#8a2a3a', trim: '#ffffff', top: 16},
  {p: [26, 2, -40], ry: -0.5, wall: '#e8b0c8', roof: '#3a4a6a', trim: '#ffffff', top: 15},
  {p: [-6, 6, -44], ry: 0.2, wall: '#f2d070', roof: '#5a5a8a', trim: '#ffffff', top: 11},
];
export const Ceu: React.FC<{tod?: Tod; seed?: number; skipHouse?: number}> = ({tod = 'day', seed = 17, skipHouse = -1}) => {
  const objs = useMemo(() => {
    const rnd = R(seed), out: THREE.Object3D[] = [];
    const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 48, 24), new THREE.MeshBasicMaterial({map: paintSky(R(seed + 1), tod === 'golden'), side: THREE.BackSide, fog: false, depthWrite: false}));
    sky.layers.set(NOINK); out.push(sky);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), new THREE.MeshBasicMaterial({map: paintCloudFloor(R(seed + 2)), fog: true}));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -70; floor.layers.set(NOINK); out.push(floor);
    CEU_HOUSES.forEach((h, i) => { if (i === skipHouse) return; const g = hangingHouse({wall: h.wall, roof: h.roof, trim: h.trim, seed: seed + i * 7, top: h.top - h.p[1]}); g.position.set(...h.p); g.rotation.y = h.ry; out.push(g); });
    // main street bridge + far bridges
    out.push(ropeBridge([-5.2, 0, 1.4], [5.2, 0, 1.4], 0.22, seed + 9));
    out.push(ropeBridge([-1.0, 2.2, -10.5], [11.6, 3.0, -6.4], 0.5, seed + 10, 1.0));
    out.push(ropeBridge([-4.0, 2.2, -11], [-9.6, -1.5, -8.6], 0.4, seed + 11, 1.0));
    out.push(ropeBridge([5.2, -2.5, -13.5], [1.5, -5, -24.5], 0.6, seed + 12, 1.0));
    out.push(ropeBridge([-14.6, 4.0, -21], [-10.6, -1.5, -10.2], 0.6, seed + 13, 1.0));
    // the cloud ceiling: big clusters where the chains disappear
    for (let i = 0; i < 26; i++) out.push(cloud([-40 + rnd() * 80, 15 + rnd() * 6, -55 + rnd() * 60], 4 + rnd() * 5, seed + 30 + i));
    // mid-air drifting clouds (depth cues, some below the walk level)
    for (let i = 0; i < 18; i++) out.push(cloud([-60 + rnd() * 120, -18 + rnd() * 14, -90 + rnd() * 70], 3 + rnd() * 4, seed + 70 + i, '#f2f6ff'));
    // birds (tiny dark ticks) far away
    const bm = new THREE.MeshBasicMaterial({color: '#3a3a4a'});
    for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.08), bm); b.position.set(-30 + rnd() * 60, 6 + rnd() * 8, -60 - rnd() * 30); b.rotation.z = (rnd() - 0.5) * 0.6; b.layers.set(NOINK); out.push(b); }
    return out;
  }, [tod, seed, skipHouse]);
  return <>{objs.map((o, i) => <primitive key={i} object={o} dispose={null} />)}</>;
};
