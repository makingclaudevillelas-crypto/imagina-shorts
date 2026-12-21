// Story props "A loja dos segredos – Parte 2": flying secret pages, the school mural + pigeon, the bus, the chaos (ring, sign),
// the clues (magnifier, biscuit crumbs, little paw prints, lavender wisps), the kitchen table with the red book and mum's tea cup.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {rays, stars, page, cv, T, sm, clamp01, RND} from '../../engine/kits/props/common';
import {bubble, setBubble, type Icon} from '../../engine/kits/props/bubbles';
import {drawWood, rep} from '../../engine/look/draw';
import {stage, DESK, MURAL, TABLE} from './stage';

const w = (shot: string, word: string, n = 1) => wordT(shot, word, n);
const pigeonDraw = (g: CanvasRenderingContext2D, W: number, H: number) => { g.fillStyle = '#8a8fa0'; g.beginPath(); g.ellipse(W * 0.5, H * 0.45, W * 0.2, H * 0.12, 0, 0, 7); g.fill(); g.beginPath(); g.arc(W * 0.68, H * 0.33, W * 0.08, 0, 7); g.fill();
  g.fillStyle = '#f2a23a'; g.beginPath(); g.moveTo(W * 0.75, H * 0.33); g.lineTo(W * 0.83, H * 0.35); g.lineTo(W * 0.75, H * 0.37); g.fill(); g.fillStyle = '#241726'; g.beginPath(); g.arc(W * 0.7, H * 0.31, W * 0.015, 0, 7); g.fill(); };
