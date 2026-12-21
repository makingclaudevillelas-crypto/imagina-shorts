// Countryside road kit (detailed): asphalt road along x (z -3.5..3.5), gravel shoulders, dense instanced grass (no ink),
// barbed-wire fence (z -5.4), wooden utility poles with sagging wires (z -8), tree lines, layered hills, painted cloud sky.
// Characters stand on the near shoulder / grass (z 4.5..7). Camera usually on +z looking -z.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../look/look';
import {drawAsphalt} from '../../look/draw';
import {NOINK} from '../../look/ink';

const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };

function paintGround(rnd: () => number) {   // 4 m tile: mottled grass with dry patches and dark clumps
  const [c, g] = cv(512, 512); g.fillStyle = '#6f9a3c'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) { g.fillStyle = ['rgba(120,150,60,.35)', 'rgba(80,120,40,.35)', 'rgba(160,160,80,.25)', 'rgba(60,95,35,.4)'][i % 4];
    g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 10 + rnd() * 50, 6 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(40,70,20,.45)' : 'rgba(190,210,110,.35)'; const x = rnd() * 512, y = rnd() * 512; g.fillRect(x, y, 1.5, 3 + rnd() * 5); }
  return c;
}
function paintGravel(rnd: () => number) {
  const [c, g] = cv(256, 256); g.fillStyle = '#9a8f7c'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) { const s = 1 + rnd() * 3; g.fillStyle = ['#7d7362', '#b8ad98', '#6a6052', '#c9bfa8'][i % 4]; g.fillRect(rnd() * 256, rnd() * 256, s, s); }
  return c;
}
function paintSky(tod: Tod, rnd: () => number) {   // equirect-ish band: gradient + soft cumulus
  const [c, g] = cv(2048, 1024), gold = tod === 'golden';
  const gr = g.createLinearGradient(0, 0, 0, 1024);
  (gold ? [[0, '#5a6fb8'], [0.45, '#b49ac8'], [0.62, '#f6b98a'], [0.72, '#ffd9a8'], [1, '#ffe8c8']] : [[0, '#3f7fd0'], [0.5, '#8fbbe8'], [0.7, '#cfe2f4'], [1, '#e8f0f6']] as any)
    .forEach(([k, col]: any) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  // soft cumulus: many overlapping puffs, lit tops, grey-violet undersides, flattened bases
  for (let i = 0; i < 34; i++) { const x = rnd() * 2048, y = 300 + rnd() * 330, w = 140 + rnd() * 320, hgt = w * (0.22 + rnd() * 0.12);
    for (let k = 0; k < 26; k++) { const px = x + (rnd() - 0.5) * w, py = y - rnd() * hgt, r = w * (0.08 + rnd() * 0.14);
      const rg = g.createRadialGradient(px - r * 0.2, py - r * 0.35, r * 0.05, px, py, r);
      rg.addColorStop(0, gold ? 'rgba(255,240,222,.9)' : 'rgba(255,255,255,.92)'); rg.addColorStop(0.55, gold ? 'rgba(236,196,190,.7)' : 'rgba(228,234,244,.75)'); rg.addColorStop(0.85, gold ? 'rgba(170,140,170,.35)' : 'rgba(176,186,206,.4)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); }
    const base = g.createLinearGradient(0, y - 4, 0, y + 14); base.addColorStop(0, 'rgba(150,160,184,.35)'); base.addColorStop(1, 'rgba(150,160,184,0)'); g.fillStyle = base; g.fillRect(x - w * 0.5, y - 4, w, 18); }
  const hz = g.createLinearGradient(0, 600, 0, 760); hz.addColorStop(0, 'rgba(255,255,255,0)'); hz.addColorStop(1, gold ? 'rgba(255,224,190,.7)' : 'rgba(232,240,246,.8)'); g.fillStyle = hz; g.fillRect(0, 600, 2048, 424);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t;
}
function bladeGeo() {   // tapered blade, bent, 1 m tall, origin at root
  const g = new THREE.BufferGeometry(), w = 0.045;
  const p = [-w, 0, 0, w, 0, 0, -w * 0.6, 0.5, 0.04, w * 0.6, 0.5, 0.04, 0, 1, 0.14];
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]); g.computeVertexNormals();
  const n = g.getAttribute('normal') as THREE.BufferAttribute; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0.2); // up-facing normals: soft field shading
  return g;
}
const scatter = (geo: THREE.BufferGeometry, mat: THREE.Material, n: number, at: (i: number, m: THREE.Matrix4, c: THREE.Color) => void, noInk = true) => {
  const im = new THREE.InstancedMesh(geo, mat, n), m = new THREE.Matrix4(), c = new THREE.Color();
  for (let i = 0; i < n; i++) { at(i, m, c); im.setMatrixAt(i, m); im.setColorAt(i, c); }
  im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.frustumCulled = false; im.receiveShadow = true;
  if (noInk) im.layers.set(NOINK); return im;
};
const M4 = (x: number, y: number, z: number, ry: number, tilt: number, sx: number, sy: number, sz: number) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, ry, tilt * 0.5)), new THREE.Vector3(sx, sy, sz));

