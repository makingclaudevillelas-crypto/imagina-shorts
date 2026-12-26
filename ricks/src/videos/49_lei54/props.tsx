// Props Lei 54: o carrinho aberto do Beto (fusquinha conversível) com a buzina de corneta, "BIII!", "SHHH…", o semáforo
// que abre, as lombadas listradas, a buzina caindo (BOING), o giroflex do alarme do carro do prefeito ("UÓ-UÓ").
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {papel, floatText, SEF} from '../../engine/kits/sef/sef';
import {Car} from '../../engine/kits/downtown/street';
import {kit, mkFx, V, sm} from '../../engine/kits/sef/helpers';
import {stage, LANE, BUMP1, BUMP2} from './stage';
import {SHOT_REAL as S0} from './timeline';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const toon = (c: string) => new THREE.MeshToonMaterial({color: c});
function fusca() { const g = new THREE.Group(), body = toon('#5fb6e8'), dark = toon('#2a2a33'), chrome = toon('#d8dde4');
  const low = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.42, 1.25), body); low.position.y = 0.55; low.castShadow = true; g.add(low);
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.62, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), body); hood.scale.set(0.95, 0.55, 1.0); hood.position.set(0.75, 0.76, 0); g.add(hood);
  const back = hood.clone(); back.position.x = -0.85; back.scale.set(0.8, 0.5, 1.0); g.add(back);
  for (const x of [-0.78, 0.78]) for (const z of [-0.62, 0.62]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.2, 18), dark); wh.rotation.x = Math.PI / 2; wh.position.set(x, 0.27, z); wh.name = 'wheel'; g.add(wh);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.21, 12), chrome); cap.rotation.x = Math.PI / 2; cap.position.copy(wh.position); g.add(cap); }
  const ws = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.32, 1.1), new THREE.MeshToonMaterial({color: '#bfe6ff', transparent: true, opacity: 0.45})); ws.position.set(0.38, 1.05, 0); ws.rotation.z = -0.35; g.add(ws);
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 6, 18), dark); sw.position.set(0.18, 0.98, -0.05); sw.rotation.y = Math.PI / 2; sw.rotation.x = 0.5; g.add(sw);
  for (const z of [-0.4, 0.4]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), toon('#fff4b0')); l.position.set(1.18, 0.7, z); g.add(l); }
  return g; }
function corneta() { const g = new THREE.Group(); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), toon('#E63946')); g.add(bulb);
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 16, 1, true), toon('#d8b040')); horn.rotation.z = -Math.PI / 2; horn.position.x = 0.17; g.add(horn); return g; }
function semaforo() { const g = new THREE.Group(); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8), toon('#3a3a42')); pole.position.y = 1.3; g.add(pole);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.8, 0.26), toon('#22222a')); box.position.y = 2.9; g.add(box);
  const L = ['#ff3b3b', '#ffd23f', '#3bff6a'].map((c, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), new THREE.MeshBasicMaterial({color: '#333'})); m.position.set(0, 3.15 - i * 0.25, 0.13); g.add(m); return {m, c}; });
  return {g, L}; }
