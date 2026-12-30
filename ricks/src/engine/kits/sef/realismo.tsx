// REALISMO (pedido do dono 25/12): rua brasileira com "degradê de realismo" — perto da câmera/boneco tudo fica mais real
// (árvore com milhares de folhas e casca, grama, calçada de concreto com piso tátil, poste de concreto com fiação),
// longe fica simples (toon), sem ficar feio. Opt-in por vídeo: <Realismo cam={cam} f={f} /> no set (só rua).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {NOINK} from '../../look/ink';
import {lookToon, X} from '../../look/look';
import {pbr, real} from './real/mats';
/** materiais no mesmo sombreamento toon do resto da cidade (só ganham textura/detalhe) */
const SM = (o: any): any => { if (X('vgeo')) { const conc = o.map && T_ && o.map === T_.conc; return conc ? pbr('concrete', {mac: [.15, .3, .5, 0]}) : real(new THREE.MeshStandardMaterial({...o}), [.12, 0, 1, 0]); } const {roughness: _r, metalness: _m, ...r} = o; return lookToon(r); };

type V3 = [number, number, number];
const rnd = (s: number) => { let x = s; return () => { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; }; };
const cvs = (w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!]; };
const tex = (c: HTMLCanvasElement, rep?: [number, number]) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; };

// ---------- texturas pintadas ----------
function leafTex() { const [c, x] = cvs(512, 512), r = rnd(7);
  const G = ['#3f7a2a', '#4f8f32', '#5fa23a', '#6db544', '#7cc24e', '#356a24', '#8acb5a'];
  for (let i = 0; i < 60; i++) { const px = 40 + r() * 432, py = 40 + r() * 432, a = r() * Math.PI * 2, L = 34 + r() * 30;
    x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = G[Math.floor(r() * G.length)];
    x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.5, -L * 0.42, L, 0); x.quadraticCurveTo(L * 0.5, L * 0.42, 0, 0); x.fill();
    x.fillStyle = 'rgba(255,255,220,0.22)'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.5, -L * 0.36, L, 0); x.quadraticCurveTo(L * 0.5, -L * 0.05, 0, 0); x.fill();
    x.strokeStyle = 'rgba(30,60,20,0.55)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(0, 0); x.lineTo(L * 0.95, 0); x.stroke(); x.restore(); }
  return tex(c); }
function barkTex() { const [c, x] = cvs(128, 512), r = rnd(11); x.fillStyle = '#5a4030'; x.fillRect(0, 0, 128, 512);
  for (let i = 0; i < 220; i++) { const px = r() * 128, w = 2 + r() * 6; x.fillStyle = r() > 0.5 ? 'rgba(40,26,18,0.55)' : 'rgba(140,110,80,0.35)'; x.fillRect(px, r() * 512, w, 20 + r() * 120); }
  return tex(c, [2, 3]); }
function grassTex() { const [c, x] = cvs(256, 256), r = rnd(5);
  for (let i = 0; i < 90; i++) { const px = 10 + r() * 236, h = 90 + r() * 160, b = (r() - 0.5) * 60; x.strokeStyle = ['#4f8f32', '#6db544', '#3f7a2a', '#8acb5a', '#a8c060'][Math.floor(r() * 5)]; x.lineWidth = 3 + r() * 3;
    x.beginPath(); x.moveTo(px, 256); x.quadraticCurveTo(px + b * 0.3, 256 - h * 0.6, px + b, 256 - h); x.stroke(); }
  return tex(c); }
function soilTex() { const [c, x] = cvs(256, 256), r = rnd(3); x.fillStyle = '#4a3324'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { x.fillStyle = ['#3a2618', '#5e4330', '#6e5440', '#2e1e12'][Math.floor(r() * 4)]; const s = 1 + r() * 4; x.fillRect(r() * 256, r() * 256, s, s); }
  for (let i = 0; i < 18; i++) { x.fillStyle = ['#7a6a4a', '#a89070', '#6a8a3a'][Math.floor(r() * 3)]; x.beginPath(); x.ellipse(r() * 256, r() * 256, 4 + r() * 6, 3 + r() * 4, r() * 3, 0, 7); x.fill(); }
  return tex(c); }
