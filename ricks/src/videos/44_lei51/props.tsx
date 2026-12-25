// Props Lei 51: pontos de ônibus, o ônibus 047 (para / passa direto), notas musicais (afinadas = coloridas; desafinadas = tortas),
// a gaiola coberta com PANO DE PRATO (PISTA) e o papagaio do prefeito, o tricô da Cida, cartaz "PROCURA-SE PAPAGAIO".
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {onibus, ponto, gaiola, notaMusical, papel, SEF} from '../../engine/kits/sef/sef';
import {kit, mkFx, V, sm} from '../../engine/kits/sef/helpers';
import {stage, P_BETO, P_CIDA, P_PREF} from './stage';
import {SHOT_REAL as S0} from './timeline';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const R = useMemo(() => ({fx: mkFx(), bus: onibus('047 CENTRO'), pts: [ponto('047'), ponto('047'), ponto('047')], cage: gaiola(), notes: Array.from({length: 8}, (_, i) => notaMusical(i)),
    stool: new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.5, 0.45), new THREE.MeshToonMaterial({color: '#8a5a32'})),
    knit: (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshToonMaterial({color: '#E63946'})); g.add(b); for (const s of [-1, 1]) { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.35, 6), new THREE.MeshToonMaterial({color: '#d8b040'})); n.rotation.z = s * 0.5; n.position.set(s * 0.05, 0.1, 0.05); g.add(n); } return g; })(),
    poster: papel(0.7, 0.9, [['PROCURA-SE', 54, SEF.red], ['🦜', 150], ['PAPAGAIO', 50], ['DO PREFEITO', 44]], '#fff7d0')}), []);
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P, hand} = K;
  const sing = (p: THREE.Vector3, t0: number, bad: boolean, key: string, n = 4) => { for (let i = 0; i < n; i++) { const k = ((t - t0) * 0.7 + i / n) % 1; if (t < t0) continue; const o = R.notes[(i + (bad ? 4 : 0)) % 8];
    o.position.copy(p).add(V((bad ? Math.sin(k * 20 + i) * 0.25 : Math.sin(k * 6 + i) * 0.15) + (i - n / 2) * 0.15, k * 1.2, 0.1)); o.material.rotation = bad ? Math.sin(t * 9 + i) * 0.8 : Math.sin(t * 3 + i) * 0.2; o.scale.setScalar(0.3 * Math.sin(k * Math.PI) + 0.05); P(o, key + i); } };
  const pt = (i: number, p: [number, number, number], dx = 0.8) => { const o = R.pts[i]; o.position.set(p[0] + dx, 0, p[2] + 0.3); o.rotation.y = -0.2; P(o, 'pt' + i); };
  const bus = (x: number, z: number) => { R.bus.position.set(x, 0, z); P(R.bus, 'bus'); };
  if (['hook', 'beto', 'bordao'].includes(sh)) pt(0, P_BETO);
  if (['cida', 'gaiola', 'pano', 'ateque', 'virada', 'lei2'].includes(sh)) pt(1, P_CIDA, -1.4);
  if (sh === 'prefeito') pt(2, P_PREF);
  if (sh === 'hook') { const hd = K.head('shopper2'); if (hd) sing(hd.clone().add(V(0.2, 0.1, 0)), 0.2, false, 'h'); const k = sm((t - (w('hook', 'canta.') - 1.2)) / 1.3); bus(P_BETO[0] - 14 + 15 * k, 9.6); }
  if (sh === 'bordao') { const hd = K.head('shopper2'); if (hd) sing(hd.clone().add(V(0.2, 0.1, 0)), S0.bordao, false, 'h'); bus(P_BETO[0] + 1, 9.6); }
  if (sh === 'beto') { const hd = K.head('beto'); if (hd && t < w('beto', 'passou')) sing(hd.clone().add(V(0.2, 0.1, 0)), S0.beto + 0.2, true, 'b');
    for (const t0 of [w('beto', 'passou') - 0.5, w('beto', 'Duas') - 0.4]) { const k = (t - t0) / 1.2; if (k > 0 && k < 1) bus(P_BETO[0] - 16 + 32 * k, 11.7); } }
  if (['cida', 'lei2'].includes(sh)) bus(P_CIDA[0] + 1.0, 9.6);
  // gaiola no banquinho ao lado da Cida, coberta com o pano de prato
  if (['cida', 'gaiola', 'pano', 'ateque', 'virada', 'lei2'].includes(sh)) { const gx = P_CIDA[0] + 0.5, gz = P_CIDA[2] - 0.3; R.stool.position.set(gx, 0.25, gz); P(R.stool, 'stool');
    const tl = w('pano', 'levantou'), cover = sh === 'pano' ? 1 - 0.25 * sm((t - tl) / 0.4) : sh === 'ateque' ? 0.7 : sh === 'virada' ? 0.7 * (1 - sm((t - S0.virada) / 0.25)) : sh === 'lei2' ? 0 : 1;
    R.cage.setCover(cover, t); R.cage.g.position.set(gx, 0.5, gz); R.cage.g.rotation.y = 0.3; R.cage.g.scale.setScalar(0.8); P(R.cage.g, 'cage');
    if (cover < 0.3) sing(V(gx, 1.0, gz + 0.1), S0.virada, false, 'pp', 5);
    if (sh === 'virada') K.glowAt(V(gx, 0.9, gz + 0.1), sm((t - S0.virada) / 0.3) * (1 - sm((t - w('virada', 'jingle') - 0.8) / 0.5)), 1.0);
    const h = hand('cida', 0.0, -0.1, 0.2); if (h && sh !== 'lei2') { R.knit.position.copy(h.p); R.knit.rotation.z = Math.sin(t * 8) * 0.2; P(R.knit, 'knit'); } }
  if (['virada', 'lei2'].includes(sh)) { R.poster.position.set(P_CIDA[0] - 0.6, 1.9, 4.2); P(R.poster, 'poster'); }
  if (sh === 'prefeito') { const hd = K.head('prefeito'); if (hd) sing(hd.clone().add(V(0.2, 0.1, 0)), S0.prefeito + 0.2, true, 'pf'); R.poster.position.set(P_PREF[0] + 1.2, 1.9, 4.2); P(R.poster, 'poster'); }
  K.pomboAt([P_CIDA[0] + 1.25, 2.62, P_CIDA[2] + 0.45], -0.5);
  return <>{K.out}</>;
};
