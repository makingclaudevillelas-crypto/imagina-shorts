// Story props "Everyone is made of glass" (EN): crack overlays on the glass people (amount per person from the stage), the crystal dog,
// the "NO STRONG EMOTIONS IN PUBLIC" sign, the YOU SEE explainer (hot water poured into a cold glass cup -> it cracks), sparkles as the
// boy's cracks disappear, the shine + bouncing pebble when he becomes unbreakable.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {rays, stars, cv, T, sm, clamp01, dog} from '../../engine/kits/props/common';
import {stage, BOY} from './stage';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
function crackTex(level: number, seed: number) { const [c, g] = cv(256, 384); g.clearRect(0, 0, 256, 384); let s = seed * 97 + 13; const r = () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
  g.lineCap = 'round'; const n = Math.round(level * 3);
  for (let k = 0; k < n; k++) { let x = 50 + r() * 156, y = 60 + r() * 260; g.beginPath(); g.moveTo(x, y);
    for (let i = 0; i < 6; i++) { x += (r() - 0.5) * 70; y += (r() - 0.5) * 70; g.lineTo(x, y); if (r() < 0.4) { g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 40, y + (r() - 0.5) * 40); g.moveTo(x, y); } }
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 5; g.stroke(); g.strokeStyle = 'rgba(40,70,110,.9)'; g.lineWidth = 2.5; g.stroke(); }
  return T(c); }