/** calçada brasileira: placas de concreto 0,5 m com manchas, rachaduras e juntas */
function calcadaTex() { const [c, x] = cvs(1024, 1024), r = rnd(19); x.fillStyle = '#b9b4aa'; x.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const v = 0.9 + r() * 0.16; x.fillStyle = `rgb(${185 * v | 0},${180 * v | 0},${170 * v | 0})`; x.fillRect(i * 128 + 2, j * 128 + 2, 124, 124); }
  for (let i = 0; i < 4000; i++) { x.fillStyle = r() > 0.5 ? 'rgba(90,85,78,0.18)' : 'rgba(255,255,250,0.14)'; const s = 1 + r() * 3; x.fillRect(r() * 1024, r() * 1024, s, s); }
  for (let i = 0; i < 14; i++) { const g = x.createRadialGradient(0, 0, 2, 0, 0, 60); g.addColorStop(0, 'rgba(70,64,56,0.22)'); g.addColorStop(1, 'rgba(70,64,56,0)'); x.save(); x.translate(r() * 1024, r() * 1024); x.fillStyle = g; x.fillRect(-60, -60, 120, 120); x.restore(); }
  x.strokeStyle = 'rgba(60,56,50,0.55)'; x.lineWidth = 4; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, 1024); x.stroke(); x.beginPath(); x.moveTo(0, i * 128); x.lineTo(1024, i * 128); x.stroke(); }
  x.lineWidth = 1.5; x.strokeStyle = 'rgba(50,46,40,0.5)'; for (let i = 0; i < 6; i++) { let px = r() * 1024, py = r() * 1024; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (r() - 0.5) * 50; py += (r() - 0.5) * 50; x.lineTo(px, py); } x.stroke(); }
  return tex(c); }
