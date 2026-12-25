// Story props "A fazenda dos aplausos": coop + nesting chicken, eggs with real bounces, clock, work card, glove stall,
// kitchen sign + pot, Tião's applause machine, house with eggs on the roof, well, egg avalanche on the road, chickens, egg pile.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {rays, stars, page, cv, T, sm, clamp01, RND, ballDrop} from '../../engine/kits/props/common';
import {stage, NEST, SHOP, MACH, WELL, HOUSE, PILE, STOVE} from './stage';
import {SHOT_REAL as R} from './timeline';

const w = (shot: string, word: string, n = 1) => wordT(shot, word, n);
type V = [number, number, number];
const EGG_GEO = new THREE.SphereGeometry(0.07, 14, 10).scale(0.78, 1, 0.78);
const eggMat = () => lookToon({color: '#f6ead2'});

/** egg pops from the nest chicken: [start time, side drift] (times = claps of the farmers) */
export const POPS: number[] = (() => { const a: number[] = [];
  for (let t = 0.45; t < 3.45; t += 0.5) a.push(t);          // hook + aplaude
  for (let t = 6.2; t < 8.2; t += 0.32) a.push(t);           // palmas: whole farm clapping
  for (let t = 39.9; t < 43.2; t += 0.55) a.push(t);         // bordao (loop to the hook)
  return a; })();
export const MACH_CLAPS = (t0: number, t1: number, hz: number) => { const a: number[] = []; for (let t = t0; t < t1; t += 1 / hz) a.push(t); return a; };

function chicken(white = true) {
  const g = new THREE.Group(), body = lookToon({color: white ? '#fbf7ee' : '#c8743a'}), red = lookToon({color: '#e0302a'}), yel = lookToon({color: '#f2b02a'});
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14), body); b.scale.set(1.25, 1, 0.95); b.position.y = 0.24; g.add(b);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.26, 10), body); tail.position.set(-0.24, 0.36, 0); tail.rotation.z = 0.9; g.add(tail);
  const head = new THREE.Group(); head.position.set(0.2, 0.45, 0); g.add(head);
  const h = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), body); head.add(h);
  for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), red); c.position.set(-0.04 + i * 0.04, 0.1 + (i === 1 ? 0.02 : 0), 0); head.add(c); }
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.08, 8), yel); beak.rotation.z = -Math.PI / 2; beak.position.set(0.12, -0.01, 0); head.add(beak);
  const wat = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), red); wat.scale.y = 1.6; wat.position.set(0.09, -0.07, 0); head.add(wat);
  for (const z of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), lookToon({color: '#ffffff'})); e.position.set(0.075, 0.03, z * 0.045); head.add(e);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), lookToon({color: '#1a1414'})); p.position.set(0.1, 0.03, z * 0.05); head.add(p);
    const wing = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), body); wing.scale.set(1.2, 0.7, 0.3); wing.position.set(-0.02, 0.26, z * 0.18); g.add(wing);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.1, 5), yel); leg.position.set(0.02, 0.05, z * 0.06); g.add(leg); }
  return {g, head, body: b};
}
function egg(m: THREE.Material) { const e = new THREE.Mesh(EGG_GEO, m); e.castShadow = true; return e; }
function clockFace(h: number, m: number) { const [c, g] = cv(256, 256); g.translate(128, 128); g.fillStyle = '#fbf3dc'; g.beginPath(); g.arc(0, 0, 118, 0, 7); g.fill();
  g.lineWidth = 12; g.strokeStyle = '#3a2418'; g.stroke(); g.fillStyle = '#3a2418'; g.font = 'bold 34px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; g.fillText(String(i), Math.sin(a) * 88, -Math.cos(a) * 88); }
  const hand = (a: number, L: number, wd: number, col: string) => { g.strokeStyle = col; g.lineWidth = wd; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(a) * L, -Math.cos(a) * L); g.stroke(); };
  hand((h % 12 + m / 60) / 12 * Math.PI * 2, 55, 12, '#3a2418'); hand(m / 60 * Math.PI * 2, 82, 8, '#d0302a'); return T(c); }