function signTex() { const [c, g] = cv(1024, 256); g.fillStyle = '#1e3a5a'; g.fillRect(0, 0, 1024, 256); g.strokeStyle = '#f2c23a'; g.lineWidth = 12; g.strokeRect(10, 10, 1004, 236);
  g.fillStyle = '#ffffff'; g.font = '900 70px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText('NO STRONG EMOTIONS', 512, 115); g.fillStyle = '#f2c23a'; g.fillText('IN PUBLIC', 512, 200); return T(c); }
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const cr: Record<string, THREE.Texture[]> = {}; ['man', 'woman', 'grandma', 'shopper2', 'kid', 'pedro'].forEach((w, i) => { cr[w] = [1, 2, 3].map((l) => crackTex(l, i + 1)); });
    const crs = Array.from({length: 6}, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({transparent: true, depthWrite: false, toneMapped: false})); m.renderOrder = 6; m.layers.set(NOINK); return m; });
    const dgo = dog('#cfeeff'), dg = dgo.g; dg.traverse((o: any) => { if (o.isMesh) { o.material = new THREE.MeshBasicMaterial({color: '#cfeeff', transparent: true, opacity: 0.55, depthWrite: false}); } });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.8), lookToon({color: '#ffffff', map: signTex()}));
    const table = new THREE.Group(); { const top = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 24), lookToon({color: '#a87444'})); top.position.y = 0.8; table.add(top); const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.8, 8), lookToon({color: '#3a3a44'})); leg.position.y = 0.4; table.add(leg); }
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.26, 24, 1, true), new THREE.MeshBasicMaterial({color: '#d8f2ff', transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false}));
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 1, 20), new THREE.MeshBasicMaterial({color: '#ff9a50', transparent: true, opacity: 0.7, depthWrite: false}));
    const kettle = new THREE.Group(); { const b = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), lookToon({color: '#d0302a'}, 0.6)); b.scale.y = 0.8; kettle.add(b); const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.035, 0.22, 8), lookToon({color: '#d0302a'})); sp.position.set(0.2, 0.04, 0); sp.rotation.z = -1.0; kettle.add(sp);
      const h = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.018, 6, 14, Math.PI), lookToon({color: '#2a2a30'})); h.position.y = 0.12; kettle.add(h); }
    const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1, 8), new THREE.MeshBasicMaterial({color: '#ff9a50', transparent: true, opacity: 0.8}));
    const steam = Array.from({length: 6}, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({color: '#ffffff', transparent: true, opacity: 0.4, depthWrite: false})); s.layers.set(NOINK); return s; });
    const cupCrack = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.3), new THREE.MeshBasicMaterial({map: crackTex(3, 9), transparent: true, depthWrite: false, toneMapped: false})); cupCrack.renderOrder = 7; cupCrack.layers.set(NOINK);
    const pebble = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06, 0), lookToon({color: '#8a8478'}));
    return {cr, crs, dg, dgo, sign, table, cup, water, kettle, stream, steam, cupCrack, pebble, rs: rays(), stz: stars(5)};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f);
  const glowAt = (p: THREE.Vector3, k: number, sc: number) => { R.rs.position.copy(p); R.rs.lookAt(cam); R.rs.rotateZ(t * 0.6); R.rs.scale.setScalar(Math.max(0.001, sc * k)); (R.rs.material as THREE.MeshBasicMaterial).opacity = 0.75 * k; P(R.rs, 'rays');
    R.stz.forEach((s, i) => { const a = t * 3 + i * 1.3; s.position.set(p.x + Math.cos(a) * sc * 0.4, p.y + 0.3 * sc * Math.sin(a * 1.3), p.z + Math.sin(a) * sc * 0.15); s.scale.setScalar(0.16 * sc * k * (0.6 + 0.4 * Math.sin(t * 9 + i))); s.material.rotation = a; P(s, 'rst' + i); }); };
  // cracks on the glass people
  let n = 0; for (const c of st.people) { const amt = st.cracks[c.who] ?? 0; if (amt <= 0.05 || !R.cr[c.who] || n >= R.crs.length) continue; const m = R.crs[n++], q = charPts(c, f, cam);
    const tex = R.cr[c.who][Math.min(2, Math.max(0, Math.ceil(amt) - 1))], mm = m.material as THREE.MeshBasicMaterial; if (mm.map !== tex) { mm.map = tex; mm.needsUpdate = true; } mm.opacity = Math.min(1, amt);
    m.position.copy(q.hips.clone().lerp(q.chin, 0.45)).add(cam.clone().sub(q.hips).setY(0).normalize().multiplyScalar(0.12)); m.lookAt(cam); const h = q.top.y - q.feet.y; m.scale.set(h * 0.42, h * 0.62, 1); P(m, 'cr' + n); }
  // the crystal dog
  if (sh === 'bebes') { R.dg.position.set(1.3, 0, 6.4); R.dg.rotation.y = -0.6 + Math.sin(t * 2) * 0.1; R.dg.scale.setScalar(1.1); R.dgo.pose(t, 0); P(R.dg, 'dog'); }
  // the rule sign on the facade
  R.sign.position.set(0, 2.7, 4.17); P(R.sign, 'sign');
  // hot water on a cold cup
  if (sh === 'yousee' && t >= 22.2) { R.table.position.set(-0.2, 0, 6.0); P(R.table, 'tbl'); const cp = V(-0.2, 0.96, 6.0); R.cup.position.copy(cp); P(R.cup, 'cup');
    const fill = clamp01((t - 22.4) / 1.4); if (fill > 0) { R.water.position.copy(cp).add(V(0, -0.12 + fill * 0.11, 0)); R.water.scale.set(1, Math.max(0.01, fill * 0.22), 1); P(R.water, 'wat'); }
    R.kettle.position.copy(cp).add(V(-0.32, 0.42, 0)); R.kettle.rotation.z = -0.5 * sm((t - 22.25) / 0.3); P(R.kettle, 'ket');
    if (t > 22.4 && t < 23.9) { R.stream.position.copy(cp).add(V(-0.12, 0.2, 0)); R.stream.scale.set(1, 0.36, 1); P(R.stream, 'str'); }
    R.steam.forEach((s, i) => { const a = (t * 0.8 + i / 6) % 1; s.position.copy(cp).add(V(Math.sin(i * 2 + t) * 0.05, 0.15 + a * 0.5, 0)); s.scale.setScalar(0.08 + a * 0.12); s.material.opacity = 0.4 * (1 - a) * fill; P(s, 'stm' + i); });
    if (t > 24.0) { const k = sm((t - 24.0) / 0.15); R.cupCrack.position.copy(cp).add(cam.clone().sub(cp).setY(0).normalize().multiplyScalar(0.13)); R.cupCrack.lookAt(cam); R.cupCrack.scale.setScalar(k); P(R.cupCrack, 'cc'); } }
  // sparkles while the boy's cracks fade, shine when unbreakable
  if (sh === 'sumindo' && t > 38.2) { const c = st.people.find((p) => p.who === 'pedro'); if (c) glowAt(charPts(c, f, cam).hips.clone().add(V(0, 0.3, 0.2)), sm((t - 38.2) / 0.4), 0.8); }
  if (sh === 'inquebravel' || sh === 'bordao') { const c = st.people.find((p) => p.who === 'pedro'); if (c) { const q = charPts(c, f, cam); if (sh === 'inquebravel') glowAt(q.top.clone().add(V(0, 0.1, 0.1)), 1, 1.1);
    if (sh === 'inquebravel') { const tt = t - 45.6; if (tt > 0 && tt < 1.4) { const hit = 0.35, from = V(BOY[0] + 3, 1.4, BOY[2] + 1.5), at = q.hips.clone().add(V(0, 0.2, 0.15));
      R.pebble.position.copy(tt < hit ? from.lerp(at, tt / hit) : at.clone().add(V((tt - hit) * 1.5, -(tt - hit) * (tt - hit) * 4 + (tt - hit) * 1.2, (tt - hit) * 1.5))); R.pebble.rotation.set(t * 9, t * 7, 0); P(R.pebble, 'peb'); } } } }
  return <>{out}</>;
};