function tatilTex() { const [c, x] = cvs(128, 128); x.fillStyle = '#e8b820'; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const g = x.createRadialGradient(16 + i * 32, 16 + j * 32, 1, 16 + i * 32, 16 + j * 32, 10); g.addColorStop(0, '#fff07a'); g.addColorStop(1, '#c89a10'); x.fillStyle = g; x.beginPath(); x.arc(16 + i * 32, 16 + j * 32, 10, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(80,60,10,0.6)'; x.lineWidth = 3; x.strokeRect(0, 0, 128, 128); return tex(c); }
function concretoTex() { const [c, x] = cvs(128, 512), r = rnd(23); x.fillStyle = '#a9a59c'; x.fillRect(0, 0, 128, 512);
  for (let i = 0; i < 1500; i++) { x.fillStyle = r() > 0.5 ? 'rgba(80,76,70,0.22)' : 'rgba(240,238,230,0.2)'; x.fillRect(r() * 128, r() * 512, 2, 2); }
  for (let i = 0; i < 10; i++) { x.fillStyle = 'rgba(70,64,56,0.18)'; x.fillRect(r() * 128, 360 + r() * 150, 6 + r() * 20, 40 + r() * 100); }
  return tex(c); }

let T_: ReturnType<typeof mkTex> | null = null;
const mkTex = () => ({leaf: leafTex(), bark: barkTex(), grass: grassTex(), soil: soilTex(), calc: calcadaTex(), tatil: tatilTex(), conc: concretoTex()});
const TX = () => (T_ ??= mkTex());

// ---------- árvore com 3 níveis (perto = real, meio = folhas grandes, longe = toon) ----------
type Tree = {g: THREE.Group; lod: THREE.Object3D[]; p: V3; canopy: THREE.Group};
function tree(p: V3, seed: number, sc = 1): Tree {
  const t = TX(), r = rnd(seed), g = new THREE.Group(); g.position.set(...p); g.scale.setScalar(sc); g.rotation.y = r() * 6;
  const barkM = SM({map: t.bark, roughness: 0.95, color: '#d8c8b8'});
  // canteiro quadrado com terra + meio-fio de concreto
  const soil = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), SM({map: t.soil, roughness: 1})); soil.rotation.x = -Math.PI / 2; soil.position.y = 0.012; soil.receiveShadow = true; g.add(soil);
  const curbM = SM({map: t.conc, roughness: 0.9, color: '#d8d4cc'});
  for (const [x, z, w, d] of [[0, 0.6, 1.3, 0.1], [0, -0.6, 1.3, 0.1], [0.6, 0, 0.1, 1.1], [-0.6, 0, 0.1, 1.1]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.09, d), curbM); b.position.set(x, 0.045, z); b.castShadow = b.receiveShadow = true; g.add(b); }
  // tronco + galhos
  const H = 1.95 + r() * 0.35, trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, H, 10, 4), barkM); trunk.position.y = H / 2; trunk.rotation.z = (r() - 0.5) * 0.08; trunk.castShadow = true; g.add(trunk);
  const canopy = new THREE.Group(); canopy.position.y = H; g.add(canopy);
  const centers: [number, number, number, number][] = [];
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + r(), L = 0.9 + r() * 0.6, el = 0.5 + r() * 0.5;
    const dir = new THREE.Vector3(Math.cos(a) * L, Math.sin(el) * L + 0.4, Math.sin(a) * L), len = dir.length();
    const br = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.08, len, 6), barkM); br.position.copy(dir).multiplyScalar(0.5);
    br.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); br.castShadow = true; canopy.add(br);
    centers.push([Math.cos(a) * L * 0.8, 0.6 + Math.sin(el) * L * 0.8, Math.sin(a) * L * 0.8, 0.75 + r() * 0.35]); }
  centers.push([0, 1.5, 0, 1.0], [0.2, 2.0, -0.2, 0.8]);
  const inner = lookToon({color: '#2f5a22'}), innerG = new THREE.SphereGeometry(1, 12, 9);
  // LONGE: só massas toon
  const low = new THREE.Group(); const lowM = lookToon({color: '#4f8f32'});
  centers.forEach(([x, y, z, s]) => { const m = new THREE.Mesh(innerG, lowM); m.position.set(x, y, z); m.scale.setScalar(s * 1.05); m.castShadow = true; low.add(m); });
  // MEIO e PERTO: massa interna escura + cartões de folhas (instanciados)
  const cards = (n: number, size: number, seedK: number) => { const grp = new THREE.Group(), rr = rnd(seed * 7 + seedK);
    centers.forEach(([x, y, z, s]) => { const m = new THREE.Mesh(innerG, inner); m.position.set(x, y, z); m.scale.setScalar(s * 0.78); grp.add(m); });
    const mat = SM({map: t.leaf, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75});
    const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(size, size), mat, n), o = new THREE.Object3D(), col = new THREE.Color();
    for (let i = 0; i < n; i++) { const [x, y, z, s] = centers[i % centers.length], u = rr() * 2 - 1, th = rr() * Math.PI * 2, rad = s * Math.cbrt(0.35 + 0.65 * rr());
      const sx = Math.sqrt(1 - u * u) * Math.cos(th), sz = Math.sqrt(1 - u * u) * Math.sin(th);
      o.position.set(x + sx * rad, y + u * rad * 0.8, z + sz * rad); o.rotation.set(rr() * 6, rr() * 6, rr() * 6); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
      const top = 0.5 + 0.5 * u; col.setRGB(0.72 + 0.4 * top + rr() * 0.12, 0.8 + 0.3 * top + rr() * 0.1, 0.6 + 0.25 * top); im.setColorAt(i, col); }
    im.castShadow = true; im.receiveShadow = true; im.customDepthMaterial = new THREE.MeshDepthMaterial({map: t.leaf, alphaTest: 0.45, depthPacking: THREE.RGBADepthPacking}); im.layers.set(NOINK); grp.add(im); return grp; };
  const mid = cards(260, 0.75, 1), high = cards(1100, 0.42, 2);
  canopy.add(low, mid, high);
  // grama no canteiro (só perto)
  const grassM = SM({map: t.grass, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.9}), gg = new THREE.PlaneGeometry(0.32, 0.24); gg.translate(0, 0.12, 0);
  const grass = new THREE.InstancedMesh(gg, grassM, 26), o = new THREE.Object3D();
  for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = 0.15 + r() * 0.35; o.position.set(Math.cos(a) * d, 0.01, Math.sin(a) * d); o.rotation.set(0, r() * 3.14, 0); o.scale.setScalar(0.7 + r() * 0.7); o.updateMatrix(); grass.setMatrixAt(i, o.matrix); }
  grass.layers.set(NOINK); g.add(grass);
  // folhas caídas na calçada em volta do canteiro
  const fl = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.16, 0.16), SM({map: t.leaf, alphaTest: 0.45, side: THREE.DoubleSide, color: '#d8c890'}), 40);
  for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = 0.7 + r() * 1.6; o.position.set(Math.cos(a) * d, 0.012, Math.sin(a) * d); o.rotation.set(-Math.PI / 2, 0, r() * 6.28); o.scale.setScalar(0.6 + r() * 0.8); o.updateMatrix(); fl.setMatrixAt(i, o.matrix); }
  fl.layers.set(NOINK); fl.receiveShadow = true; g.add(fl);
  return {g, lod: [high, mid, low, grass], p, canopy};
}