const breadDraw = (g: CanvasRenderingContext2D, W: number, H: number) => { g.fillStyle = '#c98a3a'; g.beginPath(); g.ellipse(W * 0.5, H * 0.42, W * 0.3, H * 0.12, 0, 0, 7); g.fill(); g.strokeStyle = '#7a4a1a'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(W * (0.38 + i * 0.1), H * 0.36); g.lineTo(W * (0.43 + i * 0.1), H * 0.48); g.stroke(); }
  g.fillStyle = '#d02a2a'; g.font = `bold ${W / 9}px Arial`; g.textAlign = 'center'; g.fillText('ONTEM', W * 0.5, H * 0.66); };
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const rnd = RND(9);
    // flying pages
    const pTex = page([['SEGREDO', 0.2, '#b3222a']], {w: 128, h: 160}), pm = new THREE.MeshBasicMaterial({map: pTex, side: THREE.DoubleSide, color: '#e8e0d0'});
    const pages = Array.from({length: 40}, () => new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.44), pm));
    const seeds = pages.map(() => [rnd(), rnd(), rnd(), rnd()]);
    // school mural + pinned page
    const mural = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 0.05), lookToon({color: '#3d6b4a'})); mural.add(b);
      const fr = new THREE.Mesh(new THREE.BoxGeometry(2.32, 1.52, 0.04), lookToon({color: '#8a5a32'})); fr.position.z = -0.02; mural.add(fr);
      const top = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.3), lookToon({color: '#ffffff', map: page([['ESCOLA · MURAL', 0.65, '#f4ead6']], {w: 512, h: 76, rule: false, bg: '#3d6b4a'})})); top.position.set(0, 0.5, 0.03); mural.add(top);
      for (const [x, y, c] of [[-0.75, 0.05, '#f2c23a'], [-0.2, -0.25, '#7ac0e0'], [0.75, 0.0, '#f48fb1']] as [number, number, string][]) { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), lookToon({color: c})); n.position.set(x, y, 0.03); n.rotation.z = (x * 7) % 0.3; mural.add(n); }
      const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.62), lookToon({color: '#ffffff', map: page([['O DIRETOR', 0.13], ['TEM MEDO', 0.25], ['DE POMBO', 0.37]], {w: 256, h: 320, draw: (g, W, H) => { g.save(); g.translate(0, H * 0.25); pigeonDraw(g, W, H); g.restore(); }})}));
      pg.position.set(0.25, -0.08, 0.04); pg.rotation.z = 0.05; mural.add(pg); const pin = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), lookToon({color: '#d02a2a'})); pin.position.set(0.25, 0.22, 0.06); mural.add(pin); }
    // pigeon (toon shapes)
    const pigeon = new THREE.Group(); { const gm = lookToon({color: '#8a8fa0'}); const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), gm); b.scale.set(1.4, 1, 1); b.position.y = 0.12; pigeon.add(b);
      const h = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8), gm); h.position.set(0.13, 0.22, 0); pigeon.add(h); const nk = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), lookToon({color: '#5a7a6a'})); nk.position.set(0.1, 0.17, 0); pigeon.add(nk);
      const bk = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.05, 8), lookToon({color: '#f2a23a'})); bk.rotation.z = -Math.PI / 2; bk.position.set(0.2, 0.22, 0); pigeon.add(bk);
      for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 5), lookToon({color: '#241726'})); e.position.set(0.16, 0.24, s * 0.035); pigeon.add(e);
        const l = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.06, 5), lookToon({color: '#e07a5a'})); l.position.set(0, 0.03, s * 0.03); pigeon.add(l); }
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 0.08), gm); tl.position.set(-0.16, 0.14, 0); tl.rotation.z = 0.3; pigeon.add(tl); }
    // bus with a page stuck on the side
    const bus = new THREE.Group(); { const body = new THREE.Mesh(new THREE.BoxGeometry(6.0, 2.0, 2.2), lookToon({color: '#e8b23a'})); body.position.y = 1.35; bus.add(body);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(6.02, 0.18, 2.22), lookToon({color: '#c8432a'})); stripe.position.y = 0.75; bus.add(stripe);
      for (let i = 0; i < 6; i++) { const wdw = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.6), lookToon({color: '#7aa8c8'}, 0.8)); wdw.position.set(-2.3 + i * 0.9, 1.7, -1.111); wdw.rotation.y = Math.PI; bus.add(wdw); }
      for (const x of [-2.0, 2.0]) for (const z of [-1.0, 1.0]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 20), lookToon({color: '#1c1a1a'})); wh.rotation.x = Math.PI / 2; wh.position.set(x, 0.42, z); bus.add(wh); }
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.3), lookToon({color: '#ffffff', map: page([['LINHA 12 · CENTRO', 0.65, '#f2c23a']], {w: 512, h: 96, rule: false, bg: '#241726'})})); sign.position.set(0, 2.15, -1.112); sign.rotation.y = Math.PI; bus.add(sign);
      const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.78), lookToon({color: '#ffffff', map: page([['O PADEIRO', 0.12], ['VENDE PÃO', 0.23], ['DE ONTEM', 0.34]], {w: 256, h: 320, draw: (g, W, H) => { g.save(); g.translate(0, H * 0.3); breadDraw(g, W, H); g.restore(); }})}));
      pg.position.set(0.6, 1.2, -1.115); pg.rotation.set(0, Math.PI, 0.06); bus.add(pg); }
    const bread = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.22, 6, 12), lookToon({color: '#c98a3a'})); bread.rotation.z = Math.PI / 2;
    // chaos props: ring, DEMISSÃO sign
    const ring = new THREE.Group(); { const r = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.01, 8, 20), lookToon({color: '#e9b949'}, 1.0)); ring.add(r); const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.018), new THREE.MeshToonMaterial({color: '#bfe6ff', emissive: '#6fb6ff', emissiveIntensity: 0.4})); gem.position.y = 0.045; ring.add(gem); }
    const sign = new THREE.Group(); { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.36), lookToon({color: '#ffffff', map: page([['DEMISSÃO', 0.62, '#d02a2a']], {w: 256, h: 150, rule: false, bg: '#fbf6ea'})})); sign.add(p);
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.6, 6), lookToon({color: '#8a5a32'})); st.position.y = -0.45; sign.add(st); }
    // clues
    const lupa = new THREE.Group(); { const r = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.014, 8, 24), lookToon({color: '#3a2a22'})); lupa.add(r);
      const gl = new THREE.Mesh(new THREE.CircleGeometry(0.085, 24), new THREE.MeshBasicMaterial({color: '#dff2ff', transparent: true, opacity: 0.35})); lupa.add(gl);
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.16, 8), lookToon({color: '#8a5a32'})); h.position.y = -0.17; lupa.add(h); }
    const crumbs = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.012), lookToon({color: '#d9a85a'}), 60); { const m4 = new THREE.Matrix4();
      for (let i = 0; i < 60; i++) { m4.makeTranslation(-0.6 + i * 0.06 + (rnd() - 0.5) * 0.04, 0.008, (rnd() - 0.5) * 0.18); crumbs.setMatrixAt(i, m4); } }
    const pawTex = (() => { const [c, g] = cv(64, 64); g.fillStyle = '#5a3a22'; g.beginPath(); g.ellipse(32, 40, 12, 10, 0, 0, 7); g.fill(); for (const [x, y] of [[18, 22], [28, 16], [38, 16], [48, 22]]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } return T(c); })();
    const paws = Array.from({length: 12}, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.2), new THREE.MeshBasicMaterial({map: pawTex, transparent: true, opacity: 0.95, depthWrite: false})); m.rotation.x = -Math.PI / 2; m.position.set(-0.4 + i * 0.22, 0.025, (i % 2 ? 0.07 : -0.07)); m.rotation.z = -Math.PI / 2; return m; });
    const pawG = new THREE.Group(); paws.forEach((p) => pawG.add(p));
    const [lc, lg] = cv(64, 64); { const gr = lg.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(190,140,230,.9)'); gr.addColorStop(1, 'rgba(190,140,230,0)'); lg.fillStyle = gr; lg.fillRect(0, 0, 64, 64); }
    const wisps = Array.from({length: 14}, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: T(lc), transparent: true, depthWrite: false})); s.layers.set(NOINK); return s; });
    const flower = new THREE.Group(); { const st2 = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.3, 5), lookToon({color: '#4f8a3a'})); st2.position.y = 0.15; flower.add(st2);
      for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), lookToon({color: '#9a6ad0'})); b.position.set(0, 0.2 + i * 0.015, 0); flower.add(b); } }
    // kitchen table + tablecloth + red book + tea cup with steam
    const table = new THREE.Group(); { const wd = lookToon({color: '#ffffff', map: rep(drawWood('#9a6a3c', {planks: 3, seed: 4}), 1, 1)});
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.85), wd); top.position.y = 0.76; table.add(top);
      for (const x of [-0.58, 0.58]) for (const z of [-0.36, 0.36]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.74, 0.06), wd); l.position.set(x, 0.37, z); table.add(l); }
      const [cc, cg] = cv(256, 256); cg.fillStyle = '#fbf6ea'; cg.fillRect(0, 0, 256, 256); cg.fillStyle = '#d0532f'; for (let i = 0; i < 8; i++) { cg.globalAlpha = 0.5; cg.fillRect(i * 32, 0, 16, 256); cg.fillRect(0, i * 32, 256, 16); } cg.globalAlpha = 1;
      const cloth = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.012, 0.95), lookToon({color: '#ffffff', map: T(cc)})); cloth.position.y = 0.79; table.add(cloth);
      const bk = new THREE.Group(); const cov = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.03, 0.34), lookToon({color: '#b3222a'}, 0.4)); bk.add(cov); bk.position.set(-0.15, 0.81, 0.05); bk.rotation.y = 0.3; table.add(bk);
      const cup = new THREE.Group(); const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.08, 18), lookToon({color: '#f6f1e6'}, 0.5)); c1.position.y = 0.04; cup.add(c1);
      const tea = new THREE.Mesh(new THREE.CircleGeometry(0.045, 18), lookToon({color: '#a8642a'})); tea.rotation.x = -Math.PI / 2; tea.position.y = 0.075; cup.add(tea);
      const hd = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.007, 6, 12), lookToon({color: '#f6f1e6'})); hd.position.set(0.055, 0.045, 0); cup.add(hd);
      const sau = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.01, 20), lookToon({color: '#f6f1e6'})); cup.add(sau);
      const lbl = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.03), lookToon({color: '#ffffff', map: page([['MÃE', 0.7, '#d0532f']], {w: 128, h: 64, rule: false, bg: '#f6f1e6'})})); lbl.position.set(0, 0.045, 0.051); cup.add(lbl);
      cup.position.set(0.18, 0.8, 0.08); table.add(cup);
      const tb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.04), lookToon({color: '#d9b25a'})); tb.position.set(0.32, 0.805, 0.1); table.add(tb);   // tea bag tag
      for (const [x, z] of [[-0.75, 0], [0.75, 0]]) { const ch = new THREE.Group(); const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.42), wd); s2.position.y = 0.45; ch.add(s2);
        const bkr = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.5, 0.42), wd); bkr.position.set(x < 0 ? -0.19 : 0.19, 0.7, 0); ch.add(bkr);
        for (const lx of [-0.18, 0.18]) for (const lz of [-0.18, 0.18]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.45, 0.035), wd); l.position.set(lx, 0.225, lz); ch.add(l); }
        ch.position.set(x, 0, z); table.add(ch); } }
    const steam = Array.from({length: 6}, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: T(lc), color: '#ffffff', transparent: true, depthWrite: false, opacity: 0.5})); s.layers.set(NOINK); return s; });
    const rs = rays(), stz = stars(3), bubs = [0, 1, 2].map(() => bubble());
    return {pages, seeds, mural, pigeon, bus, bread, ring, sign, lupa, crumbs, pawG, wisps, flower, table, steam, rs, stz, bubs};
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
  if (st.loc === 'loja') { const d = new THREE.Mesh(); void d; }
  // store: the desk with the dust outline where the book was
  if (sh === 'sumiu') { const m = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.75, 0.6), lookToon({color: '#7a3b22'})); m.position.set(DESK[0], 0.375, DESK[2]); P(m, 'desk');
    const tp = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.06, 0.7), lookToon({color: '#4a2416'})); tp.position.set(DESK[0], 0.78, DESK[2]); P(tp, 'top');
    const du = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.38), new THREE.MeshBasicMaterial({color: '#f4ecdc', transparent: true, opacity: 0.6, depthWrite: false})); du.rotation.set(-Math.PI / 2, 0, 0.25); du.position.set(-0.05, 0.815, -0.5); P(du, 'dust');
    say('magee', 'q', 0.8, 3.2, true); }
  if (sh === 'segredo') say('youngwoman', 'lock', 3.6, 6.9, true);
  // pages flying over the street
  if (sh === 'tarde' || sh === 'cidade' || sh === 'caos') R.pages.forEach((p, i) => { const [a, b, c, d] = R.seeds[i], u = (t * (0.25 + 0.2 * a) + d) % 1;
    p.position.set(-4 + a * 8 + Math.sin(t * 1.3 + i) * 0.6, 3.6 - u * 3.0, 5.2 + b * 2.6); p.rotation.set(t * (1 + c) + i, t * 0.8 + i, Math.sin(t * 2 + i) * 0.8); P(p, 'pg' + i); });
  // school mural + pigeon
  R.mural.position.set(...MURAL); P(R.mural, 'mural');
  if (sh === 'mural') { const k = clamp01((t - 13.4) / 1.6); R.pigeon.position.set(-3.6 - 1.1 * k, 0, 5.6); R.pigeon.rotation.y = Math.PI; R.pigeon.children[1].position.y = 0.22 + 0.02 * Math.sin(t * 16); P(R.pigeon, 'pig');
    say('goldman', 'text', 14.6, 16.3, false, 'AAAH!', 0.45); if (t > 14.0) glowAt(new THREE.Vector3(MURAL[0] + 0.25, MURAL[1] - 0.08, MURAL[2] + 0.06), 0.4, 0.6); }
  // bus with the bread page
  if (sh === 'onibus') { const k = (t - 16.3) / 3.8; R.bus.position.set(9.5 - 4.0 * sm(k), 0, 14.2); P(R.bus, 'bus');
    R.bread.position.set(7.0, 0.72, 6.95); P(R.bread, 'bread'); }
  // chaos: ring flies off, angry bubbles, resignation sign
  if (sh === 'noivado') { const lf = (t - 22.085) * 30;
    if (lf < 35) { const u = clamp01(lf / 25); R.ring.position.set(-0.4 + 1.6 * u, 1.2 + 0.8 * Math.sin(Math.PI * u), 6.7 + 0.4 * u); R.ring.rotation.set(u * 12, u * 8, 0); P(R.ring, 'ring'); say('woman', 'x', 22.1, 23.2); }
    else if (lf < 70) { say('shopper2', 'text', 23.3, 24.5, false, 'GRRR!'); }
    else { const p = who('preacher'); if (p) { const q = charPts(p, f, cam); R.sign.position.copy(q.chin).add(new THREE.Vector3(0.35, 0.1, 0.25)); R.sign.lookAt(cam); P(R.sign, 'sign'); } } }
  if (sh === 'caos') { say('goldman', 'text', 20.3, 22.0, false, '#@!', 0.4); say('shopper2', 'x', 20.6, 22.0); }
  if (sh === 'panico') say('youngwoman', 'lock', 27.2, 30.6, true);
  // investigation
  if (sh === 'investigar') { const d = who('youngwoman'); if (d) { const q = charPts(d, f, cam); R.lupa.position.copy(q.chin).add(new THREE.Vector3(0.3, -0.2, 0.15)); R.lupa.lookAt(cam); R.lupa.rotateZ(0.3); P(R.lupa, 'lupa'); } }
  if (['farelo', 'pegadas', 'lavanda'].includes(sh)) { R.crumbs.position.set(0.6, 0, 6.9); P(R.crumbs, 'crumbs'); R.pawG.position.set(2.2, 0, 6.9); P(R.pawG, 'paws');
    R.flower.position.set(4.6, 0, 7.0); R.flower.scale.setScalar(2.2); P(R.flower, 'flower');
    R.wisps.forEach((s, i) => { const u = (t * 0.4 + i / R.wisps.length) % 1; s.position.set(3.6 + u * 2.2, 0.3 + u * 0.9 + 0.1 * Math.sin(t * 2 + i), 6.9 + 0.2 * Math.sin(i)); s.scale.setScalar(0.45 + 0.35 * u); s.material.opacity = 0.95 * Math.sin(Math.PI * u); P(s, 'wi' + i); });
    const d = who('youngwoman'); if (d) { const q = charPts(d, f, cam); R.lupa.position.copy(q.chin).add(new THREE.Vector3(0.3, -0.25, 0.15)); R.lupa.lookAt(cam); P(R.lupa, 'lupa'); } }
  // house: kitchen table, book, cup + steam
  if (st.loc === 'sala') { R.table.position.set(...TABLE); P(R.table, 'table');
    R.steam.forEach((s, i) => { const u = (t * 0.5 + i / 6) % 1; s.position.set(TABLE[0] + 0.18 + 0.02 * Math.sin(t * 3 + i), 0.9 + u * 0.35, TABLE[2] + 0.08); s.scale.setScalar(0.06 + 0.08 * u); s.material.opacity = 0.45 * Math.sin(Math.PI * u); P(s, 'stm' + i); });
    if (sh === 'livro') glowAt(new THREE.Vector3(TABLE[0] - 0.15, 0.86, TABLE[2] + 0.05), sm((t - 45) / 0.5), 0.5);
    if (sh === 'xicara') glowAt(new THREE.Vector3(TABLE[0] + 0.18, 0.88, TABLE[2] + 0.08), 0.45, 0.35); }
  return <>{out}</>;
};