function lombada() { const [c, x] = [document.createElement('canvas'), null as any]; c.width = 256; c.height = 32; const g2 = c.getContext('2d')!; for (let i = 0; i < 8; i++) { g2.fillStyle = i % 2 ? '#1a1a1a' : '#ffd23f'; g2.fillRect(i * 32, 0, 32, 32); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 3.2, 20, 1, false, 0, Math.PI), new THREE.MeshToonMaterial({map: t}));
  m.rotation.x = Math.PI / 2; m.rotation.z = Math.PI / 2; m.scale.set(1, 1, 0.35); return m; }
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const R = useMemo(() => ({fx: mkFx(), car: fusca(), horn: corneta(), sem: semaforo(), b1: lombada(), b2: lombada(),
    bi: floatText('BIIII!', SEF.yellow), shh: floatText('SHHH…', '#ffffff'), uo: floatText('UÓ-UÓ-UÓ', '#ff6b6b'), nada: floatText('…nada', '#ffffff'), boing: floatText('BOING!', SEF.yellow),
    lei: papel(0.5, 0.62, [['LEI Nº 54', 52, SEF.red], ['quem', 36], ['BUZINA', 50, SEF.red], ['paga o IPVA', 36], ['de todo mundo', 30]], '#fffbe8'),
    sirenR: new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), new THREE.MeshBasicMaterial({color: '#ff2a2a', toneMapped: false})), sirenB: new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), new THREE.MeshBasicMaterial({color: '#2a6aff', toneMapped: false}))}), []);
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P} = K;
  const pop = (o: THREE.Sprite, p: THREE.Vector3, t0: number, sx: number, key: string, t1 = 99) => { if (t < t0 || t > t1) return; const k = sm((t - t0) / 0.18) * (1 + 0.2 * Math.sin(Math.PI * Math.min(1, (t - t0) / 0.3))); o.position.copy(p).add(V(0, 0.08 * Math.sin(t * 5), 0)); o.scale.set(sx * k, sx * 0.375 * k, 1); P(o, key); };
  // o carrinho do Beto + a buzina na frente
  const b = st.beto; let hornP: THREE.Vector3 | null = null;
  if (b && b.on) { R.car.position.set(b.x, b.y, LANE); R.car.rotation.z = sh === 'lombada' ? -b.y * 0.5 : 0; R.car.children.forEach((o) => { if (o.name === 'wheel') o.rotation.y = -b.x / 0.27; }); P(R.car, 'car');
    hornP = V(b.x + 1.05, b.y + 0.95, LANE - 0.55); const fall = sh === 'quebrou' ? sm((t - (w('quebrou', 'quebrado') - 0.1)) / 0.5) : 0;
    if (sh !== 'final' && sh !== 'bordao' && !(sh === 'quebrou' && fall >= 1)) { R.horn.position.copy(hornP).add(V(0.25 * fall, -0.9 * fall * fall, -0.3 * fall)); R.horn.rotation.z = fall * 2.5 + (sh === 'hook' || sh === 'perigo' ? 0.15 * Math.sin(t * 40) : 0); P(R.horn, 'horn'); }
    if (sh === 'quebrou') { K.poof(V(b.x + 1.2, 0.3, LANE - 0.8), w('quebrou', 'quebrado') + 0.35, 0.8, 'pq'); pop(R.boing, V(b.x + 1.2, 1.6, LANE - 0.6), w('quebrou', 'quebrado') + 0.3, 1.0, 'boing', w('quebrou', 'dia.') + 0.4); } }
  if ((sh === 'hook' || sh === 'perigo' || sh === 'bordao') && hornP) { const t0 = sh === 'perigo' ? w('perigo', 'dispara') - 0.1 : S0[sh] + 0.1; pop(R.bi, hornP.clone().add(V(0.6, 0.7, 0)), t0, 1.5, 'bi'); if (t > t0) K.glowAt(hornP, 0.7 + 0.3 * Math.sin(t * 30), 0.6); }
  if (sh === 'lei') { const h = K.hand('prefeito', 0.38, 0.05, 0.42); if (h) { R.lei.position.copy(h.p); R.lei.lookAt(cam); P(R.lei, 'lei'); } }
  if (sh === 'silencio') { const hd = K.head('man'); if (hd) pop(R.shh, hd.clone().add(V(0, 0.75, 0)), w('silencio', 'Ninguém') - 0.1, 1.2, 'shh'); }
  if (sh === 'transito') { R.sem.g.position.set(2.7, 0, 8.05); P(R.sem.g, 'sem'); const green = t > w('transito', 'abria.') - 0.1; R.sem.L.forEach(({m, c}, i) => (m.material as THREE.MeshBasicMaterial).color.set((i === 0 && !green) || (i === 2 && green) ? c : '#333'));
    if (green) K.glowAt(V(2.7, 2.65, 8.2), 0.6, 0.5); else K.glowAt(V(2.7, 3.15, 8.2), 0.6, 0.5); }
  if (sh === 'lombada') { R.b1.position.set(BUMP1, 0, LANE); P(R.b1, 'b1'); R.b2.position.set(BUMP2, 0, LANE); P(R.b2, 'b2');
    const hd = K.head('beto'); if (hd) { pop(R.nada, hd.clone().add(V(0, 0.7, 0)), w('lombada', 'nada.') - 0.05, 1.0, 'n1', w('lombada', 'Na', 2) - 0.05); pop(R.nada, hd.clone().add(V(0, 0.7, 0)), w('lombada', 'nada.', 2) - 0.05, 1.0, 'n2'); } }
  if (sh === 'alarme') { const on = Math.floor(t * 4) % 2 === 0; R.sirenR.position.set(0.3, 1.45, LANE); R.sirenB.position.set(1.1, 1.45, LANE); R.sirenR.visible = on; R.sirenB.visible = !on; P(R.sirenR, 'sr'); P(R.sirenB, 'sb');
    K.glowAt(V(on ? 0.3 : 1.1, 1.45, LANE), 1.0, 1.4); pop(R.uo, V(0.7, 2.4, LANE - 0.3), S0.alarme + 0.2, 1.7, 'uo'); }
  K.pomboAt([1.9, 2.95, 4.5], -0.3, 0.9);
  return <>{K.out}{st.cars.map((c, i) => <Car key={'car' + i} c={c} />)}</>;
};
