// Story props "Everything you draw comes to life" (EN): crayon drawings that come alive as flat cut-outs (bird, lion, six-legged dog,
// winged worm + confetti), the tamer's chair and whip, Lucas's paper, the giant eraser, the yard buildings (erased one by one with a puff),
// the notebook on the white floor, the crooked new school with a slide, the "EXAM ROOM?" sign.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {cv, T, sm, clamp01, RND} from '../../engine/kits/props/common';
import {courtTex, DESKS} from '../../engine/kits/escola/escola';
import {stage, Y} from './stage';

const w = (shot: string, word: string, n = 1) => wordT(shot, word, n);
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
// crayon helper: jittery thick strokes
const crayon = (g: CanvasRenderingContext2D, pts: [number, number][], col: string, lw: number, close = false, fill?: string) => {
  for (let k = 0; k < 3; k++) { g.beginPath(); pts.forEach(([x, y], i) => { const j = (Math.sin(i * 12.9 + k * 3.1) * 0.5) * lw * 0.35; i ? g.lineTo(x + j, y - j) : g.moveTo(x + j, y + j); }); if (close) g.closePath();
    if (fill && k === 0) { g.fillStyle = fill; g.fill(); } g.strokeStyle = col; g.globalAlpha = k ? 0.45 : 0.95; g.lineWidth = lw * (1 - k * 0.25); g.lineCap = g.lineJoin = 'round'; g.stroke(); } g.globalAlpha = 1; };
const circ = (cx: number, cy: number, r: number, n = 24, sy = 1): [number, number][] => Array.from({length: n + 1}, (_, i) => [cx + Math.cos(i / n * 6.283) * r, cy + Math.sin(i / n * 6.283) * r * sy]);
function lionTex(roar: boolean) { const [c, g] = cv(512, 512); g.clearRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; crayon(g, [[200 + Math.cos(a) * 70, 180 + Math.sin(a) * 70], [200 + Math.cos(a) * 130, 180 + Math.sin(a) * 125]], '#c0601a', 18); }
  crayon(g, circ(200, 180, 110), '#e08a2a', 10, true, '#f0a040'); crayon(g, circ(200, 185, 70), '#7a4a1a', 8, true, '#f6c860');
  crayon(g, [[260, 230], [430, 240], [440, 330], [270, 330]], '#7a4a1a', 9, true, '#f6c860');
  for (const x of [280, 320, 390, 425]) crayon(g, [[x, 325], [x, 430]], '#7a4a1a', 14); crayon(g, [[440, 260], [490, 200], [500, 180]], '#7a4a1a', 8);
  crayon(g, circ(178, 165, 9), '#1a1a1a', 8); crayon(g, circ(222, 165, 9), '#1a1a1a', 8);
  if (roar) crayon(g, circ(200, 215, 26, 20, 0.9), '#5a1010', 8, true, '#a01818'); else crayon(g, [[180, 210], [200, 222], [220, 210]], '#1a1a1a', 7);
  return T(c); }
function dogTex(ph: number) { const [c, g] = cv(512, 384); g.clearRect(0, 0, 512, 384);
  crayon(g, circ(250, 170, 130, 28, 0.42), '#5a3a1a', 10, true, '#c8904a'); crayon(g, circ(400, 120, 55), '#5a3a1a', 9, true, '#c8904a');
  crayon(g, [[380, 80], [360, 30], [400, 70]], '#5a3a1a', 9, true, '#8a5a2a'); crayon(g, circ(420, 110, 8), '#1a1a1a', 7); crayon(g, circ(452, 130, 10), '#1a1a1a', 8, true, '#1a1a1a');
  for (let i = 0; i < 6; i++) { const x = 150 + i * 42, s = Math.sin(ph * 6.283 + i * 1.1) * 18; crayon(g, [[x, 215], [x + s, 330]], '#5a3a1a', 12); }
  crayon(g, [[120, 160], [70, 120], [55, 90]], '#5a3a1a', 9); return T(c); }
