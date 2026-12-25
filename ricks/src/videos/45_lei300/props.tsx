// Props Especial 300: a placa POP. X (1 -> 10 -> 50 -> 180 -> 300 INSCRITOS), poof de cada morador novo, o SININHO no bolso (PISTA),
// confete 3D + balões na festa, carimbo do prefeito e a bolsa da Cida nas metas, pombo fiscal na placa.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {placaPop, confete, baloes, carimbo3D, bolsa, floatText, SEF} from '../../engine/kits/sef/sef';
import {kit, mkFx, V, faceCam, sm} from '../../engine/kits/sef/helpers';
import {stage, SIGN, T300, CROWD} from './stage';
import {SHOT_REAL as S0} from './timeline';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const R = useMemo(() => ({fx: mkFx(), pl: placaPop(), cf: confete(110), bl: baloes(7), bl2: baloes(5), stamp: carimbo3D(1.2), bag: bolsa(), bell: floatText('🔔', SEF.yellow)}), []);
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P, hand} = K;
  const party = sh === 'inscrito' || sh === 'bordao' || (sh === 'hook' && t >= T300() - 0.05);
  // a placa
  const num = sh === 'hook' ? (t < T300() - 0.05 ? '1' : '300') : sh === 'lei' ? (t < w('lei', 'vira') ? '1' : '2') : sh === 'placa' ? (t < w('placa', 'Dez.') ? '2' : t < w('placa', 'Cinquenta.') ? '10' : t < w('placa', 'Cento') ? '50' : '180')
    : sh === 'inscrito' ? (t < w('inscrito', 'trezentos') ? '299' : '300') : sh === 'bordao' ? '300' : '299';
  R.pl.set(num, num === '300' && sh !== 'hook' ? 'INSCRITOS 🎉' : ''); R.pl.g.position.set(...SIGN); P(R.pl.g, 'pl');
  K.pomboAt([SIGN[0] + 0.7, 2.36, SIGN[2]], -0.4, 0.8);
  if (party) { R.cf.update(t, 1, 0.3, 6.2); P(R.cf.g, 'cf'); R.bl.position.set(-2.6, 0, 5.2); R.bl.rotation.z = Math.sin(t * 1.3) * 0.05; P(R.bl, 'bl'); R.bl2.position.set(3.2, 0, 5.1); R.bl2.rotation.z = Math.sin(t * 1.1 + 1) * 0.05; P(R.bl2, 'bl2'); }
  // poofs: cada morador novo aparece com estrelas
  if (sh === 'hook') CROWD.forEach(([, p], i) => { if (i < 6) K.poof(V(p[0], 1.0, p[2]), T300() - 0.05 + i * 0.04, 1.1, 'h' + i); });
  if (sh === 'lei') K.poof(V(1.0, 1.0, 6.2), w('lei', 'vira') - 0.05, 1.2);
  if (sh === 'placa') ([['Dez.', 1], ['Cinquenta.', 3], ['Cento', 6]] as [string, number][]).forEach(([wd, i0], j) => { const p = CROWD[i0][1]; K.poof(V(p[0], 1.0, p[2]), w('placa', wd) - 0.05, 1.0, 'p' + j); });
  if (sh === 'inscrito') K.poof(V(SIGN[0], 2.0, SIGN[2] + 0.2), w('inscrito', 'trezentos') - 0.05, 2.0);
  // PISTA: o sininho tocando no bolso do morador novo
  if (sh === 'pista' && t > w('pista', 'todo')) { K.poof(V(0.6, 1.0, 6.3), w('pista', 'todo') - 0.05, 1.1); const h = hand('girl', 0.22, -0.25, 0.1); if (h) { const k = sm((t - w('pista', 'sininho') + 0.2) / 0.25); R.bell.position.copy(h.p).add(V(0, 0.25 + 0.05 * Math.abs(Math.sin(t * 14)), 0.1)); R.bell.material.rotation = Math.sin(t * 22) * 0.35; R.bell.scale.set(0.9 * k, 0.34 * k, 1); P(R.bell, 'bell'); } }
  if (sh === 'virada') K.glowAt(K.head('cida') ?? V(0, 0, 0), sm((t - S0.virada) / 0.3), 1.1);
  // metas: carimbo do prefeito, bolsa da Cida
  if (sh === 'metas') { if (t < w('metas', 'E') - 0.12) { const h = hand('prefeito', 0.36, 0.1); if (h) { R.stamp.position.copy(h.p); R.stamp.rotation.set(0, 0, Math.sin(t * 4) * 0.1); P(R.stamp, 'stamp'); } }
    else { const h = hand('cida', 0.3, -0.1, 0.2); if (h) { R.bag.position.copy(h.p); faceCam(R.bag, cam); R.bag.rotation.z = Math.sin(t * 10) * 0.08; P(R.bag, 'bag'); K.glowAt(h.p.clone().add(V(0, 0.15, 0)), 0.5 + 0.3 * Math.sin(t * 4), 0.7); } } }
  return <>{K.out}</>;
};