const signM = (lines: [string, number, string?][], W: number, H: number, bg = '#241726') => new THREE.Mesh(new THREE.PlaneGeometry(W, H), lookToon({color: '#ffffff', map: page(lines, {w: 512, h: Math.round(512 * H / W), rule: false, bg})}));
function glove(col: string) { const g = new THREE.Group(), m = lookToon({color: col});
  const p = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), m); p.scale.set(1, 1.15, 0.7); g.add(p);
  const th = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), m); th.scale.set(1, 1.4, 0.8); th.position.set(0.15, -0.02, 0); th.rotation.z = -0.6; g.add(th);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.1, 14), lookToon({color: '#f4ead6'})); cuff.position.y = -0.2; g.add(cuff); return g; }
function spriteTxt(txt: string, col = '#ffffff', size = 96, wpx = 128) { const [c, g] = cv(wpx, 128); g.fillStyle = col; g.strokeStyle = '#1a1414'; g.lineWidth = 8; g.font = `bold ${size}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.strokeText(txt, wpx / 2, 66); g.fillText(txt, wpx / 2, 66); const s = new THREE.Sprite(new THREE.SpriteMaterial({map: T(c), transparent: true, depthWrite: false})); s.layers.set(NOINK); return s; }

export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const Rr = useMemo(() => {
    const rnd = RND(23), wood = lookToon({color: '#9a6a3c'}), dark = lookToon({color: '#6a4426'}), em = eggMat();
    // coop shed behind the nest + hay box + clock
    const coop = new THREE.Group(); { const wall = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.1, 1.2), lookToon({color: '#b8562f'})); wall.position.y = 1.05; coop.add(wall);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.12, 1.7), dark); roof.position.set(0, 2.2, 0.1); roof.rotation.x = -0.18; coop.add(roof);
      for (const x of [-1.1, 1.1]) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.1, 0.04), lookToon({color: '#f4ead6'})); d.position.set(x, 0.75, 0.61); coop.add(d); }
      const sgn = signM([['GALINHEIRO', 0.5, '#f2d27a']], 1.5, 0.32); sgn.position.set(0, 1.85, 0.62); coop.add(sgn);
      for (let i = 0; i < 9; i++) { const pl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.0, 0.02), dark); pl.position.set(-1.6 + i * 0.4, 1.0, 0.605); coop.add(pl); } }
    const hay = new THREE.Group(); { const bx = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.42, 0.55), wood); bx.position.y = 0.21; hay.add(bx);
      for (let i = 0; i < 26; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.2, 3), lookToon({color: i % 2 ? '#e8c462' : '#d6a840'})); s.position.set((rnd() - 0.5) * 0.7, 0.44, (rnd() - 0.5) * 0.5); s.rotation.set(rnd() * 2, rnd() * 3, 1.2 + rnd()); s.layers.set(NOINK); hay.add(s); } }
    const hen = chicken(true), hens = Array.from({length: 34}, (_, i) => chicken(i % 3 !== 0));
    const henXY = hens.map(() => [rnd(), rnd(), rnd()]);
    const clk = new THREE.Mesh(new THREE.CircleGeometry(0.32, 32), new THREE.MeshBasicMaterial({map: clockFace(5, 0), toneMapped: false}));
    const eggs = Array.from({length: 40}, () => egg(em));
    // work card (blue booklet)
    const card = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.46), lookToon({color: '#ffffff', map: page([['CARTEIRA DE', 0.16, '#f4ead6'], ['TRABALHO', 0.28, '#f4ead6'], ['★', 0.48, '#f2d27a'], ['APLAUDIDOR', 0.7, '#f2d27a'], ['assinada ✓', 0.86, '#bfe3d8']], {w: 256, h: 346, bg: '#2a4f8a', rule: false})}));
    // glove stall
    const stall = new THREE.Group(); { const ct = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.95, 0.8), wood); ct.position.y = 0.48; stall.add(ct);
      for (const x of [-1.25, 1.25]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.5, 6), dark); p.position.set(x, 1.25, -0.3); stall.add(p); }
      const [ac, ag] = cv(256, 64); for (let i = 0; i < 8; i++) { ag.fillStyle = i % 2 ? '#f4ead6' : '#d0302a'; ag.fillRect(i * 32, 0, 32, 64); }
      const aw = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.9), lookToon({color: '#ffffff', map: T(ac), side: THREE.DoubleSide} as any)); aw.position.set(0, 2.4, 0.05); aw.rotation.x = -0.9; stall.add(aw);
      const sg = signM([['LOJA DA VILA', 0.5, '#f2d27a']], 1.8, 0.34); sg.position.set(0, 2.05, -0.28); stall.add(sg);
      const tag = signM([['LUVA ACOLCHOADA', 0.38, '#241726'], ['PROMOÇÃO!', 0.78, '#d0302a']], 1.1, 0.42, '#fbf3dc'); tag.position.set(0.55, 0.62, 0.41); stall.add(tag); }
    const gloves = ['#d0302a', '#f2b02a', '#3f7fd0', '#3fae4a', '#d0302a', '#f2b02a'].map((c) => glove(c));
    // kitchen
    const stove = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.9, 0.65), lookToon({color: '#e8eef2'}, 0.7)); b.position.y = 0.45; stove.add(b);
      const oven = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.4), lookToon({color: '#2b2b30'})); oven.position.set(0, 0.42, 0.33); stove.add(oven);
      for (const x of [-0.25, 0.25]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 6, 18), lookToon({color: '#2b2b30'})); r.rotation.x = Math.PI / 2; r.position.set(x, 0.91, 0.05); stove.add(r); } }
    const pot = new THREE.Group(); { const m = lookToon({color: '#8f9aa6'}, 0.9); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.34, 24, 1, true), m); p.position.y = 0.17; pot.add(p);
      const bt = new THREE.Mesh(new THREE.CircleGeometry(0.25, 24), m); bt.rotation.x = -Math.PI / 2; bt.position.y = 0.01; pot.add(bt);
      for (const s of [-1, 1]) { const hd = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 6, 12, Math.PI), lookToon({color: '#2b2b30'})); hd.position.set(s * 0.3, 0.3, 0); hd.rotation.z = s * Math.PI / 2; pot.add(hd); } }
    const potHen = chicken(true); potHen.g.scale.setScalar(0.85);
    const law = signM([['LEI Nº 1', 0.2, '#f2d27a'], ['PROIBIDO', 0.48, '#ffffff'], ['APLAUDIR', 0.68, '#ffffff'], ['NA COZINHA', 0.87, '#e9a0a0']], 1.1, 0.9, '#8a2020');
    // the applause machine
    const mach = new THREE.Group(), arms: THREE.Group[] = []; { const frame = lookToon({color: '#7a5a3c'}), metal = lookToon({color: '#8f9aa6'}, 0.9);
      for (const x of [-0.85, 0.85]) for (const z of [-0.3, 0.3]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.9, 0.08), frame); p.position.set(x, 0.95, z); mach.add(p); }
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.1, 0.7), frame); top.position.y = 1.9; mach.add(top);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.25, 0.7), lookToon({color: '#5f8c86'})); base.position.y = 0.12; mach.add(base);
      const gear = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 12), metal); gear.rotation.x = Math.PI / 2; gear.position.set(0, 1.62, 0.36); mach.add(gear); (mach as any).gear = gear;
      for (let r = 0; r < 3; r++) for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(s * 0.8, 0.55 + r * 0.45, 0.32); mach.add(a);
        const rod = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.05), metal); rod.position.x = -s * 0.31; a.add(rod);
        const gl = glove(['#d0302a', '#f2b02a', '#3f7fd0'][r]); gl.scale.setScalar(0.62); gl.position.x = -s * 0.66; gl.rotation.z = s * Math.PI / 2; a.add(gl); arms.push(a); }
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.2), lookToon({color: '#e9b949'})); box.position.set(-1.25, 1.0, 0.25); mach.add(box);
      const dial = new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), new THREE.MeshBasicMaterial({map: (() => { const [c, g] = cv(128, 128); g.fillStyle = '#fbf3dc'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill();
        g.fillStyle = '#3fae4a'; g.beginPath(); g.moveTo(64, 64); g.arc(64, 64, 58, Math.PI * 0.8, Math.PI * 1.3); g.fill(); g.fillStyle = '#d0302a'; g.beginPath(); g.moveTo(64, 64); g.arc(64, 64, 58, Math.PI * 1.75, Math.PI * 2.2); g.fill();
        g.fillStyle = '#1a1414'; g.font = 'bold 20px Arial'; g.textAlign = 'center'; g.fillText('MÁX', 98, 40); return T(c); })(), toneMapped: false}));
      dial.position.set(-1.25, 1.02, 0.355); mach.add(dial);
      const needle = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.13, 0.01), lookToon({color: '#1a1414'})); needle.geometry.translate(0, 0.065, 0); needle.position.set(-1.25, 1.02, 0.365); mach.add(needle); (mach as any).needle = needle;
      const lbl = signM([['MÁQUINA DE APLAUDIR', 0.5, '#f2d27a']], 1.7, 0.26); lbl.position.set(0, 2.08, 0.36); mach.add(lbl); }
    const lantern = new THREE.Group(); { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.22, 10), new THREE.MeshBasicMaterial({color: '#ffd27a', toneMapped: false})); lantern.add(b);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.08, 10), lookToon({color: '#2b2b30'})); cap.position.y = 0.15; lantern.add(cap); }
    const lampLight = new THREE.PointLight('#ffb35a', 9, 7, 1.4);
    const moon = new THREE.Mesh(new THREE.CircleGeometry(4, 32), new THREE.MeshBasicMaterial({color: '#fff6d8', toneMapped: false, fog: false})); moon.layers.set(NOINK);
    const zs = [0, 1, 2].map(() => spriteTxt('Z', '#bfe6ff'));
    // farm house + eggs on the roof, chimney smoke
    const house = new THREE.Group(); { const wl = new THREE.Mesh(new THREE.BoxGeometry(4, 2.6, 3), lookToon({color: '#f1e2c4'})); wl.position.y = 1.3; house.add(wl);
      const rg = new THREE.CylinderGeometry(2.25, 2.25, 4.4, 3, 1); const roof = new THREE.Mesh(rg, lookToon({color: '#b8452f'})); roof.rotation.z = Math.PI / 2; roof.rotation.y = 0; roof.scale.set(1, 1, 0.6); roof.position.y = 2.6 + 0.55; house.add(roof);
      const dr = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.6), lookToon({color: '#6a4426'})); dr.position.set(0.6, 0.8, 1.51); house.add(dr);
      for (const x of [-1.2]) { const wn = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.7), lookToon({color: '#7ab0d0'})); wn.position.set(x, 1.6, 1.51); house.add(wn); }
      const ch = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.0, 0.4), lookToon({color: '#8a5a44'})); ch.position.set(1.2, 3.6, -0.4); house.add(ch); }
    const roofEggs = new THREE.InstancedMesh(EGG_GEO, em, 140); roofEggs.castShadow = true; { const m = new THREE.Matrix4();
      for (let i = 0; i < 140; i++) { const x = -2 + rnd() * 4, side = rnd() < 0.5 ? -1 : 1, u = rnd(), z = side * (0.15 + u * 1.45), y = 2.6 + 1.1 * (1 - u) + 0.07;
        m.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, rnd() * 3)), new THREE.Vector3(1.6, 1.6, 1.6)); roofEggs.setMatrixAt(i, m); } }
    const smoke = Array.from({length: 6}, () => { const [c, g] = cv(64, 64); const rg = g.createRadialGradient(32, 32, 2, 32, 32, 30); rg.addColorStop(0, 'rgba(240,236,230,.8)'); rg.addColorStop(1, 'rgba(240,236,230,0)'); g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({map: T(c), transparent: true, depthWrite: false})); s.layers.set(NOINK); return s; });
    // well
    const well = new THREE.Group(); { const st = lookToon({color: '#9c958a'}); const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.75, 0.8, 20, 1, true), st); ring.position.y = 0.4; well.add(ring);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.08, 8, 24), st); rim.rotation.x = Math.PI / 2; rim.position.y = 0.8; well.add(rim);
      for (const x of [-0.72, 0.72]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.9, 0.09), dark); p.position.set(x, 0.95, 0); well.add(p); }
      const rf = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.7, 3, 1), lookToon({color: '#b8452f'})); rf.rotation.z = Math.PI / 2; rf.scale.set(1, 1, 0.45); rf.position.y = 2.05; well.add(rf);
      const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.22, 12), wood); bucket.position.set(0.35, 1.25, 0); well.add(bucket); }
    const wellEggs = new THREE.InstancedMesh(EGG_GEO, em, 120); wellEggs.castShadow = true; { const m = new THREE.Matrix4();
      for (let i = 0; i < 120; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 0.68, y = 0.78 + (0.55 - r * 0.7) * rnd() + 0.05;
        m.compose(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, rnd() * 3)), new THREE.Vector3(1.5, 1.5, 1.5)); wellEggs.setMatrixAt(i, m); } }
    // road avalanche + city sign
    const roadEggs = new THREE.InstancedMesh(EGG_GEO, em, 260); roadEggs.castShadow = true; roadEggs.frustumCulled = false; const roadS = Array.from({length: 260}, () => [rnd(), rnd(), rnd(), rnd()]);
    const citySign = new THREE.Group(); { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.8, 6), dark); p.position.y = 0.9; citySign.add(p);
      const b = signM([['← CIDADE 2 km', 0.55, '#ffffff']], 1.4, 0.4, '#2f7a3a'); b.position.y = 1.65; b.position.z = 0.05; citySign.add(b); }
    // egg pile with Tião's hand
    const pile = new THREE.InstancedMesh(EGG_GEO, em, 520); pile.castShadow = true; { const m = new THREE.Matrix4();
      for (let i = 0; i < 520; i++) { const a = rnd() * 6.28, u = Math.sqrt(rnd()), r = u * 1.35, y = Math.max(0.05, 1.45 * Math.sqrt(Math.max(0, 1 - u * u)) - rnd() * 0.1);
        m.compose(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r * 0.85), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, rnd() * 3)), new THREE.Vector3(1.9, 1.9, 1.9)); pile.setMatrixAt(i, m); } }
    const arm = new THREE.Group(); { const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.5, 10), lookToon({color: '#5f8c86'})); sl.position.y = 0.25; arm.add(sl);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), lookToon({color: '#f0c8a0'})); hd.scale.set(0.9, 1.2, 0.6); hd.position.y = 0.58; arm.add(hd);
      for (let i = 0; i < 4; i++) { const fg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.12, 6), lookToon({color: '#f0c8a0'})); fg.position.set(-0.06 + i * 0.04, 0.72, 0); arm.add(fg); } }
    const rain = new THREE.InstancedMesh(EGG_GEO, em, 200); rain.castShadow = true; rain.frustumCulled = false; const rainS = Array.from({length: 200}, () => [rnd(), rnd(), rnd(), rnd()]);
    const timer = (() => { const [c, g] = cv(256, 128); const tx = T(c); const s = new THREE.Sprite(new THREE.SpriteMaterial({map: tx, transparent: true, depthWrite: false, depthTest: false})); s.layers.set(NOINK); s.renderOrder = 12; return {s, c, g, tx, last: ''}; })();
    // birds
    const birds = Array.from({length: 7}, () => spriteTxt('︶', '#2b2b30', 70));
    const rs = rays(), stz = stars(4);
    return {coop, hay, hen, hens, henXY, clk, eggs, card, stall, gloves, stove, pot, potHen, law, mach, arms, lantern, lampLight, moon, zs, house, roofEggs, smoke, well, wellEggs, roadEggs, roadS, citySign, pile, arm, rain, rainS, timer, birds, rs, stz};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f), who = (n: string) => st.people.find((p) => p.who === n);
  const glowAt = (p: THREE.Vector3, k: number, sc: number) => { Rr.rs.position.copy(p); Rr.rs.lookAt(cam); Rr.rs.rotateZ(t * 0.6); Rr.rs.scale.setScalar(Math.max(0.001, sc * k)); (Rr.rs.material as THREE.MeshBasicMaterial).opacity = 0.7 * k; P(Rr.rs, 'rays');
    Rr.stz.forEach((s, i) => { const a = t * 3 + i * 1.6; s.position.set(p.x + Math.cos(a) * sc * 0.35, p.y + 0.18 * sc * Math.sin(a * 1.3), p.z + Math.sin(a) * sc * 0.12); s.scale.setScalar(0.15 * sc * k * (0.6 + 0.4 * Math.sin(t * 9 + i))); s.material.rotation = a; P(s, 'rst' + i); }); };
  const hand = (n: string, dx = 0.3, dy = -0.3) => { const c = who(n); if (!c) return null; const q = charPts(c, f, cam); return q.chin.clone().add(new THREE.Vector3(dx, dy, 0.2)); };
  const night = st.loc === 'campo' && t >= R.maximo && t < R.telhado;
  // henAnim: bob + peck; squash on each pop
  const henAnim = (h: ReturnType<typeof chicken>, tt: number, pops: number[], seed = 0) => { let sq = 0; for (const p of pops) { const d = tt - p; if (d > -0.12 && d < 0.2) sq = Math.max(sq, Math.sin(Math.PI * (d + 0.12) / 0.32)); }
    h.body.scale.set(1.25 + 0.12 * sq, 1 - 0.14 * sq, 0.95 + 0.08 * sq); h.head.position.y = 0.45 - 0.05 * sq + 0.015 * Math.sin(tt * 7 + seed); h.head.rotation.z = 0.25 * Math.max(0, Math.sin(tt * 3.1 + seed)) ** 6 - 0.2 * sq; };
  if (st.loc === 'campo') {
    // farm set dressing (always there, so the world is continuous)
    Rr.coop.position.set(NEST[0], 0, NEST[2] - 1.35); P(Rr.coop, 'coop');
    Rr.hay.position.set(...NEST); P(Rr.hay, 'hay');
    Rr.hen.g.position.set(NEST[0], 0.44, NEST[2]); Rr.hen.g.rotation.y = -1.25; henAnim(Rr.hen, t, POPS); P(Rr.hen.g, 'hen');
    Rr.clk.position.set(NEST[0] + 1.1, 1.75, NEST[2] - 0.73); P(Rr.clk, 'clk');
    // popped eggs: ballistic arc toward the camera side, real bounces, roll to a stop
    let ne = 0; for (const p0 of POPS) { const d = t - p0; if (d < 0 || d > 6 || ne >= Rr.eggs.length) continue; const e = Rr.eggs[ne++], k = ne * 1.7; e.scale.setScalar(1.6);
      const vx = 0.35 * Math.sin(k), vz = 0.55 + 0.25 * Math.cos(k * 1.3), b = ballDrop(d, 0.62, 1.6, 0.07, 0.45), tr = 1 - Math.exp(-d * 2.2);
      e.position.set(NEST[0] - 0.18 + vx * tr / 2.2 * 2.2, b.y, NEST[2] + 0.1 + vz * tr / 2.2 * 2.2); e.rotation.set(d * 6 * (1 - tr), 0, d * 4 * (1 - tr) + k); P(e, 'egg' + ne);
      if (d < 0.25) glowAt(new THREE.Vector3(NEST[0] - 0.2, 0.62, NEST[2] + 0.15), 0.5 * (1 - d / 0.25), 0.5); }
    Rr.stall.position.set(...SHOP); P(Rr.stall, 'stall');
    Rr.gloves.forEach((g, i) => { g.position.set(SHOP[0] - 0.95 + (i % 3) * 0.42, 1.12 + Math.floor(i / 3) * 0.42 + 0.01 * Math.sin(t * 3 + i), SHOP[2] + 0.1); g.scale.setScalar(0.9); P(g, 'gl' + i); });
    Rr.mach.position.set(...MACH); P(Rr.mach, 'mach');
    { const on = t >= w('maximo', 'Ligou'), hz = t < R.maximo ? 2 : on ? 7 : 2.5, run = t >= R.maquina && t < R.vila + 0.01 || t >= R.aplauso;
      Rr.arms.forEach((a, i) => { const s = i % 2 ? 1 : -1, ph = run ? Math.max(0, Math.sin(t * hz * Math.PI * 2 + Math.floor(i / 2) * 0.7)) : 0; a.rotation.y = s * (0.15 + 0.5 * (1 - ph)); });
      (Rr.mach as any).gear.rotation.y = run ? t * hz * 3 : 0; (Rr.mach as any).needle.rotation.z = on ? -1.0 + 0.04 * Math.sin(t * 40) : 0.9; }
    Rr.house.position.set(...HOUSE); P(Rr.house, 'house');
    if (t >= R.telhado) { Rr.roofEggs.position.set(...HOUSE); Rr.roofEggs.instanceMatrix.needsUpdate = true; P(Rr.roofEggs, 'roofEggs'); }
    Rr.smoke.forEach((s, i) => { const u = (t * 0.25 + i / 6) % 1; s.position.set(HOUSE[0] + 1.2 + u * 0.8, 4.2 + u * 2.4, HOUSE[2] - 0.4); s.scale.setScalar(0.4 + u * 1.2); s.material.opacity = 0.7 * (1 - u); P(s, 'sm' + i); });
    Rr.well.position.set(...WELL); P(Rr.well, 'well');
    if (t >= R.telhado) { Rr.wellEggs.position.set(...WELL); P(Rr.wellEggs, 'wellEggs'); }
    Rr.citySign.position.set(-3.2, 0, 4.3); P(Rr.citySign, 'csign');
    // birds over the field
    Rr.birds.forEach((b, i) => { const x = -30 + ((t * (2.4 + i * 0.3) + i * 9) % 60); b.position.set(x, 8 + i * 0.7 + Math.sin(t * 2 + i) * 0.3, -14 - i * 3); b.scale.set(0.9, 0.45, 1); b.material.opacity = night ? 0 : 1; P(b, 'bird' + i); });
  }
  if (sh === 'carteira') { const h = hand('youngman', 0.34, -0.12); if (h) { Rr.card.position.copy(h); Rr.card.lookAt(cam); P(Rr.card, 'card'); glowAt(h.clone(), 0.5, 0.45); } }
  if (sh === 'luva') glowAt(new THREE.Vector3(SHOP[0] - 0.55, 1.35, SHOP[2] + 0.2), 0.55, 0.9);
  if (st.loc === 'sala') { Rr.stove.position.set(...STOVE); P(Rr.stove, 'stove'); Rr.pot.position.set(STOVE[0] - 0.25, 0.92, STOVE[2] + 0.05); P(Rr.pot, 'pot');
    Rr.law.position.set(-0.3, 1.75, -2.96); P(Rr.law, 'law');
    if (sh === 'panela') { Rr.potHen.g.position.set(STOVE[0] - 0.25, 1.02, STOVE[2] + 0.05); Rr.potHen.g.rotation.y = -1.3; henAnim(Rr.potHen, t, [w('panela', 'bota')]); P(Rr.potHen.g, 'potHen');
      const d = t - w('panela', 'bota'); if (d > 0) { const e = Rr.eggs[0]; e.position.set(STOVE[0] - 0.3, 1.0 + Math.max(0, 0.25 - d * 0.6) + 0.04 * Math.abs(Math.sin(d * 9)) * Math.exp(-d * 3), STOVE[2] + 0.12); P(e, 'potEgg'); glowAt(e.position.clone(), clamp01(1 - d), 0.5); } }
    else glowAt(new THREE.Vector3(-0.3, 1.75, -2.9), 0.45, 0.9); }
  // night: moon + lantern + snoring Zs
  if (night) { Rr.moon.position.set(MACH[0] - 30, 30, -90); Rr.moon.lookAt(cam); P(Rr.moon, 'moon');
    Rr.lantern.position.set(MACH[0] - 1.25, 1.5, MACH[2] + 0.3); P(Rr.lantern, 'lant'); Rr.lampLight.position.set(MACH[0] - 1.2, 1.6, MACH[2] + 0.6); P(Rr.lampLight, 'lampL'); }
  if (sh === 'dormir') { const c = who('rancher'); if (c) { const q = charPts(c, f, cam); Rr.zs.forEach((z, i) => { const u = (t * 0.6 + i / 3) % 1; z.position.copy(q.top).add(new THREE.Vector3(0.25 + u * 0.4, 0.1 + u * 0.7, 0)); z.scale.setScalar(0.12 + u * 0.2); z.material.opacity = Math.sin(Math.PI * u); P(z, 'z' + i); }); } }
  if (sh === 'maximo') glowAt(new THREE.Vector3(MACH[0] - 1.25, 1.02, MACH[2] + 0.4), 0.6, 0.45);
  // road avalanche: eggs rolling down the road toward the city (x -> negative), spinning by the distance travelled
  if (sh === 'ladeira' || sh === 'vila') { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), d0 = t - R.ladeira;
    Rr.roadS.forEach(([a, b, c, e], i) => { const sp = 3.2 + a * 2.0, x = 6 - (d0 + b * 1.2) * sp - c * 3, z = -1.2 + e * 4.4, ang = -(x / 0.2);
      const hop = 0.04 * Math.abs(Math.sin(ang * 0.05 + i)); q.setFromEuler(new THREE.Euler(0, 0, ang)); m.compose(new THREE.Vector3(x, 0.2 + hop * 3, z), q, new THREE.Vector3(2.9, 2.9, 2.9)); Rr.roadEggs.setMatrixAt(i, m); });
    Rr.roadEggs.instanceMatrix.needsUpdate = true; P(Rr.roadEggs, 'roadEggs'); }
  // the region's chickens all laying at once: egg rain
  if (sh === 'galinhas' || sh === 'pilha') { Rr.hens.forEach((h, i) => { const [a, b, c] = Rr.henXY[i], x = MACH[0] - 7 + a * 14, z = MACH[2] - 1.5 + b * 6.5;
      if (Math.abs(x - MACH[0] + 1) < 1.1 && Math.abs(z - MACH[2] - 1.2) < 1.2) return; h.g.position.set(x, 0, z); h.g.scale.setScalar(1.5); h.g.rotation.y = c * 6.28; henAnim(h, t * (1 + c), [Math.floor(t * 3 + c * 3) / 3], i); P(h.g, 'hn' + i); }); }
  if (sh === 'galinhas') { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), d0 = t - R.galinhas;
    Rr.rainS.forEach(([a, b, c, e], i) => { const u = ((d0 * (0.7 + c * 0.5)) + e) % 1.0, x = MACH[0] - 6 + a * 12, z = MACH[2] - 1 + b * 5.5, y = 6.0 * u * (1.6 - u) + 0.05;
      q.setFromEuler(new THREE.Euler(u * 9 + i, u * 7, 0)); m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(2.2, 2.2, 2.2)); Rr.rain.setMatrixAt(i, m); });
    Rr.rain.instanceMatrix.needsUpdate = true; P(Rr.rain, 'rain'); }
  if (sh === 'pilha' || sh === 'bordao' && false) { Rr.pile.position.set(...PILE); P(Rr.pile, 'pile');
    Rr.arm.position.set(PILE[0] + 0.1, 1.25, PILE[2] + 0.2); Rr.arm.rotation.z = 0.25 * Math.sin(t * 6); P(Rr.arm, 'arm'); }
  // 5-minute applause timer over the crowd
  if (sh === 'minutos' || sh === 'aplauso' && t > w('aplauso', 'pé.') - 0.1) { const el = sh === 'minutos' ? clamp01((t - R.minutos) / 1.2) * 300 : 0, txt = `${Math.floor(el / 60)}:${String(Math.floor(el % 60)).padStart(2, '0')}`;
    if (Rr.timer.last !== txt) { const g = Rr.timer.g; g.clearRect(0, 0, 256, 128); g.fillStyle = 'rgba(20,16,30,.85)'; g.beginPath(); g.roundRect(6, 6, 244, 116, 28); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke();
      g.fillStyle = el >= 300 ? '#f2d27a' : '#ffffff'; g.font = 'bold 76px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 128, 68); Rr.timer.tx.needsUpdate = true; Rr.timer.last = txt; }
    Rr.timer.s.position.set(MACH[0] - 1.0, 2.75, MACH[2] + 1.2); Rr.timer.s.scale.set(1.2, 0.6, 1); P(Rr.timer.s, 'timer'); }
  return <>{out}</>;
};
