// Brazilian living-room kit (detailed interior): plank floor, painted walls with an accent wall, sofa with cushions and throw,
// coffee table with props, patterned rug, TV rack + TV, wall shelves with books and plants, framed pictures, window with
// curtains and a daylight view, floor lamp, side table, ceiling fan, door, wall clock, outlets, potted plants.
// Room: x -3.5..3.5, back wall z -3, side walls to z +4, ceiling 2.8. Characters stand around (0, 0, 0.3). Camera on +z looking -z.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {lookToon, X} from '../../look/look';
import {pbr} from '../sef/real/mats';
import {drawWood, drawDay, rep} from '../../look/draw';
import {NOINK} from '../../look/ink';

const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };

function paintWall(base: string, rnd: () => number, w = 512, h = 256) {   // painted plaster: soft mottling, roller marks, faint scuffs near the floor
  const [c, g] = cv(w, h); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(60,40,30,.045)'; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 60, 10 + rnd() * 40, rnd() * 3, 0, 7); g.fill(); }
  for (let x = 0; x < w; x += 18 + rnd() * 10) { g.fillStyle = 'rgba(255,255,255,.025)'; g.fillRect(x, 0, 6 + rnd() * 6, h); }
  const sc = g.createLinearGradient(0, h * 0.8, 0, h); sc.addColorStop(0, 'rgba(60,40,30,0)'); sc.addColorStop(1, 'rgba(60,40,30,.12)'); g.fillStyle = sc; g.fillRect(0, h * 0.8, w, h * 0.2);
  return c;
}
function paintRug(rnd: () => number) {   // geometric rug: border, diamonds, fringe-free, slight wear
  const [c, g] = cv(512, 352); g.fillStyle = '#b9563e'; g.fillRect(0, 0, 512, 352);
  g.fillStyle = '#ead9b8'; g.fillRect(18, 18, 476, 316); g.fillStyle = '#2f4a5a'; g.fillRect(34, 34, 444, 284);
  g.strokeStyle = '#ead9b8'; g.lineWidth = 5;
  for (let x = 0; x < 6; x++) for (let y = 0; y < 4; y++) { const cx = 76 + x * 72, cy = 70 + y * 70; g.fillStyle = (x + y) % 2 ? '#d9a441' : '#b9563e';
    g.beginPath(); g.moveTo(cx, cy - 28); g.lineTo(cx + 28, cy); g.lineTo(cx, cy + 28); g.lineTo(cx - 28, cy); g.closePath(); g.fill(); g.stroke(); }
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${rnd() * 0.08})`; g.fillRect(rnd() * 512, rnd() * 352, 2, 2); }
  return c;
}
function paintPicture(kind: number, rnd: () => number) {   // simple original paintings: landscape, sunset sea, abstract blocks
  const [c, g] = cv(256, 192);
  if (kind === 0) { const s = g.createLinearGradient(0, 0, 0, 120); s.addColorStop(0, '#7fb2e0'); s.addColorStop(1, '#e8f0e0'); g.fillStyle = s; g.fillRect(0, 0, 256, 192);
    g.fillStyle = '#6b9a52'; g.beginPath(); g.moveTo(0, 130); g.quadraticCurveTo(80, 80, 160, 125); g.quadraticCurveTo(210, 100, 256, 120); g.lineTo(256, 192); g.lineTo(0, 192); g.fill();
    g.fillStyle = '#4f7e3e'; g.beginPath(); g.moveTo(0, 160); g.quadraticCurveTo(120, 120, 256, 165); g.lineTo(256, 192); g.lineTo(0, 192); g.fill();
    g.fillStyle = '#f6f1e0'; g.fillRect(150, 112, 26, 18); g.fillStyle = '#b5523a'; g.beginPath(); g.moveTo(146, 113); g.lineTo(163, 100); g.lineTo(180, 113); g.fill(); }
  else if (kind === 1) { const s = g.createLinearGradient(0, 0, 0, 110); s.addColorStop(0, '#f2a46a'); s.addColorStop(1, '#ffe2a8'); g.fillStyle = s; g.fillRect(0, 0, 256, 192);
    g.fillStyle = '#ffd36a'; g.beginPath(); g.arc(128, 108, 28, 0, 7); g.fill(); g.fillStyle = '#3d6f96'; g.fillRect(0, 110, 256, 82);
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,230,170,.5)'; g.fillRect(100 + rnd() * 56, 115 + rnd() * 60, 10 + rnd() * 18, 2); } }
  else { g.fillStyle = '#efe6d4'; g.fillRect(0, 0, 256, 192); const cols = ['#d9a441', '#2f4a5a', '#b9563e', '#7a9a7e'];
    for (let i = 0; i < 6; i++) { g.fillStyle = cols[i % 4]; g.fillRect(20 + rnd() * 160, 20 + rnd() * 110, 40 + rnd() * 60, 30 + rnd() * 50); } }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * 0.06})`; g.fillRect(rnd() * 256, rnd() * 192, 2, 2); }
  return c;
}
function paintClock() { const [c, g] = cv(128, 128); g.fillStyle = '#fbf6ea'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#241726';
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillRect(64 + Math.sin(a) * 50 - 2, 64 - Math.cos(a) * 50 - 2, 4, 6); }
  g.lineWidth = 5; g.strokeStyle = '#241726'; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + 22, 64 - 18); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 - 8, 64 - 40); g.stroke(); return c; }
