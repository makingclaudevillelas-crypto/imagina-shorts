// Story props "A internet do abraço – Parte 3"
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {rays, stars, page, cv, T, sm, clamp01, laptop, screenTex, RND} from '../../engine/kits/props/common';
import {bubble, setBubble, type Icon} from '../../engine/kits/props/bubbles';
import {stage, BOOTH, BENCH, HUG, DAYHUG} from './stage';

const w = (shot: string, word: string, n = 1) => wordT(shot, word, n);
const hudCache = new Map<string, THREE.Texture>();
function hudTex(b: number, label: string, col = '#7ae07a') { const key = b + label; if (hudCache.has(key)) return hudCache.get(key)!;
  const [c, g] = cv(320, 200); g.fillStyle = 'rgba(20,16,30,.82)'; g.beginPath(); g.roundRect(4, 4, 312, 192, 30); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.stroke();
  for (let i = 0; i < b; i++) { g.fillStyle = col; g.fillRect(30 + i * 26, 110 - i * 14, 18, 26 + i * 14); }
  g.fillStyle = '#fff'; g.font = 'bold 30px Arial'; g.textAlign = 'center'; g.fillText(label, 160, 175); const t = T(c); hudCache.set(key, t); return t; }
const sign = (lines: [string, number, string?][], W: number, H: number, bg = '#241726') => new THREE.Mesh(new THREE.PlaneGeometry(W, H), lookToon({color: '#ffffff', map: page(lines, {w: 512, h: Math.round(512 * H / W), rule: false, bg})}));
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const rnd = RND(11);
    const bench = new THREE.Group(); { const sl = lookToon({color: '#9a6a3c'}), ir = lookToon({color: '#2b2b30'});
      for (let i = 0; i < 3; i++) { const s2 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.04, 0.12), sl); s2.position.set(0, 0.45, -0.15 + i * 0.14); bench.add(s2); }
      for (let i = 0; i < 2; i++) { const s2 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.04), sl); s2.position.set(0, 0.68 + i * 0.16, -0.24); bench.add(s2); }
      for (const x of [-0.7, 0.7]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.4), ir); l.position.set(x, 0.22, -0.05); bench.add(l); } }
    const lap = laptop(), hud = new THREE.Sprite(new THREE.SpriteMaterial({transparent: true, depthWrite: false, depthTest: false})); hud.layers.set(NOINK); hud.renderOrder = 11;
    const scr = {dead: screenTex('', null, '1%', '#300808'), sent: screenTex('TCC', null, 'ENVIADO ✓', '#2f8a4a'), nota: screenTex('NOTA', null, '10', '#e9b949')};
    // phones for film / music
    const mkPhone = (txt: string, bg: string) => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.26, 0.015), lookToon({color: '#1c1a22'}, 0.9)));
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.125, 0.24), new THREE.MeshBasicMaterial({map: screenTex('', null, txt, bg), toneMapped: false})); s.position.z = 0.009; g.add(s); return g; };
    const pFilm = mkPhone('▶', '#d02a2a'), pMus = mkPhone('♫', '#6a3ad0');
    const notes = Array.from({length: 8}, (_, i) => { const [c, g] = cv(64, 64); g.fillStyle = ['#f2c23a', '#ffffff', '#7ac0e0'][i % 3]; g.font = 'bold 54px Arial'; g.textAlign = 'center'; g.fillText(i % 2 ? '♪' : '♫', 32, 50);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({map: T(c), transparent: true, depthWrite: false})); s.layers.set(NOINK); return s; });
    // fridge with updating screen
    const fridge = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.8, 0.7), lookToon({color: '#e8eef2'}, 0.7)); b.position.y = 0.9; fridge.add(b);
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.81, 0.02, 0.71), lookToon({color: '#9aa0aa'})); line.position.y = 1.25; fridge.add(line);
      for (const y of [1.5, 0.8]) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.3, 0.04), lookToon({color: '#9aa0aa'}, 0.8)); h.position.set(0.3, y, 0.37); fridge.add(h); }
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.22), new THREE.MeshBasicMaterial({map: screenTex('Atualizando…', 0.7, '', '#1c3a6a'), toneMapped: false})); s.position.set(-0.1, 1.5, 0.352); fridge.add(s); }
    // antenna mast with christmas bulbs
    const mast = new THREE.Group(); const bulbs: THREE.Mesh[] = []; { const m = lookToon({color: '#9aa0aa'}, 0.7);
      for (const [x, z] of [[-0.3, -0.3], [0.3, -0.3], [0, 0.3]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 7, 6), m); l.position.set(x * (1 - 0.0), 3.5, z); l.rotation.z = -x * 0.08; l.rotation.x = z * 0.08; mast.add(l); }
      for (let i = 0; i < 10; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.32 - i * 0.025, 0.012, 4, 3), m); r.rotation.x = Math.PI / 2; r.position.y = 0.6 + i * 0.65; mast.add(r); }
      const dish = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 8, 0, Math.PI * 2, 0, Math.PI / 3), lookToon({color: '#f4ead6', side: THREE.DoubleSide} as any)); dish.position.set(0.3, 5.2, 0.2); dish.rotation.x = -1.2; mast.add(dish);
      const cols = ['#e03a2a', '#f2c23a', '#3fae4a', '#3f7fd0', '#ffffff'];
      for (let i = 0; i < 40; i++) { const a = i * 0.9, y = 0.4 + i * 0.16, r = 0.34 - y * 0.035; const b = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), new THREE.MeshBasicMaterial({color: cols[i % 5], toneMapped: false})); b.position.set(Math.cos(a) * r, y, Math.sin(a) * r); mast.add(b); bulbs.push(b); }
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), new THREE.MeshBasicMaterial({color: '#ffe46a', toneMapped: false})); star.position.y = 7.15; mast.add(star); }
    // cable from the laptop to the lamp post + sparks
    const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-5.6, 0.5, 5.0), new THREE.Vector3(-6.0, 0.05, 5.6), new THREE.Vector3(-6.5, 0.05, 6.4), new THREE.Vector3(-6.75, 0.3, 7.6), new THREE.Vector3(-6.75, 1.2, 7.75)]), 40, 0.015, 5), lookToon({color: '#1c1a1a'}));
    const sparks = Array.from({length: 6}, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: (stars(1)[0].material as THREE.SpriteMaterial).map, color: '#bfe6ff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false})); s.layers.set(NOINK); return s; });
    // contract paper, schedule sign, lunch boxes, money rain
    const contract = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.56), lookToon({color: '#ffffff', map: page([['CONTRATO', 0.12, '#241726'], ['OFICIAL', 0.22, '#241726'], ['Léo + Clara =', 0.45], ['INTERNET', 0.57], ['DA CIDADE', 0.68], ['✓ prefeito', 0.86, '#3f7fd0']], {w: 256, h: 340})}));
    const isign = sign([['INTERNET DA CIDADE', 0.4, '#f2d27a'], ['abraço oficial', 0.78, '#f4ead6']], 2.2, 0.5);
    const hsign = sign([['ABRAÇO: 8h às 18h', 0.38, '#241726'], ['almoço: 12h às 13h', 0.76, '#d02a2a']], 1.3, 0.45, '#fbf3dc');
    const sandwich = new THREE.Group(); { for (const [y, c] of [[0, '#e9c48a'], [0.025, '#7ac04a'], [0.045, '#d0532f'], [0.07, '#e9c48a']] as [number, string][]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.12), lookToon({color: c})); l.position.y = y; sandwich.add(l); } }
    const [mc, mg] = cv(128, 64); mg.fillStyle = '#6fbf73'; mg.fillRect(0, 0, 128, 64); mg.strokeStyle = '#2f6f3a'; mg.lineWidth = 4; mg.strokeRect(4, 4, 120, 56); mg.fillStyle = '#2f6f3a'; mg.font = 'bold 30px Arial'; mg.textAlign = 'center'; mg.fillText('R$100', 64, 42);
    const billM = new THREE.MeshBasicMaterial({map: T(mc), side: THREE.DoubleSide, color: '#e0f0e0'}); const bills = Array.from({length: 26}, () => new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.11), billM)); const bs = bills.map(() => [rnd(), rnd(), rnd(), rnd()]);
    const [hc, hg] = cv(64, 64); hg.fillStyle = '#e0405a'; hg.font = 'bold 56px Arial'; hg.textAlign = 'center'; hg.fillText('♥', 32, 52);
    const hearts = Array.from({length: 10}, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: T(hc), transparent: true, depthWrite: false})); s.layers.set(NOINK); return s; });
    const rs = rays(), stz = stars(3), bubs = Array.from({length: 3}, () => bubble());
    return {bench, lap, hud, scr, pFilm, pMus, notes, fridge, mast, bulbs, cable, sparks, contract, isign, hsign, sandwich, bills, bs, hearts, rs, stz, bubs};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f), who = (n: string) => st.people.find((p) => p.who === n);
  const glowAt = (p: THREE.Vector3, k: number, sc: number) => { R.rs.position.copy(p); R.rs.lookAt(cam); R.rs.rotateZ(t * 0.6); R.rs.scale.setScalar(Math.max(0.001, sc * k)); (R.rs.material as THREE.MeshBasicMaterial).opacity = 0.75 * k; P(R.rs, 'rays');
    R.stz.forEach((s, i) => { const a = t * 3 + i * 2.1; s.position.set(p.x + Math.cos(a) * sc * 0.3, p.y + 0.15 * sc * Math.sin(a * 1.3), p.z + Math.sin(a) * sc * 0.1); s.scale.setScalar(0.16 * sc * k * (0.6 + 0.4 * Math.sin(t * 9 + i))); s.material.rotation = a; P(s, 'rst' + i); }); };
  let nb = 0;
  const say = (n: string, icon: Icon, t0: number, t1: number, thought = false, txt = '', size = 0.42, side = 0.48) => { const c = who(n); if (!c || t < t0 || t > t1) return; const q = charPts(c, f, cam), b = R.bubs[nb++ % 3];
    const k = sm((t - t0) / 0.18), sv = cam.clone().sub(q.top).setY(0).normalize().cross(new THREE.Vector3(0, 1, 0)).multiplyScalar(-side);
    b.position.copy(q.top).add(new THREE.Vector3(0, -0.12, 0)).add(sv); setBubble(b, icon, thought, txt); b.scale.setScalar(size * (0.6 + 0.4 * k)); b.material.opacity = k; P(b, 'bub' + nb); };
  const hand = (n: string, dx = 0.3, dy = -0.3) => { const c = who(n); if (!c) return null; const q = charPts(c, f, cam); return q.chin.clone().add(new THREE.Vector3(dx, dy, 0.2)); };
  if (st.loc === 'rua') { R.bench.position.set(...BENCH); P(R.bench, 'bench'); }
  const night = t < 36.8;
  // laptop on the bench through the night
  if (night && st.loc === 'rua') { R.lap.g.position.set(BENCH[0] + 0.45, 0.47, BENCH[2] - 0.02); R.lap.g.rotation.set(0, 0.3, 0);
    R.lap.screen.map = t < w('enviado', 'enviado') ? R.scr.dead : t < 34.8 ? R.scr.sent : R.scr.nota; R.lap.screen.needsUpdate = true; P(R.lap.g, 'lap'); }
  // signal HUD over the hug (dead -> full -> overflowing)
  if (['meianoite', 'sincero', 'naocaiu'].includes(sh)) { const up = t > w('naocaiu', 'subiu.') - 0.1, b = t < 13.0 ? 0 : up ? 10 : 1;
    R.hud.material.map = hudTex(b, up ? 'Wi-Fi MÁXIMO' : 'Wi-Fi'); R.hud.material.needsUpdate = true; R.hud.position.set(HUG[0], 2.0 + (up ? 0.1 * Math.sin(t * 6) : 0), HUG[2]); R.hud.scale.set(0.8, 0.5, 1); P(R.hud, 'hud');
    if (up) glowAt(new THREE.Vector3(HUG[0], 2.0, HUG[2] + 0.05), 0.8, 1.0); }
  if (sh === 'sincero' || sh === 'naocaiu' || sh === 'enviado' || sh === 'nota') R.hearts.forEach((s, i) => { const u = (t * 0.35 + i / 10) % 1; s.position.set(HUG[0] + 0.4 * Math.sin(i * 2.3 + t), 1.4 + u * 1.4, HUG[2] + 0.1 * Math.cos(i)); s.scale.setScalar(0.12 + 0.08 * Math.sin(Math.PI * u)); s.material.opacity = Math.sin(Math.PI * u); P(s, 'h' + i); });
  // phones everywhere downloading
  if (sh === 'cidade') st.people.forEach((c, i) => { const q = charPts(c, f, cam), ph = i % 2 ? R.pFilm : R.pMus; void ph; glowAt; const g = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.2), new THREE.MeshBasicMaterial({color: '#bfe6ff', toneMapped: false})); g.position.copy(q.top).add(new THREE.Vector3(0.3, 0.05, 0.1)); g.lookAt(cam); P(g, 'cp' + i); });
  if (sh === 'filme') { const h = hand('cop', 0.32, -0.15); if (h) { R.pFilm.position.copy(h); R.pFilm.lookAt(cam); P(R.pFilm, 'pf'); glowAt(h.clone(), 0.5, 0.35); } }
  if (sh === 'musica') { const h = hand('woman', 0.32, -0.15); if (h) { R.pMus.position.copy(h); R.pMus.lookAt(cam); P(R.pMus, 'pm');
      R.notes.forEach((s, i) => { const u = (t * 0.6 + i / 8) % 1; s.position.copy(h).add(new THREE.Vector3(0.3 * Math.sin(i * 2 + t * 2), u * 0.9, 0.05)); s.scale.setScalar(0.1 + 0.06 * Math.sin(Math.PI * u)); s.material.opacity = Math.sin(Math.PI * u); P(s, 'n' + i); }); } }
  if (sh === 'geladeira') { R.fridge.position.set(0.9, 0, -1.9); P(R.fridge, 'fridge'); glowAt(new THREE.Vector3(0.8, 1.5, -1.5), 0.35, 0.4); }
  if (sh === 'antenas') { R.mast.position.set(2.6, 0, 9.3); R.mast.scale.setScalar(1.6); R.bulbs.forEach((b, i) => { b.visible = Math.sin(t * 8 + i * 1.7) > -0.3; }); P(R.mast, 'mast'); }
  if (sh === 'enviado') { P(R.cable, 'cable'); const curve = (R.cable.geometry as THREE.TubeGeometry).parameters.path;
    R.sparks.forEach((s, i) => { const u = 1 - ((t * 0.8 + i / 6) % 1); s.position.copy(curve.getPointAt(u)); s.scale.setScalar(0.18); P(s, 'sp' + i); });
    if (t > w('enviado', 'enviado')) glowAt(R.lap.g.position.clone().add(new THREE.Vector3(0, 0.15, 0)), 0.5, 0.4); }
  if (sh === 'nota') glowAt(R.lap.g.position.clone().add(new THREE.Vector3(0, 0.15, 0)), 0.9, 0.6);
  if (sh === 'prefeitura') say('goldman', 'knock', 36.9, 38.6, false, '', 0.45);
  // day: sign over the official hug spot
  if (!night && st.loc === 'rua') { R.isign.position.set(DAYHUG[0], 2.6, DAYHUG[2] - 0.6); P(R.isign, 'isign'); }
  if (sh === 'contrato') { const h = hand('goldman', 0.35, -0.1); if (h) { R.contract.position.copy(h); R.contract.lookAt(cam); P(R.contract, 'contract'); if (t > w('contrato', 'internet')) glowAt(h.clone(), 0.4, 0.5); } }
  if (sh === 'horario') { R.hsign.position.set(DAYHUG[0] + 1.2, 1.5, DAYHUG[2] + 0.1); R.hsign.lookAt(cam.x, 1.5, cam.z); P(R.hsign, 'hsign');
    if (t > w('horario', 'almoço') - 0.3) { R.sandwich.position.set(DAYHUG[0] + 0.05, 1.3, DAYHUG[2] + 0.22); R.sandwich.rotation.y = t; P(R.sandwich, 'sand'); } }
  if (sh === 'pago') R.bills.forEach((b, i) => { const [a, c, d, e] = R.bs[i], u = (t * (0.35 + 0.2 * a) + d) % 1; b.position.set(DAYHUG[0] - 1.8 + a * 3.6, 3.2 - u * 3.1, DAYHUG[2] - 0.5 + c * 1.4); b.rotation.set(t * 2 + i, t * (1 + e) + i, Math.sin(t * 3 + i)); P(b, 'b' + i); });
  if (sh === 'pago') glowAt(new THREE.Vector3(DAYHUG[0], 1.5, DAYHUG[2] + 0.1), 0.4, 0.8);
  if (sh === 'soltar') say('shopper2', 'text', 54.8, 57.2, false, 'SOCORRO', 0.45, 0.35);
  return <>{out}</>;
};
