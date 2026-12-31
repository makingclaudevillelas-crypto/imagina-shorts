// Props Lei 48: boletos nas mãos (estátuas também), painel do banco travado, relógio da rua à meia-noite, pedestal da estátua do prefeito
// com o POMBO na cabeça e a CONTA DE LUZ na mão (PISTA), celular da Cida pagando, a bolsa vermelha e o CARIMBO saindo dela com brilho.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {painel, papel, pedestal, bolsa, carimbo3D, celular, floatText, SEF} from '../../engine/kits/sef/sef';
import {StreetClock} from '../../engine/kits/downtown/town';
import {X} from '../../engine/look/look';
import {charPts} from '../../engine/camera/camera';
import {kit, mkFx, V, faceCam, sm} from '../../engine/kits/sef/helpers';
import {stage, PED, PAINEL, STONE_T, UNSTONE_T} from './stage';
import {SHOT_REAL as S0} from './timeline';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const R = useMemo(() => ({fx: mkFx(), pn: painel(), ped: pedestal(), bag: bolsa(), stamp: carimbo3D(1.3), ph: celular(),
    bol: [0, 1, 2, 3].map(() => papel(0.3, 0.16, [['BOLETO', 50], ['VENCIDO', 40, SEF.red]])), luz: papel(0.3, 0.2, [['CONTA DE LUZ', 40], ['VENCIDA', 50, SEF.red]], '#fff3c4'),
    pago: floatText('PAGO ✔', '#7CFC9A')}), []);
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P, hand} = K;
  const held = (n: string, o: THREE.Object3D, k: string, dx = 0.36, dy = 0, sc = 1) => { const h = hand(n, dx, dy); if (!h) return; o.position.copy(h.p); o.lookAt(cam); o.scale.setScalar(sc); P(o, k); };
  /** HUMANO: ponto da mão de verdade (do esqueleto). lado 1 = mão da direita na tela, -1 = esquerda */
  const HU = X('humano');
  const mao = (n: string, lado = 1) => { const c = st.people.find((p) => p.who === n); if (!c) return null; const q = charPts(c, f, cam), rt = V(cam.x - q.hips.x, 0, cam.z - q.hips.z).normalize().cross(V(0, 1, 0)).negate();
    const s = q.handR.clone().sub(q.handL).dot(rt) * lado > 0 ? q.handR : q.handL; return {p: s.clone(), rt, to: V(cam.x - s.x, 0, cam.z - s.z).normalize()}; };
  const heldH = (n: string, o: THREE.Object3D, k: string, sc = 1, dx = 0.115, dy = 0.035, dz = -0.012, lado = 1) => { const m = mao(n, lado); if (!m) return; o.position.copy(m.p).addScaledVector(m.rt, dx * lado).addScaledVector(m.to, dz).add(V(0, dy, 0)); faceCam(o, cam); o.scale.setScalar(sc); P(o, k); };
  if (HU && sh !== 'bordao') {
    if (sh === 'hook') { heldH('woman', R.bol[0], 'b0', 1, -0.165, 0.03, 0.1); heldH('man', R.bol[1], 'b1', 1, -0.165, 0.03, 0.1); }
    if (sh === 'fila') { heldH('beto', R.bol[2], 'b2'); heldH('man', R.bol[3], 'b3'); }
    if (sh === 'meia' || sh === 'praca' || (sh === 'cida' && t < UNSTONE_T())) heldH('beto', R.bol[2], 'b2', 1, -0.165, 0.03, 0.1);
    if (sh === 'fila') { R.pn.set(Math.floor(t * 2) % 2 ? '17' : '  '); R.pn.g.position.set(...PAINEL); P(R.pn.g, 'pn'); }
    if (['praca', 'cida', 'ateque', 'virada', 'nova'].includes(sh)) { R.ped.position.set(...PED); R.ped.rotation.y = 0.25; P(R.ped, 'ped'); const hd = K.head('prefeito'); if (hd) K.pomboAt([hd.x - 0.03, hd.y - 0.02, hd.z], 0.6, 0.75); heldH('prefeito', R.luz, 'luz', 1.1, 0.13, 0.05); }
    if (sh === 'cida' && t < UNSTONE_T() + 0.6 && t > w('cida', 'Dona') - 0.15) { const pg = t >= w('cida', 'pagou') + 0.15; R.ph.set(pg ? 'b' : 'a', pg ? [['✔', 120, '#fff'], ['PAGO', 60, '#fff']] : [['BOLETO', 40, '#fff'], ['R$ 89,90', 52, '#fff']], pg ? '#2BB673' : SEF.ink);
      heldH('cida', R.ph.g, 'ph', sm((t - w('cida', 'Dona') + 0.15) / 0.2) * 1.15 + 0.01, 0.03, 0.12, 0.02); const k = sm((t - w('cida', 'pagou')) / 0.3) * (1 - sm((t - UNSTONE_T()) / 0.4)); if (k > 0.01) { R.pago.position.set(0.6, 2.3, 5.8); R.pago.scale.set(1.2 * k, 0.45 * k, 1); P(R.pago, 'pago'); } }
    if (sh === 'cida') K.poof(V(0.6, 1.1, 5.7), UNSTONE_T() - 0.05, 1.3);
    if (sh === 'meia') K.poof(V(9.4, 1.1, 6.7), STONE_T() - 0.05, 1.3);
    if (sh === 'hook') K.poof(V(1.1, 1.1, 5.9), w('hook', 'estátua.') - 0.05, 1.2);
    if (['ateque', 'virada', 'nova'].includes(sh)) { heldH('cida', R.bag, 'bag', 0.9, 0.03, -0.345, 0.06);   // alça na mão
      const tb = w('virada', 'bolsa.') - 0.06, k = sh === 'nova' ? 1 : sh === 'virada' ? sm((t - tb) / 0.16) : 0;
      if (k > 0.02) { heldH('cida', R.stamp, 'stamp', 0.95 * k + 0.01, 0, -0.3 * k, 0.03, -1); if (sh !== 'nova' || t > w('nova', 'Idoso') - 0.05) K.glowAt(R.stamp.position.clone().add(V(0, 0.1, 0)), sh === 'nova' ? 0.5 : k * 0.8, 0.9); } }
    const ck = sh === 'meia' ? <StreetClock key="clk" hours={Math.min(12, 11.25 + (t - S0.meia) * 0.4)} /> : sh === 'fila' ? <StreetClock key="clk" hours={6.5 + (t - S0.fila) * 0.3} /> : null;
    return <>{K.out}{ck}</>;
  }
  // boletos
  if (sh === 'hook' || sh === 'bordao') { held('woman', R.bol[0], 'b0'); held('man', R.bol[1], 'b1'); }
  if (sh === 'fila') { held('beto', R.bol[2], 'b2'); held('man', R.bol[3], 'b3'); }
  if (sh === 'meia' || (sh === 'praca') || (sh === 'cida' && t < UNSTONE_T())) held('beto', R.bol[2], 'b2');
  // painel travado (pisca)
  if (sh === 'fila') { R.pn.set(Math.floor(t * 2) % 2 ? '17' : '  '); R.pn.g.position.set(...PAINEL); P(R.pn.g, 'pn'); }
  // relógio meia-noite
  const clock = sh === 'meia' ? <StreetClock key="clk" hours={Math.min(12, 11.25 + (t - S0.meia) * 0.4)} /> : sh === 'fila' ? <StreetClock key="clk" hours={6.5 + (t - S0.fila) * 0.3} /> : null;
  // pedestal + estátua do prefeito (pombo na cabeça, conta de luz na mão)
  if (['praca', 'cida', 'ateque', 'virada', 'nova'].includes(sh)) { R.ped.position.set(...PED); R.ped.rotation.y = 0.25; P(R.ped, 'ped');
    const hd = K.head('prefeito'); if (hd) K.pomboAt([hd.x - 0.03, hd.y - 0.02, hd.z], 0.6, 0.75); held('prefeito', R.luz, 'luz', 0.42, 0.1, 1.1); }
  // Cida paga pelo celular
  if (sh === 'cida' && t < UNSTONE_T() + 0.6) { R.ph.set(t < w('cida', 'pagou') ? 'a' : 'b', t < w('cida', 'pagou') ? [['BOLETO', 40, '#fff'], ['R$ 89,90', 52, '#fff']] : [['✔', 120, '#fff'], ['PAGO', 60, '#fff']], t < w('cida', 'pagou') ? SEF.ink : '#2BB673');
    held('cida', R.ph.g, 'ph', 0.3, 0.12, 1.3); const k = sm((t - w('cida', 'pagou')) / 0.3) * (1 - sm((t - UNSTONE_T()) / 0.4)); if (k > 0.01) { R.pago.position.set(0.6, 2.3, 5.8); R.pago.scale.set(1.2 * k, 0.45 * k, 1); P(R.pago, 'pago'); } }
  if (sh === 'cida') K.poof(V(0.6, 1.1, 5.7), UNSTONE_T() - 0.05, 1.3);
  if (sh === 'meia') K.poof(V(9.4, 1.1, 6.7), STONE_T() - 0.05, 1.3);
  if (sh === 'hook') K.poof(V(1.1, 1.1, 5.9), w('hook', 'estátua.') - 0.05, 1.2);
  // a bolsa e o carimbo
  if (['ateque', 'virada', 'nova'].includes(sh)) { const h = hand('cida', 0.3, -0.1, 0.2); if (h) { R.bag.position.copy(h.p); faceCam(R.bag, cam); P(R.bag, 'bag');
      if (sh !== 'ateque') { const tb = w('virada', 'bolsa.'), k = sh === 'nova' ? 1 : sm((t - tb + 0.1) / 0.5); R.stamp.position.copy(h.p).add(V(0, 0.15 + 0.55 * k, 0.05)); R.stamp.rotation.set(0, t * (sh === 'nova' ? 0 : 1.5), sh === 'nova' ? Math.PI : 0);
        if (sh === 'nova') { const ti = w('nova', 'Idoso') - 0.25, d = Math.max(0, Math.min(1, (t - ti) / 0.25)); R.stamp.position.y += 0.35 * (1 - Math.abs(Math.sin(d * Math.PI))) ; }
        P(R.stamp, 'stamp'); K.glowAt(R.stamp.position.clone(), sh === 'nova' ? 0.5 : k, 1.0); } } }
  return <>{K.out}{clock}</>;
};
