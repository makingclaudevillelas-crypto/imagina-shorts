// Football-stadium kit (detailed): mowed-stripe pitch with painted lines (goal line z -3, box, goal area, penalty spot at
// z 8, arc), full-size goal (posts x ±3.66, bar 2.44) with a real net, advertising boards, a tiered stand behind the goal
// full of instanced fans (they bounce with `cheer`), side stands, floodlight towers, scoreboard, corner flags, sky.
// Camera usually on +z looking -z at the goal; reverse angles look +z at the empty pitch and the side stands.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {NOINK} from '../../look/ink';

const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
export const GOAL_Z = -3, SPOT_Z = 8, POST_X = 3.66, BAR_Y = 2.44;

function pitchTex(rnd: () => number) {   // 64 m x 48 m of pitch at 16 px / m: stripes + lines (goal line at row for z = -3)
  const W = 64, D = 48, S = 16, [c, g] = cv(W * S, D * S); const X = (x: number) => (x + W / 2) * S, Z = (z: number) => (z + 6) * S;   // z from -6 .. 42
  for (let i = 0; i < D; i += 4) { g.fillStyle = (i / 4) % 2 ? '#4f9a3e' : '#5aa846'; g.fillRect(0, Z(i - 6), W * S, 4 * S); }
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '20,60,20' : '200,240,160'},${rnd() * 0.12})`; g.fillRect(rnd() * W * S, rnd() * D * S, 2, 3); }
  g.strokeStyle = 'rgba(250,250,240,.95)'; g.lineWidth = 0.12 * S * 1.2;
  const L = (x1: number, z1: number, x2: number, z2: number) => { g.beginPath(); g.moveTo(X(x1), Z(z1)); g.lineTo(X(x2), Z(z2)); g.stroke(); };
  L(-32, -3, 32, -3); L(-20.16, -3, -20.16, 13.5); L(20.16, -3, 20.16, 13.5); L(-20.16, 13.5, 20.16, 13.5);   // box
  L(-9.16, -3, -9.16, 2.5); L(9.16, -3, 9.16, 2.5); L(-9.16, 2.5, 9.16, 2.5);   // goal area
  g.beginPath(); g.arc(X(0), Z(8), 9.15 * S, 0.65, Math.PI - 0.65); g.stroke();   // the D
  g.fillStyle = 'rgba(250,250,240,.95)'; g.beginPath(); g.arc(X(0), Z(8), 0.2 * S, 0, 7); g.fill();
  g.beginPath(); g.arc(X(0), Z(40), 9.15 * S, Math.PI + 0.2, -0.2); g.stroke(); L(-32, 40, 32, 40);   // halfway line far away
  return c;
}
function netTex() { const [c, g] = cv(256, 256); g.strokeStyle = 'rgba(245,245,245,.9)'; g.lineWidth = 3;
  for (let i = 0; i <= 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function boardTex(rnd: () => number) { const [c, g] = cv(1024, 64); const ads: [string, string, string][] = [['IMAGINA FC', '#d0302a', '#ffffff'], ['PADARIA DO ZÉ', '#f2c23a', '#3a2010'], ['CHUTEIRAS 2X1', '#2a5ad0', '#ffffff'], ['GUARANÁ', '#2a9a3a', '#ffffff'], ['SEGUROS', '#ffffff', '#d0302a']];
  ads.forEach(([s, bg, fg], i) => { g.fillStyle = bg; g.fillRect(i * 205, 0, 205, 64); g.fillStyle = fg; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText(s, i * 205 + 102, 43); }); void rnd; return c; }
export function scoreTex(top: string, big: string, small = '') { const [c, g] = cv(512, 256); g.fillStyle = '#151820'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#3a4050'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 246);
  g.fillStyle = '#f2c23a'; g.font = 'bold 44px monospace'; g.textAlign = 'center'; g.fillText(top, 256, 64); g.fillStyle = '#ff5a3a'; g.font = 'bold 110px monospace'; g.fillText(big, 256, 176);
  g.fillStyle = '#8ad0ff'; g.font = 'bold 34px monospace'; g.fillText(small, 256, 232); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

export const Estadio: React.FC<{seed?: number; f: number; cheer?: number; night?: boolean}> = ({seed = 31, f, cheer = 0, night = false}) => {
  const S = useMemo(() => {
    const rnd = R(seed), out: THREE.Object3D[] = [];
    const add = (o: THREE.Object3D, cast = true) => { o.traverse((m: any) => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = true; } }); out.push(o); return o; };
    const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, ry = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.y = ry; return add(m) as THREE.Mesh; };
    const pitch = new THREE.Mesh(new THREE.PlaneGeometry(64, 48), lookToon({color: '#ffffff', map: tex(pitchTex(rnd))})); pitch.rotation.x = -Math.PI / 2; pitch.position.set(0, 0, 18); add(pitch, false);
    const outer = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), lookToon({color: '#3f7a34'})); outer.rotation.x = -Math.PI / 2; outer.position.set(0, -0.01, 18); add(outer, false);
    // goal: posts, bar, back frame, net
    const white = lookToon({color: '#f8f8f4'});
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, BAR_Y, 12), white); p.position.set(s * POST_X, BAR_Y / 2, GOAL_Z); add(p);
      const bp = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, BAR_Y, 8), white); bp.position.set(s * POST_X, BAR_Y / 2, GOAL_Z - 1.8); add(bp); }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, POST_X * 2 + 0.12, 12), white); bar.rotation.z = Math.PI / 2; bar.position.set(0, BAR_Y, GOAL_Z); add(bar);
    const nt = netTex(), nm = (rx: number, ry: number) => { const t = nt.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshBasicMaterial({map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false, color: '#ffffff'}); };
    const back = new THREE.Mesh(new THREE.PlaneGeometry(POST_X * 2, BAR_Y), nm(14, 5)); back.position.set(0, BAR_Y / 2, GOAL_Z - 1.8); back.layers.set(NOINK); out.push(back);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(POST_X * 2, 1.8), nm(14, 4)); top.rotation.x = Math.PI / 2; top.position.set(0, BAR_Y, GOAL_Z - 0.9); top.layers.set(NOINK); out.push(top);
    for (const s of [-1, 1]) { const sd = new THREE.Mesh(new THREE.PlaneGeometry(1.8, BAR_Y), nm(4, 5)); sd.rotation.y = Math.PI / 2; sd.position.set(s * POST_X, BAR_Y / 2, GOAL_Z - 0.9); sd.layers.set(NOINK); out.push(sd); }
    // ad boards
    const bt = tex(boardTex(rnd), 3, 1); const bd = new THREE.Mesh(new THREE.BoxGeometry(60, 0.9, 0.12), [lookToon({color: '#222'}), lookToon({color: '#222'}), lookToon({color: '#222'}), lookToon({color: '#222'}), new THREE.MeshBasicMaterial({map: bt, toneMapped: false}), lookToon({color: '#222'})]); bd.position.set(0, 0.45, -6.2); add(bd);
    for (const s of [-1, 1]) { const sb = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.9, 40), lookToon({color: '#2a5ad0'})); sb.position.set(s * 30, 0.45, 14); add(sb); }
    // stand behind the goal: 10 tiers of concrete steps with fans; roof
    const conc = lookToon({color: '#9a9aa2'}), seat = lookToon({color: '#c8323a'});
    for (let r = 0; r < 10; r++) { box(70, 0.5, 0.9, conc, 0, 0.6 + r * 0.55, -7.4 - r * 0.9); }
    box(70, 6, 0.4, lookToon({color: '#7a7a84'}), 0, 3, -16.6);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(72, 0.3, 8), lookToon({color: '#d8d8de'})); roof.position.set(0, 8.6, -12.4); roof.rotation.x = -0.12; add(roof);
    for (let x = -32; x <= 32; x += 8) box(0.3, 8.5, 0.3, lookToon({color: '#5a5a64'}), x, 4.25, -16.3);
    // fans (instanced bodies + heads); positions stored for bounce
    const N = 900, fans: [number, number, number, number][] = [], cols = ['#d0302a', '#ffffff', '#2a5ad0', '#f2c23a', '#2a9a3a', '#d0302a', '#f6f1e6', '#1a1a22'];
    for (let i = 0; i < N; i++) { const r = Math.floor(rnd() * 10), x = -34 + rnd() * 68; fans.push([x, 0.85 + r * 0.55 + 0.35, -7.4 - r * 0.9, rnd() * 6.28]); }
    const body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.2, 0.3, 4, 8), lookToon({color: '#ffffff'}), N), head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 10, 8), lookToon({color: '#f8f4ec'}), N);
    const c = new THREE.Color(); for (let i = 0; i < N; i++) { c.set(cols[Math.floor(rnd() * cols.length)]); body.setColorAt(i, c); }
    body.frustumCulled = head.frustumCulled = false; out.push(body, head);
    // seats on the empty rows (side stands) + side stands
    for (const s of [-1, 1]) { for (let r = 0; r < 6; r++) box(0.9, 0.5, 40, conc, s * (33 + r * 0.9), 0.6 + r * 0.55, 14); box(0.4, 5, 40, lookToon({color: '#7a7a84'}), s * 39, 2.5, 14);
      const sr = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 0.35, 0.45), seat, 6 * 60); let k = 0; const m = new THREE.Matrix4();
      for (let r = 0; r < 6; r++) for (let j = 0; j < 60; j++) { m.makeTranslation(s * (33 + r * 0.9), 1.0 + r * 0.55, -5 + j * 0.65); sr.setMatrixAt(k++, m); } sr.frustumCulled = false; add(sr); }
    // floodlight towers
    for (const [x, z] of [[-30, -14], [30, -14], [-36, 34], [36, 34]] as [number, number][]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.5, 22, 10), lookToon({color: '#6a6a74'})); pole.position.set(x, 11, z); add(pole);
      const pnl = new THREE.Group(); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.2), new THREE.MeshBasicMaterial({color: night ? '#fffbe0' : '#e8e8e0', toneMapped: false})); l.position.set(-1.35 + j * 0.9, i * 0.9, 0); pnl.add(l); }
      pnl.position.set(x, 22, z); pnl.lookAt(0, 0, 10); out.push(pnl); }
    // corner flags
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 6), lookToon({color: '#f6f1e6'})); p.position.set(s * 32, 0.75, -3); add(p); const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.32), lookToon({color: '#f2c23a', side: THREE.DoubleSide} as any)); fl.position.set(s * 32 + 0.23, 1.35, -3); add(fl); }
    // sky dome
    const [sc, sg] = cv(16, 256); const gr = sg.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, night ? '#0a1028' : '#5a9ad8'); gr.addColorStop(1, night ? '#2a3458' : '#d8ecf8'); sg.fillStyle = gr; sg.fillRect(0, 0, 16, 256);
    const sky = new THREE.Mesh(new THREE.SphereGeometry(160, 24, 12), new THREE.MeshBasicMaterial({map: tex(sc), side: THREE.BackSide, toneMapped: false, fog: false} as any)); sky.layers.set(NOINK); out.push(sky);
    return {out, body, head, fans};
  }, [seed, night]);
  // fans bounce with cheer (deterministic from f)
  const m = new THREE.Matrix4(), t = f / 30;
  S.fans.forEach(([x, y, z, ph], i) => { const b = cheer * Math.max(0, Math.sin(t * 9 + ph)) * 0.25; m.makeTranslation(x, y + b, z); S.body.setMatrixAt(i, m); m.makeTranslation(x, y + 0.42 + b, z); S.head.setMatrixAt(i, m); });
  S.body.instanceMatrix.needsUpdate = true; S.head.instanceMatrix.needsUpdate = true; if (S.body.instanceColor) S.body.instanceColor.needsUpdate = true;
  return <>{S.out.map((o, i) => <primitive key={i} object={o} dispose={null} />)}</>;
};
