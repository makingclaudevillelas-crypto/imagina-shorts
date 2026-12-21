// Story props "A loja dos segredos – Parte 3": kitchen table + red book + mum's cup, the owner portrait that flips to MUM,
// the store desk (flashback), Biscoito the dog carrying a page, flying pages, the knocking door, the glued vase, the denture gift.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {rays, stars, page, cv, T, sm, clamp01, RND, dog} from '../../engine/kits/props/common';
import {bubble, setBubble, type Icon} from '../../engine/kits/props/bubbles';
import {drawWood, rep} from '../../engine/look/draw';
import {stage, TABLE, VASE} from './stage';

const w = (shot: string, word: string, n = 1) => wordT(shot, word, n);
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const rnd = RND(4), wd = lookToon({color: '#ffffff', map: rep(drawWood('#9a6a3c', {planks: 3, seed: 4}), 1, 1)});
    const table = new THREE.Group(); { const top = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.85), wd); top.position.y = 0.76; table.add(top);
      for (const x of [-0.58, 0.58]) for (const z of [-0.36, 0.36]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.74, 0.06), wd); l.position.set(x, 0.37, z); table.add(l); }
      const [cc, cg] = cv(256, 256); cg.fillStyle = '#fbf6ea'; cg.fillRect(0, 0, 256, 256); cg.fillStyle = '#d0532f'; cg.globalAlpha = 0.5; for (let i = 0; i < 8; i++) { cg.fillRect(i * 32, 0, 16, 256); cg.fillRect(0, i * 32, 256, 16); } cg.globalAlpha = 1;
      const cloth = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.012, 0.95), lookToon({color: '#ffffff', map: T(cc)})); cloth.position.y = 0.79; table.add(cloth);
      const cup = new THREE.Group(); const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.08, 18), lookToon({color: '#f6f1e6'}, 0.5)); c1.position.y = 0.04; cup.add(c1);
      const tea = new THREE.Mesh(new THREE.CircleGeometry(0.045, 18), lookToon({color: '#a8642a'})); tea.rotation.x = -Math.PI / 2; tea.position.y = 0.075; cup.add(tea);
      const hd = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.007, 6, 12), lookToon({color: '#f6f1e6'})); hd.position.set(0.055, 0.045, 0); cup.add(hd);
      const sau = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.01, 20), lookToon({color: '#f6f1e6'})); cup.add(sau);
      cup.position.set(0.18, 0.8, 0.08); table.add(cup);
      for (const x of [-0.75, 0.75]) { const ch = new THREE.Group(); const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.42), wd); s2.position.y = 0.45; ch.add(s2);
        const bkr = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.5, 0.42), wd); bkr.position.set(x < 0 ? -0.19 : 0.19, 0.7, 0); ch.add(bkr);
        for (const lx of [-0.18, 0.18]) for (const lz of [-0.18, 0.18]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.45, 0.035), wd); l.position.set(lx, 0.225, lz); ch.add(l); }
        ch.position.set(x, 0, 0); table.add(ch); } }
    const book = new THREE.Group(); { const cov = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.03, 0.34), lookToon({color: '#b3222a'}, 0.4)); book.add(cov);
      const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.3), lookToon({color: '#ffffff', map: page([['SEGREDOS', 0.12, '#b3222a'], ['quebrei o', 0.45], ['vaso da vó', 0.57]], {w: 256, h: 340})})); pg.rotation.x = -Math.PI / 2; pg.position.y = 0.017; book.add(pg); }
    // portrait that flips from "?" to mum
    const mkFace = (q: boolean) => { const [c, g] = cv(256, 320); g.fillStyle = '#d8c8a8'; g.fillRect(0, 0, 256, 320);
      if (q) { g.fillStyle = '#2b2430'; g.beginPath(); g.arc(128, 120, 62, 0, 7); g.fill(); g.fillRect(50, 190, 156, 140); g.fillStyle = '#f2d27a'; g.font = 'bold 120px Georgia'; g.textAlign = 'center'; g.fillText('?', 128, 160); }
      else { g.fillStyle = '#d0532f'; g.fillRect(50, 200, 156, 130); g.fillStyle = '#7a3b22'; g.beginPath(); g.arc(128, 120, 72, Math.PI, 0); g.fill(); g.fillRect(56, 116, 30, 70); g.fillRect(170, 116, 30, 70);
        g.fillStyle = '#fdf9f6'; g.strokeStyle = '#241726'; g.lineWidth = 6; g.beginPath(); g.arc(128, 128, 60, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#241726';
        for (const x of [106, 150]) { g.beginPath(); g.arc(x, 122, 7, 0, 7); g.fill(); } g.beginPath(); g.arc(128, 145, 18, 0.2, Math.PI - 0.2); g.stroke();
        g.fillStyle = '#2f6f73'; g.fillRect(70, 50, 116, 26); } return T(c); };
    const portrait = new THREE.Group(), pfM = lookToon({color: '#ffffff', map: mkFace(true)}); { const fr = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.76, 0.04), lookToon({color: '#8a6a2a'}, 0.7)); portrait.add(fr);
      const pi = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.66), pfM); pi.position.z = 0.022; portrait.add(pi);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.08), lookToon({color: '#ffffff', map: page([['A DONA', 0.65]], {w: 256, h: 52, rule: false, bg: '#e9b949'})})); pl.position.set(0, -0.46, 0.02); portrait.add(pl); }
    const faces = [mkFace(true), mkFace(false)];
    // store desk (flashback)
    const desk = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.75, 0.6), lookToon({color: '#7a3b22'})); b.position.y = 0.375; desk.add(b);
      const tp = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.06, 0.7), lookToon({color: '#4a2416'})); tp.position.y = 0.78; desk.add(tp);
      const bk = book.clone(); bk.position.set(-0.05, 0.825, 0.05); desk.add(bk); }
    const opening = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.36), lookToon({color: '#ffffff', map: page([['INAUGURAÇÃO', 0.65, '#f2d27a']], {w: 512, h: 140, rule: false, bg: '#2b1e3a'})}));
    // dog + page in mouth
    const dg = dog('#c98a4a'), dpg = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.26), new THREE.MeshBasicMaterial({map: page([['SEGREDO', 0.2, '#b3222a']], {w: 128, h: 160}), side: THREE.DoubleSide, color: '#e8e0d0'}));
    const pTex = page([['SEGREDO', 0.2, '#b3222a']], {w: 128, h: 160}), pm = new THREE.MeshBasicMaterial({map: pTex, side: THREE.DoubleSide, color: '#e8e0d0'});
    const pages = Array.from({length: 30}, () => new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.44), pm)), seeds = pages.map(() => [rnd(), rnd(), rnd(), rnd()]);
    // glued vase on a pedestal
    const vase = new THREE.Group(); { const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.85, 16), lookToon({color: '#efe6d4'})); ped.position.y = 0.425; vase.add(ped);
      const pts = [[0.0, 0], [0.12, 0.02], [0.17, 0.12], [0.16, 0.24], [0.09, 0.34], [0.07, 0.42], [0.1, 0.46]].map(([x, y]) => new THREE.Vector2(x, y));
      const v = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), lookToon({color: '#3f7fd0', side: THREE.DoubleSide} as any, 0.8)); v.position.y = 0.85; vase.add(v);
      const crackM = new THREE.MeshBasicMaterial({color: '#f2d27a'}); for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.12, 0.008), crackM); const a = i * 1.3; c.position.set(Math.cos(a) * 0.165, 0.97 + (i % 3) * 0.06, Math.sin(a) * 0.165); c.rotation.set(0, -a, 0.5 * (i % 2 ? 1 : -1)); vase.add(c); } }
    // gift box + dentures
    const gift = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.3), lookToon({color: '#b3222a'})); gift.add(b); const rb = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.21, 0.05), lookToon({color: '#f2c23a'})); gift.add(rb); const rb2 = rb.clone(); rb2.rotation.y = Math.PI / 2; gift.add(rb2);
      const tg = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.08), lookToon({color: '#ffffff', map: page([['DE GRAÇA', 0.65, '#b3222a']], {w: 256, h: 100, rule: false, bg: '#fbf3dc'})})); tg.position.set(0, 0, 0.16); gift.add(tg); }
    const teeth = new THREE.Group(); { const gum = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.025, 8, 20, Math.PI), lookToon({color: '#f48fb1'})); gum.rotation.x = Math.PI / 2; teeth.add(gum);
      for (let i = 0; i < 9; i++) { const a = Math.PI * (i + 0.5) / 9, tt = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.03, 0.016), lookToon({color: '#ffffff'}, 0.8)); tt.position.set(Math.cos(a) * 0.07, 0.022, Math.sin(a) * 0.07); tt.rotation.y = -a; teeth.add(tt); } }
    const rs = rays(), stz = stars(3), bubs = [0, 1, 2].map(() => bubble());
    return {table, book, portrait, pfM, faces, desk, opening, dg, dpg, pages, seeds, vase, gift, teeth, rs, stz, bubs};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f), who = (n: string) => st.people.find((p) => p.who === n);
  const glowAt = (p: THREE.Vector3, k: number, sc: number) => { R.rs.position.copy(p); R.rs.lookAt(cam); R.rs.rotateZ(t * 0.6); R.rs.scale.setScalar(Math.max(0.001, sc * k)); (R.rs.material as THREE.MeshBasicMaterial).opacity = 0.75 * k; P(R.rs, 'rays');
    R.stz.forEach((s, i) => { const a = t * 3 + i * 2.1; s.position.set(p.x + Math.cos(a) * sc * 0.3, p.y + 0.15 * sc * Math.sin(a * 1.3), p.z + Math.sin(a) * sc * 0.1); s.scale.setScalar(0.16 * sc * k * (0.6 + 0.4 * Math.sin(t * 9 + i))); s.material.rotation = a; P(s, 'rst' + i); }); };
  let nb = 0;
  const say = (person: string, icon: Icon, t0: number, t1: number, thought = false, txt = '', size = 0.42) => { const c = who(person); if (!c || t < t0 || t > t1) return; const q = charPts(c, f, cam), b = R.bubs[nb++ % 3];
    const k = sm((t - t0) / 0.18), side = cam.clone().sub(q.top).setY(0).normalize().cross(new THREE.Vector3(0, 1, 0)).multiplyScalar(-0.48);
    b.position.copy(q.top).add(new THREE.Vector3(0, -0.12, 0)).add(side); setBubble(b, icon, thought, txt); b.scale.setScalar(size * (0.6 + 0.4 * k)); b.material.opacity = k; P(b, 'bub' + nb); };
  if (st.loc === 'sala') {
    R.table.position.set(...TABLE); P(R.table, 'table'); R.vase.position.set(...VASE); P(R.vase, 'vase');
    R.portrait.position.set(3.47, 1.75, -0.25); P(R.portrait, 'portrait');
    const flip = sh === 'sim' ? clamp01((t - w('sim', 'era') + 0.1) / 0.4) : (['abriu', 'cozinha', 'mae'].includes(sh) ? 0 : 1);
    R.portrait.rotation.y = -Math.PI / 2 + (flip < 0.5 ? flip * Math.PI : (flip - 1) * Math.PI); R.pfM.map = R.faces[flip < 0.5 ? 0 : 1]; R.pfM.needsUpdate = true;
    // the red book: on the table, then in mum's hands while reading
    const m = who('woman');
    if ((sh === 'leu' || sh === 'silencio') && m) { const q = charPts(m, f, cam), toCam = cam.clone().sub(q.chin).setY(0).normalize(); R.book.position.copy(q.chin).add(new THREE.Vector3(0, -0.3, 0)).add(toCam.multiplyScalar(0.25)); R.book.lookAt(cam); R.book.rotateX(Math.PI / 2 - 0.5); P(R.book, 'book');
      if (sh === 'leu' && t > w('leu', 'fui')) glowAt(R.book.position.clone(), 0.5, 0.4); }
    else if (!['vo', 'querida', 'dentadura', 'bordao'].includes(sh)) { R.book.position.set(TABLE[0] - 0.15, 0.81, TABLE[2] + 0.05); R.book.rotation.set(0, 0.3, 0); P(R.book, 'book'); }
    if (sh === 'cozinha') glowAt(new THREE.Vector3(TABLE[0] - 0.15, 0.86, TABLE[2] + 0.05), 0.4, 0.45);
    if (sh === 'sim' && t > w('sim', 'era')) glowAt(new THREE.Vector3(3.4, 1.75, -0.25), 0.5, 0.8);
  }
  // flashback: store desk + opening banner
  if (sh === 'abriu') { R.desk.position.set(0, 0, -0.55); P(R.desk, 'desk'); R.opening.position.set(0, 2.5, -0.55); P(R.opening, 'open'); say('kid', 'lock', 14.4, 17.1, true); say('woman', 'q', 15.2, 17.1, true); }
  // street: pages + Biscoito
  if (sh === 'paginas' || sh === 'biscoito') R.pages.forEach((p, i) => { const [a, b, c, d] = R.seeds[i], u = (t * (0.25 + 0.2 * a) + d) % 1;
    p.position.set(-4 + a * 8 + Math.sin(t * 1.3 + i) * 0.6, 3.6 - u * 3.0, 5.2 + b * 2.6); p.rotation.set(t * (1 + c) + i, t * 0.8 + i, Math.sin(t * 2 + i) * 0.8); P(p, 'pg' + i); });
  if (sh === 'biscoito') { const k = clamp01((t - 19.4) / 4.6), x = -0.9 + 1.6 * k; R.dg.g.position.set(x, 0.0, 7.0); R.dg.g.position.y = 0.03 * Math.abs(Math.sin(t * 12)); R.dg.pose(t, 0); P(R.dg.g, 'dog');
    R.dpg.position.set(x + 0.52, 0.42, 7.0); R.dpg.rotation.set(0.2, 0.3 + 0.2 * Math.sin(t * 9), 0.3); P(R.dpg, 'dpg'); }
  // door knock bubbles
  if (sh === 'porta') { for (const [i, t0] of [[0, 24.3], [1, 25.0], [2, 25.7]] as [number, number][]) if (t > t0) { const b = R.bubs[i]; setBubble(b, 'knock'); b.position.set(3.3, 1.3 + i * 0.35, 1.4 - i * 0.3); b.scale.setScalar(0.5); b.material.opacity = 1; P(b, 'kn' + i); } }
  if (sh === 'tremeu') { say('youngwoman', 'lock', 27.6, 31.3, true); }
  if (sh === 'leu') say('woman', 'vase', w('leu', 'vaso') - 0.2, 38.0);
  if (sh === 'silencio') glowAt(new THREE.Vector3(VASE[0], 1.1, VASE[2]), 0.3, 0.5);
  if (sh === 'querida') say('grandma', 'vase', w('querida', 'duas') - 0.25, 48.7, false, '2x');
  if (sh === 'dentadura' || sh === 'bordao') { const g = who('grandma'); if (g) { const q = charPts(g, f, cam), toCam = cam.clone().sub(q.chin).setY(0).normalize();
      const land = sm((t - 49.0) / 0.7), open = sm((t - w('dentadura', 'dentadura') + 0.1) / 0.4);
      const base = q.chin.clone().add(new THREE.Vector3(0, -0.45, 0)).add(toCam.clone().multiplyScalar(0.3));
      R.gift.position.copy(base).add(new THREE.Vector3(1.5 * (1 - land), 1.2 * Math.sin(Math.PI * Math.min(1, land * 1.2)) * (1 - land) + 0.0, 0)); R.gift.lookAt(cam.x, R.gift.position.y, cam.z); R.gift.rotateY((1 - land) * 6); P(R.gift, 'gift');
      if (open > 0) { R.teeth.position.copy(base).add(new THREE.Vector3(0, 0.12 + 0.18 * open, 0)); R.teeth.lookAt(cam.x, R.teeth.position.y, cam.z); R.teeth.rotateX(-0.6); R.teeth.scale.setScalar(1 + 0.5 * open); P(R.teeth, 'teeth');
        glowAt(R.teeth.position.clone(), 0.6 * open, 0.5); } } }
  return <>{out}</>;
};