// ---------- poste de concreto brasileiro + fiação ----------
type Pole = {g: THREE.Group; top: THREE.Vector3[]; tel: THREE.Vector3[]; lamp: THREE.Vector3; bulb: THREE.Mesh};
export function poste(p: V3, side: 1 | -1, seed: number, trafo: boolean, placa?: string): Pole {
  const t = TX(), r = rnd(seed), g = new THREE.Group(); g.position.set(...p);
  const M = SM({map: t.conc, roughness: 0.9, color: '#e4e0d8'});
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.15, 9.4, 4), M); sh.rotation.y = Math.PI / 4; sh.position.y = 4.7; sh.castShadow = sh.receiveShadow = true; g.add(sh);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.1, 1.9), M); arm.position.set(0, 8.9, 0); arm.castShadow = true; g.add(arm);
  const insM = SM({color: '#cfe6dc', roughness: 0.4}), top: THREE.Vector3[] = [];
  for (const z of [-0.85, 0, 0.85]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.14, 8), insM); s.position.set(0, 9.02, z); g.add(s); top.push(new THREE.Vector3(p[0], p[1] + 9.1, p[2] + z)); }
  // braço da luz da rua (para o lado da rua)
  const lm = SM({color: '#6a6e74', roughness: 0.6, metalness: 0.3});
  const la = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 6), lm); la.position.set(0, 7.75, side * 0.75); la.rotation.x = side * 1.25; g.add(la);
  const lh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.5), lm); lh.position.set(0, 8.0, side * 1.5); g.add(lh);
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.42), new THREE.MeshBasicMaterial({color: '#3a3a3a', toneMapped: false})); bulb.position.set(0, 7.94, side * 1.5); bulb.layers.set(NOINK); g.add(bulb);
  const lamp = new THREE.Vector3(p[0], p[1] + 7.9, p[2] + side * 1.5);
  // cabos de telefone/internet (com rolo de sobra, bem brasileiro)
  const cabM = SM({color: '#1c1c1e', roughness: 0.6});
  const tel = [new THREE.Vector3(p[0], p[1] + 5.0, p[2] + side * 0.12), new THREE.Vector3(p[0], p[1] + 4.8, p[2] + side * 0.14), new THREE.Vector3(p[0], p[1] + 4.55, p[2] + side * 0.16)];
  const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 0.34), cabM); clamp.position.set(0, 4.85, 0); g.add(clamp);
  if (r() > 0.35) { const coil = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 6, 24), cabM); coil.position.set(0.05, 4.2, side * 0.18); coil.rotation.y = Math.PI / 2; g.add(coil); const c2 = coil.clone(); c2.scale.setScalar(0.8); c2.position.y = 4.15; g.add(c2); }
  const cx = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.32, 0.14), SM({color: '#e8e4da', roughness: 0.6})); cx.position.set(0, 3.6, side * 0.17); g.add(cx);
  if (trafo) { const tm = SM({color: '#8a9096', roughness: 0.5, metalness: 0.4}); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.9, 16), tm); tr.position.set(0, 7.2, -side * 0.42); tr.castShadow = true; g.add(tr);
    for (const z of [-0.15, 0, 0.15]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.18, 6), insM); b.position.set(z, 7.75, -side * 0.42); g.add(b); } }
  if (placa) { const [c, x] = cvs(512, 128); x.fillStyle = '#1f4aa8'; x.fillRect(0, 0, 512, 128); x.strokeStyle = '#fff'; x.lineWidth = 8; x.strokeRect(8, 8, 496, 112); x.fillStyle = '#fff'; x.font = '900 54px sans-serif'; x.textAlign = 'center'; x.fillText(placa, 256, 82);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.24), SM({map: tex(c), side: THREE.DoubleSide, roughness: 0.5})); pl.position.set(0, 2.75, 0.16 * side); pl.rotation.y = side > 0 ? 0 : Math.PI; g.add(pl);
    const pl2 = pl.clone(); pl2.position.z = -0.16 * side; pl2.rotation.y += Math.PI; g.add(pl2); }
  return {g, top, tel, lamp, bulb};
}
export function fio(a: THREE.Vector3, b: THREE.Vector3, sag: number, rad: number, mat: THREE.Material) { const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(new THREE.Vector3().lerpVectors(a, b, u).add(new THREE.Vector3(0, -sag * 4 * u * (1 - u), 0))); }
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, rad, 5, false), mat); m.layers.set(NOINK); m.castShadow = true; return m; }

