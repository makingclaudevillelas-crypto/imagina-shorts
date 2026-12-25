// Props Lei 50: celulares (selfie / a Cida tirando a foto), "-1 MIN" / "+1 MIN" voando entre quem aparece e quem aperta o botão,
// fita da inauguração + tesoura, churrasqueira com fumaça, papel da lei + lupa da Juju.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {celular, papel, churrasqueira, fumaca, floatText, lupa, SEF} from '../../engine/kits/sef/sef';
import {kit, mkFx, V, sm} from '../../engine/kits/sef/helpers';
import {stage, GRILL, HAIR_T} from './stage';
import {SHOT_REAL as S0} from './timeline';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
export const SNAPS = () => ({hook: [w('hook', 'foto') + 0.1], pref: [w('pref', 'foto,'), w('pref', 'sorrindo') + 0.2, w('pref', 'inauguração.'), w('pref', 'semana.')],
  cida: [w('cida', 'tira!"')], juventude: [S0.juventude + 0.5, S0.juventude + 1.6], prefeito: [S0.prefeito + 0.4, w('prefeito', 'foto.')]} as Record<string, number[]>);
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const R = useMemo(() => ({fx: mkFx(), ph: celular(), ph2: celular(), grill: churrasqueira(), smoke: [0, 1, 2, 3].map(fumaca), m1: [0, 1, 2].map(() => floatText('-1 MIN', '#ff6b6b')), p1: [0, 1, 2].map(() => floatText('+1 MIN', '#7CFC9A')),
    lei: papel(0.4, 0.5, [['LEI Nº 50', 50, SEF.red], ['* o minuto sai', 32], ['de quem APARECE', 36, SEF.red], ['e vai pra quem', 32], ['APERTA o botão', 36, SEF.red]]), lupa: lupa(),
    fita: (() => { const g = new THREE.Group(); for (const x of [-1.2, 1.2]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.2, 8), new THREE.MeshToonMaterial({color: '#d8b040'})); p.position.set(x, 0.6, 0); g.add(p); }
      const r = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 0.01), new THREE.MeshToonMaterial({color: '#E63946'})); r.position.y = 0.72; g.add(r); return g; })()}), []);
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P, hand} = K;
  const held = (n: string, o: THREE.Object3D, k: string, dx = 0.3, dy = 0.3, sc = 1.2, up = 0.55) => { const h = hand(n, dx, dy, up); if (!h) return null; o.position.copy(h.p); o.lookAt(cam); o.scale.setScalar(sc); P(o, k); return h.p; };
  const flyTxt = (o: THREE.Sprite, a: THREE.Vector3, b: THREE.Vector3, t0: number, key: string, dur = 1.0) => { const k = (t - t0) / dur; if (k < 0 || k > 1.25) return; const e = sm(Math.min(1, k)); o.position.copy(a).lerp(b, e).add(V(0, Math.sin(e * Math.PI) * 0.6, 0)); const s = Math.min(1, k * 5) * (k > 1 ? 1 - (k - 1) * 4 : 1); o.scale.set(1.0 * s, 0.375 * s, 1); P(o, key); };
  const snaps = SNAPS()[sh] ?? [];
  if (sh === 'hook' || sh === 'bordao') { R.ph.set('cam', [['📸', 110]], '#222'); held('youngwoman', R.ph.g, 'ph', 0.36, 0.25, 1.1, 0.62); if (sh === 'hook') flyTxt(R.m1[0], V(0.3, 2.1, 6.0), V(0.3, 2.6, 6.0), snaps[0], 'm1'); }
  if (sh === 'pref') { R.fita.position.set(1.5, 0, 6.5); R.fita.rotation.y = 0.1;  snaps.forEach((s, i) => { if (i < 3) flyTxt(R.m1[i], V(1.5, 2.0, 5.7), V(1.5 + (i - 1) * 0.4, 2.7, 5.7), s, 'm' + i); }); }
  if (sh === 'cida' || sh === 'juventude') { R.grill.position.set(...GRILL); R.grill.rotation.y = 0.3; P(R.grill, 'grill'); R.smoke.forEach((s, i) => { const k = ((t * 0.4 + i / 4) % 1); s.position.set(GRILL[0] - 0.4 + Math.sin(i + t) * 0.1, 2.0 + k * 1.6, GRILL[2] - 0.15); s.scale.setScalar(0.4 + k * 0.8); (s.material as THREE.SpriteMaterial).opacity = 0.5 * (1 - k); P(s, 'sm' + i); }); }
  if (sh === 'cida') { R.ph2.set('cam', [['📸', 110]], '#222'); held('cida', R.ph2.g, 'ph2', 0.36, 0.25, 1.1, 0.62); snaps.forEach((s, i) => { flyTxt(R.p1[0], V(-1.5, 2.0, 5.6), V(-0.2, 2.4, 7.1), s, 'p1a'); flyTxt(R.p1[1], V(-2.0, 2.0, 5.6), V(-0.3, 2.6, 7.1), s + 0.1, 'p1b'); flyTxt(R.p1[2], V(-1.1, 2.0, 5.5), V(-0.1, 2.2, 7.1), s + 0.2, 'p1c'); }); }
  if (sh === 'cabelo') K.glowAt(K.head('cida') ?? K.head('cidaJovem') ?? V(0, 0, 0), sm((t - HAIR_T() + 0.15) / 0.25) * (1 - sm((t - HAIR_T() - 0.6) / 0.4)), 0.8);
  if (sh === 'cabelo') K.poof(V(-0.2, 2.0, 6.7), HAIR_T() - 0.05, 0.8);
  if (sh === 'virada') { held('juju', R.lei, 'lei', 0.4, 0.05, 0.75, 0.35); const h = hand('juju', -0.25, 0.05, 0.5); if (h) { R.lupa.position.copy(h.p).add(cam.clone().sub(h.p).normalize().multiplyScalar(0.1)); R.lupa.lookAt(cam); R.lupa.scale.setScalar(0.9); P(R.lupa, 'lupa'); }
    K.glowAt(V(0.4, 1.1, 6.5), sm((t - w('virada', 'O') + 0.1) / 0.3) * (1 - sm((t - w('virada', 'botão.') - 0.4) / 0.5)), 0.9); }
  if (sh === 'juventude') { R.ph2.set('cam', [['📸', 110]], '#222'); held('cidaJovem', R.ph2.g, 'ph2', 0.36, 0.25, 1.1, 0.62); snaps.forEach((s, i) => flyTxt(R.p1[i], V(-1.5, 2.0, 5.6), V(-0.2, 2.5, 6.3), s, 'pj' + i)); }
  if (sh === 'prefeito') snaps.forEach((s, i) => flyTxt(R.m1[i], V(1.5, 2.0, 5.8), V(1.5 + (i ? 0.4 : -0.4), 2.7, 5.8), s, 'mp' + i));
  K.pomboAt([2.9, 3.05, 4.55], -0.3);
  return <>{K.out}</>;
};