function paintScreen() { const [c, g] = cv(256, 144); const s = g.createLinearGradient(0, 0, 256, 144); s.addColorStop(0, '#2b4f8a'); s.addColorStop(1, '#6fb0d8'); g.fillStyle = s; g.fillRect(0, 0, 256, 144);
  g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(70, 80, 30, 30, 0, 0, 7); g.fill(); g.fillStyle = '#f2c23a'; g.fillRect(130, 50, 90, 14); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(130, 74, 70, 8); g.fillRect(130, 90, 80, 8); return c; }
function paintLeaf() { const [c, g] = cv(64, 128); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(32, 2); g.quadraticCurveTo(64, 60, 32, 126); g.quadraticCurveTo(0, 60, 32, 2); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(32, 6); g.lineTo(32, 122); g.stroke(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function paintFabric(base: string, rnd: () => number, stripes = false) { const [c, g] = cv(128, 128); g.fillStyle = base; g.fillRect(0, 0, 128, 128);
  if (stripes) for (let x = 0; x < 128; x += 16) { g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x, 0, 5, 128); }
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${rnd() * 0.07})`; g.fillRect(rnd() * 128, rnd() * 128, 1.5, 1.5); } return c; }

const scatter = (geo: THREE.BufferGeometry, mat: THREE.Material, n: number, at: (i: number, m: THREE.Matrix4, c: THREE.Color) => void) => {
  const im = new THREE.InstancedMesh(geo, mat, n), m = new THREE.Matrix4(), c = new THREE.Color();
  for (let i = 0; i < n; i++) { at(i, m, c); im.setMatrixAt(i, m); im.setColorAt(i, c); }
  im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.frustumCulled = false; im.castShadow = true; im.receiveShadow = true; return im;
};
const M4 = (x: number, y: number, z: number, ry: number, sx: number, sy: number, sz: number, rx = 0, rz = 0) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));

export const SALA_W = 3.5, SALA_BACK = -3, SALA_H = 2.8;

export const Sala: React.FC<{seed?: number; wall?: string; accent?: string}> = ({seed = 11, wall = '#eadcc2', accent = '#5f8c86'}) => {
  const objs = useMemo(() => {
    const rnd = R(seed), out: THREE.Object3D[] = [];
    const add = (o: THREE.Object3D, cast = true) => { o.traverse((m: any) => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = true; } }); out.push(o); return o; };
    const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, ry = 0, r = 0) => { const m = new THREE.Mesh(r > 0 ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.y = ry; return add(m) as THREE.Mesh; };
    const cyl = (rt: number, rb: number, h: number, mat: THREE.Material, x: number, y: number, z: number, seg = 20) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); return add(m) as THREE.Mesh; };
    const W = SALA_W, B = SALA_BACK, H = SALA_H;
    // floor: warm planks, baseboards
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, 7.4), lookToon({color: '#ffffff', map: rep(drawWood('#a98260', {planks: 6, seed: 3}), 2.4, 2.4)}));
    if (X('vgeo')) { fl.material = pbr('wood', {mac: [.12, 0, 1, 0]}); const u = fl.geometry.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i) * 4.6, u.getX(i) * 4.4); }
    fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 0.7); add(fl, false);
    // walls: back (accent band behind the sofa), left, right; ceiling
    const wm = lookToon({color: '#ffffff', map: tex(paintWall(wall, rnd), 2, 1)}), am = lookToon({color: '#ffffff', map: tex(paintWall(accent, rnd), 1, 1)});
    const back = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, H), wm); back.position.set(0, H / 2, B); add(back, false);
    const acc = new THREE.Mesh(new THREE.PlaneGeometry(3.4, H), am); acc.position.set(-0.6, H / 2, B + 0.005); add(acc, false);
    for (const s of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(7.4, H), wm); sw.rotation.y = -s * Math.PI / 2; sw.position.set(s * W, H / 2, 0.7); add(sw, false); }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, 7.4), lookToon({color: '#f4efe6'})); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H, 0.7); add(ceil, false);
    const trim = lookToon({color: '#f6f1e6'});
    box(2 * W, 0.1, 0.03, trim, 0, 0.05, B + 0.016, 0); for (const s of [-1, 1]) box(0.03, 0.1, 7.4, trim, s * (W - 0.016), 0.05, 0.7);
    box(2 * W, 0.07, 0.07, trim, 0, H - 0.035, B + 0.035);   // crown moulding
    // window (back wall, right): frame, mullions, sill, daylight view, curtains
    const wx = 2.2, wy = 1.5, ww = 1.5, wh = 1.3;
    const view = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), new THREE.MeshBasicMaterial({map: drawDay(), toneMapped: false})); view.position.set(wx, wy, B + 0.01); out.push(view);
    const frame = lookToon({color: '#ffffff'});
    box(ww + 0.12, 0.08, 0.08, frame, wx, wy + wh / 2 + 0.04, B + 0.04); box(ww + 0.12, 0.08, 0.08, frame, wx, wy - wh / 2 - 0.04, B + 0.04);
    for (const dx of [-1, 0, 1]) box(0.07, wh, 0.07, frame, wx + dx * ww / 2, wy, B + 0.04); box(ww, 0.05, 0.05, frame, wx, wy + 0.15, B + 0.04);
    box(ww + 0.3, 0.05, 0.22, trim, wx, wy - wh / 2 - 0.1, B + 0.11);
    const curt = lookToon({color: '#ffffff', map: tex(paintFabric('#e8c98a', rnd, true), 3, 1), side: THREE.DoubleSide});
    for (const s of [-1, 1]) { const g = new THREE.PlaneGeometry(0.55, 2.2, 24, 1), p = g.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 34) * 0.045); g.computeVertexNormals();
      const m = new THREE.Mesh(g, curt); m.position.set(wx + s * (ww / 2 + 0.22), 1.55, B + 0.12); add(m); }
    cyl(0.02, 0.02, ww + 1.1, lookToon({color: '#3a2a22'}), wx, 2.66, B + 0.12, 8).rotation.z = Math.PI / 2;
    // sofa (back wall, left of centre)
    const sx = -0.9, sz = B + 0.55, fab = lookToon({color: '#ffffff', map: tex(paintFabric('#7d8fa6', rnd), 2, 2)}), fab2 = lookToon({color: '#ffffff', map: tex(paintFabric('#6f8098', rnd), 2, 2)});
    box(2.5, 0.36, 0.95, fab2, sx, 0.26, sz, 0, 0.06); box(2.5, 0.62, 0.26, fab2, sx, 0.66, sz - 0.36, 0, 0.1);
    for (const s of [-1, 1]) box(0.24, 0.62, 0.95, fab2, sx + s * 1.25, 0.4, sz, 0, 0.08);
    for (const dx of [-0.75, 0, 0.75]) { box(0.74, 0.16, 0.7, fab, sx + dx, 0.52, sz + 0.08, 0, 0.07); box(0.72, 0.46, 0.18, fab, sx + dx, 0.84, sz - 0.18, 0, 0.08); }
    box(0.42, 0.42, 0.12, lookToon({color: '#d9a441'}), sx - 0.85, 0.78, sz - 0.04, 0.25, 0.05); box(0.4, 0.4, 0.12, lookToon({color: '#b9563e'}), sx + 0.88, 0.77, sz - 0.04, -0.3, 0.05);
    box(0.5, 0.03, 0.75, lookToon({color: '#efe6d4', map: tex(paintFabric('#efe6d4', rnd, true), 2, 2)}), sx + 0.45, 0.61, sz + 0.05, 0.1, 0.012);   // throw blanket
    for (const s of [-1, 1]) for (const dz of [-1, 1]) cyl(0.025, 0.018, 0.1, lookToon({color: '#3a2a22'}), sx + s * 1.25, 0.05, sz + dz * 0.38, 8);
    // rug + coffee table with props
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.1), lookToon({color: '#ffffff', map: tex(paintRug(rnd))})); rug.rotation.x = -Math.PI / 2; rug.position.set(-0.6, 0.006, -1.1); add(rug, false);
    const wood = lookToon({color: '#ffffff', map: rep(drawWood('#8a5a34', {planks: 3, seed: 8}), 1, 1)}), dark = lookToon({color: '#3a2a22'});
    const tx = -0.8, tz = -1.45; box(1.2, 0.05, 0.6, wood, tx, 0.42, tz, 0, 0.015); box(1.1, 0.03, 0.5, wood, tx, 0.14, tz);
    for (const a of [-1, 1]) for (const b of [-1, 1]) box(0.05, 0.42, 0.05, dark, tx + a * 0.54, 0.21, tz + b * 0.25);
    box(0.3, 0.02, 0.22, lookToon({color: '#e26a4a'}), tx - 0.3, 0.455, tz + 0.05, 0.2); box(0.28, 0.02, 0.2, lookToon({color: '#3f7fd0'}), tx - 0.28, 0.475, tz + 0.04, 0.05);
    cyl(0.045, 0.04, 0.1, lookToon({color: '#f6f1e6'}), tx + 0.25, 0.5, tz - 0.05, 16); box(0.05, 0.02, 0.17, dark, tx + 0.05, 0.455, tz + 0.12, 0.6);
    cyl(0.12, 0.08, 0.06, lookToon({color: '#b9563e'}), tx + 0.4, 0.475, tz + 0.1, 16);
    // TV wall unit (left wall)
    const rack = lookToon({color: '#ffffff', map: rep(drawWood('#a8743f', {planks: 2, seed: 5, vertical: true}), 1, 1)});
    box(0.45, 0.5, 2.0, rack, -W + 0.24, 0.3, -0.9); for (const dz of [-0.5, 0.5]) box(0.02, 0.36, 0.9, lookToon({color: '#8a5a34'}), -W + 0.475, 0.3, -0.9 + dz);
    for (const dz of [-0.75, -0.25, 0.25, 0.75]) box(0.03, 0.03, 0.12, dark, -W + 0.495, 0.42, -0.9 + dz);
    box(0.07, 0.78, 1.36, lookToon({color: '#1c1a22'}), -W + 0.12, 1.25, -0.9, 0, 0.02);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.7), new THREE.MeshBasicMaterial({map: tex(paintScreen()), toneMapped: false})); scr.rotation.y = Math.PI / 2; scr.position.set(-W + 0.16, 1.25, -0.9); out.push(scr);
    box(0.25, 0.08, 0.5, lookToon({color: '#2a2830'}), -W + 0.3, 0.6, -0.15);   // soundbar / decoder
    // shelves over the sofa with books, plant, vase, photo frames
    const shelfM = lookToon({color: '#ffffff', map: rep(drawWood('#9a6a3c', {planks: 1, seed: 9}), 1, 1)});
    for (const [y, x0, w] of [[1.62, -1.5, 1.6], [2.02, -0.4, 1.4]] as [number, number, number][]) { box(w, 0.04, 0.26, shelfM, x0, y, B + 0.13);
      let x = x0 - w / 2 + 0.08; const end = x0 + w / 2 - 0.25;
      const cols = ['#b9563e', '#2f4a5a', '#d9a441', '#7a9a7e', '#e8dcc2', '#5a3f6a', '#c97a4a', '#3d6f96'];
      const books: [number, number, number, string, number][] = [];
      while (x < end) { if (rnd() < 0.12) { x += 0.18; continue; } const bw = 0.03 + rnd() * 0.04, bh = 0.18 + rnd() * 0.12; books.push([x, bh, bw, cols[Math.floor(rnd() * cols.length)], rnd() < 0.08 ? 0.25 : 0]); x += bw + 0.004; }
      out.push(scatter(new THREE.BoxGeometry(1, 1, 1), lookToon({color: '#ffffff'}), books.length, (i, m, c) => { const [bx, bh, bw, col, tilt] = books[i]; m.copy(M4(bx, y + 0.02 + bh / 2, B + 0.14, 0, bw, bh, 0.2, 0, tilt)); c.set(col); }));
      // small potted plant on the end of each shelf
      cyl(0.07, 0.055, 0.12, lookToon({color: '#c97a4a'}), x0 + w / 2 - 0.12, y + 0.08, B + 0.14, 14); }
    // framed pictures + wall clock
    const frm = lookToon({color: '#2b211c'});
    const pics: [number, number, number, number, number][] = [[-1.9, 2.15, 0.62, 0.46, 0], [-0.35, 1.0 + 0.0, 0, 0, -1], [0.45, 1.45, 0.42, 0.56, 2]];
    for (const [x, y, w, h, k] of pics) { if (k < 0) continue; box(w + 0.06, h + 0.06, 0.03, frm, x, y, B + 0.02);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lookToon({color: '#ffffff', map: tex(paintPicture(k, rnd))})); p.position.set(x, y, B + 0.037); add(p, false); }
    const bigP = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.62), lookToon({color: '#ffffff', map: tex(paintPicture(1, rnd))})); bigP.rotation.y = -Math.PI / 2; bigP.position.set(W - 0.03, 1.6, -1.4); add(bigP, false);
    box(0.03, 0.68, 0.96, frm, W - 0.015, 1.6, -1.4);
    const clk = cyl(0.2, 0.2, 0.04, lookToon({color: '#ffffff'}), 1.0, 2.25, B + 0.03, 32); clk.rotation.x = Math.PI / 2;
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.18, 32), new THREE.MeshBasicMaterial({map: tex(paintClock())})); face.position.set(1.0, 2.25, B + 0.052); out.push(face);
    // door (right wall, front)
    const doorM = lookToon({color: '#ffffff', map: rep(drawWood('#c79a5c', {planks: 1, seed: 2, vertical: true}), 1, 1)});
    box(0.05, 2.1, 0.92, doorM, W - 0.03, 1.05, 1.6); for (const dy of [0.55, 1.5]) box(0.02, 0.6, 0.66, lookToon({color: '#b8894f'}), W - 0.06, dy, 1.6);
    box(0.06, 2.2, 0.07, trim, W - 0.03, 1.1, 1.1); box(0.06, 2.2, 0.07, trim, W - 0.03, 1.1, 2.1); box(0.06, 0.07, 1.07, trim, W - 0.03, 2.2, 1.6);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), lookToon({color: '#d9b24a'})); knob.position.set(W - 0.1, 1.0, 1.22); add(knob);
    // floor lamp (back-left corner) + side table with lamp (right of sofa)
    cyl(0.16, 0.18, 0.03, dark, -2.85, 0.015, B + 0.45); cyl(0.015, 0.015, 1.55, dark, -2.85, 0.78, B + 0.45, 8);
    const shadeM = lookToon({color: '#f4e4c2', side: THREE.DoubleSide, emissive: '#ffcf8a', emissiveIntensity: 0.35} as any);
    const sh1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.3, 24, 1, true), shadeM); sh1.position.set(-2.85, 1.62, B + 0.45); add(sh1);
    box(0.45, 0.5, 0.45, wood, 0.75, 0.25, B + 0.4); cyl(0.08, 0.1, 0.24, lookToon({color: '#5f8c86'}), 0.75, 0.62, B + 0.4, 16);
    const sh2 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.2, 20, 1, true), shadeM); sh2.position.set(0.75, 0.84, B + 0.4); add(sh2);
    // potted plants: big one in the right corner, one by the TV
    const leaf = new THREE.MeshToonMaterial({color: '#ffffff', map: paintLeaf(), alphaTest: 0.5, side: THREE.DoubleSide});
    for (const [px, pz, s] of [[2.95, -0.6, 1.2], [-2.95, 0.55, 0.85]] as [number, number, number][]) {
      cyl(0.2 * s, 0.15 * s, 0.38 * s, lookToon({color: '#e9e2d4'}), px, 0.19 * s, pz, 18);
      const lv = scatter(new THREE.PlaneGeometry(0.16, 0.42).translate(0, 0.21, 0), leaf, 46, (i, m, c) => { const a = rnd() * 6.28, up = 0.3 + rnd() * 0.9;
        m.copy(M4(px + Math.cos(a) * 0.05, 0.36 * s, pz + Math.sin(a) * 0.05, a, s * (0.8 + rnd() * 0.5), s * (0.8 + up * 0.9), 1, Math.PI / 2 - up * 1.1 - 0.2, 0));
        c.set(['#4f8a3a', '#5f9a44', '#3f7a32', '#6faa4c'][i % 4]); });
      lv.layers.set(NOINK); out.push(lv); }
    // ceiling fan + light
    cyl(0.03, 0.03, 0.35, dark, 0, H - 0.17, 0.3, 8); cyl(0.14, 0.12, 0.12, lookToon({color: '#f6f1e6'}), 0, H - 0.38, 0.3, 20);
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.015, 0.14), lookToon({color: '#a8743f'})); const a = i * Math.PI / 2 + 0.3;
      b.position.set(Math.cos(a) * 0.42, H - 0.36, 0.3 + Math.sin(a) * 0.42); b.rotation.y = -a; add(b); }
    // outlets / switch
    for (const [x, y] of [[0.3, 0.3], [-2.2, 0.3], [2.85, 1.1]]) box(0.08, 0.12, 0.015, trim, x, y, B + 0.008);
    if (X('vgeo')) for (const m of [fab, fab2, curt, shadeM] as any[]) { const n = (pbr('fabric') as any).normalMap.clone(); n.repeat.set(4, 3); n.needsUpdate = true; m.normalMap = n; m.normalScale.set(.8, .8); m.roughness = .95; }
    if (X('vgeo')) shadeM.emissiveIntensity = 1.5;
    if (X('vgeo')) out.forEach((o) => o.traverse((m: any) => { if (m.isMesh) m.layers.set(NOINK); }));
    return out;
  }, [seed, wall, accent]);
  return <>{objs.map((o, i) => <primitive key={i} object={o} dispose={null} />)}</>;
};
