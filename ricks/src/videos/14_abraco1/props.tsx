// Story props "A internet do abraço – Parte 1"
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {rays, stars, page, cv, T, sm, clamp01, cat, laptop, screenTex} from '../../engine/kits/props/common';
import {bubble, setBubble, type Icon} from '../../engine/kits/props/bubbles';
import {drawWood, rep} from '../../engine/look/draw';
import {stage, BOOTH, BENCH} from './stage';

const w = (shot: string, word: string, n = 1) => wordT(shot, word, n);
const sign = (lines: [string, number, string?][], W: number, H: number, bg = '#241726') => new THREE.Mesh(new THREE.PlaneGeometry(W, H), lookToon({color: '#ffffff', map: page(lines, {w: 512, h: Math.round(512 * H / W), rule: false, bg})}));
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const wd = lookToon({color: '#ffffff', map: rep(drawWood('#8a5a34', {planks: 3, seed: 8}), 1, 1)});
    // office: two desks + monitors + sign
    const office = new THREE.Group(); for (const x of [-1.8, 1.8]) { const d = new THREE.Group(); const top = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.6), wd); top.position.y = 0.74; d.add(top);
        for (const lx of [-0.5, 0.5]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.72, 0.55), wd); l.position.set(lx, 0.36, 0); d.add(l); }
        const mon = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.32, 0.04), lookToon({color: '#1c1a22'})); mon.position.set(0, 1.0, -0.15); d.add(mon);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.28), new THREE.MeshBasicMaterial({map: screenTex('Wi-Fi', 1), toneMapped: false})); scr.position.set(0, 1.0, -0.128); d.add(scr);
        d.position.set(x, 0, -1.4); office.add(d); }
    const osign = sign([['ESCRITÓRIO', 0.42, '#f2d27a'], ['abraço das 8h às 17h', 0.78, '#f4ead6']], 1.4, 0.45); osign.position.set(0, 2.35, -2.95); office.add(osign);
    // gamer: controller + headset
    const ctrl = new THREE.Group(); { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.12, 4, 10), lookToon({color: '#2b2b30'})); b.rotation.z = Math.PI / 2; ctrl.add(b);
      for (const [x, c] of [[0.05, '#e0405a'], [0.07, '#3f7fd0']] as [number, string][]) { const k = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 5), lookToon({color: c})); k.position.set(x, 0.02, 0.02); ctrl.add(k); } }
    const gameScr = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.7), new THREE.MeshBasicMaterial({map: screenTex('LEVEL 99', null, '⚔ GG', '#6a3ad0'), toneMapped: false})); gameScr.rotation.y = Math.PI / 2;
    // rent-a-hug booth
    const booth = new THREE.Group(); { const c = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.0, 0.6), lookToon({color: '#e8483a'})); c.position.y = 0.5; booth.add(c);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 0.9), lookToon({color: '#f4ead6'})); roof.position.y = 2.2; booth.add(roof);
      for (const x of [-0.7, 0.7]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8), lookToon({color: '#f4ead6'})); p.position.set(x, 1.6, 0.25); booth.add(p); }
      const s1 = sign([['ABRAÇADOR', 0.3, '#f2d27a'], ['DE ALUGUEL', 0.62, '#f2d27a']], 1.6, 0.5); s1.position.set(0, 2.5, 0.42); booth.add(s1);
      const s2 = sign([['R$ 1 / minuto', 0.32, '#241726'], ['vídeo longo: -50%', 0.74, '#d02a2a']], 1.2, 0.5, '#fbf3dc'); s2.position.set(0, 0.62, 0.31); booth.add(s2); }
    const ocup = sign([['OCUPADO', 0.6, '#ffffff']], 1.0, 0.3, '#d02a2a');
    // plank, blush, laptop, big clock, phone message, cat, bench
    const plank = new THREE.Group(); { const p = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.5, 0.05), wd); p.position.y = 0.75; plank.add(p);
      const fc = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.12), lookToon({color: '#ffffff', map: page([['ò_ó', 0.7]], {w: 128, h: 80, rule: false, bg: '#b98252'})})); fc.position.set(0, 1.25, 0.027); plank.add(fc); }
    const [bc, bg2] = cv(64, 64); { const gr = bg2.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(240,70,70,.85)'); gr.addColorStop(1, 'rgba(240,70,70,0)'); bg2.fillStyle = gr; bg2.fillRect(0, 0, 64, 64); }
    const blush = new THREE.Sprite(new THREE.SpriteMaterial({map: T(bc), transparent: true, depthWrite: false})); blush.layers.set(NOINK); blush.renderOrder = 5;
    const lap = laptop(), lap2 = laptop();
    const tccScr = screenTex('TCC_final.docx', 0), deadline = screenTex('ENTREGA ATÉ', null, '00:00', '#b3222a');
    const clock = new THREE.Group(); { const f2 = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.05, 40), lookToon({color: '#3a2a22'})); f2.rotation.x = Math.PI / 2; clock.add(f2);
      const [kc, kg] = cv(256, 256); kg.fillStyle = '#fbf6ea'; kg.beginPath(); kg.arc(128, 128, 124, 0, 7); kg.fill(); kg.fillStyle = '#241726'; kg.font = 'bold 30px Arial'; kg.textAlign = 'center'; kg.textBaseline = 'middle';
      for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; kg.fillText(String(i), 128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96); }
      kg.lineCap = 'round'; kg.strokeStyle = '#241726'; kg.lineWidth = 10; kg.beginPath(); kg.moveTo(128, 128); kg.lineTo(128 + Math.sin(Math.PI * 2 * 11.5 / 12) * 55, 128 - Math.cos(Math.PI * 2 * 11.5 / 12) * 55); kg.stroke();
      kg.lineWidth = 6; kg.beginPath(); kg.moveTo(128, 128); kg.lineTo(128, 128 + 85); kg.stroke();
      const fc = new THREE.Mesh(new THREE.CircleGeometry(0.32, 40), lookToon({color: '#ffffff', map: T(kc)})); fc.position.z = 0.027; clock.add(fc); }
    const phone = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.015), lookToon({color: '#1c1a22'}, 0.9)); phone.add(b);
      const [pc, pg] = cv(128, 230); pg.fillStyle = '#eef2f6'; pg.fillRect(0, 0, 128, 230); pg.fillStyle = '#3f9a8c'; pg.fillRect(0, 0, 128, 34); pg.fillStyle = '#fff'; pg.font = 'bold 20px Arial'; pg.fillText('Mãe', 10, 24);
      pg.fillStyle = '#ffffff'; pg.fillRect(8, 60, 112, 70); pg.fillStyle = '#241726'; pg.font = 'bold 17px Arial'; pg.fillText('Viajei! ✈', 14, 86); pg.fillText('Beijo, se', 14, 108); pg.fillText('cuida 😘', 14, 126);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.105, 0.2), new THREE.MeshBasicMaterial({map: T(pc), toneMapped: false})); s.position.z = 0.009; phone.add(s); }
    const kitty = cat('#7a7a84');
    const bench = new THREE.Group(); { const sl = lookToon({color: '#9a6a3c'}), ir = lookToon({color: '#2b2b30'});
      for (let i = 0; i < 3; i++) { const s2 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.04, 0.12), sl); s2.position.set(0, 0.45, -0.15 + i * 0.14); bench.add(s2); }
      for (let i = 0; i < 2; i++) { const s2 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.04), sl); s2.position.set(0, 0.68 + i * 0.16, -0.24); bench.add(s2); }
      for (const x of [-0.7, 0.7]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.4), ir); l.position.set(x, 0.22, -0.05); bench.add(l); } }
    const rs = rays(), stz = stars(3), bubs = Array.from({length: 4}, () => bubble());
    return {office, ctrl, gameScr, booth, ocup, plank, blush, lap, lap2, tccScr, deadline, clock, phone, kitty, bench, rs, stz, bubs};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f), who = (n: string) => st.people.find((p) => p.who === n);
  const glowAt = (p: THREE.Vector3, k: number, sc: number) => { R.rs.position.copy(p); R.rs.lookAt(cam); R.rs.rotateZ(t * 0.6); R.rs.scale.setScalar(Math.max(0.001, sc * k)); (R.rs.material as THREE.MeshBasicMaterial).opacity = 0.75 * k; P(R.rs, 'rays');
    R.stz.forEach((s, i) => { const a = t * 3 + i * 2.1; s.position.set(p.x + Math.cos(a) * sc * 0.3, p.y + 0.15 * sc * Math.sin(a * 1.3), p.z + Math.sin(a) * sc * 0.1); s.scale.setScalar(0.16 * sc * k * (0.6 + 0.4 * Math.sin(t * 9 + i))); s.material.rotation = a; P(s, 'rst' + i); }); };
  let nb = 0;
  const bub = (pos: THREE.Vector3, icon: Icon, t0: number, t1: number, thought = false, txt = '', size = 0.45) => { if (t < t0 || t > t1) return; const b = R.bubs[nb++ % R.bubs.length], k = sm((t - t0) / 0.18);
    b.position.copy(pos); setBubble(b, icon, thought, txt); b.scale.setScalar(size * (0.6 + 0.4 * k)); b.material.opacity = k; P(b, 'bub' + nb); };
  const above = (n: string, dy = 0.35, side = 0) => { const c = who(n); if (!c) return null; const q = charPts(c, f, cam); const sv = cam.clone().sub(q.top).setY(0).normalize().cross(new THREE.Vector3(0, 1, 0)).multiplyScalar(-side); return q.top.clone().add(new THREE.Vector3(0, dy, 0)).add(sv); };
  const say = (n: string, icon: Icon, t0: number, t1: number, thought = false, txt = '', size = 0.42) => { const p = above(n, -0.12, 0.48); if (p) bub(p, icon, t0, t1, thought, txt, size); };
  // wifi over hugging pairs
  if (sh === 'regra') { const a = above('man', 0.45); if (a) bub(a.add(new THREE.Vector3(0.17, 0, 0)), 'wifi', 1.2, 5.0); const b = above('goldman', 0.45); if (b) bub(b.add(new THREE.Vector3(0.17, 0, 0)), 'wifi', 2.0, 5.0); }
  if (sh === 'soltou') { const a = above('man', 0.45); if (a) bub(a.add(new THREE.Vector3(0.5, 0, 0)), t < 5.4 ? 'wifi' : 'x', 4.97, 7.4); }
  if (sh === 'sozinho') { const a = above('man', 0.5); if (a) bub(a.add(new THREE.Vector3(0.3, 0, 0)), 'wifi', 7.6, 10.3); }
  if (st.loc === 'sala' && sh === 'escritorio') { P(R.office, 'office'); const a = above('magee', 0.55); if (a) bub(a, 'wifi', 10.4, 13.9); bub(new THREE.Vector3(1.8, 1.55, -1.4), 'clock', 11.4, 13.9, false, '', 0.4); }
  if (sh === 'gamer') { const k = who('kid'); if (k) { const q = charPts(k, f, cam); R.ctrl.position.copy(q.chin).add(new THREE.Vector3(0, -0.32, 0.18)); R.ctrl.lookAt(cam.x, R.ctrl.position.y, cam.z); R.ctrl.rotateY(Math.PI / 2); R.ctrl.rotation.z += 0.15 * Math.sin(t * 9); P(R.ctrl, 'ctrl'); }
    R.gameScr.position.set(-3.5 + 0.165, 1.25, -0.9); P(R.gameScr, 'gscr'); const a = above('grandma', 0.45); if (a) bub(a, 'wifi', 14.2, 17.0); }
  if (st.loc === 'rua') { R.booth.position.set(...BOOTH); P(R.booth, 'booth'); R.bench.position.set(...BENCH); P(R.bench, 'bench'); }
  if (sh === 'aluguel') { const a = above('cop', 0.5); if (a) bub(a.add(new THREE.Vector3(0.2, 0, 0)), 'wifi', 17.3, 24.1); bub(new THREE.Vector3(BOOTH[0] + 0.9, 1.9, BOOTH[2] + 0.5), 'clock', w('aluguel', 'minuto') - 0.4, 24.1, false, '', 0.4); }
  if (sh === 'ocupados') { R.ocup.position.set(BOOTH[0], 1.35, BOOTH[2] + 0.32); R.ocup.rotation.z = 0.08 * (1 - sm((t - 41.0) / 0.3)); P(R.ocup, 'ocup'); say('shopper2', 'x', 42.4, 44.4); }
  if (sh === 'leo') say('shopper2', 'x', 25.6, 27.6);
  if (sh === 'tabua') { const l = who('shopper2'); if (l) { const q = charPts(l, f, cam), k = sm((t - 27.8) / 0.3); R.blush.position.copy(q.head).add(cam.clone().sub(q.head).normalize().multiplyScalar(0.25)); R.blush.scale.setScalar(0.55 * k); R.blush.material.opacity = 0.85 * k; P(R.blush, 'blush');
      if (t > w('tabua', 'tábua') - 0.15) { const u = sm((t - w('tabua', 'tábua') + 0.15) / 0.25); R.plank.position.set(1.45, 0, 6.75); R.plank.scale.set(1, u, 1); P(R.plank, 'plank'); } } }
  if (st.loc === 'sala' && ['tcc', 'onze', 'mae', 'gato'].includes(sh)) { R.lap.g.position.set(1.25, 0.8, -1.35); R.lap.g.rotation.y = 0.4;
    const deadline = t > w('tcc', 'meia-noite') - 0.2; R.lap.screen.map = deadline ? R.deadline : R.tccScr; R.lap.screen.needsUpdate = true; P(R.lap.g, 'lap');
    const tb = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.6), lookToon({color: '#8a5a34'})); tb.position.set(1.25, 0.77, -1.35); P(tb, 'tbl');
    for (const [x, z] of [[0.85, -1.6], [1.65, -1.6], [0.85, -1.1], [1.65, -1.1]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.75, 0.05), lookToon({color: '#8a5a34'})); l.position.set(x, 0.375, z); P(l, 'tl' + x + z); }
    if (sh === 'tcc') glowAt(new THREE.Vector3(1.25, 0.95, -1.4), deadline ? 0.5 : 0.25, 0.4); }
  if (sh === 'onze') { R.clock.position.set(-1.0, 1.6, -2.93); P(R.clock, 'clock'); }
  if (sh === 'mae') { const l = who('shopper2'); if (l) { const q = charPts(l, f, cam); R.phone.position.copy(q.chin).add(new THREE.Vector3(0.25, -0.2, 0.2)); R.phone.lookAt(cam); P(R.phone, 'phone'); glowAt(R.phone.position.clone(), 0.35, 0.3); } }
  if (sh === 'gato') { const k = clamp01((t - 39.2) / 1.4); R.kitty.g.position.set(0.9 + 2.2 * k, 0, 0.0 + 0.6 * k); R.kitty.run(t); P(R.kitty.g, 'cat'); say('shopper2', 'hug', 39.1, 40.0, true); }
  if (sh === 'notebook') { const l = who('shopper2'); if (l) { const q = charPts(l, f, cam); R.lap2.g.position.copy(q.chin).add(new THREE.Vector3(0, -0.45, 0.22)); R.lap2.g.rotation.set(-0.2, 0, 0); R.lap2.screen.map = R.deadline; R.lap2.screen.needsUpdate = true; P(R.lap2.g, 'lap2'); } }
  if (sh === 'praca' || sh === 'vizinha' || sh === 'fim') { const l = who('shopper2'); if (l) { const q = charPts(l, f, cam); R.lap2.g.position.copy(q.chin).add(new THREE.Vector3(0, -0.45, 0.22)); R.lap2.g.rotation.set(-0.2, 0, 0); R.lap2.screen.map = R.deadline; R.lap2.screen.needsUpdate = true; P(R.lap2.g, 'lap2'); }
    if (sh === 'vizinha') { const c = above('shopper', -0.12, 0.48); if (c) bub(c, 'text', 51.1, 53.0, false, '4º ANDAR', 0.45); say('shopper2', 'heart', 53.2, 56.8, true); } }
  return <>{out}</>;
};
