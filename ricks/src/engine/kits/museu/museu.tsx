// Art-museum gallery kit (detailed interior): polished marble checker floor, panelled walls with dado rail, crown and
// skylight ceiling, many original framed paintings with little wall labels, a marble bust on a plinth, benches,
// brass rope barriers, track spotlights, wall cameras, exit sign, arched doorway to the next room, tall side windows
// (day or rainy night view). Room: x -5..5, back wall z -3, side walls to z +6, ceiling 4.2.
// Characters stand around (0, 0, 0). Camera on +z looking -z. Story paintings are props (they change).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {lookToon} from '../../look/look';
import {drawDay} from '../../look/draw';

const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
export const MUSEU = {W: 5, B: -3, H: 4.2, F: 6};

function marble(rnd: () => number) {   // 2 x 2 checker of cream and grey-green marble with veins + polish
  const [c, g] = cv(512, 512);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#e9e1d0' : '#7d8c86'; g.fillRect(i * 256, j * 256, 256, 256);
    for (let v = 0; v < 6; v++) { g.strokeStyle = (i + j) % 2 ? 'rgba(120,110,95,.18)' : 'rgba(230,235,230,.16)'; g.lineWidth = 1 + rnd() * 2; g.beginPath();
      let x = i * 256 + rnd() * 256, y = j * 256; g.moveTo(x, y); while (y < j * 256 + 256) { x += (rnd() - 0.5) * 40; y += 10 + rnd() * 20; g.lineTo(x, y); } g.stroke(); } }
  g.strokeStyle = 'rgba(40,40,40,.35)'; g.lineWidth = 3; g.strokeRect(0, 0, 256, 256); g.strokeRect(256, 256, 256, 256); g.strokeRect(256, 0, 256, 256); g.strokeRect(0, 256, 256, 256);
  return c;
}
function wallPaint(rnd: () => number) {   // deep museum red-burgundy plaster with mottling; panel lines below the dado
  const [c, g] = cv(512, 512); g.fillStyle = '#7a2e34'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 200; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.05)'; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 20 + rnd() * 60, 10 + rnd() * 40, rnd() * 3, 0, 7); g.fill(); }
  return c;
}
export function paintArt(kind: number, rnd: () => number, w = 256, h = 192) {   // original paintings only
  const [c, g] = cv(w, h); const sx = w / 256, sy = h / 192; g.scale(sx, sy);
  const cols = ['#d9a441', '#2f4a5a', '#b9563e', '#7a9a7e', '#e8c98a', '#5a3f6a', '#3d6f96'];
  if (kind === 0) { const s = g.createLinearGradient(0, 0, 0, 120); s.addColorStop(0, '#6f9fd0'); s.addColorStop(1, '#f0e6cc'); g.fillStyle = s; g.fillRect(0, 0, 256, 192);
    g.fillStyle = '#5e8a4a'; g.beginPath(); g.moveTo(0, 120); g.quadraticCurveTo(90, 70, 170, 118); g.quadraticCurveTo(220, 95, 256, 110); g.lineTo(256, 192); g.lineTo(0, 192); g.fill();
    g.fillStyle = '#3f6a36'; g.beginPath(); g.moveTo(0, 165); g.quadraticCurveTo(130, 125, 256, 160); g.lineTo(256, 192); g.lineTo(0, 192); g.fill();
    g.fillStyle = '#2a4a2a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(30 + i * 50, 120 + (i % 2) * 8, 10, 26, 0, 0, 7); g.fill(); } }
  else if (kind === 1) { const s = g.createLinearGradient(0, 0, 0, 110); s.addColorStop(0, '#f2a46a'); s.addColorStop(1, '#ffe2a8'); g.fillStyle = s; g.fillRect(0, 0, 256, 192);
    g.fillStyle = '#ffd36a'; g.beginPath(); g.arc(128, 104, 26, 0, 7); g.fill(); g.fillStyle = '#3d6f96'; g.fillRect(0, 108, 256, 84);
    g.fillStyle = '#4a2a1a'; g.beginPath(); g.moveTo(60, 140); g.lineTo(110, 140); g.lineTo(100, 152); g.lineTo(68, 152); g.fill(); g.fillRect(84, 100, 3, 40); g.fillStyle = '#f6f1e0'; g.beginPath(); g.moveTo(88, 102); g.lineTo(108, 134); g.lineTo(88, 134); g.fill(); }
  else if (kind === 2) { g.fillStyle = '#efe6d4'; g.fillRect(0, 0, 256, 192); for (let i = 0; i < 7; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(16 + rnd() * 170, 16 + rnd() * 110, 30 + rnd() * 60, 24 + rnd() * 50); }
    g.strokeStyle = '#1a1a1a'; g.lineWidth = 5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(rnd() * 256, 0); g.lineTo(rnd() * 256, 192); g.stroke(); } }
  else if (kind === 3) { g.fillStyle = '#2c2a3a'; g.fillRect(0, 0, 256, 192);   // still life: vase + fruit
    g.fillStyle = '#6a4a2a'; g.fillRect(0, 140, 256, 52); g.fillStyle = '#3d6f96'; g.beginPath(); g.ellipse(110, 110, 28, 40, 0, 0, 7); g.fill(); g.fillRect(100, 60, 20, 20);
    for (const [x, col] of [[160, '#d8452a'], [182, '#e8b23a'], [140, '#7aa83a']] as [number, string][]) { g.fillStyle = col; g.beginPath(); g.arc(x, 136, 13, 0, 7); g.fill(); }
    g.fillStyle = '#f2d27a'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(98 + i * 5, 52 - (i % 2) * 10, 7, 0, 7); g.fill(); } }
  else { const s = g.createLinearGradient(0, 0, 256, 192); s.addColorStop(0, '#1d2a4a'); s.addColorStop(1, '#4a6a9a'); g.fillStyle = s; g.fillRect(0, 0, 256, 192);   // night swirl sky + village
    g.strokeStyle = 'rgba(240,220,140,.6)'; g.lineWidth = 4; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(40 + i * 40, 50 + (i % 2) * 20, 14 + i % 3 * 6, 0, 5); g.stroke(); }
    g.fillStyle = '#f2d27a'; g.beginPath(); g.arc(210, 36, 14, 0, 7); g.fill(); g.fillStyle = '#1a2230'; for (let i = 0; i < 6; i++) g.fillRect(20 + i * 36, 140 - (i % 3) * 10, 28, 60); }
  g.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 1800 * sx; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * 0.07})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
  for (let i = 0; i < 1200 * sx; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * 0.05})`; g.fillRect(rnd() * w, rnd() * h, 3, 1); }
  return c;
}
export function paintRain(night: boolean) { const [c, g] = cv(256, 512); const s = g.createLinearGradient(0, 0, 0, 512);
  s.addColorStop(0, night ? '#18203a' : '#9ab8d8'); s.addColorStop(1, night ? '#2a3550' : '#d8e4ec'); g.fillStyle = s; g.fillRect(0, 0, 256, 512);
  g.fillStyle = night ? '#0e1424' : '#7f8fa0'; for (let i = 0; i < 6; i++) g.fillRect(i * 46, 300 - (i % 3) * 50, 40, 260);
  if (night) { g.fillStyle = 'rgba(255,214,120,.8)'; for (let i = 0; i < 30; i++) g.fillRect((i * 37) % 250, 320 + ((i * 53) % 160), 6, 8); }
  return c; }

export const Museu: React.FC<{seed?: number; night?: boolean}> = ({seed = 23, night = false}) => {
  const objs = useMemo(() => {
    const rnd = R(seed), out: THREE.Object3D[] = [];
    const add = (o: THREE.Object3D, cast = true) => { o.traverse((m: any) => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = true; } }); out.push(o); return o; };
    const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, ry = 0, r = 0) => { const m = new THREE.Mesh(r > 0 ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.y = ry; return add(m) as THREE.Mesh; };
    const cyl = (rt: number, rb: number, h: number, mat: THREE.Material, x: number, y: number, z: number, seg = 20) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); return add(m) as THREE.Mesh; };
    const {W, B, H, F} = MUSEU, D = F - B, cz = (F + B) / 2;
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, D), lookToon({color: '#ffffff', map: tex(marble(rnd), W, D / 2)}, 0.35)); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, cz); add(fl, false);
    const wm = lookToon({color: '#ffffff', map: tex(wallPaint(rnd), 3, 1)});
    const back = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, H), wm); back.position.set(0, H / 2, B); add(back, false);
    for (const s of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(D, H), wm); sw.rotation.y = -s * Math.PI / 2; sw.position.set(s * W, H / 2, cz); add(sw, false); }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, D), lookToon({color: '#f1ece2'})); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H, cz); add(ceil, false);
    // skylight panels in the ceiling
    const sky = new THREE.MeshBasicMaterial({color: night ? '#1e2638' : '#e9f3fb', toneMapped: false});
    for (const z of [-1.4, 1.2, 3.8]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.6), sky); p.rotation.x = Math.PI / 2; p.position.set(0, H - 0.01, z); out.push(p);
      for (const dx of [-1.4, 0, 1.4]) box(0.05, 0.06, 1.6, lookToon({color: '#3a3a40'}), dx, H - 0.04, z); box(4.3, 0.12, 0.08, lookToon({color: '#e8e2d4'}), 0, H - 0.06, z - 0.84); box(4.3, 0.12, 0.08, lookToon({color: '#e8e2d4'}), 0, H - 0.06, z + 0.84); }
    // trim: dado rail + panels below it, skirting, crown moulding
    const trim = lookToon({color: '#e8dcc0'}), panel = lookToon({color: '#5e2228'}), gold = lookToon({color: '#c9a23a'}, 0.85);
    box(2 * W, 0.08, 0.06, trim, 0, 1.0, B + 0.03); box(2 * W, 0.18, 0.05, trim, 0, 0.09, B + 0.025); box(2 * W, 0.16, 0.12, trim, 0, H - 0.08, B + 0.06);
    for (let x = -W + 0.6; x < W - 0.3; x += 1.2) box(0.95, 0.6, 0.02, panel, x, 0.55, B + 0.012);
    for (const s of [-1, 1]) { box(0.06, 0.08, D, trim, s * (W - 0.03), 1.0, cz); box(0.05, 0.18, D, trim, s * (W - 0.025), 0.09, cz); box(0.12, 0.16, D, trim, s * (W - 0.06), H - 0.08, cz);
      for (let z = B + 0.7; z < F - 0.3; z += 1.2) box(0.02, 0.6, 0.95, panel, s * (W - 0.012), 0.55, z); }
    // hanging paintings along the side walls, each with a small label and a track spot above
    const frameM = [gold, lookToon({color: '#2b211c'}), lookToon({color: '#e8e2d4'})];
    const label = lookToon({color: '#f6f1e6'});
    const hang = (x: number, y: number, z: number, ry: number, w: number, h: number, k: number) => { const g = new THREE.Group();
      const fr = new THREE.Mesh(new RoundedBoxGeometry(w + 0.16, h + 0.16, 0.06, 2, 0.02), frameM[k % 3]); g.add(fr);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lookToon({color: '#ffffff', map: tex(paintArt(k % 5, rnd))})); p.position.z = 0.032; g.add(p);
      const lb = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.01), label); lb.position.set(w / 2 + 0.25, -h / 2 + 0.05, 0); g.add(lb);
      g.position.set(x, y, z); g.rotation.y = ry; add(g); };
    let k = 0; for (const s of [-1, 1]) for (const z of [-1.6, 0.6, 2.8, 5.0]) { if (s > 0 && z > 2) continue; const w = 0.8 + rnd() * 0.6, h = 0.6 + rnd() * 0.5; hang(s * (W - 0.04), 2.0, z, -s * Math.PI / 2, w, h, k++); }
    // tall windows on the right wall (front part): rainy-night or day view
    const view = lookToon({color: '#ffffff', map: night ? tex(paintRain(true)) : drawDay()} as any);
    for (const z of [3.4, 5.0]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.4), new THREE.MeshBasicMaterial({map: night ? tex(paintRain(true)) : drawDay(), toneMapped: false})); v.rotation.y = -Math.PI / 2; v.position.set(W - 0.01, 2.2, z); out.push(v);
      const fm = lookToon({color: '#e8dcc0'}); box(0.08, 2.56, 0.08, fm, W - 0.04, 2.2, z - 0.54); box(0.08, 2.56, 0.08, fm, W - 0.04, 2.2, z + 0.54); box(0.08, 0.08, 1.16, fm, W - 0.04, 3.46, z); box(0.16, 0.08, 1.2, fm, W - 0.08, 0.96, z); box(0.06, 2.4, 0.04, fm, W - 0.04, 2.2, z); box(0.06, 0.04, 1.0, fm, W - 0.04, 2.6, z); }
    void view;
    // arched doorway on the left wall, darker next room behind
    const dz = 4.2; const dark = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.6), lookToon({color: '#3a1a20'})); dark.rotation.y = Math.PI / 2; dark.position.set(-W + 0.005, 1.3, dz); out.push(dark);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.09, 8, 24, Math.PI), trim); arch.rotation.y = Math.PI / 2; arch.position.set(-W + 0.05, 2.6, dz); add(arch);
    box(0.12, 2.6, 0.18, trim, -W + 0.05, 1.3, dz - 0.85); box(0.12, 2.6, 0.18, trim, -W + 0.05, 1.3, dz + 0.85);
    const exitT = (() => { const [c, g] = cv(128, 48); g.fillStyle = '#1f8a4a'; g.fillRect(0, 0, 128, 48); g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText('SAÍDA', 64, 35); return tex(c); })();
    const ex = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.19), new THREE.MeshBasicMaterial({map: exitT, toneMapped: false})); ex.rotation.y = Math.PI / 2; ex.position.set(-W + 0.06, 3.15, dz); out.push(ex);
    // marble bust on a plinth (back-left corner) + a big vase on a plinth (back-right)
    const stone = lookToon({color: '#ece6da'});
    box(0.55, 1.1, 0.55, stone, -4.1, 0.55, B + 0.8, 0, 0.02); box(0.62, 0.06, 0.62, stone, -4.1, 1.13, B + 0.8);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14), stone); head.scale.set(0.9, 1.15, 1); head.position.set(-4.1, 1.62, B + 0.8); add(head);
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.25, 0.32, 18), stone); chest.position.set(-4.1, 1.32, B + 0.8); add(chest);
    box(0.55, 1.0, 0.55, stone, 4.1, 0.5, B + 0.8, 0, 0.02); const vase = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.16, 0.02], [0.22, 0.2], [0.14, 0.42], [0.1, 0.5], [0.15, 0.58]].map(([a, b]) => new THREE.Vector2(a, b)), 24), lookToon({color: '#2f5a7a', side: THREE.DoubleSide} as any)); vase.position.set(4.1, 1.0, B + 0.8); add(vase);
    // two benches in the middle
    const wood = lookToon({color: '#6a4026'}), steel = lookToon({color: '#2a2a30'}, 0.7);
    for (const z of [2.4]) for (const x of [-1.6, 1.6]) { box(1.6, 0.08, 0.5, wood, x, 0.45, z, 0, 0.02); for (const a of [-0.65, 0.65]) box(0.06, 0.42, 0.42, steel, x + a, 0.21, z); }
    // track rail with spotlights along the ceiling (back wall)
    box(2 * W - 0.8, 0.04, 0.06, steel, 0, H - 0.3, B + 1.0);
    for (let x = -4.2; x <= 4.21; x += 1.4) { cyl(0.012, 0.012, 0.12, steel, x, H - 0.37, B + 1.0, 6); const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.22, 14), steel); sp.position.set(x, H - 0.48, B + 0.95); sp.rotation.x = -0.7; add(sp);
      const glow = new THREE.Mesh(new THREE.CircleGeometry(0.075, 14), new THREE.MeshBasicMaterial({color: '#fff1c8', toneMapped: false})); glow.position.set(x, H - 0.555, B + 0.88); glow.rotation.x = Math.PI / 2 + 0.7; out.push(glow); }
    // ceiling-corner security cameras (always there; the story adds more)
    for (const [x, z, ry] of [[-4.7, B + 0.25, 0.6], [4.7, B + 0.25, -0.6]] as [number, number, number][]) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.12), lookToon({color: '#f2f2ee'})); g.add(b);
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 10), lookToon({color: '#1a1a1e'})); l.rotation.z = Math.PI / 2; l.position.x = 0.15; g.add(l); g.position.set(x, H - 0.4, z); g.rotation.set(0, ry - Math.PI / 2, -0.35); add(g); }
    return out;
  }, [seed, night]);
  return <>{objs.map((o, i) => <primitive key={i} object={o} dispose={null} />)}</>;
};