// ---------- orelhão ----------
export function orelhao(p: V3) { const g = new THREE.Group(); g.position.set(...p); const M = SM({color: '#f08a1c', roughness: 0.45, side: THREE.DoubleSide});
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 8), SM({color: '#7a7e84', metalness: 0.4, roughness: 0.5})); post.position.y = 1.1; g.add(post);
  const sh = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), M); sh.position.set(0, 2.15, 0.2); sh.scale.set(1, 1.15, 0.95); sh.castShadow = true; g.add(sh);
  const ph = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 0.14), SM({color: '#e8e2d0', roughness: 0.5})); ph.position.set(0, 1.55, 0.12); g.add(ph); return g; }

// ---------- a rua de Sefossópolis ----------
const TREES_N = [-20.5, -13.4, -3.4, 6.6, 15.2, 21.5], TREES_F = [-30, -21.5, -14, -5, 4.5, 12.5, 20.5, 29];
const POLES_N = [-24, -16.8, -9.6, 3.0, 10.4, 19.6], POLES_F = [-33.5, -25.5, -17.5, -9.5, -1.5, 8.5, 17.5, 25.5];
let SCN: ReturnType<typeof build> | null = null;
export type RuaBack = {trees: [number, number][]; poles: [number, number][]};
function build(B: RuaBack) { const t = TX(), root = new THREE.Group(), trees: Tree[] = [];
  // calçada nova (perto) com piso tátil amarelo
  const calc = SM({map: t.calc, roughness: 0.92}); t.calc.wrapS = t.calc.wrapT = THREE.RepeatWrapping; t.calc.repeat.set(30, 1.95);
  const cp = new THREE.Mesh(new THREE.PlaneGeometry(120, 3.9), calc); cp.rotation.x = -Math.PI / 2; cp.position.set(0, 0.004, 6.2); cp.receiveShadow = true; root.add(cp);
  const cf = cp.clone(); cf.position.z = 20.1; root.add(cf);
  t.tatil.wrapS = t.tatil.wrapT = THREE.RepeatWrapping; t.tatil.repeat.set(300, 1); const tt = new THREE.Mesh(new THREE.PlaneGeometry(120, 0.4), SM({map: t.tatil, roughness: 0.7})); tt.rotation.x = -Math.PI / 2; tt.position.set(0, 0.007, 7.55); tt.receiveShadow = true; root.add(tt);
  TREES_N.forEach((x, i) => { const tr = tree([x, 0, 7.15], 100 + i, 1.0 + (i % 3) * 0.08); trees.push(tr); root.add(tr.g); });
  B.trees.forEach(([x, z], i) => { const tr = tree([x, 0, z], 500 + i, 0.92 + (i % 2) * 0.08); trees.push(tr); root.add(tr.g); });
  TREES_F.forEach((x, i) => { const tr = tree([x, 0, 19.0], 200 + i, 1.05 + (i % 2) * 0.1); trees.push(tr); root.add(tr.g); });
  const pn = POLES_N.map((x, i) => poste([x, 0, 8.05], 1, 300 + i, i % 2 === 0, i === 3 ? 'R. DO CARIMBO' : undefined)), pf = POLES_F.map((x, i) => poste([x, 0, 18.4], -1, 400 + i, i % 3 === 1, i === 4 ? 'AV. AMÂNCIO' : undefined));
  const pb = B.poles.map(([x, z], i) => poste([x, 0, z], 1, 600 + i, i % 2 === 1, i === 3 ? 'R. DO CARIMBO' : undefined));
  [...pn, ...pf, ...pb].forEach((p) => root.add(p.g));
  const wM = SM({color: '#202022', roughness: 0.5}), tM = SM({color: '#121214', roughness: 0.7});
  for (const row of [pn, pf, pb]) for (let i = 0; i + 1 < row.length; i++) { const a = row[i], b = row[i + 1];
    a.top.forEach((v, k) => root.add(fio(v, b.top[k], 0.32 + k * 0.03, 0.011, wM)));
    a.tel.forEach((v, k) => root.add(fio(v, b.tel[k], 0.55 + k * 0.12, 0.022 + k * 0.006, tM))); }
  root.add(orelhao([5.3, 0, 7.05]));
  root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.frustumCulled = false; });
  // LUZ DE NOITE: 3 refletores (os postes mais perto da câmera acendem), brilho na lâmpada, lua no céu
  const poles = [...pn, ...pf, ...pb], spots = [0, 1, 2].map((i) => { const L = new THREE.SpotLight('#ffc27a', 0, 15, 0.78, 0.65, 1.3); L.castShadow = i === 0; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.0004; root.add(L, L.target); return L; });
  const [gc, gx] = cvs(128, 128); { const gr = gx.createRadialGradient(64, 64, 2, 64, 64, 64); gr.addColorStop(0, 'rgba(255,230,180,1)'); gr.addColorStop(0.25, 'rgba(255,190,110,0.55)'); gr.addColorStop(1, 'rgba(255,170,80,0)'); gx.fillStyle = gr; gx.fillRect(0, 0, 128, 128); }
  const glowT = tex(gc), glows = poles.map(() => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false})); sp.layers.set(NOINK); sp.scale.setScalar(1.6); root.add(sp); return sp; });
  const [mc, mx] = cvs(256, 256); { const gr = mx.createRadialGradient(128, 128, 40, 128, 128, 128); gr.addColorStop(0, 'rgba(240,244,255,1)'); gr.addColorStop(0.42, 'rgba(225,232,255,1)'); gr.addColorStop(0.47, 'rgba(170,190,255,0.35)'); gr.addColorStop(1, 'rgba(120,150,255,0)'); mx.fillStyle = gr; mx.fillRect(0, 0, 256, 256);
    mx.fillStyle = 'rgba(180,186,210,0.55)'; for (const [x, y, r] of [[105, 110, 12], [150, 140, 9], [120, 155, 7], [140, 100, 6]]) { mx.beginPath(); mx.arc(x, y, r, 0, 7); mx.fill(); } }
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({map: tex(mc), transparent: true, depthWrite: false, fog: false, toneMapped: false})); moon.layers.set(NOINK); root.add(moon);
  return {root, trees, poles, spots, glows, moon}; }

