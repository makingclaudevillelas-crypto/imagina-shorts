// Props Lei 67: ovos na mão de todos e chocando (gancho), chapéu + barba do mago, o NINHO gigante cheio de ovos, a coruja de óculos da Cida,
// o ovo do Beto FUMEGANDO no sofá + almofada queimada (PISTA), o desenho de dragão do prefeito, o ovo dourado gigante -> TARTARUGA,
// o ovo do Beto -> FAÍSCA (dragãozinho) que cospe fogo na frente dele (guarda-costas).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {ovo, cascas, ninho, coruja, tartaruga, dragao, chapeuMago, barba, fumaca, papel, SEF} from '../../engine/kits/sef/sef';
import {dog, cat} from '../../engine/kits/props/common';
import {kit, mkFx, V, faceCam, sm} from '../../engine/kits/sef/helpers';
import {stage, NEST, CRACK_P, CRACK_B} from './stage';
import {SHOT_REAL as S0} from './timeline';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const COLS: [string, string][] = [['#f4ebd9', '#e3a8c8'], ['#d8f0ff', '#6aa8e0'], ['#fff2b0', '#e0a030'], ['#e0ffe0', '#5ab870'], ['#ffe0e8', '#e05a7a'], ['#efe0ff', '#9a6ad0']];
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const R = useMemo(() => ({fx: mkFx(), eggs: Array.from({length: 12}, (_, i) => ovo(...COLS[i % COLS.length], 0.22)), shells: Array.from({length: 4}, (_, i) => cascas(...COLS[i % COLS.length], 0.24)),
    nest: ninho(), owl: coruja(), turt: tartaruga(), drg: dragao(), hat: chapeuMago(), beard: barba(), smoke: [0, 1, 2, 3].map(fumaca), dg: dog(), ct: cat('#e0a040').g,
    gold: ovo('#ffd23f', '#e0a030', 0.55), betoEgg: ovo('#ffb08a', '#e63946', 0.3), shG: cascas('#ffd23f', '#e0a030', 0.55), shB: cascas('#ffb08a', '#e63946', 0.3),
    desenho: papel(0.45, 0.35, [['MEU DRAGÃO', 40, SEF.red], ['🐉', 140]], '#fffbe8'), scorch: new THREE.Mesh(new THREE.CircleGeometry(0.16, 20), new THREE.MeshBasicMaterial({color: '#2a1a10', transparent: true, opacity: 0.75}))}), []);
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P, hand} = K;
  const held = (n: string, o: THREE.Object3D, k: string, dx = 0.0, dy = -0.05, up = 0.25) => { const h = hand(n, dx, dy, up); if (!h) return null; o.position.copy(h.p); P(o, k); return h.p; };
  // chapéu + barba do mago
  if (st.people.some((p) => p.who === 'mago')) { const hd = K.head('mago'); if (hd) { R.hat.position.copy(hd).add(V(0, 0.18, 0)); R.hat.rotation.y = 0.3; P(R.hat, 'hat'); R.beard.position.copy(hd).add(V(0, -0.52, 0.12)); R.beard.scale.set(1, 1, 0.5); faceCam(R.beard, cam); P(R.beard, 'beard'); } }
  // GANCHO: todo mundo com ovo, que choca na hora (cachorro, gato)
  if (sh === 'hook' || sh === 'bordao') { const t0 = sh === 'hook' ? w('hook', 'chocou') : 99; ['kid', 'youngwoman', 'man'].forEach((n, i) => { const tc = t0 + i * 0.35; if (t < tc) held(n, R.eggs[i], 'e' + i);
      else { const h = hand(n, 0, -0.05); if (h) { const sp = R.shells[i]; sp.open(sm((t - tc) / 0.3)); sp.g.position.copy(h.p).add(V(0, -0.1, 0)); P(sp.g, 'sh' + i); const pet = i === 0 ? R.dg.g : i === 1 ? R.ct : null; if (pet) { pet.position.copy(h.p).add(V(0, 0.05 + 0.3 * sm((t - tc) / 0.3), 0.05)); faceCam(pet, cam); pet.scale.setScalar(0.8); P(pet, 'pet' + i); } K.poof(h.p.clone().add(V(0, 0.2, 0)), tc, 0.7, 'pf' + i); } } });
    if (sh === 'bordao') { const h = hand('kid', 0, -0.05); if (h) { R.dg.g.position.copy(h.p).add(V(0, 0.35, 0.05)); faceCam(R.dg.g, cam); R.dg.g.scale.setScalar(0.8); P(R.dg.g, 'pet0'); } }
    held('beto', R.betoEgg, 'be', 0, -0.05); }
  // ninho gigante na praça
  if (['praca', 'mago', 'quer', 'ateque', 'virada', 'dragao'].includes(sh)) { R.nest.position.set(...NEST); R.nest.scale.set(0.75, 1, 0.5); P(R.nest, 'nest');
    R.eggs.slice(3).forEach((e, i) => { const a = i / 9 * Math.PI * 2; e.position.set(NEST[0] + Math.cos(a) * 1.0, 0.25, NEST[2] + Math.sin(a) * 0.45); e.rotation.z = Math.sin(t * 6 + i) * 0.08; P(e, 'ne' + i); }); }
  if (sh === 'lei') { held('prefeito', R.eggs[0], 'pe', 0.35, 0.05); }
  if (sh === 'praca') { const h = hand('cida', 0.35, 0.15, 0.4); if (h && t > w('praca', 'coruja') - 0.3) { R.owl.position.copy(h.p); faceCam(R.owl, cam); R.owl.scale.setScalar(1.2); P(R.owl, 'owl'); K.poof(h.p.clone().add(V(0, 0.2, 0)), w('praca', 'coruja') - 0.3, 0.8); } }
  // PISTA: ovo do Beto no sofá fumegando, almofada queimada
  if (sh === 'pista') { const ep = V(-0.6, 0.85, -2.3); R.betoEgg.position.copy(ep); R.betoEgg.rotation.z = Math.sin(t * 25) * 0.05 * sm((t - w('pista', 'esquentava')) / 0.3); P(R.betoEgg, 'be');
    const hot = sm((t - w('pista', 'esquentava') + 0.3) / 0.5); (R.betoEgg.material as THREE.MeshToonMaterial).emissive?.setRGB(0.6 * hot, 0.15 * hot, 0);
    R.smoke.forEach((s, i) => { const k = ((t * 0.6 + i / 4) % 1); s.position.set(ep.x + Math.sin(i + t) * 0.08, ep.y + 0.2 + k * 1.0, ep.z); s.scale.setScalar((0.2 + k * 0.6) * (0.3 + hot)); (s.material as THREE.SpriteMaterial).opacity = 0.6 * (1 - k) * (0.3 + hot); (s.material as THREE.SpriteMaterial).color.set('#9a9a9a'); P(s, 'sm' + i); });
    if (t > w('pista', 'queimou')) { R.scorch.position.set(-0.6, 0.605, -2.25); R.scorch.rotation.x = -Math.PI / 2; R.scorch.scale.setScalar(sm((t - w('pista', 'queimou')) / 0.4)); P(R.scorch, 'scorch'); } }
  if (sh === 'quer') { held('prefeito', R.desenho, 'des', 0.3, 0.0, 0.2); R.desenho.lookAt(cam); K.glowAt(V(0.1, 2.3, 6.3), 0.6, 0.8); }
  // o ovo dourado gigante do prefeito e o do Beto no ninho
  if (['ateque', 'virada', 'dragao'].includes(sh)) { const gp = V(-0.3, 0.55, 6.5), bp = V(1.0, 0.3, 6.6);
    if (sh === 'ateque' || (sh === 'virada' && t < CRACK_P())) { R.gold.position.copy(gp); R.gold.rotation.z = Math.sin(t * 20) * 0.04; P(R.gold, 'gold'); }
    else { R.shG.open(sm((t - CRACK_P()) / 0.35)); R.shG.g.position.copy(gp).add(V(0, -0.3, 0)); P(R.shG.g, 'shG'); R.turt.position.copy(gp).add(V(0, -0.3, 0.15)); faceCam(R.turt, cam); R.turt.scale.setScalar(1.3 * sm((t - CRACK_P() - 0.15) / 0.3) + 0.01); P(R.turt, 'turt'); K.poof(gp, CRACK_P(), 1.3, 'pg'); }
    if (sh !== 'dragao' || t < CRACK_B() - 0.2) { R.betoEgg.position.copy(bp); R.betoEgg.rotation.z = Math.sin(t * 30) * 0.06; P(R.betoEgg, 'be'); }
    else { R.shB.open(sm((t - CRACK_B() + 0.2) / 0.3)); R.shB.g.position.copy(bp).add(V(0, -0.15, 0)); P(R.shB.g, 'shB'); const k = sm((t - CRACK_B()) / 0.4), guard = sm((t - w('dragao', 'guarda-costas.') + 0.3) / 0.4);
      R.drg.g.position.copy(bp).add(V(-0.15 * guard, 0.0 + 0.25 * k + 0.08 * Math.sin(t * 6), 0.4 * guard)); faceCam(R.drg.g, cam); R.drg.g.scale.setScalar(0.95 * k + 0.01); R.drg.anim(t, guard > 0.5 ? Math.max(0, Math.sin(t * 3)) : 0); P(R.drg.g, 'drg'); K.poof(bp.clone().add(V(0, 0.3, 0)), CRACK_B() - 0.1, 1.2, 'pb');
      K.glowAt(bp.clone().add(V(0, 0.4, 0)), k * (1 - sm((t - CRACK_B() - 1.2) / 0.5)), 1.2); } }
  K.pomboAt([1.9, 2.95, 4.5], -0.3, 0.9);
  return <>{K.out}</>;
};