export const Campo: React.FC<{tod: Tod; seed?: number}> = ({tod, seed = 7}) => {
  const objs = useMemo(() => {
    const rnd = R(seed), out: THREE.Object3D[] = [];
    const add = (o: THREE.Mesh | THREE.InstancedMesh, cast = true) => { o.castShadow = cast; o.receiveShadow = true; out.push(o); return o; };
    // ground + road + shoulders
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), lookToon({color: '#ffffff', map: tex(paintGround(rnd), 225, 225)}));
    ground.rotation.x = -Math.PI / 2; add(ground, false);
    const asph = drawAsphalt('#4f5260'); const at = asph instanceof HTMLCanvasElement ? tex(asph, 120, 2.5) : (asph as THREE.Texture);
    if ((at as any).repeat) { at.wrapS = at.wrapT = THREE.RepeatWrapping; at.repeat.set(120, 2.5); }
    const road = new THREE.Mesh(new THREE.PlaneGeometry(500, 7), lookToon({color: '#ffffff', map: at})); road.rotation.x = -Math.PI / 2; road.position.y = 0.02; add(road, false);
    const gv = tex(paintGravel(rnd), 200, 1);
    for (const s of [-1, 1]) { const sh = new THREE.Mesh(new THREE.PlaneGeometry(500, 0.9), lookToon({color: '#ffffff', map: gv})); sh.rotation.x = -Math.PI / 2; sh.position.set(0, 0.015, s * 3.95); add(sh, false);
      const edge = new THREE.Mesh(new THREE.PlaneGeometry(500, 0.14), lookToon({color: '#f2efe4'})); edge.rotation.x = -Math.PI / 2; edge.position.set(0, 0.03, s * 3.2); add(edge, false); }
    const dash = scatter(new THREE.PlaneGeometry(3, 0.14).rotateX(-Math.PI / 2), lookToon({color: '#f2c23a'}), 60, (i, m, c) => { m.copy(M4(-270 + i * 9, 0.031, 0, 0, 0, 1, 1, 1)); c.set('#ffffff'); }, false);
    dash.receiveShadow = true; out.push(dash);
    // grass: dense near the camera side, tall clumps, flowers
    const blade = bladeGeo(), gm = lookToon({color: '#ffffff', side: THREE.DoubleSide});
    const greens = ['#5f8f2e', '#6fa036', '#7fae3e', '#8fb84a', '#a7bf58', '#55802a', '#b8c46a'];
    // [x0, x1, z0, z1, count, hMin, hMax]: mown verge by the road (short), meadows further out (taller)
    const fields: [number, number, number, number, number, number, number][] = [[-30, 30, 4.4, 11, 150000, 0.06, 0.17], [-70, 70, 11, 30, 50000, 0.18, 0.5], [-30, 30, -6, -4.4, 16000, 0.08, 0.22], [-70, 70, -30, -6, 70000, 0.18, 0.55]];
    for (const [x0, x1, z0, z1, n, h0, h1] of fields)
      out.push(scatter(blade, gm, n, (i, m, c) => { const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0);
        const h = (h0 + rnd() * (h1 - h0)) * (rnd() < 0.05 ? 1.7 : 1); m.copy(M4(x, 0, z, rnd() * 6.28, (rnd() - 0.5) * 0.8, (z > 4 && z < 11 ? 0.35 : 0.6) + rnd() * 0.4, h, 1));
        c.set(greens[Math.floor(rnd() * greens.length)]).multiplyScalar(0.85 + rnd() * 0.3); }));
    // wild flowers + dandelions
    const flw = new THREE.SphereGeometry(0.035, 6, 4);
    out.push(scatter(flw, lookToon({color: '#ffffff'}), 900, (i, m, c) => { const z = rnd() < 0.5 ? 11 + rnd() * 15 : -7 - rnd() * 18;
      m.copy(M4(-50 + rnd() * 100, 0.25 + rnd() * 0.25, z, 0, 0, 1, 1, 1)); c.set(['#f4f1e6', '#f2d23a', '#f4f1e6', '#e8e070'][Math.floor(rnd() * 4)]); }));
    // rocks
    out.push(scatter(new THREE.DodecahedronGeometry(0.25, 0), lookToon({color: '#ffffff'}), 140, (i, m, c) => { const z = (rnd() < 0.5 ? 1 : -1) * (12 + rnd() * 15), s = 0.3 + rnd() * 1.2;
      m.copy(M4(-60 + rnd() * 120, 0.05, z, rnd() * 6, rnd(), s, s * 0.6, s)); c.set(['#8a8478', '#9c958a', '#7a7468'][i % 3]); }, false));
    // fence (far side) z -5.4: posts + 3 wires
    const wood = lookToon({color: '#7a5a3c'});
    out.push(add(scatter(new THREE.CylinderGeometry(0.05, 0.06, 1.35, 6).translate(0, 0.67, 0), wood, 60, (i, m, c) => { m.copy(M4(-75 + i * 2.5 + (rnd() - 0.5) * 0.3, 0, -5.4, rnd(), (rnd() - 0.5) * 0.08, 1, 0.9 + rnd() * 0.2, 1)); c.set('#ffffff').multiplyScalar(0.8 + rnd() * 0.3); }, false)));
    const wireM = lookToon({color: '#3a3a40'});
    for (const h of [0.5, 0.85, 1.18]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 150, 4).rotateZ(Math.PI / 2), wireM); w.position.set(0, h, -5.38); w.layers.set(NOINK); out.push(w); }
    // utility poles z -8.5 every 32 m + sagging wires
    const poleXs: number[] = []; for (let x = -144; x <= 144; x += 32) poleXs.push(x + (rnd() - 0.5) * 2);
    for (const x of poleXs) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 9.5, 8).translate(0, 4.75, 0), wood); p.position.set(x, 0, -8.5); add(p);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 0.14), wood); bar.position.set(x, 8.7, -8.5); add(bar);
      for (const dx of [-1, 0, 1]) { const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.18, 6), lookToon({color: '#5a7a6a'})); ins.position.set(x + dx * 1.05, 8.86, -8.5); add(ins); } }
    for (let i = 0; i + 1 < poleXs.length; i++) for (const dx of [-1, 0, 1]) {
      const a = new THREE.Vector3(poleXs[i] + dx * 1.05, 8.9, -8.5), b = new THREE.Vector3(poleXs[i + 1] + dx * 1.05, 8.9, -8.5);
      const pts = Array.from({length: 13}, (_, k) => { const t = k / 12; return a.clone().lerp(b, t).add(new THREE.Vector3(0, -1.1 * 4 * t * (1 - t), 0)); });
      const w = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.012, 4), wireM); w.layers.set(NOINK); out.push(w); }
    // tree lines (both sides, far) + a few near trees
    const leaf = lookToon({color: '#ffffff'}), trunk = lookToon({color: '#3e2c22'});
    const trees: [number, number, number][] = [];
    for (let i = 0; i < 90; i++) trees.push([-200 + rnd() * 400, -70 - rnd() * 50, 1.4 + rnd() * 1.6]);
    for (let i = 0; i < 50; i++) trees.push([-200 + rnd() * 400, 70 + rnd() * 50, 1.4 + rnd() * 1.6]);
    out.push(add(scatter(new THREE.CylinderGeometry(0.18, 0.26, 1, 6).translate(0, 0.5, 0), trunk, trees.length, (i, m, c) => { const [x, z, s] = trees[i]; m.copy(M4(x, 0, z, 0, 0, s * 0.5, s * 1.3, s * 0.5)); c.set('#ffffff'); }, false)));
    const canopy = new THREE.IcosahedronGeometry(1, 1);
    out.push(add(scatter(canopy, leaf, trees.length * 3, (i, m, c) => { const [x, z, s] = trees[Math.floor(i / 3)], k = i % 3;
      m.copy(M4(x + (rnd() - 0.5) * s * 0.8, s * (1.5 + k * 0.45), z + (rnd() - 0.5) * s * 0.6, rnd() * 6, 0, s * (0.8 - k * 0.15), s * (0.7 - k * 0.1), s * (0.8 - k * 0.15)));
      c.set(['#3f6a2a', '#4f7a32', '#5a8a3a', '#355a26'][Math.floor(rnd() * 4)]); }, false)));
    // hills (hazy layers)
    for (let i = 0; i < 14; i++) { const far = i < 7, r = far ? 60 + rnd() * 50 : 35 + rnd() * 30;
      const h = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12), lookToon({color: far ? '#9fb59a' : '#7f9f62'})); h.scale.set(1.6, far ? 0.22 : 0.18, 1);
      h.position.set(-300 + i % 7 * 100 + rnd() * 40, -r * 0.02, far ? -230 - rnd() * 40 : -120 - rnd() * 30); h.receiveShadow = true; out.push(h); }
    // sky dome
    const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 48, 24), new THREE.MeshBasicMaterial({map: paintSky(tod, R(seed + 3)), side: THREE.BackSide, fog: false, depthWrite: false}));
    sky.position.y = -40; sky.layers.set(NOINK); out.push(sky);
    return out;
  }, [tod, seed]);
  return <>{objs.map((o, i) => <primitive key={i} object={o} dispose={null} />)}</>;
};
