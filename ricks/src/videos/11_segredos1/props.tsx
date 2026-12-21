// Story props "A loja dos segredos – Parte 1"
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {rays, stars, page, cv, T, sm, clamp01} from '../../engine/kits/props/common';
import {bubble, setBubble, type Icon} from '../../engine/kits/props/bubbles';
import {stage, CASE, BIKE, DESK} from './stage';
import {drawWood, rep} from '../../engine/look/draw';

const w = (shot: string, word: string, n = 1) => wordT(shot, word, n);
function signTex(lines: [string, number, number, string][], W = 1024, H = 256, bg = '#2b1e3a', border = '#e9b949') { const [c, g] = cv(W, H); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.strokeStyle = border; g.lineWidth = 12; g.strokeRect(14, 14, W - 28, H - 28); g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const [t, y, s, col] of lines) { g.fillStyle = col; g.font = `bold ${s}px Georgia`; g.fillText(t, W / 2, y * H); } return T(c); }
const tag = (txt: string, w = 0.3, h = 0.12) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lookToon({color: '#ffffff', map: page([[txt, 0.62]], {w: 512, h: Math.round(512 * h / w), rule: false, bg: '#fbf3dc'})}));
  return m; };
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const front = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.75), lookToon({color: '#ffffff', map: signTex([['LOJA DOS SEGREDOS', 0.42, 96, '#f2d27a'], ['tudo de graça*  ·  *pague com segredos', 0.78, 46, '#f4ead6']])}));
    const hang = new THREE.Group(); { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.36), lookToon({color: '#ffffff', map: signTex([['PAGUE COM', 0.33, 70, '#f4ead6'], ['SEGREDOS 🤫', 0.7, 90, '#f2d27a']], 512, 160)}));
      hang.add(p); for (const x of [-0.5, 0.5]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.6, 5), lookToon({color: '#3a2a22'})); c.position.set(x, 0.48, 0); hang.add(c); } }
    // gumball machine + tag
    const gum = new THREE.Group(); { const base = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.16, 18), lookToon({color: '#d02a2a'}, 0.6)); base.position.y = 0.08; gum.add(base);
      const glass = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 18), new THREE.MeshToonMaterial({color: '#e8f4f8', transparent: true, opacity: 0.35})); glass.position.y = 0.3; gum.add(glass);
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.028, 8, 6), new THREE.MeshToonMaterial({color: '#ffffff'}), 40), m4 = new THREE.Matrix4(), col = new THREE.Color();
      for (let i = 0; i < 40; i++) { const a = i * 2.4, r = 0.09 * Math.sqrt((i % 10) / 10), y = 0.2 + Math.floor(i / 10) * 0.045; m4.makeTranslation(Math.cos(a) * r, y, Math.sin(a) * r); im.setMatrixAt(i, m4); im.setColorAt(i, col.set(['#f48fb1', '#f2c23a', '#4fa3e0', '#7ac47a', '#e0405a'][i % 5])); }
      gum.add(im); const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.05, 16), lookToon({color: '#d02a2a'}, 0.6)); cap.position.y = 0.46; gum.add(cap);
      const tg = tag('1 SEGREDINHO', 0.3, 0.1); tg.position.set(0, 0.1, 0.13); gum.add(tg); }
    // bicycle + tag
    const bike = new THREE.Group(); { const fm = lookToon({color: '#2f8a6a'}, 0.5), tyre = lookToon({color: '#1c1a1a'});
      for (const x of [-0.42, 0.42]) { const wh = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.03, 8, 30), tyre); wh.position.set(x, 0.33, 0); bike.add(wh);
        for (let k = 0; k < 8; k++) { const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.58, 4), lookToon({color: '#c9c9cf'})); sp.position.set(x, 0.33, 0); sp.rotation.z = k * Math.PI / 8; bike.add(sp); } }
      const tube = (a: number[], b: number[]) => { const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), m = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, va.distanceTo(vb), 8), fm);
        m.position.copy(va).add(vb).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize()); bike.add(m); };
      tube([-0.42, 0.33, 0], [-0.05, 0.33, 0]); tube([-0.05, 0.33, 0], [0.3, 0.72, 0]); tube([-0.42, 0.33, 0], [-0.15, 0.72, 0]); tube([-0.15, 0.72, 0], [0.3, 0.72, 0]); tube([-0.05, 0.33, 0], [-0.15, 0.72, 0]); tube([0.42, 0.33, 0], [0.3, 0.82, 0]);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.4, 8), lookToon({color: '#c9c9cf'}, 0.8)); bar.rotation.x = Math.PI / 2; bar.position.set(0.3, 0.84, 0); bike.add(bar);
      const seat = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.12, 4, 8), lookToon({color: '#5a3a22'})); seat.rotation.z = Math.PI / 2; seat.position.set(-0.15, 0.77, 0); bike.add(seat);
      const tg = tag('SEGREDO MÉDIO', 0.34, 0.11); tg.position.set(0.3, 0.98, 0.0); bike.add(tg); }
    // glass case with the phone on red velvet + spotlight rays + tag
    const vit = new THREE.Group(); { const wood = lookToon({color: '#6b3a22'}); const b = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.8, 0.5), wood); b.position.y = 0.4; vit.add(b);
      const vel = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.04, 0.44), lookToon({color: '#9a1e2a'})); vel.position.y = 0.82; vit.add(vel);
      const cush = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 10), lookToon({color: '#b8243a'})); cush.scale.set(1.2, 0.3, 0.9); cush.position.y = 0.86; vit.add(cush);
      const ph = new THREE.Group(); const body = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.015), lookToon({color: '#1c1a22'}, 0.9)); ph.add(body);
      const [sc, sg] = cv(128, 256); const gr = sg.createLinearGradient(0, 0, 128, 256); gr.addColorStop(0, '#6a3ad0'); gr.addColorStop(1, '#3fb0e0'); sg.fillStyle = gr; sg.fillRect(0, 0, 128, 256);
      sg.fillStyle = '#fff'; sg.font = 'bold 34px Arial'; sg.textAlign = 'center'; sg.fillText('12:00', 64, 70);
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.105, 0.2), new THREE.MeshBasicMaterial({map: T(sc), toneMapped: false})); scr.position.z = 0.009; ph.add(scr);
      ph.position.set(0, 0.97, 0); ph.rotation.x = -0.5; vit.add(ph);
      const gl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 0.5), new THREE.MeshBasicMaterial({color: '#e8f6fa', transparent: true, opacity: 0.08, depthWrite: false})); gl.position.y = 1.01; gl.layers.set(NOINK); vit.add(gl);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.9, 0.42, 0.5)), new THREE.LineBasicMaterial({color: '#c9a23a'})); edges.position.y = 1.01; vit.add(edges);
      const tg = tag('O MAIOR SEGREDO DA SUA VIDA', 0.62, 0.11); tg.position.set(0, 0.62, 0.252); vit.add(tg); }
    const rs = rays(), st = stars(4);
    // red notebook + pen
    const book = new THREE.Group(); { const cov = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.03, 0.34), lookToon({color: '#b3222a'}, 0.4)); book.add(cov);
      const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.3), lookToon({color: '#ffffff', map: page([['SEGREDOS', 0.12, '#b3222a']], {w: 256, h: 340})})); pg.rotation.x = -Math.PI / 2; pg.position.y = 0.017; book.add(pg); }
    const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.004, 0.16, 8), lookToon({color: '#1c3a8a'}, 0.6));
    const dust = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.38), new THREE.MeshBasicMaterial({color: '#f4ecdc', transparent: true, opacity: 0.55, depthWrite: false})); dust.rotation.x = -Math.PI / 2;
    // portrait of the unknown owner (silhouette + ?)
    const [pc, pg2] = cv(256, 320); pg2.fillStyle = '#d8c8a8'; pg2.fillRect(0, 0, 256, 320); pg2.fillStyle = '#2b2430'; pg2.beginPath(); pg2.arc(128, 120, 62, 0, 7); pg2.fill(); pg2.fillRect(50, 190, 156, 140);
    pg2.fillStyle = '#f2d27a'; pg2.font = 'bold 120px Georgia'; pg2.textAlign = 'center'; pg2.fillText('?', 128, 160);
    const portrait = new THREE.Group(); { const fr = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.76, 0.04), lookToon({color: '#8a6a2a'}, 0.7)); portrait.add(fr);
      const pi = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.66), lookToon({color: '#ffffff', map: T(pc)})); pi.position.z = 0.022; portrait.add(pi);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.08), lookToon({color: '#ffffff', map: page([['O DONO', 0.65]], {w: 256, h: 52, rule: false, bg: '#e9b949'})})); pl.position.set(0, -0.46, 0.02); portrait.add(pl); }
    // morning light shafts (sumiu)
    const shaftM = new THREE.MeshBasicMaterial({color: '#fff1c8', transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide});
    const shafts = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 4.2), shaftM); m.layers.set(NOINK); return m; });
    const bubs = [0, 1, 2].map(() => bubble());
    const desk = new THREE.Group(); { const wd = lookToon({color: '#ffffff', map: rep(drawWood('#7a3b22', {planks: 3, seed: 21}), 2, 1)}), top = lookToon({color: '#4a2416'});
      const b = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.75, 0.6), wd); b.position.y = 0.375; desk.add(b); const tp = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.06, 0.7), top); tp.position.y = 0.78; desk.add(tp);
      for (let i = 0; i < 4; i++) { const pnl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 0.02), lookToon({color: '#8d4a2a'})); pnl.position.set(-0.66 + i * 0.44, 0.38, 0.31); desk.add(pnl); }
      const reg = new THREE.Group(); const rb = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.22, 0.3), lookToon({color: '#c9a23a'}, 0.8)); rb.position.y = 0.11; reg.add(rb);
      const rt = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.04), lookToon({color: '#ffffff', map: page([['$ 0,00', 0.6]], {w: 256, h: 100, rule: false, bg: '#f4ead6'})})); rt.position.set(0, 0.3, -0.05); rt.rotation.x = -0.2; reg.add(rt);
      reg.position.set(0.6, 0.81, -0.05); desk.add(reg); }
    const counterPhone = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.015, 0.22), lookToon({color: '#1c1a22'}, 0.9)); counterPhone.add(b); }
    return {front, hang, gum, bike, vit, rs, st, book, pen, dust, portrait, shafts, bubs, counterPhone, desk};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f), who = (n: string) => st.people.find((p) => p.who === n);
  const glowAt = (p: THREE.Vector3, k: number, sc: number) => { R.rs.position.copy(p); R.rs.lookAt(cam); R.rs.rotateZ(t * 0.6); R.rs.scale.setScalar(Math.max(0.001, sc * k)); (R.rs.material as THREE.MeshBasicMaterial).opacity = 0.8 * k; P(R.rs, 'rays');
    R.st.slice(0, 3).forEach((s, i) => { const a = t * 3 + i * 2.1; s.position.set(p.x + Math.cos(a) * sc * 0.3, p.y + 0.15 * sc * Math.sin(a * 1.3), p.z + Math.sin(a) * sc * 0.1); s.scale.setScalar(0.16 * sc * k * (0.6 + 0.4 * Math.sin(t * 9 + i))); s.material.rotation = a; P(s, 'rst' + i); }); };
  let nb = 0;
  const say = (person: string, icon: Icon, t0: number, t1: number, thought = false, txt = '', size = 0.42) => { const c = who(person); if (!c || t < t0 || t > t1) return; const q = charPts(c, f, cam), b = R.bubs[nb++ % 3];
    const k = sm((t - t0) / 0.18), side = cam.clone().sub(q.top).setY(0).normalize().cross(new THREE.Vector3(0, 1, 0)).multiplyScalar(-0.28);
    b.position.copy(q.top).add(new THREE.Vector3(0, -0.12, 0)).add(side.multiplyScalar(1.7)); setBubble(b, icon, thought, txt); b.scale.setScalar(size * (0.6 + 0.4 * k)); b.material.opacity = k; P(b, 'bub' + nb); };
  // permanent set dressing
  R.front.position.set(0, 3.45, 4.32); P(R.front, 'front');
  R.desk.position.set(...DESK); P(R.desk, 'desk');
  R.hang.position.set(0, 2.5, -0.55); P(R.hang, 'hang');
  R.gum.position.set(-0.7, 0.81, -0.5); R.gum.rotation.y = 0.5; P(R.gum, 'gum');
  R.bike.position.set(...BIKE); R.bike.rotation.y = -0.5; P(R.bike, 'bike');
  R.vit.position.set(...CASE); R.vit.rotation.y = Math.PI + 0.25; P(R.vit, 'vit');
  R.portrait.position.set(3.9, 1.9, 0.2); R.portrait.rotation.y = -Math.PI / 2; P(R.portrait, 'portrait');
  const bookOn = sh !== 'sumiu' && sh !== 'fim';
  if (bookOn) { R.book.position.set(-0.05, 0.825, -0.5); R.book.rotation.y = 0.25; P(R.book, 'book'); } else { R.dust.position.set(-0.05, 0.816, -0.5); R.dust.rotation.z = 0.25; P(R.dust, 'dust'); }
  const writing = (sh === 'caixa' && t > 17.2) || (sh === 'arregalou' && t > w('arregalou', 'anotou') && t < w('arregalou', 'entregou'));
  if (bookOn) { R.pen.position.set(-0.03 + (writing ? 0.04 * Math.sin(t * 22) : 0.1), 0.86 + (writing ? 0.01 * Math.abs(Math.sin(t * 30)) : 0), -0.52 + (writing ? 0.03 * Math.sin(t * 7) : 0)); R.pen.rotation.set(0.9, 0, 0.4); P(R.pen, 'pen'); }
  // glow on the phone in the case
  if (sh === 'celular' || sh === 'duda') glowAt(new THREE.Vector3(CASE[0], 1.02, CASE[2] + 0.05), sh === 'celular' ? sm((t - 12.2) / 0.6) : 0.7, 0.55);
  if (sh === 'paga') glowAt(new THREE.Vector3(0, 2.5, -0.5), 0.35, 0.8);
  if (sh === 'chiclete') glowAt(new THREE.Vector3(-0.7, 1.11, -0.45), 0.4 * sm((t - 4.9) / 0.4), 0.35);
  if (sh === 'bici') glowAt(new THREE.Vector3(BIKE[0], 0.9, BIKE[2]), 0.35 * sm((t - 9.2) / 0.4), 0.5);
  // bubbles = what is said
  say('shopper2', 'secret', 2.9, 4.7);
  say('kid', 'shower', w('chiclete', 'tipo') - 0.1, 9.0, true);
  say('man', 'bike', 9.6, 11.4, true);
  say('woman', 'shh', 20.0, 23.0); say('goldman', 'shh', 21.0, 23.0);
  say('youngwoman', 'heart', 26.0, 28.1, true);
  say('youngwoman', 'sock', w('pequenos', 'dorme') - 0.1, w('pequenos', 'que', 2) - 0.05); say('youngwoman', 'clown', w('pequenos', 'que', 2) - 0.05, w('pequenos', 'que', 3) - 0.05); say('youngwoman', 'exam', w('pequenos', 'que', 3) - 0.05, 35.2);
  say('magee', 'x', 35.3, 38.1);
  say('youngwoman', 'secret', w('fundo', 'cochichou') - 0.1, 44.3, false, '', 0.5);
  say('magee', 'text', 44.4, 46.2, false, '!!!', 0.45);
  say('magee', 'q', 49.6, 54.3, true);
  // the phone handed over on "entregou"
  if (sh === 'arregalou' && t > w('arregalou', 'entregou') - 0.3) { const k = sm((t - w('arregalou', 'entregou') + 0.2) / 0.6); R.counterPhone.position.set(0.3, 0.82, -0.6 + 0.45 * k); P(R.counterPhone, 'cphone'); glowAt(R.counterPhone.position.clone().add(new THREE.Vector3(0, 0.05, 0)), k, 0.45); }
  // morning shafts
  if (sh === 'sumiu' || sh === 'fim') R.shafts.forEach((s, i) => { s.position.set(-1.2 + i * 1.1, 2.0, 1.6); s.rotation.set(0.5, 0.25, 0); P(s, 'sh' + i); });
  return <>{out}</>;
};
