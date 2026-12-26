// Props Lei 53: o CONTRATO gigante (rolo de papel com carimbo), halteres da academia, a escada que ninguém sobe, o pastel da
// Dona Neide, "ESSE ANO EU FICO RICO!", o calendário voando (JAN… DEZ), a lupa da Cida e o dinheiro chovendo no fim.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {nota, papel, floatText, lupa, SEF} from '../../engine/kits/sef/sef';
import {kit, mkFx, V, sm} from '../../engine/kits/sef/helpers';
import {stage, STAIRS} from './stage';
import {SHOT_REAL as S0} from './timeline';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const toon = (c: string) => new THREE.MeshToonMaterial({color: c});
function halter() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 8), toon('#5a5a66')); b.rotation.z = Math.PI / 2; g.add(b);
  for (const x of [-0.15, 0.15]) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 16), toon('#2a2a33')); d.rotation.z = Math.PI / 2; d.position.x = x; g.add(d); } return g; }
function escada() { const g = new THREE.Group(); const m = toon('#c9c2b4'), e = toon('#9a9284');
  for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.18, 0.34), i % 2 ? m : e); s.position.set(0, 0.09 + i * 0.18, -i * 0.3); s.castShadow = s.receiveShadow = true; g.add(s);
    const fill = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.18 * i + 0.001, 0.34), e); fill.position.set(0, (0.18 * i) / 2, -i * 0.3); if (i) g.add(fill); }
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.2, 8), toon('#6a6e74')); rail.position.set(0.72, 1.05, -0.75); rail.rotation.x = 0.58; g.add(rail); return g; }
function pastel() { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.04, 20, 1, false, 0, Math.PI), toon('#e8b850')); p.rotation.x = Math.PI / 2; g.add(p); return g; }
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f);
  const R = useMemo(() => ({fx: mkFx(), notes: Array.from({length: 24}, (_, i) => nota(i % 3 ? 'R$ 100' : 'R$ 50')),
    contrato: papel(0.62, 0.86, [['CONTRATO', 54, SEF.red], ['de Ano Novo', 34], ['"Esse ano eu', 36], ['fico rico!"', 40, SEF.red], ['multa:', 32], ['R$ 1.000.000', 44, SEF.red], ['paga para: o Beto', 20]], '#fffbe8'),
    lei: papel(0.5, 0.62, [['LEI Nº 53', 52, SEF.red], ['promessa de', 36], ['ANO NOVO', 48, SEF.red], ['vira', 34], ['contrato', 40]], '#fffbe8'),
    h1: halter(), h2: halter(), h3: halter(), h4: halter(), esc: escada(), pas: pastel(), lp: lupa(),
    rico: floatText('EU FICO RICO!', SEF.yellow), acad: papel(1.1, 0.5, [['ACADEMIA', 70, SEF.orange], ['LOTADA', 60, SEF.red]], '#fff7d0'),
    dia: ['DIA 1', 'DIA 2', 'DIA 3'].map((s) => floatText(s, '#ffffff')), multa: floatText('MULTA!', '#ff6b6b'),
    meses: ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'].map((s) => floatText(s, '#ffffff')),
    pole: new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.5, 8), toon('#5a3a20'))}), []);
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P, hand} = K;
  const held = (n: string, o: THREE.Object3D, k: string, dx = 0, dy = -0.05, up = 0.25) => { const h = hand(n, dx, dy, up); if (!h) return null; o.position.copy(h.p); P(o, k); return h.p; };
  const pop = (o: THREE.Sprite, p: THREE.Vector3, t0: number, sx: number, key: string, t1 = 99) => { if (t < t0 || t > t1) return; const k = sm((t - t0) / 0.22) * (1 + 0.15 * Math.sin(Math.PI * Math.min(1, (t - t0) / 0.35))); o.position.copy(p).add(V(0, 0.08 * Math.sin(t * 3), 0)); o.scale.set(sx * k, sx * 0.375 * k, 1); P(o, key); };
  const rain = (c: THREE.Vector3, t0: number, n: number, key: string) => { if (t < t0) return; for (let i = 0; i < n; i++) { const o = R.notes[i], k = t - t0 - i * 0.06;
    if (k < 0) continue; const fall = Math.min(1, k / 1.1), x = c.x + Math.sin(i * 2.7) * 0.75, z = c.z + Math.cos(i * 1.9) * 0.35 + 0.2;
    o.position.set(x + Math.sin(k * 3 + i) * 0.15 * (1 - fall), fall >= 1 ? 0.03 + (i % 6) * 0.012 : 3.2 - fall * 3.15, z);
    if (fall >= 1) o.rotation.set(-Math.PI / 2, 0, i * 0.9); else o.rotation.set(Math.sin(k * 5 + i) * 0.9, k * 2 + i, Math.cos(k * 4 + i) * 0.6); P(o, key + i); } };
  const scroll = (n: string, scl: number) => { scl *= 0.7; const p = held(n, R.contrato, 'ctr', 0.4, 0.1, 0.5); R.contrato.lookAt(cam); R.contrato.scale.setScalar(scl); return p; };
  // gancho / bordão: fogos (overlay) + o contrato que aparece na mão do Beto
  if (sh.name === 'hook' || sh.name === 'bordao') { const k = sh.name === 'hook' ? sm((t - (w('hook', 'contrato.') - 0.2)) / 0.3) : 1; if (k > 0.01) scroll('beto', 0.2 + 1.0 * k); }
  if (sh.name === 'lei') { held('prefeito', R.lei, 'lei', 0.38, 0.05, 0.42); R.lei.lookAt(cam); }
  if (sh.name === 'academia') { const hs = [R.h1, R.h2, R.h3, R.h4]; ['woman', 'man', 'grandma', 'juju'].forEach((n, i) => { const h = hand(n, 0, 0, 0.3); if (h) { hs[i].position.copy(h.p); hs[i].rotation.y = Math.sin(t * 4 + i) * 0.2; P(hs[i], 'hl' + i); } });
    R.pole.position.set(1.05, 0.75, 5.1); P(R.pole, 'pole'); R.acad.position.set(1.05, 1.6, 5.15); R.acad.rotation.set(0, 0, Math.sin(t * 2) * 0.03); P(R.acad, 'acad');
    const hd = K.head('man'); if (hd) pop(R.dia[0], hd.clone().add(V(0, 0.75, 0)), S0.academia + 0.05, 0.9, 'd0'); }
  if (sh.name === 'escada') { R.esc.position.set(...STAIRS); P(R.esc, 'esc'); const hd = K.head('woman'); if (hd) pop(R.dia[1], hd.clone().add(V(0, 0.75, 0)), S0.escada + 0.05, 0.9, 'd1'); }
  if (sh.name === 'neide') { const t0 = w('neide', 'pagou') - 0.2; if (t < w('neide', 'pastel.') + 0.6) { const p = held('grandma', R.pas, 'pas', 0.25, 0.1, 0.5); if (p) { R.pas.rotation.y = 0.4; R.pas.scale.setScalar(1.8); } }
    const hd = K.head('grandma'); if (hd) { pop(R.dia[2], hd.clone().add(V(0, 0.75, 0)), S0.neide + 0.05, 0.9, 'd2', t0); pop(R.multa, hd.clone().add(V(0, 0.75, 0)), t0, 1.1, 'mu'); } }
  if (sh.name === 'virada') { const hd = K.head('beto'); if (hd) pop(R.rico, hd.clone().add(V(0, 0.8, 0)), w('virada', '"Esse') - 0.1, 1.6, 'rico'); }
  if (sh.name === 'contrato') { const t0 = S0.contrato + 0.1, k = sm((t - t0) / 0.6); if (k < 1) { R.contrato.position.copy(V(0.15 + 2.5 * (1 - k), 1.4 + 1.6 * (1 - k), 6.3)); R.contrato.rotation.set(0, 0, (1 - k) * 3); R.contrato.scale.setScalar(0.75); P(R.contrato, 'ctr'); } else scroll('beto', 1.3); }
  if (sh.name === 'panico') { scroll('beto', 1.0); const hd = K.head('beto'); if (hd) { const k = Math.min(11.999, (t - S0.panico) / (S0.cida - S0.panico) * 12), i = Math.floor(k), o = R.meses[i]; o.position.copy(hd).add(V(0, 0.8, 0)); const s = 0.9 * (1 + 0.2 * Math.sin(Math.PI * (k - i))); o.scale.set(s, s * 0.375, 1); P(o, 'mes'); } }
  if (sh.name === 'cida') { scroll('beto', 1.1); const h = hand('cida', 0, 0, 0.4); if (h) { R.lp.position.copy(h.p); R.lp.lookAt(cam); R.lp.scale.setScalar(1.4); P(R.lp, 'lupa'); }
    rain(V(0.6, 0, 6.25), w('cida', 'mesmo.') - 0.1, 22, 'nr'); if (t > w('cida', 'mesmo.')) K.glowAt(V(0.6, 1.2, 6.2), 0.6, 1.3); }
  K.pomboAt([1.9, 2.95, 4.5], -0.3, 0.9);
  return <>{K.out}</>;
};