function wormTex(ph: number) { const [c, g] = cv(512, 384); g.clearRect(0, 0, 512, 384); const fl = Math.sin(ph * 6.283) * 40;
  crayon(g, [[230, 160], [150, 60 - fl], [90, 110 - fl], [200, 170]], '#7a3aa0', 8, true, 'rgba(200,170,255,.8)'); crayon(g, [[290, 160], [370, 60 - fl], [430, 110 - fl], [320, 170]], '#7a3aa0', 8, true, 'rgba(200,170,255,.8)');
  for (let i = 0; i < 7; i++) crayon(g, circ(110 + i * 45, 200 + Math.sin(i + ph * 6.283) * 14, 34), '#3a8a3a', 8, true, i % 2 ? '#7ad06a' : '#8ae07a');
  crayon(g, circ(420, 190, 42), '#3a8a3a', 8, true, '#9ae88a'); crayon(g, circ(432, 178, 8), '#1a1a1a', 7); crayon(g, circ(445, 205, 14, 16, 0.7), '#a01818', 6, true, '#e04040'); return T(c); }
function birdTex(ph: number) { const [c, g] = cv(256, 256); g.clearRect(0, 0, 256, 256); const fl = Math.sin(ph * 6.283) * 40;
  crayon(g, circ(128, 140, 46, 20, 0.8), '#1a4aa0', 8, true, '#5a9af0'); crayon(g, [[110, 130], [60, 90 - fl], [130, 120]], '#1a4aa0', 8, true, '#8ab8ff'); crayon(g, [[170, 135], [205, 145], [170, 150]], '#c08000', 7, true, '#f2c23a'); crayon(g, circ(150, 125, 6), '#1a1a1a', 6); return T(c); }
function dragonPaper() { const [c, g] = cv(256, 320); g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, 256, 320); g.strokeStyle = 'rgba(80,120,200,.3)'; g.lineWidth = 2; for (let y = 30; y < 320; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  for (let i = 0; i < 6; i++) crayon(g, circ(50 + i * 30, 190 + Math.sin(i) * 10, 22), '#3a8a3a', 6, true, '#8ae07a'); crayon(g, [[100, 180], [80, 110], [130, 170]], '#7a3aa0', 6, true, '#c8a8ff');
  g.fillStyle = '#d0302a'; g.font = 'bold 30px "Comic Sans MS", sans-serif'; g.fillText('DRAGON!!', 40, 60); return T(c); }
