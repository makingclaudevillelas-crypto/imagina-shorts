// Sewer-tunnel kit (detailed): brick barrel vault open toward the camera (+z), back walkway, water channel with ripples,
// front walkway where characters stand, pipes and valves along the wall, a ladder up to a manhole with daylight shafts,
// drain grates, moss and damp stains, puddles, cage lamps, hanging cables, debris. Tunnel runs along x (-14..14).
// Characters stand on the front walkway, z 0.5..1.8, y 0. Camera on +z looking -z.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawBrick, rep} from '../../look/draw';
import {NOINK} from '../../look/ink';

const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
function grime(rnd: () => number) {   // damp stains + moss streaks overlay, transparent
  const [c, g] = cv(512, 256);
  for (let i = 0; i < 26; i++) { const x = rnd() * 512, w = 10 + rnd() * 40, h = 60 + rnd() * 190, gr = g.createLinearGradient(0, 256 - h, 0, 256);
    gr.addColorStop(0, 'rgba(40,52,30,0)'); gr.addColorStop(1, `rgba(40,62,30,${0.25 + rnd() * 0.3})`); g.fillStyle = gr; g.fillRect(x, 256 - h, w, h); }
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(20,22,18,${0.08 + rnd() * 0.12})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 256, 10 + rnd() * 50, 6 + rnd() * 30, 0, 0, 7); g.fill(); }
  for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(30,34,26,.25)'; g.lineWidth = 1.5; const x = rnd() * 512, y = rnd() * 120; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y + 40 + rnd() * 80); g.stroke(); }
  return tex(c, 6, 1);
}
function concrete(base: string, rnd: () => number) { const [c, g] = cv(256, 256); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${rnd() * 0.08})`; g.fillRect(rnd() * 256, rnd() * 256, 2, 2); }
  for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(30,40,30,.12)'; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 40, 8 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.strokeRect(0, 0, 256, 256); return tex(c, 14, 1); }
function water() { const [c, g] = cv(256, 256), rnd = R(5); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#3b5a4e'); gr.addColorStop(1, '#2c463d'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 180; i++) { g.strokeStyle = `rgba(190,220,200,${0.08 + rnd() * 0.18})`; g.lineWidth = 1 + rnd() * 2; const x = rnd() * 256, y = rnd() * 256, w = 10 + rnd() * 40; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 3, x + w, y); g.stroke(); }
  return tex(c, 10, 1); }
function shaftTex() { const [c, g] = cv(64, 256); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,244,210,.55)'); gr.addColorStop(1, 'rgba(255,244,210,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  const sx = g.createLinearGradient(0, 0, 64, 0); sx.addColorStop(0, 'rgba(0,0,0,1)'); sx.addColorStop(0.3, 'rgba(0,0,0,0)'); sx.addColorStop(0.7, 'rgba(0,0,0,0)'); sx.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = sx; g.fillRect(0, 0, 64, 256); const t = new THREE.CanvasTexture(c); return t; }
function grateTex() { const [c, g] = cv(128, 128); g.fillStyle = '#2a2826'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#000000';
  for (let x = 10; x < 118; x += 14) g.fillRect(x, 10, 7, 108); g.strokeStyle = '#4a4542'; g.lineWidth = 4; g.strokeRect(2, 2, 124, 124); return tex(c); }

export const ESGOTO_ROOF = 3.3;
/** the grate (in the back wall) where the lost coin gets stuck: world point */
export const ESG_GRATE: [number, number, number] = [3.2, 0.32, -1.75];

export const Esgoto: React.FC<{seed?: number}> = ({seed = 5}) => {
  const objs = useMemo(() => {
    const rnd = R(seed), out: THREE.Object3D[] = [];
    const add = (o: THREE.Object3D, cast = true) => { o.traverse((m: any) => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = true; } }); out.push(o); return o; };
    const L = 28;
    // vault: brick barrel, inside faces, open on the camera side (covers from the floor at the back up over the top)
    const brick = lookToon({color: '#ffffff', map: rep(drawBrick('#8a5a44', '#9b9080'), 14, 3), side: THREE.BackSide});
    const vg = new THREE.CylinderGeometry(3.3, 3.3, L, 48, 1, true, Math.PI * 0.08, Math.PI * 1.22); vg.rotateZ(Math.PI / 2);
    const vault = new THREE.Mesh(vg, brick); vault.position.set(0, 0.25, -0.2); add(vault, false);
    const gm = new THREE.Mesh(vg.clone(), new THREE.MeshBasicMaterial({map: grime(rnd), transparent: true, side: THREE.BackSide, depthWrite: false})); gm.position.copy(vault.position); gm.scale.setScalar(0.995); gm.layers.set(NOINK); out.push(gm);
    // walkways + channel
    const conc = lookToon({color: '#ffffff', map: concrete('#8d8a80', rnd)});
    const back = new THREE.Mesh(new THREE.BoxGeometry(L, 0.4, 1.3), conc); back.position.set(0, -0.2, -2.15); add(back, false);
    const front = new THREE.Mesh(new THREE.BoxGeometry(L, 0.4, 8.6), conc); front.position.set(0, -0.2, 4.5); add(front, false);
    const edge = lookToon({color: '#6e6a62'}); for (const z of [-1.5, 0.2]) { const e = new THREE.Mesh(new THREE.BoxGeometry(L, 0.08, 0.1), edge); e.position.set(0, 0.0, z); add(e); }
    const chan = new THREE.Mesh(new THREE.BoxGeometry(L, 0.05, 1.7), lookToon({color: '#4c4a44'})); chan.position.set(0, -0.62, -0.65); add(chan, false);
    for (const z of [-1.5, 0.2]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(L, 0.6), lookToon({color: '#5a5850'})); w.position.set(0, -0.3, z + (z < 0 ? 0.001 : -0.001)); w.rotation.y = z < 0 ? 0 : Math.PI; add(w, false); }
    const wat = new THREE.Mesh(new THREE.PlaneGeometry(L, 1.7), lookToon({color: '#ffffff', map: water(), transparent: true, opacity: 0.92} as any, 1.0)); wat.rotation.x = -Math.PI / 2; wat.position.set(0, -0.28, -0.65); wat.layers.set(NOINK); add(wat, false);
    // puddles on the front walkway
    for (let i = 0; i < 7; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(0.3 + rnd() * 0.4, 20), lookToon({color: '#4a5a52', transparent: true, opacity: 0.7} as any, 1.0)); p.rotation.x = -Math.PI / 2; p.scale.set(1.6, 1, 1); p.position.set(-12 + rnd() * 24, 0.004, 0.7 + rnd() * 1.6); p.layers.set(NOINK); add(p, false); }
    // pipes along the back wall + valves + brackets
    const pipeM = lookToon({color: '#6b7a72'}, 0.5), rust = lookToon({color: '#9a5a32'}, 0.3);
    for (const [y, r, m] of [[1.25, 0.11, pipeM], [1.55, 0.07, rust], [2.1, 0.15, pipeM]] as [number, number, THREE.Material][]) {
      const zW = -Math.sqrt(Math.max(0, 3.3 * 3.3 - (y - 0.25) ** 2)) - 0.2 + r + 0.08;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 16), m); p.rotation.z = Math.PI / 2; p.position.set(0, y, zW); add(p);
      for (let x = -13; x < 14; x += 3.5) { const b = new THREE.Mesh(new THREE.TorusGeometry(r + 0.015, 0.02, 6, 16), lookToon({color: '#3a3a36'})); b.rotation.y = Math.PI / 2; b.position.set(x, y, zW); add(b); } }
    for (const x of [-6.5, 4.8]) { const v = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 20), lookToon({color: '#b3322a'})); v.position.set(x, 1.25, -2.55); add(v);
      const s = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8), pipeM); s.rotation.x = Math.PI / 2; s.position.set(x, 1.25, -2.65); add(s); }
    // cage lamps on the wall (warm) + cable
    const lampM = new THREE.MeshBasicMaterial({color: '#ffd38a', toneMapped: false});
    for (let x = -12; x <= 12; x += 6) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), lampM); b.position.set(x, 2.55, -2.05); b.layers.set(NOINK); out.push(b);
      const cage = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 8, 1, true), new THREE.MeshToonMaterial({color: '#2a2826', wireframe: true})); cage.position.copy(b.position); out.push(cage);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({map: shaftTex(), color: '#ffcf8a', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.25})); glow.position.set(x, 2.5, -2.0); glow.scale.set(0.8, 0.8, 1); glow.layers.set(NOINK); out.push(glow); }
    const cab = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({length: 15}, (_, i) => new THREE.Vector3(-14 + i * 2, 2.75 - 0.12 * Math.abs(Math.sin(i * 1.57)), -1.95))), 80, 0.015, 5), lookToon({color: '#1c1a1a'})); add(cab);
    // manhole shaft + ladder at x = -3 (daylight shafts down through the open manhole)
    const ld = lookToon({color: '#7a7f86'}, 0.5);
    for (const dx of [-0.22, 0.22]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 3.4, 8), ld); r.position.set(-3 + dx, 1.6, -2.45); add(r); }
    for (let y = 0.3; y < 3.2; y += 0.3) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.44, 8), ld); r.rotation.z = Math.PI / 2; r.position.set(-3, y, -2.45); add(r); }
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.45, 24), new THREE.MeshBasicMaterial({color: '#fff3d6', toneMapped: false})); hole.rotation.x = Math.PI / 2; hole.position.set(-3, 3.52, -1.6); out.push(hole);
    const sm = new THREE.MeshBasicMaterial({map: shaftTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false});
    for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 3.6), sm); s.position.set(-3 + (i - 1) * 0.15, 1.75, -1.4 + i * 0.1); s.rotation.set(0, i * 0.9, 0.12); s.layers.set(NOINK); out.push(s); }
    // drain grates in the back wall (water trickles) - the coin grate at ESG_GRATE
    for (const x of [-9, ESG_GRATE[0], 9.5]) { const g = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.42), lookToon({color: '#ffffff', map: grateTex()})); g.position.set(x, 0.32, -1.7); add(g, false);
      const fr = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.48, 0.04), lookToon({color: '#3a3532'})); fr.position.set(x, 0.32, -1.73); add(fr);
      const tr = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.55), new THREE.MeshBasicMaterial({color: '#a9c9bf', transparent: true, opacity: 0.35, depthWrite: false})); tr.position.set(x + 0.1, -0.05, -1.6); tr.layers.set(NOINK); out.push(tr); }
    // debris: crates, a tyre, bottles, a sign "CUIDADO"
    const crate = lookToon({color: '#8a6a42'});
    for (const [x, z, s] of [[7.2, -2.15, 0.45], [7.7, -2.2, 0.35], [-9.8, -2.15, 0.4]]) { const c = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), crate); c.position.set(x, s / 2, z); c.rotation.y = rnd(); add(c); }
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.09, 10, 24), lookToon({color: '#222024'})); tyre.position.set(-7.5, 0.1, -2.1); tyre.rotation.x = Math.PI / 2.4; add(tyre);
    for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.2, 10), lookToon({color: ['#3f7a4e', '#7a4e2a', '#3f5f7a'][i % 3], transparent: true, opacity: 0.85} as any, 0.8)); b.position.set(-11 + i * 5.3, 0.1, -2.3 + rnd() * 0.3); b.rotation.z = rnd() < 0.5 ? Math.PI / 2 : 0; add(b); }
    const [sc, sg] = cv(256, 128); sg.fillStyle = '#e8c23a'; sg.fillRect(0, 0, 256, 128); sg.fillStyle = '#1c1a1a'; for (let x = -128; x < 256; x += 40) { sg.beginPath(); sg.moveTo(x, 128); sg.lineTo(x + 20, 128); sg.lineTo(x + 60, 100); sg.lineTo(x + 40, 100); sg.fill(); }
    sg.font = 'bold 54px Arial'; sg.textAlign = 'center'; sg.fillText('CUIDADO', 128, 66);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.35), lookToon({color: '#ffffff', map: tex(sc)})); sign.position.set(1.0, 1.7, -2.62); sign.rotation.x = 0.25; add(sign, false);
    // a gentle mist band over the water
    const mist = new THREE.Mesh(new THREE.PlaneGeometry(L, 0.8), new THREE.MeshBasicMaterial({color: '#cfe0d8', transparent: true, opacity: 0.08, depthWrite: false})); mist.position.set(0, 0.1, -0.4); mist.layers.set(NOINK); out.push(mist);
    return out;
  }, [seed]);
  return <>{objs.map((o, i) => <primitive key={i} object={o} dispose={null} />)}</>;
};