export const Realismo: React.FC<{cam: THREE.Vector3; f: number; back?: RuaBack; night?: number; moonDir?: [number, number, number]; focus?: [number, number, number]}> = ({cam, f, back = {trees: [], poles: []}, night = 0, moonDir = [-6, 9, 5], focus}) => {
  const S = useMemo(() => (SCN ??= build(back)), []), t = f / 30;
  // nada tapando a cena: some a árvore grudada na lente ou entre a câmera e o foco do plano
  const blocks = (x: number, z: number, r: number) => { if (Math.hypot(cam.x - x, cam.z - z) < 2.6) return true; if (!focus) return false;
    const fx = focus[0] - cam.x, fz = focus[2] - cam.z, L = Math.hypot(fx, fz), u = ((x - cam.x) * fx + (z - cam.z) * fz) / (L * L); if (u <= 0 || u > 1 - 0.8 / L) return false;
    return Math.hypot(cam.x + fx * u - x, cam.z + fz * u - z) < r; };
  for (const tr of S.trees) { tr.g.visible = !blocks(tr.p[0], tr.p[2], 1.4);
    const d = Math.hypot(cam.x - tr.p[0], cam.y - 3, cam.z - tr.p[2]), lv = d < 11 ? 0 : d < 24 ? 1 : 2;
    tr.lod[0].visible = lv === 0; tr.lod[1].visible = lv === 1; tr.lod[2].visible = lv === 2; tr.lod[3].visible = d < 16;
    tr.canopy.rotation.z = 0.012 * Math.sin(t * 1.3 + tr.p[0]); tr.canopy.rotation.x = 0.01 * Math.sin(t * 1.1 + tr.p[0] * 0.7); }
  S.poles.forEach((p) => { p.g.visible = !blocks(p.g.position.x, p.g.position.z, 0.5); });
  // postes acendem à noite: os 3 mais perto da câmera viram refletores de verdade, todos ganham o brilho na lâmpada
  const near = S.poles.map((p, i) => [i, p.lamp.distanceTo(cam)] as [number, number]).sort((a, b) => a[1] - b[1]);
  S.spots.forEach((L, j) => { const p = S.poles[near[j][0]]; L.position.copy(p.lamp); L.target.position.set(p.lamp.x, 0, p.lamp.z); L.intensity = night > 0.05 ? 170 * night : 0; L.distance = 18; L.visible = night > 0.05; });
  S.poles.forEach((p, i) => { (p.bulb.material as THREE.MeshBasicMaterial).color.set(night > 0.05 ? '#fff2c8' : '#3a3a3a'); const gs = S.glows[i]; gs.position.copy(p.lamp).add(new THREE.Vector3(0, -0.08, 0)); gs.visible = night > 0.05; (gs.material as THREE.SpriteMaterial).opacity = night * (0.85 + 0.15 * Math.sin(t * 9 + i)); });
  const md = new THREE.Vector3(...moonDir).normalize(); S.moon.position.copy(cam).addScaledVector(md, 150); S.moon.scale.setScalar(16); S.moon.visible = night > 0.05; (S.moon.material as THREE.SpriteMaterial).opacity = Math.min(1, night * 1.4);
  return <primitive object={S.root} />;
};