function eraserTex() { const [c, g] = cv(512, 256); g.fillStyle = '#f49ab4'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#2a6ad0'; g.fillRect(250, 0, 262, 256); g.fillStyle = '#ffffff'; g.font = '900 64px "Archivo Black", Impact, sans-serif'; g.fillText('ERASER', 268, 150); return T(c); }
function signTex(s: string, bg: string, fg = '#ffffff') { const [c, g] = cv(512, 128); g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.fillStyle = fg; g.font = '900 64px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText(s, 256, 92); return T(c); }
function examTex() { const [c, g] = cv(512, 256); g.clearRect(0, 0, 512, 256); g.fillStyle = 'rgba(20,20,30,.8)'; g.beginPath(); g.roundRect(10, 30, 492, 196, 30); g.fill();
  g.fillStyle = '#ffffff'; g.font = '900 70px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText('EXAM ROOM', 256, 125); g.fillStyle = '#ff3b3b'; g.fillText('✗ NONE', 256, 205); return T(c); }
const sprite = (tex: THREE.Texture) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({map: tex, transparent: true, side: THREE.DoubleSide, depthWrite: false})); s.layers.set(NOINK); s.renderOrder = 4; return s; };
const building = (w: number, h: number, d: number, wall: string, roof: string, sign: THREE.Texture) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lookToon({color: wall})); b.position.y = h / 2; g.add(b);
  const r = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.3, d + 0.4), lookToon({color: roof})); r.position.y = h + 0.15; g.add(r);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.8, w * 0.2), lookToon({color: '#ffffff', map: sign})); sg.position.set(0, h * 0.78, d / 2 + 0.02); g.add(sg);
  for (let i = 0; i < 3; i++) { const win = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.18, h * 0.22), lookToon({color: '#bfe2ff'})); win.position.set(-w * 0.3 + i * w * 0.3, h * 0.42, d / 2 + 0.02); g.add(win); }
  const dr = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.16, h * 0.32), lookToon({color: '#7a3b22'})); dr.position.set(0, h * 0.16, d / 2 + 0.03); g.add(dr); return g; };
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const lionT = [lionTex(false), lionTex(true)], dogT = [0, 0.25, 0.5, 0.75].map(dogTex), wormT = [0, 0.25, 0.5, 0.75].map(wormTex), birdT = [0, 0.25, 0.5, 0.75].map(birdTex);
    const lion = sprite(lionT[0]), dog = sprite(dogT[0]), worm = sprite(wormT[0]), bird = sprite(birdT[0]);
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.4), lookToon({color: '#ffffff', map: dragonPaper(), side: THREE.DoubleSide} as any));
    const chair = new THREE.Group(); { const m = lookToon({color: '#e0302a'}); const s = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.42), m); s.position.y = 0.45; chair.add(s); const b = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.04), m); b.position.set(0, 0.7, -0.2); chair.add(b);
      for (const x of [-0.2, 0.2]) for (const z of [-0.18, 0.18]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 6), lookToon({color: '#2a2a30'})); l.position.set(x, 0.22, z); chair.add(l); } }
    const whip = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.3, 0.25, 0), V(0.8, 0.3, 0.1), V(1.2, 0.0, 0.2)]), 20, 0.012, 5), lookToon({color: '#3a2a1e'}));
    const confT = (() => { const [c, g] = cv(16, 16); g.fillStyle = '#fff'; g.fillRect(0, 0, 16, 16); return T(c); })();
    const conf = Array.from({length: 40}, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: confT, color: ['#d0302a', '#f2b234', '#3a8ad0', '#3fa05a', '#e86a9a'][i % 5]})); s.scale.setScalar(0.12); return s; });
    const eraser = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.6, 1.8), [lookToon({color: '#f49ab4'}), lookToon({color: '#2a6ad0'}), lookToon({color: '#f49ab4'}), lookToon({color: '#f49ab4'}), lookToon({color: '#ffffff', map: eraserTex()}), lookToon({color: '#f49ab4'})]);
    const court = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), lookToon({color: '#ffffff', map: courtTex()})); court.rotation.x = -Math.PI / 2;
    const hoop = new THREE.Group(); { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.2, 8), lookToon({color: '#3a3a44'})); p.position.y = 1.6; hoop.add(p); const bb = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 0.06), lookToon({color: '#ffffff'})); bb.position.set(0, 3.3, 0.3); hoop.add(bb);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 6, 16), lookToon({color: '#e0602a'})); ring.rotation.x = Math.PI / 2; ring.position.set(0, 3.0, 0.6); hoop.add(ring); }
    const caf = building(7, 3.4, 4, '#f2c26a', '#c0402a', signTex('CAFETERIA', '#c0402a')), lounge = building(6, 3.0, 4, '#8ac0d8', '#2a4a7a', signTex("TEACHERS' LOUNGE", '#2a4a7a'));
    const puff = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, depthWrite: false})); puff.layers.set(NOINK);
    const note = new THREE.Group(); { const cov = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 0.44), lookToon({color: '#d0302a'})); note.add(cov); const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), lookToon({color: '#fbf8ee'})); pg.rotation.x = -Math.PI / 2; pg.position.y = 0.02; note.add(pg); }
    // the crooked new school (drawn by kids): leaning walls, wonky roof, a slide instead of stairs
    const ns = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(6, 4, 3), lookToon({color: '#f6d070'})); b.position.y = 2; b.rotation.z = 0.08; ns.add(b);
      const r = new THREE.Mesh(new THREE.ConeGeometry(4.4, 2, 4), lookToon({color: '#e0302a'})); r.position.set(0.3, 4.9, 0); r.rotation.set(0, Math.PI / 4, -0.12); ns.add(r);
      for (let i = 0; i < 4; i++) { const wn = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.7 + (i % 2) * 0.4), lookToon({color: ['#5ab0f0', '#f08ac0'][i % 2]})); wn.position.set(-2.0 + i * 1.3, 2.6 + (i % 2) * 0.3, 1.52); wn.rotation.z = (i - 1.5) * 0.12; ns.add(wn); }
      const sl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 5.2), lookToon({color: '#3fa05a'})); sl.position.set(3.6, 1.8, 1.6); sl.rotation.set(-0.6, -0.5, 0); ns.add(sl);
      const dr = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.6), lookToon({color: '#7a3aa0'})); dr.position.set(-0.4, 0.8, 1.52); dr.rotation.z = 0.15; ns.add(dr);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.6), lookToon({color: '#ffffff', map: signTex('SKOOL', '#3a8ad0')})); sg.position.set(0, 3.8, 1.53); sg.rotation.z = -0.1; ns.add(sg); }
    const exam = new THREE.Sprite(new THREE.SpriteMaterial({map: examTex(), depthTest: false, transparent: true})); exam.renderOrder = 9; exam.layers.set(NOINK);
    return {lion, lionT, dog, dogT, worm, wormT, bird, birdT, paper, chair, whip, conf, eraser, court, hoop, caf, lounge, puff, note, ns, exam, rnd: RND(9)};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f), who = (n: string) => st.people.find((p) => p.who === n);
  const setT = (m: THREE.Mesh, tx: THREE.Texture) => { const mm = m.material as THREE.MeshBasicMaterial; if (mm.map !== tx) { mm.map = tx; mm.needsUpdate = true; } };
  const face = (m: THREE.Object3D, pos: THREE.Vector3, sx: number, sy: number) => { m.position.copy(pos); m.lookAt(cam.x, pos.y, cam.z); m.scale.set(sx, sy, 1); };
  // HOOK: a drawn bird peels off Lucas's page when the bell rings
  if (sh === 'hook') { const rang = 3.4, k = clamp01((t - rang) / 1.0); const p0 = V(DESKS[7][0], 0.8, DESKS[7][2]); const p = p0.clone().lerp(V(-1.5, 2.6, -1.5), k); if (k > 0) { setT(R.bird, R.birdT[Math.floor(t * 8) % 4]); face(R.bird, p, 0.6 * sm(k * 3), 0.6 * sm(k * 3)); P(R.bird, 'bird'); } }
  if (sh === 'domador') { setT(R.lion, R.lionT[Math.floor(t * 4) % 2]); face(R.lion, V(0.55, 0.8, 2.9), 1.6, 1.6); P(R.lion, 'lion');
    const c = who('rancher'); if (c) { const q = charPts(c, f, cam); R.chair.position.copy(q.hips).add(V(0.45, -0.35, 0.25)); R.chair.rotation.set(0, -1.2, 0.3); P(R.chair, 'chair'); R.whip.position.copy(q.chin).add(V(-0.35, -0.1, 0.2)); R.whip.rotation.set(0, Math.PI, Math.sin(t * 5) * 0.4); P(R.whip, 'whip'); } }
  if (sh === 'ruim') { const k = (t - 6.96) / 6.1; setT(R.dog, R.dogT[Math.floor(t * 8) % 4]); const p = V(-0.7 + k * 1.4, 0.45, 4.3); R.dog.position.copy(p); R.dog.lookAt(cam.x, p.y, cam.z); R.dog.rotateY(0.5); R.dog.scale.set(1.2, 0.9, 1); P(R.dog, 'dog'); }
  if (sh === 'lucas' && t > 18.4) { const c = who('boy2'); if (c) { const q = charPts(c, f, cam); R.paper.position.copy(q.chin).add(V(0.0, -0.25, 0.3)); R.paper.lookAt(cam); R.paper.scale.setScalar(1.6 * sm((t - 18.4) / 0.3)); P(R.paper, 'paper'); } }
  // the yard
  if (st.loc === 'patio') {
    const erase = (t0: number) => 1 - sm((t - t0) / 0.3), puffAt = (p: THREE.Vector3, t0: number, r: number) => { const k = (t - t0) / 0.6; if (k < 0 || k > 1) return; R.puff.position.copy(p); R.puff.scale.setScalar(r * (0.4 + k)); (R.puff.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - k); P(R.puff, 'puff' + t0); };
    const tc = 32.75, tf = 33.44, tl = 34.98, tw = 31.94;
    if (t < tc + 0.3) { R.court.position.set(40, 0.01, -2); R.court.scale.setScalar(t < tc ? 1 : erase(tc)); P(R.court, 'court'); R.hoop.position.set(40, 0, -7.6); R.hoop.scale.setScalar(t < tc ? 1 : erase(tc)); P(R.hoop, 'hoop'); } puffAt(V(40, 1, -3), tc, 5);
    if (t < tf + 0.3) { R.caf.position.set(31, 0, -10); R.caf.scale.set(1, t < tf ? 1 : erase(tf), 1); P(R.caf, 'caf'); } puffAt(V(31, 2, -9), tf, 4);
    if (t < tl + 0.3) { R.lounge.position.set(50, 0, -10); R.lounge.scale.set(1, t < tl ? 1 : erase(tl), 1); P(R.lounge, 'lng'); } puffAt(V(50, 2, -9), tl, 4);
    // the winged worm + confetti
    if (sh === 'sinal' || (sh === 'borracha') || sh === 'yousee' || (sh === 'apaga' && t < tw + 0.3)) { const wp = V(40 + Math.sin(t * 0.9) * 3, 3.2 + Math.sin(t * 2.3) * 0.3, -2 + Math.cos(t * 0.7) * 1.5), k = sh === 'sinal' ? sm((t - 20.43) / 0.4) : 1;
      setT(R.worm, R.wormT[Math.floor(t * 8) % 4]); face(R.worm, wp, 2.6 * k * (sh === 'apaga' ? erase(tw) : 1), 2.0 * k * (sh === 'apaga' ? erase(tw) : 1)); if (k > 0.01) P(R.worm, 'worm');
      if (sh === 'sinal' && t > 21.6) R.conf.forEach((c, i) => { const a = (t * 1.3 + i * 0.137) % 1.4; c.position.set(wp.x + 1.1 + a * 2.5 * Math.cos(i), wp.y - a * a * 3, wp.z + a * 2 * Math.sin(i * 1.7)); P(c, 'cf' + i); }); }
    if (sh === 'apaga') puffAt(V(40, 3, -2), tw, 2);
    // giant eraser: appears at "eraser", hovers, then rolls through the yard rubbing everything out
    const te = w('borracha', 'eraser.') - 0.1;
    if (t > te) { const k = sm((t - te) / 0.35); let p = V(37.2, 0.8 + 0.1 * Math.sin(t * 3), 0.8), ry = 0.3;
      if (sh === 'apaga') { const u = clamp01((t - 31.4) / 3.7); p = V(36 + Math.sin(u * 9) * 7 + u * 6, 0.8, -3 - u * 5); ry = Math.cos(u * 9) * 0.8; }
      R.eraser.position.copy(p); R.eraser.rotation.set(0, ry, sh === 'apaga' ? Math.sin(t * 14) * 0.06 : 0); R.eraser.scale.setScalar(k); P(R.eraser, 'eraser'); }
  }
  if (st.loc === 'branco') {
    if (sh === 'branco') { R.note.position.set(0, 0.02, 1.0); R.note.rotation.y = 0.3; P(R.note, 'note'); }
    if (sh !== 'branco') { const k = sh === 'nova' ? sm((t - 41.4) / 1.2) : 1; R.ns.position.set(0, 0, -6); R.ns.scale.set(1, k, 1); P(R.ns, 'ns'); }
    if (sh === 'prova' && t > 46.6) { const k = sm((t - 46.6) / 0.3); R.exam.position.set(2.6, 2.6, -1.0); R.exam.scale.set(2.4 * k, 1.2 * k, 1); P(R.exam, 'exam'); }
  }
  return <>{out}</>;
};
