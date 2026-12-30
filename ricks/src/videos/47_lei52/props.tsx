// Props Lei 52: "Zzz" flutuando em todo mundo que dorme, chuva de NOTAS na Dona Cida (gancho), placa da padaria FECHADA,
// o ônibus parado com o motorista roncando, "12 HORAS" + o carro novo da Cida, os CARNEIROS pulando a cerquinha e a xícara de chá
// do Beto, o palanque do discurso, o Faísca DORMINDO (olhos fechados, respirando) na barriga do Beto, a lei na mão do prefeito,
// e o salário da cidade inteira chovendo no Beto.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {dragao, nota, papel, palanque, floatText, onibus, SEF} from '../../engine/kits/sef/sef';
import {Car} from '../../engine/kits/downtown/street';
import {kit, mkFx, V, faceCam, sm} from '../../engine/kits/sef/helpers';
import {X} from '../../engine/look/look';
import {toPBR} from '../../engine/kits/sef/real/mats';
import {faiscaR, ovelhaR, carroR, xicaraR, cercaR, onibusR, placaR, mastroR, palanqueR} from '../../engine/kits/sef/real/itens';
import {charPts} from '../../engine/camera/camera';
import {stage, BUS, CAR, CAR_T} from './stage';
import {SHOT_REAL as S0} from './timeline';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const toon = (c: string) => new THREE.MeshToonMaterial({color: c});
function sheep() { const g = new THREE.Group(); for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), toon('#ffffff')); b.position.set(Math.cos(i) * 0.1, 0.32 + Math.sin(i * 2.3) * 0.05, Math.sin(i) * 0.06); g.add(b); }
  const h = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), toon('#2a2a33')); h.position.set(0.19, 0.36, 0); g.add(h);
  for (const x of [-0.08, 0.08]) for (const z of [-0.05, 0.05]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 6), toon('#2a2a33')); l.position.set(x, 0.11, z); g.add(l); } return g; }
function cerca() { const g = new THREE.Group(); for (const x of [-0.3, 0, 0.3]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.38, 0.05), toon('#c98a4a')); p.position.set(x, 0.19, 0); g.add(p); }
  for (const y of [0.15, 0.3]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.045, 0.03), toon('#e0a060')); r.position.set(0, y, 0); g.add(r); } return g; }
