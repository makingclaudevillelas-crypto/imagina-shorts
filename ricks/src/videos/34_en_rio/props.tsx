// Story props "Words float down this river" (EN): the flowing water, floating word rafts (whatever is said near the river falls in as
// letters and drifts toward +x), gossip in the fisherman's net, the mailman's empty bag, the love note stuck on the rock, the letters
// jamming the bridge, the ship-size love letter, Bea's YES drifting to the sea, the fisherman's net with the YES + a ring.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {cv, T, sm, clamp01} from '../../engine/kits/props/common';
import {waterTex, WATER_Y, BRIDGE_X, ROCK, SEA_X} from '../../engine/kits/rio/rio';
import {stage, NATE, BEA, FISH} from './stage';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const wc: Record<string, THREE.Texture> = {};
function wordTex(s: string, col: string) { const k = s + col; if (wc[k]) return wc[k]; const [c, g] = cv(1024, 192); g.clearRect(0, 0, 1024, 192);
  g.font = '900 140px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 22; g.strokeStyle = '#ffffff'; g.strokeText(s, 512, 100); g.fillStyle = col; g.fillText(s, 512, 100); return (wc[k] = T(c)); }
const raft = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.19), new THREE.MeshBasicMaterial({transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false})); m.layers.set(NOINK); m.renderOrder = 5; return m; };
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const wt = waterTex(77); wt.repeat.set(40, 1.4);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(400, 6.4), lookToon({color: '#ffffff', map: wt, transparent: true, opacity: 0.92} as any)); water.rotation.x = -Math.PI / 2;
    const rafts = Array.from({length: 14}, raft);
    const net = new THREE.Group(); { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.2, 6), lookToon({color: '#5a3a22'})); pole.rotation.z = 1.0; pole.position.set(-0.9, 0.4, 0); net.add(pole);
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 8, 0, 6.29, Math.PI / 2, Math.PI / 2), new THREE.MeshBasicMaterial({color: '#e8dcc0', wireframe: true})); net.add(mesh); }
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.15), lookToon({color: '#7a5a3a'}));
    const ring = new THREE.Group(); { const r = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 8, 20), lookToon({color: '#f2c23a'}, 1)); ring.add(r); const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.04), lookToon({color: '#bfe8ff'}, 1)); gem.position.y = 0.1; ring.add(gem); }
    return {water, wt, rafts, net, bag, ring};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f), who = (n: string) => st.people.find((p) => p.who === n);
  R.wt.offset.x = -t * 0.12; R.water.position.set(60, WATER_Y, 0); P(R.water, 'water');
  let n = 0; const word = (s: string, col: string, p: THREE.Vector3, w: number, tilt = 0.55, flat = true) => { if (n >= R.rafts.length || w <= 0.01) return; const m = R.rafts[n++], mm = m.material as THREE.MeshBasicMaterial, tx = wordTex(s, col);
    if (mm.map !== tx) { mm.map = tx; mm.needsUpdate = true; } m.position.copy(p); if (flat) { m.rotation.set(-Math.PI / 2 + tilt, 0, 0); } else m.lookAt(cam); m.rotateZ(Math.sin(t * 2 + n) * 0.04); m.scale.set(w, w, 1); P(m, 'w' + n); };
  const fall = (s: string, col: string, from: THREE.Vector3, t0: number, w: number, speed = 0.9, z = 1.2) => { const d = t - t0; if (d < 0) return; const land = 0.5;
    if (d < land) { const k = d / land; word(s, col, from.clone().lerp(V(from.x + 0.3, WATER_Y + 0.03, z), k).add(V(0, Math.sin(Math.PI * k) * 0.3, 0)), w * (0.5 + 0.5 * k), 0.55 * k, true); }
    else word(s, col, V(from.x + 0.3 + (d - land) * speed, WATER_Y + 0.03 + Math.sin(t * 3) * 0.01, z + Math.sin(d) * 0.2), w); };
  if (st.loc === 'rio') {
    if (sh === 'hook') { fall('HELLO', '#3a8ad0', V(-3, 1.4, 3.6), 0.8, 1.6, 0.5, 2.0); fall('NICE DAY', '#d0302a', V(-3, 1.4, 3.6), 2.0, 1.8, 0.5, 2.2); fall('LETTERS?!', '#3fa05a', V(-3, 1.4, 3.6), 4.6, 1.8, 0.5, 2.2); }
    if (sh === 'segredo') { fall('MY SECRET IS...', '#7a3aa0', V(-3.2, 1.4, 3.6), 6.6, 1.8); fall('SHHH!', '#d0302a', V(-3.2, 1.4, 3.6), 7.6, 0.9, 0.7, 2.0); }
    if (sh === 'pescador') { const c = who('rancher'); if (c) { const q = charPts(c, f, cam); R.net.position.set(q.hips.x + 0.6, WATER_Y + 0.3, 2.2); P(R.net, 'net');
        word('DID YOU HEAR?', '#d0302a', V(q.hips.x + 0.6, WATER_Y + 0.55, 2.3), 1.4, 0, false); word('SHE SAID WHAT?!', '#7a3aa0', V(q.hips.x + 0.2, WATER_Y + 0.25, 1.3), 1.6); }
      const m = who('cop'); if (m) { const q = charPts(m, f, cam); R.bag.position.copy(q.hips).add(V(0.3, -0.1, 0.2)); P(R.bag, 'bag'); word('LOVE YOU MOM', '#3a8ad0', V(13 + (t - 11.8) * 0.8, WATER_Y + 0.03, 1.0), 1.4); } }
    if (sh === 'sussurro') { const d = t - 22.3; if (d > 0) { const p = d < 0.5 ? V(-3.6, 0.6, 3.3).lerp(V(ROCK[0] - 0.9, WATER_Y + 0.05, ROCK[2] + 0.9), d / 0.5) : V(ROCK[0] - 0.7, WATER_Y + 0.05, ROCK[2] + 0.75); word('bea, i love you', '#e86a9a', p, 0.7, 0.55); } }
    if (sh === 'alto') { word('bea, i love you', '#e86a9a', V(ROCK[0] - 0.7, WATER_Y + 0.05, ROCK[2] + 0.75), 0.7);
      const d = t - 26.1; if (d > 0) [0, 1, 2].forEach((i) => { const x = Math.min(BRIDGE_X - 1.2 - i * 0.3, -3.5 + (d - i * 0.25) * 6); word('BEA, I LOVE YOU', '#e0306a', V(x, WATER_Y + 0.05 + i * 0.12, -1.6 + i * 1.6), 2.4, 0.55 + i * 0.2); }); }
    if (sh === 'grito') { const d = t - 30.0; if (d > 0) { const x = -6 + d * 2.6; word('BEA, I LOVE YOU!!!', '#e0306a', V(x, WATER_Y + 0.5, 0), 7.5, 0.9); word('♥', '#d0302a', V(x + 4.2, WATER_Y + 1.6, 0.2), 2.0, 0, false); } }
    if (sh === 'sim' && t > 37.3) fall('YES!', '#3fa05a', V(BEA[0], 1.5, BEA[2] - 0.2), 37.4, 1.6, 1.0, 1.0);
    if (sh === 'yousee') word('YES!', '#3fa05a', V(BEA[0] + 0.3 + (t - 37.9) * 1.6, WATER_Y + 0.03, 1.0 + Math.sin(t) * 0.2), 1.6);
  } else {
    // the sea: the YES arrives in the fisherman's net, with a ring
    const c = who('man'); if (c) { const q = charPts(c, f, cam); R.net.position.set(q.hips.x + 0.7, 0.0, q.hips.z - 1.0); P(R.net, 'net');
      const k = sh === 'yousee' ? clamp01((t - 44.6) / 0.6) : 1; word('YES!', '#3fa05a', V(q.hips.x + 0.7, 0.25 + k * 0.1, q.hips.z - 1.0), 1.2, 0, false);
      if (sh !== 'yousee' && t > 46.9) { R.ring.position.copy(q.chin).add(V(0.35, -0.1, 0.25)); R.ring.rotation.set(0, t * 2, 0); R.ring.scale.setScalar(1.6 * sm((t - 46.9) / 0.3)); P(R.ring, 'ring'); } }
  }
  return <>{out}</>;
};
