// Story props for "a cidade do centavo": everything the voice names is SHOWN.
// cent coin (spins up), coin landing on the gold car + sparkles, wallet thrown in a bin, tweezers picking a tiny coin,
// the street sweeper's mountain of coins + broom, the glowing 1-real coin with light rays.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {cl, ease, pop} from '../../engine/core/clock';

export const POS = {
  cent: [4.0, 0, 7.85] as [number, number, number],
  car: [11.25, 0, 9.45] as [number, number, number],
  hood: [9.75, 1.13, 9.45] as [number, number, number],
  bin: [-4.25, 0, 7.95] as [number, number, number],
  pinch: [0.9, 0, 6.7] as [number, number, number],
  pile: [0.2, 0, 7.95] as [number, number, number],
  real: [4.05, 0, 7.85] as [number, number, number],
};

const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const T = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function coinFace(kind: 'cent' | 'real') {   // original cartoon coin faces (not a copy of any real coin design)
  const [c, g] = cv(256, 256), real = kind === 'real';
  const outer = real ? '#d9dde2' : '#c77b45', inner = real ? '#e9b949' : '#d98a52', ink = real ? '#7a5a12' : '#6e3a1c';
  g.fillStyle = outer; g.beginPath(); g.arc(128, 128, 127, 0, 7); g.fill();
  for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2; g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118); g.lineTo(128 + Math.cos(a) * 126, 128 + Math.sin(a) * 126); g.stroke(); }
  g.fillStyle = inner; g.beginPath(); g.arc(128, 128, real ? 82 : 108, 0, 7); g.fill();
  const sh = g.createRadialGradient(90, 80, 10, 128, 128, 128); sh.addColorStop(0, 'rgba(255,255,255,.55)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = sh; g.beginPath(); g.arc(128, 128, 127, 0, 7); g.fill();
  g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 110px Arial'; g.fillText('1', 128, real ? 118 : 112);
  g.font = `bold ${real ? 26 : 24}px Arial`; g.fillText(real ? 'REAL' : 'CENTAVO', 128, real ? 178 : 186);
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.32; g.beginPath(); g.arc(128 + Math.cos(a) * (real ? 100 : 96), 128 + Math.sin(a) * (real ? 100 : 96), 5, 0, 7); g.fill(); }
  return T(c);
}
function raysTex() { const [c, g] = cv(512, 512); g.translate(256, 256);
  for (let i = 0; i < 18; i++) { g.rotate(Math.PI * 2 / 18); const gr = g.createLinearGradient(0, 0, 250, 0); gr.addColorStop(0, 'rgba(255,236,160,.9)'); gr.addColorStop(1, 'rgba(255,236,160,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(250, -14 - (i % 3) * 8); g.lineTo(250, 14 + (i % 3) * 8); g.closePath(); g.fill(); }
  const gl = g.createRadialGradient(0, 0, 0, 0, 0, 120); gl.addColorStop(0, 'rgba(255,248,210,1)'); gl.addColorStop(1, 'rgba(255,230,150,0)'); g.fillStyle = gl; g.fillRect(-256, -256, 512, 512); return T(c); }
function starTex() { const [c, g] = cv(128, 128); g.translate(64, 64); g.fillStyle = '#fffbe8';
  g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 9 : 62, a = i * Math.PI / 4; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill();
  const gl = g.createRadialGradient(0, 0, 0, 0, 0, 30); gl.addColorStop(0, 'rgba(255,255,255,1)'); gl.addColorStop(1, 'rgba(255,240,180,0)'); g.fillStyle = gl; g.fillRect(-64, -64, 128, 128); return T(c); }
function leatherTex() { const [c, g] = cv(256, 192); g.fillStyle = '#6b3f26'; g.fillRect(0, 0, 256, 192);
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '255,220,190' : '0,0,0'},${Math.random() * 0.08})`; g.fillRect(Math.random() * 256, Math.random() * 192, 2, 2); }
  g.setLineDash([8, 6]); g.strokeStyle = '#e3c08a'; g.lineWidth = 3; g.strokeRect(12, 12, 232, 168); return T(c); }

type Fx = {cent?: [number, number, number, number]; carCoin?: number; spark?: number; wallet?: [number, number, number, number]; lid?: number;
  pinch?: number; pile?: number; broom?: boolean; real?: number; rays?: number};

/** prop states as a pure function of the real time t (seconds) */
export function propFx(t: number): Fx {
  const fx: Fx = {};
  // centavo: coin pops up from the sidewalk spinning, hangs, then flies off toward the car
  if (t >= 0.7 && t < 1.75) { const u = cl((t - 0.94) / 0.5); fx.cent = [POS.cent[0], 0.02 + 0.5 * pop(u), POS.cent[2], t * 9]; }
  // carro: coin drops onto the hood, the car sparkles
  if (t >= 1.6 && t < 2.9) { fx.carCoin = cl((t - 1.75) / 0.55); fx.spark = cl((t - 2.3) / 0.6); }
  // carteira: wallet thrown in an arc into the bin on "carteira" (4.28)
  if (t >= 2.8 && t < 4.7) { const u = ease(cl((t - 3.6) / 0.5)), a = [-4.95, 1.0, 7.65], b = [POS.bin[0], 0.75, POS.bin[2]];
    fx.wallet = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + 0.35 * Math.sin(Math.PI * u), a[2] + (b[2] - a[2]) * u, u * 9]; fx.lid = cl((t - 4.08) / 0.2); }
  // pinça: tweezers come down (4.65), close (5.02), lift the tiny coin (5.1-5.4)
  if (t >= 4.5 && t < 5.45) fx.pinch = t;
  // gari: the mountain of coins + broom
  if (t >= 5.38 && t < 8.05) { fx.pile = 1; fx.broom = true; }
  // moeda: 1-real coin on the sidewalk, rays bloom on "moeda" (10.22)
  if (t >= 9.4) { fx.real = 1; fx.rays = ease(cl((t - 10.1) / 0.5)); }
  return fx;
}

export const StoryProps: React.FC<{t: number; cam: THREE.Vector3}> = ({t, cam}) => {
  const R = useMemo(() => {
    const centM = [lookToon({color: '#ffffff', map: coinFace('cent')}, 0.6), lookToon({color: '#b86a3a'}, 0.4)];
    const realM = [lookToon({color: '#ffffff', map: coinFace('real')}, 0.7), lookToon({color: '#c9ccd2'}, 0.5)];
    const coinGeo = new THREE.CylinderGeometry(1, 1, 0.12, 48);
    const mkCoin = (m: THREE.Material[]) => { const g = new THREE.Group(); const side = new THREE.Mesh(coinGeo, m[1]); side.castShadow = true; g.add(side);
      for (const s of [1, -1]) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.995, 48), m[0]); f.rotation.x = -s * Math.PI / 2; f.position.y = s * 0.061; if (s < 0) f.scale.x = -1; g.add(f); } return g; };
    const cent = mkCoin(centM), carCoin = mkCoin(centM), real = mkCoin(realM);
    // tiny coin for the tweezers
    const tiny = mkCoin(centM);
    // tweezers: two tapered steel arms joined at the top
    const steel = lookToon({color: '#8f9aa6'}, 1.0), tw = new THREE.Group();
    const arm = new THREE.BoxGeometry(0.018, 0.3, 0.006).translate(0, -0.15, 0);
    const armL = new THREE.Mesh(arm, steel), armR = new THREE.Mesh(arm, steel); tw.add(armL, armR);
    const knuckle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.01), steel); tw.add(knuckle);
    for (const a of [armL, armR]) { const grip = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.07, 0.009).translate(0, -0.1, 0.001), lookToon({color: '#5e6873'})); a.add(grip); }
    // wallet
    const wallet = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.035, 0.17), lookToon({color: '#ffffff', map: leatherTex()})); wallet.castShadow = true;
    // trash bin with lid
    const bin = new THREE.Group(), binM = lookToon({color: '#5e7268'}, 0.3);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.78, 24, 1, true), binM); body.position.y = 0.39; body.castShadow = true; (body.material as any).side = THREE.DoubleSide;
    const bot = new THREE.Mesh(new THREE.CircleGeometry(0.24, 24), binM); bot.rotation.x = -Math.PI / 2; bot.position.y = 0.02;
    for (const y of [0.18, 0.6]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.27 - (0.6 - y) * 0.05, 0.015, 6, 24), lookToon({color: '#4a5a52'})); r.rotation.x = Math.PI / 2; r.position.y = y; bin.add(r); }
    const lid = new THREE.Group(); const lidM = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 24), binM); lidM.position.x = 0.3; lid.add(lidM);
    const hdl = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 12, Math.PI), lookToon({color: '#3a3f3c'})); hdl.position.set(0.3, 0.02, 0); lid.add(hdl);
    lid.position.set(-0.3, 0.8, 0); bin.add(body, bot, lid);
    // pile of coins: instanced cent + real coins heaped in a cone
    const N = 1400, im = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.12, 20), lookToon({color: '#ffffff'}, 0.6), N), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
    let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < N; i++) { const r = Math.sqrt(rnd()) * 0.75, a = rnd() * 6.28, h = Math.max(0, 0.62 * (1 - r / 0.75)) * (0.8 + rnd() * 0.25);
      q.setFromEuler(new THREE.Euler((rnd() - 0.5) * 1.2, rnd() * 6, (rnd() - 0.5) * 1.2)); const sc = 0.045 + rnd() * 0.02;
      m4.compose(new THREE.Vector3(Math.cos(a) * r, h * rnd() ** 0.3, Math.sin(a) * r * 0.8), q, new THREE.Vector3(sc, sc, sc)); im.setMatrixAt(i, m4);
      im.setColorAt(i, col.set(['#e9b949', '#d98a52', '#f2cf6a', '#c77b45', '#dfe3e8'][Math.floor(rnd() * 5)])); }
    im.castShadow = true; im.receiveShadow = true;
    const pile = new THREE.Group(); pile.add(im);
    // a few coins scattered on the sidewalk around the pile
    const sc2 = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.12, 20), lookToon({color: '#ffffff'}, 0.6), 40);
    for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, r = 0.8 + rnd() * 0.7; m4.compose(new THREE.Vector3(Math.cos(a) * r, 0.006, Math.sin(a) * r * 0.7), q.identity(), new THREE.Vector3(0.05, 0.05, 0.05)); sc2.setMatrixAt(i, m4); sc2.setColorAt(i, col.set(i % 3 ? '#e9b949' : '#c77b45')); }
    pile.add(sc2);
    // broom (gari): handle + head + bristles, leaning
    const broom = new THREE.Group(); const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.35, 8), lookToon({color: '#c08a4a'})); handle.position.y = 0.72; broom.add(handle);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 0.07), lookToon({color: '#e2662e'})); head.position.y = 0.09; broom.add(head);
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.07, 0.06), lookToon({color: '#d9b25a'})); br.position.y = 0.035; broom.add(br);
    broom.rotation.z = 0.16;
    // light rays + sparkle sprites (additive, no ink)
    const rays = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({map: raysTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false}));
    const stars = [0, 1, 2, 3, 4].map(() => new THREE.Sprite(new THREE.SpriteMaterial({map: starTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false})));
    for (const o of [rays, ...stars]) o.layers.set(NOINK);
    return {cent, carCoin, real, tiny, tw, armL, armR, wallet, bin, lid, pile, broom, rays, stars};
  }, []);
  const fx = propFx(t);
  const C = 0.1;   // coin radius (m) - cartoon-big so it reads
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  if (fx.cent) { const [x, y, z, r] = fx.cent; R.cent.position.set(x, y + C, z); R.cent.rotation.set(Math.PI / 2, r, 0, 'YXZ'); R.cent.scale.setScalar(C); P(R.cent, 'cent'); }
  if (fx.carCoin !== undefined) { const u = fx.carCoin, [x, y, z] = POS.hood; R.carCoin.position.set(x, y + 0.012 + 1.6 * (1 - u) ** 2, z); R.carCoin.rotation.set(u < 1 ? u * 12 : 0, 0, u < 1 ? 0.5 : 0); R.carCoin.scale.setScalar(C); P(R.carCoin, 'cc');
    if (fx.spark) R.stars.forEach((s, i) => { const a = i * 1.3 + fx.spark! * 2, k = Math.sin(Math.PI * cl(fx.spark! * 1.4 - i * 0.08)); s.position.set(POS.car[0] - 1.6 + i * 0.8, 0.9 + (i % 2) * 0.55 + Math.sin(a) * 0.05, POS.car[2] - 0.95); s.scale.setScalar(0.45 * k + 0.001); s.material.rotation = a; P(s, 'st' + i); }); }
  if (fx.wallet) { const [x, y, z, r] = fx.wallet; if (fx.lid! < 1) { R.wallet.position.set(x, y, z); R.wallet.rotation.set(r * 0.4, r, r * 0.2); P(R.wallet, 'w'); } }
  if (fx.lid !== undefined) { R.bin.position.set(...POS.bin); R.lid.rotation.z = fx.lid < 1 ? 1.1 * (1 - fx.lid) + 0.0 : 0; P(R.bin, 'bin'); }
  if (fx.pinch !== undefined) { const t2 = fx.pinch, down = ease(cl((t2 - 4.6) / 0.35)), close = ease(cl((t2 - 4.98) / 0.1)), lift = ease(cl((t2 - 5.1) / 0.3));
    const [x, , z] = POS.pinch, tipY = 0.012 + 0.5 * (1 - down) + 0.3 * lift;
    R.tw.position.set(x, tipY + 0.3, z); R.tw.rotation.set(0, -0.35, 0);
    const open = 0.1 * (1 - close) + 0.03; R.armL.rotation.z = open; R.armR.rotation.z = -open; P(R.tw, 'tw');
    R.tiny.scale.setScalar(0.022); R.tiny.rotation.set(close > 0.5 ? Math.PI / 2 : 0, -0.35, 0);
    R.tiny.position.set(x - Math.sin(0.18) * 0.55 * 0, close > 0.5 ? tipY + 0.012 : 0.003, z); P(R.tiny, 'tiny'); }
  if (fx.pile) { R.pile.position.set(...POS.pile); P(R.pile, 'pile'); R.broom.position.set(POS.pile[0] + 0.62, 0, POS.pile[2] - 0.45); P(R.broom, 'broom'); }
  if (fx.real) { const [x, , z] = POS.real; R.real.position.set(x, 0.012 + 0.03 * fx.rays!, z); R.real.rotation.set(0.25 * fx.rays!, 0, 0); R.real.scale.setScalar(C * 1.2); P(R.real, 'real');
    if (fx.rays! > 0) { R.rays.position.set(x, 0.09, z - 0.02); R.rays.lookAt(cam); R.rays.rotateZ(t * 0.6); R.rays.scale.setScalar(0.05 + 0.9 * fx.rays!); (R.rays.material as THREE.MeshBasicMaterial).opacity = 0.85 * fx.rays!; P(R.rays, 'rays');
      R.stars.slice(0, 3).forEach((s, i) => { const a = t * 3 + i * 2.1; s.position.set(x + Math.cos(a) * 0.16, 0.1 + 0.08 * Math.sin(a * 1.3), z + Math.sin(a) * 0.1); s.scale.setScalar(0.12 * fx.rays! * (0.6 + 0.4 * Math.sin(t * 9 + i))); s.material.rotation = a; P(s, 'rs' + i); }); } }
  return <>{out}</>;
};