function xicara() { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.1, 16), toon('#FF7A3D')); g.add(c); const t = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.012, 6, 12), toon('#FF7A3D')); t.position.x = 0.08; g.add(t);
  const tea = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), toon('#9a5a20')); tea.rotation.x = -Math.PI / 2; tea.position.y = 0.045; g.add(tea); return g; }
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const VG = X('vgeo');
  const R = useMemo(() => { const o: any = ({fx: mkFx(), drg: dragao(), notes: Array.from({length: 26}, (_, i) => nota(i % 4 ? 'R$ 50' : 'R$ 100')),
    z: Array.from({length: 12}, (_, i) => floatText(i % 3 === 2 ? 'Z' : 'Zz', '#cfe3ff', SEF.ink)), bus: onibus('052 CENTRO'), sheep: [sheep(), sheep(), sheep()], fence: cerca(), cup: xicara(),
    steam: floatText('~', '#ffffff', '#9aa'), pal: palanque(),
    placa: papel(1.05, 0.75, [['PADARIA', 64, SEF.orange], ['FECHADA', 84, SEF.red], ['fui dormir', 44]], '#fff7d0'), pole: new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.5, 8), toon('#5a3a20')),
    h12: floatText('12 HORAS', SEF.yellow), h30: floatText('30 HORAS', SEF.yellow), um: floatText('R$ 0,01', '#ff6b6b'), mi: floatText('+R$ 1.000.000', '#7CFC9A'),
    nums: ['1', '2', '3'].map((n) => floatText(n + '…', '#ffffff')),
    lei: papel(0.5, 0.62, [['LEI Nº 52', 52, SEF.red], ['quem DORME', 40], ['MAIS', 56, SEF.red], ['ganha o salário', 34], ['de todos', 34]], '#fffbe8')});
    if (VG) { Object.assign(o, {drg: {g: faiscaR(), anim: () => {}}, sheep: [ovelhaR(), ovelhaR(), ovelhaR()], fence: cercaR(), cup: xicaraR(), bus: onibusR(), car: carroR(), placa: placaR([['PADARIA', 62, '#b8551c'], ['FECHADA', 84, '#a81c22'], ['fui dormir', 40, '#2a2320']]), pole: mastroR(), pal: palanqueR()}); toPBR(o.lei, 0.9); o.lei.material.color.multiplyScalar(0.62); toPBR(o.fx.pb, 0.8); }
    return o; }, []);
  /** VGEO: mão real do esqueleto que está mais à direita na tela */
  const maoDir = (n: string) => { const c = st.people.find((p) => p.who === n); if (!c) return null; const q = charPts(c, f, cam), rt = V(cam.x - q.hips.x, 0, cam.z - q.hips.z).normalize().cross(V(0, 1, 0)).negate(), s = q.handR.clone().sub(q.handL).dot(rt) > 0 ? q.handR : q.handL; return {p: s.clone(), rt, to: V(cam.x - s.x, 0, cam.z - s.z).normalize(), q}; };
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P, hand} = K;
  const held = (n: string, o: THREE.Object3D, k: string, dx = 0.0, dy = -0.05, up = 0.25) => { const h = hand(n, dx, dy, up); if (!h) return null; o.position.copy(h.p); P(o, k); return h.p; };
  let zi = 0;
  /** Zzz subindo e balançando acima de quem dorme */
  const zzz = (p: THREE.Vector3, sc = 1, n = 3) => { for (let i = 0; i < n && zi < R.z.length; i++, zi++) { const o = R.z[zi], k = ((t * 0.55 + i / n + zi * 0.13) % 1);
    o.position.set(p.x + 0.15 + k * 0.35 * sc + Math.sin(k * 7 + zi) * 0.06, p.y + 0.15 + k * 0.7 * sc, p.z + 0.05); const s = (0.35 + 0.45 * k) * sc * Math.sin(Math.PI * Math.min(1, k * 1.2)); o.scale.set(s, s * 0.375, 1); (o.material as THREE.SpriteMaterial).opacity = 1 - k * 0.6; P(o, 'z' + zi); } };
  const zOn = (n: string, sc = 1) => { const hd = K.head(n); if (hd) zzz(hd, sc); };
  const pop = (o: THREE.Sprite, p: THREE.Vector3, t0: number, sx: number, key: string, t1 = 99) => { if (t < t0 || t > t1) return; const k = sm((t - t0) / 0.22) * (1 + 0.15 * Math.sin(Math.PI * Math.min(1, (t - t0) / 0.35))); o.position.copy(p).add(V(0, 0.1 * Math.sin(t * 3), 0)); o.scale.set(sx * k, sx * 0.375 * k, 1); P(o, key); };
  /** Faísca: olhos fechados, respirando, asas paradas */
  const faisca = (p: THREE.Vector3, sc = 0.8, sleep = true) => { const g = R.drg.g; if (VG) sc *= 0.66; g.position.copy(p); faceCam(g, cam); const br = 1 + (VG ? 0.018 : 0.05) * Math.sin(t * 2.4); g.scale.set(sc * br, sc * (2 - br), sc * br);
    g.children.forEach((o) => { if (Math.abs(o.position.y - 0.58) < 0.01) o.scale.y = sleep ? 0.16 : 1; }); if (sleep) { g.children.forEach((o) => { if (o.name.startsWith('wing')) o.rotation.z = (o.name.endsWith('-1') ? 1 : -1) * 0.25; }); } else R.drg.anim(t, 0);
    P(g, 'drg'); if (sleep) zzz(p.clone().add(VG ? (sh === 'gente' ? V(-0.12, 0.42, -0.1) : V(0.2, 0.7, -0.1)) : V(0, 0.55 * sc, 0)), 0.6 * sc / 0.8, 3); };
  /** chuva de notas sobre um ponto (começa em t0) */
  const rain = (c: THREE.Vector3, t0: number, n: number, key: string, pile = true) => { if (t < t0) return; for (let i = 0; i < n; i++) { const o = R.notes[i], d = 0.18 * i, k = (t - t0 - d * 0.35);
    if (k < 0) continue; const fall = Math.min(1, k / 1.1), x = c.x + Math.sin(i * 2.7) * 0.7, z = c.z + Math.cos(i * 1.9) * 0.35 + 0.2;
    const y = pile && fall >= 1 ? 0.03 + (i % 6) * 0.012 : 3.2 - fall * 3.15; o.position.set(x + Math.sin(k * 3 + i) * 0.15 * (1 - fall), Math.max(0.03, y), z);
    if (pile && fall >= 1) o.rotation.set(-Math.PI / 2, 0, i * 0.9); else o.rotation.set(Math.sin(k * 5 + i) * 0.9, k * 2 + i, Math.cos(k * 4 + i) * 0.6); P(o, key + i); } };
  // GANCHO / bordão: a Cida dorme e o dinheiro chove nela; o Beto acordado com olheira
  if (sh === 'hook' || sh === 'bordao') { zOn('cida'); if (!VG || sh !== 'hook') rain(V(-0.55, 0, 6.35), sh === 'hook' ? 0.15 : S0.bordao - 3, 18, 'nh');
    if (sh === 'bordao') { const h = hand('beto', 0.05, -0.12, 0.35); if (h) faisca(h.p.clone().add(V(0, 0, 0.12)), 0.7); } }
  if (sh === 'lei') { if (VG && t < w('lei', 'dormir.') - 0.2) { const m = maoDir('prefeito'); if (m) { R.lei.position.copy(m.p).addScaledVector(m.rt, 0.14).addScaledVector(m.to, -0.12).add(V(0, 0.2, 0)); P(R.lei, 'lei'); } } else held('prefeito', R.lei, 'lei', VG ? 0.05 : 0.38, VG ? -0.12 : 0.05, VG ? 0.3 : 0.4); R.lei.lookAt(cam); if (t > w('lei', 'dormir.') - 0.1) ['prefeito', 'kid', 'woman'].forEach((n) => zOn(n, 0.8)); }
  if (sh === 'padaria') { R.pole.position.set(-0.35, 0.75, 6.25); P(R.pole, 'pole'); R.placa.position.set(-0.35, 1.55, 6.3); R.placa.rotation.set(0, 0.12, Math.sin(t * 2) * 0.04); P(R.placa, 'placa'); zOn('man', 1.1); }
  if (sh === 'onibus') { R.bus.position.set(...BUS); R.bus.position.y = (VG ? -0.13 : 0) + 0.012 * Math.abs(Math.sin(t * 4.2)); P(R.bus, 'bus'); zzz(V(BUS[0] + 0.4, 2.0, BUS[2] - 1.0), 3.5, 4); }
  if (sh === 'cida') { const hd = K.head('cida'); if (hd && t < w('cida', 'acordou')) { zzz(hd, 1); pop(R.h12, hd.clone().add(V(0, 0.75, 0)), w('cida', 'doze') - 0.1, 1.1, 'h12'); }
    if (t > CAR_T() - 0.1) { K.poof(V(CAR[0], 0.8, CAR[2]), CAR_T() - 0.05, 1.6, 'pc'); K.glowAt(V(CAR[0], 0.9, CAR[2]), sm((t - CAR_T()) / 0.3), 1.6); } }
  if (sh === 'insonia') { const hd = K.head('beto');
    // carneiros pulando a cerquinha na frente do Beto
    R.fence.position.set(0.15, 0, 7.2); R.fence.rotation.y = 0; P(R.fence, 'fence');
    if (t > w('insonia', 'Contou') - 0.2 && t < w('insonia', 'tomou')) R.sheep.forEach((s, i) => { const k = (t - w('insonia', 'Contou') + 0.2) / 0.55 - i * 0.7; if (k < 0 || k > 1) return; s.position.set(-0.9 + 2.1 * k, 0.6 * Math.sin(Math.PI * k), 7.25); s.rotation.y = 0; P(s, 'sh' + i);
      if (hd) pop(R.nums[i], hd.clone().add(V(0.35, 0.55, 0)), w('insonia', 'Contou') + 0.25 + i * 0.38, 0.7, 'n' + i, w('insonia', 'tomou')); });
    if (t > w('insonia', 'tomou') - 0.15) { const p = VG ? (() => { const m = maoDir('beto'); if (!m) return null; const q = m.p.clone().addScaledVector(m.to, 0.16).addScaledVector(m.rt, 0.03).add(V(0, -0.03, 0)); R.cup.position.copy(q); R.cup.scale.setScalar(1.1); P(R.cup, 'cup'); return q; })() : held('beto', R.cup, 'cup', 0.3, 0.05, 0.45); if (p) { R.steam.position.copy(p).add(V(0, 0.18 + 0.04 * Math.sin(t * 4), 0)); R.steam.scale.set(0.35, 0.13, 1); P(R.steam, 'stm'); } } }
  if (sh === 'discurso') { R.pal.position.set(-1.75, 0, 5.75); R.pal.rotation.y = 0.15; R.pal.scale.setScalar(0.85); P(R.pal, 'pal'); zOn('kid', 0.8); zOn('man', 0.8); }
  if (sh === 'centavo') { const hd = K.head('beto'); if (hd) pop(R.um, hd.clone().add(V(0, 0.6, 0)), w('centavo', 'centavo.') - 0.1, 1.0, 'um'); }
  if (sh === 'faisca') { const h = hand('beto', 0.02, -0.18, 0.3); if (h && t > w('faisca', 'Faísca,') - 0.2) { const k = sm((t - w('faisca', 'Faísca,') + 0.2) / 0.35); faisca(h.p.clone().add(V(0, 0, 0.14)), 0.8 * k + 0.01, true);
      const hd = K.head('beto'); if (hd) pop(R.h30, hd.clone().add(V(0, 0.75, 0)), w('faisca', 'trinta') - 0.1, 1.1, 'h30'); } }
  if (sh === 'gente') { held('prefeito', R.lei, 'lei', VG ? 0.2 : 0.38, VG ? -0.1 : 0.05, VG ? 0.3 : 0.42); R.lei.lookAt(cam); R.lei.scale.setScalar(1.25); const vir = w('gente', 'gente.');
    faisca(V(0.2, VG ? 0.004 : 0.05, 6.75), VG ? 0.9 : 0.75); if (t > vir - 0.15) K.glowAt(V(0.2, 0.45, VG ? 6.45 : 6.75), sm((t - vir + 0.15) / 0.25), 1.1); } else R.lei.scale.setScalar(1);
  if (sh === 'rico' || sh === 'final') { const h = hand('beto', 0.05, -0.12, 0.35); if (h) faisca(h.p.clone().add(V(0, 0, 0.12)), 0.7);
    rain(V(0.2, 0, 6.2), sh === 'rico' ? w('rico', 'caiu') - 0.3 : S0.final - 3.5, 26, 'nr');
    const hd = K.head('beto'); if (hd && sh === 'rico') pop(R.mi, hd.clone().add(V(0, 0.7, 0)), w('rico', 'conta') - 0.1, 1.5, 'mi');
    if (sh === 'final') K.glowAt(V(0.2, 1.2, 6.0), 0.6, 1.4); }
  if (VG) K.pomboAt([1.95, 0, 5.2], -0.3, 0.7); else K.pomboAt([1.9, 2.95, 4.5], -0.3, 0.9);
  return <>{K.out}{VG ? st.cars.map((c, i) => { R.car.position.set(...CAR); R.car.rotation.y = 0.04; return <primitive key={'car' + i} object={R.car} dispose={null} />; }) : st.cars.map((c, i) => <Car key={'car' + i} c={c} />)}</>;
};
