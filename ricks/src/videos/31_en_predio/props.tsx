// Story props "Every floor makes you one year older" (EN): the painted floor number (changes as he climbs), the +1/-1 YEAR wall signs,
// the pizza guy's cane + pizza box, birthday candles on every step + banner, the candy bag, the dentures, the YOU SEE glow,
// the baby's high chair, baby-food jar and spoon.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {rays, stars, cv, T, sm, clamp01} from '../../engine/kits/props/common';
import {STEP} from '../../engine/kits/escada/escada';
import {stage} from './stage';

const w = (shot: string, word: string, n = 1) => wordT(shot, word, n);
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const numCache: Record<string, THREE.Texture> = {};
function numTex(s: string) { if (numCache[s]) return numCache[s]; const [c, g] = cv(512, 384); g.clearRect(0, 0, 512, 384);
  g.fillStyle = s.startsWith('P') ? '#e8c020' : '#d0302a'; g.font = `900 ${s.length > 2 ? 210 : 300}px "Archivo Black", Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.strokeStyle = '#ffffff'; g.strokeText(s, 256, 200); g.fillText(s, 256, 200); return (numCache[s] = T(c)); }
function signTex(top: string, col: string) { const [c, g] = cv(512, 160); g.fillStyle = col; g.beginPath(); g.roundRect(6, 6, 500, 148, 24); g.fill(); g.fillStyle = '#ffffff'; g.font = '900 84px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText(top, 256, 110); return T(c); }
function bannerTex() { const [c, g] = cv(1024, 192); const cols = ['#d0302a', '#f2b234', '#3a8ad0', '#3fa05a', '#e86a9a']; for (let i = 0; i < 16; i++) { g.fillStyle = cols[i % 5]; g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 64, 0); g.lineTo(i * 64 + 32, 70); g.fill(); }
  g.fillStyle = '#d0302a'; g.font = '900 86px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText('HAPPY BIRTHDAY!', 512, 170); return T(c); }
function bagTex() { const [c, g] = cv(256, 256); g.fillStyle = '#f6efe0'; g.fillRect(0, 0, 256, 256); const cols = ['#d0302a', '#f2b234', '#3a8ad0', '#3fa05a', '#e86a9a'];
  for (let i = 0; i < 40; i++) { g.fillStyle = cols[i % 5]; g.beginPath(); g.arc((i * 53) % 256, (i * 97) % 256, 14, 0, 7); g.fill(); } g.fillStyle = '#d0302a'; g.font = '900 60px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText('CANDY', 128, 150); return T(c); }
function jarTex() { const [c, g] = cv(128, 128); g.fillStyle = '#f2d080'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#ffffff'; g.fillRect(10, 40, 108, 48); g.fillStyle = '#3a8ad0'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.fillText('BABY', 64, 72); return T(c); }
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const num = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), new THREE.MeshBasicMaterial({map: numTex('9'), transparent: true, toneMapped: false})); num.layers.set(NOINK);
    const up = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.34), lookToon({color: '#ffffff', map: signTex('▲ +1 YEAR', '#3fa05a'), transparent: true} as any));
    const dn = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.34), lookToon({color: '#ffffff', map: signTex('▼ −1 YEAR', '#d0302a'), transparent: true} as any));
    const cane = new THREE.Group(); { const m = lookToon({color: '#5a3a22'}); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.9, 8), m); s.position.y = 0.45; cane.add(s);
      const h = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 12, Math.PI), m); h.position.set(0.07, 0.9, 0); cane.add(h); }
    const pizza = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.42), [lookToon({color: '#e8d0a0'}), lookToon({color: '#e8d0a0'}), lookToon({color: '#ffffff', map: signTex('PIZZA', '#d0302a')}), lookToon({color: '#e8d0a0'}), lookToon({color: '#e8d0a0'}), lookToon({color: '#e8d0a0'})]);
    const candles = Array.from({length: 10}, (_, i) => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.18, 8), lookToon({color: ['#d0302a', '#3a8ad0', '#f2b234', '#3fa05a', '#e86a9a'][i % 5]})); c.position.y = 0.09; g.add(c);
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.07, 8), new THREE.MeshBasicMaterial({color: '#ffcf4a', toneMapped: false})); fl.position.y = 0.22; fl.layers.set(NOINK); g.add(fl); return g; });
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.6), new THREE.MeshBasicMaterial({map: bannerTex(), transparent: true, side: THREE.DoubleSide})); banner.layers.set(NOINK);
    const cake = new THREE.Group(); { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.18, 20), lookToon({color: '#f6d0e0'})); b.position.y = 0.09; cake.add(b); const top = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.04, 20), lookToon({color: '#e86a9a'})); top.position.y = 0.19; cake.add(top); }
    const bag = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), lookToon({color: '#ffffff', map: bagTex()})); bag.scale.set(1, 1.25, 0.8);
    const teeth = new THREE.Group(); { const pk = lookToon({color: '#e8708a'}), wt = lookToon({color: '#ffffff'}); const gum = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.025, 6, 14, Math.PI), pk); teeth.add(gum);
      for (let i = 0; i < 6; i++) { const a = Math.PI * (i + 0.5) / 6, th = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.035, 0.02), wt); th.position.set(Math.cos(a) * 0.07, Math.sin(a) * 0.07 - 0.02, 0.01); teeth.add(th); } }
    const chair = new THREE.Group(); { const m = lookToon({color: '#f6efe0'}), leg = lookToon({color: '#3a8ad0'}); const seat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.5), m); seat.position.y = 0.42; chair.add(seat);
      const tray = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.3), m); tray.position.set(0, 0.72, 0.32); chair.add(tray); const bk = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.6, 0.05), m); bk.position.set(0, 0.72, -0.24); chair.add(bk);
      for (const x of [-0.25, 0.25]) for (const z of [-0.2, 0.2]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.42, 6), leg); l.position.set(x, 0.21, z); chair.add(l); } }
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 14), lookToon({color: '#ffffff', map: jarTex()}));
    const spoon = new THREE.Group(); { const m = lookToon({color: '#b8c0cc'}, 1); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 6), m); h.rotation.z = Math.PI / 2; spoon.add(h); const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), lookToon({color: '#f2a040'})); b.position.x = 0.12; b.scale.y = 0.5; spoon.add(b); }
    return {num, up, dn, cane, pizza, candles, banner, cake, bag, teeth, chair, jar, spoon, rs: rays(), stz: stars(3)};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f), who = (n: string) => st.people.find((p) => p.who === n);
  const glowAt = (p: THREE.Vector3, k: number, sc: number) => { R.rs.position.copy(p); R.rs.lookAt(cam); R.rs.rotateZ(t * 0.6); R.rs.scale.setScalar(Math.max(0.001, sc * k)); (R.rs.material as THREE.MeshBasicMaterial).opacity = 0.75 * k; P(R.rs, 'rays');
    R.stz.forEach((s, i) => { const a = t * 3 + i * 2.1; s.position.set(p.x + Math.cos(a) * sc * 0.3, p.y + 0.15 * sc * Math.sin(a * 1.3), p.z + Math.sin(a) * sc * 0.1); s.scale.setScalar(0.16 * sc * k * (0.6 + 0.4 * Math.sin(t * 9 + i))); s.material.rotation = a; P(s, 'rst' + i); }); };
  const hand = (n: string, dx = 0.32, dy = 0.0) => { const c = who(n); if (!c) return null; const q = charPts(c, f, cam), side = V(cam.x - q.hips.x, 0, cam.z - q.hips.z).normalize().cross(V(0, 1, 0)).multiplyScalar(-dx); return {q, p: q.hips.clone().lerp(q.chin, 0.3).add(side).add(V(0, dy, 0.1))}; };
  if (st.loc === 'escada' || st.loc === 'garagem') {
    const mt = R.num.material as THREE.MeshBasicMaterial, nt = numTex(st.floor); if (mt.map !== nt) { mt.map = nt; mt.needsUpdate = true; }
    R.num.position.set(-0.5, 2.15, -1.97); P(R.num, 'num');
    if (st.loc === 'escada') { R.up.position.set(-2.6, 1.55, -1.97); P(R.up, 'up'); R.dn.position.set(2.9, 1.55, -1.97); P(R.dn, 'dn'); }
  }
  if (sh === 'pizza') { const h = hand('pizzaguy', 0.34); if (h) { R.cane.position.set(h.p.x, h.q.feet.y, h.p.z); R.cane.rotation.set(0, 0, 0.1); P(R.cane, 'cane'); const h2 = hand('pizzaguy', -0.3, 0.15); if (h2) { R.pizza.position.copy(h2.p); P(R.pizza, 'pz'); } } }
  if (sh === 'festa') { R.candles.forEach((c, i) => { c.position.set(-1.2 - (i + 0.5) * STEP.run, (i + 1) * STEP.rise, -0.75); c.children[1].scale.setScalar(1 + 0.25 * Math.sin(t * 14 + i * 2)); P(c, 'cd' + i); });
    R.banner.position.set(-2.4, 2.9, -1.9); P(R.banner, 'ban'); const h = hand('woman', 0.0, 0.05); if (h) { R.cake.position.copy(h.p).add(V(0, 0, 0.15)); P(R.cake, 'cake'); } }
  if (sh === 'yousee' && t > 18.1) { const c = who('pedro'); if (c) glowAt(charPts(c, f, cam).top.clone().add(V(0, 0.25, 0)), sm((t - 18.1) / 0.3), 0.7); }
  const bagOn = (n: string, sc = 1) => { const h = hand(n, 0.4, -0.05); if (h) { R.bag.position.copy(h.p); R.bag.scale.set(sc, 1.25 * sc, 0.8 * sc); P(R.bag, 'bag'); } };
  if (sh === 'doce') bagOn('pedro18', sm((t - 23.15) / 0.25));
  if (sh === 'sessenta' && who('pedro18')) bagOn('pedro18'); if (who('pedro60') && (sh === 'sessenta' || sh === 'desce')) bagOn('pedro60');
  if (sh === 'sessenta' && who('pedro60')) { const c = who('pedro60')!, q = charPts(c, f, cam), fall = Math.max(0, t - w('sessenta', 'chew') - 0.1);
    R.teeth.position.copy(q.chin).add(V(0, -0.06 - Math.min(1.0, fall * fall * 4.9), 0.2)); R.teeth.lookAt(cam); R.teeth.rotateZ(fall * 6); R.teeth.scale.setScalar(0.9); P(R.teeth, 'teeth'); }
  if (sh === 'bebe') { R.bag.position.set(0.55, 0.32, 0.55); R.bag.scale.set(1.1, 1.4, 0.9); P(R.bag, 'bag'); }
  if (st.loc === 'sala') { R.chair.position.set(0.2, 0, -1.6); P(R.chair, 'chair'); R.jar.position.set(-0.05, 0.8, -1.25); P(R.jar, 'jar');
    const h = hand('woman', -0.35, 0.1); if (h) { const k = 0.5 + 0.5 * Math.sin(t * 2.2); R.spoon.position.copy(h.p.clone().lerp(V(0.2, 0.95, -1.5), k * 0.8)); R.spoon.rotation.set(0, 0.6, 0); P(R.spoon, 'sp'); } }
  return <>{out}</>;
};
