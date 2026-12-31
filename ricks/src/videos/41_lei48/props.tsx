// Props Lei 48: boletos nas mãos (estátuas também), painel do banco travado, relógio da rua à meia-noite, pedestal da estátua do prefeito
// com o POMBO na cabeça e a CONTA DE LUZ na mão (PISTA), celular da Cida pagando, a bolsa vermelha e o CARIMBO saindo dela com brilho.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {painel, papel, pedestal, bolsa, carimbo3D, celular, floatText, SEF} from '../../engine/kits/sef/sef';
import {StreetClock} from '../../engine/kits/downtown/town';
import {X} from '../../engine/look/look';
import {charPts} from '../../engine/camera/camera';
import {toPBR} from '../../engine/kits/sef/real/mats';
import {pomboReal, bolsaReal, carimboReal} from '../../engine/kits/sef/real/heroi';
import {B3, signMat} from '../../engine/kits/sef/real/build';
import {CLOCK} from '../../engine/kits/downtown/townData';
import {kit, mkFx, V, faceCam, sm} from '../../engine/kits/sef/helpers';
import {stage, PED, PAINEL, STONE_T, UNSTONE_T} from './stage';
import {SHOT_REAL as S0} from './timeline';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
/** pedestal de cantaria com musgo e placa de bronze; topo em y = 1,18 como o original */
const pedR = () => { const b = new B3(), g = new THREE.Group(); b.box('stone', '#b8ad9c', [0, .10, 0], [1.56, .20, 1.26], .03); b.box('stone', '#c4baa8', [0, .24, 0], [1.44, .10, 1.14], .03); b.box('stone', '#d2c8b6', [0, .64, 0], [1.24, .74, .96], .02); for (const s of [-1, 1]) b.box('stone', '#c4baa8', [s * .56, .64, .47], [.12, .74, .06], .015); b.box('stone', '#c4baa8', [0, 1.03, 0], [1.36, .08, 1.06], .025); b.box('stone', '#d6cdbc', [0, 1.125, 0], [1.48, .11, 1.18], .03);
  b.box('chrome', '#a8803a', [0, .64, .485], [.92, .32, .025], .01); b.add(signMat('PREFEITO AMÂNCIO', '#4a3414', '#e8c878', 768, 230), new THREE.PlaneGeometry(.86, .26), '#fff', [0, .64, .5]); b.out().forEach((m) => g.add(m)); return g; };
/** poste do relógio e poste do painel da fila (o cenário antigo já trazia os dois) */
const relR = () => { const b = new B3(), g = new THREE.Group(), k = '#1f3a36'; b.cyl('iron', k, [0, .14, 0], .17, .22, .28, 20); b.cyl('iron', k, [0, .40, 0], .09, .15, .26, 20); b.cyl('iron', k, [0, 1.6, 0], .045, .07, 2.9, 16); for (const y of [.55, 1.3, 2.7]) b.cyl('iron', k, [0, y, 0], .085, .085, .05, 18); b.cyl('iron', k, [0, 3.42, 0], .43, .43, .25, 40, [Math.PI / 2, 0, 0]); b.cyl('chrome', '#b08a40', [0, 3.42, 0], .385, .385, .27, 40, [Math.PI / 2, 0, 0]); b.cyl('iron', k, [0, 3.93, 0], .02, .07, .16, 12); b.out().forEach((m) => g.add(m)); g.position.set(CLOCK[0], 0, CLOCK[2]); return g; };
const paiR = () => { const b = new B3(), g = new THREE.Group(); for (const s of [-1, 1]) { b.cyl('iron', '#2a2e33', [s * .5, 1.35, -.06], .03, .03, 2.7, 12); b.cyl('iron', '#2a2e33', [s * .5, .03, -.06], .10, .11, .06, 16); } b.out().forEach((m) => g.add(m)); g.position.set(PAINEL[0], 0, PAINEL[2]); return g; };
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const R = useMemo(() => ({fx: mkFx(), pn: painel(), ped: pedestal(), bag: bolsa(), stamp: carimbo3D(1.3), ph: celular(),
    bol: [0, 1, 2, 3].map(() => papel(0.3, 0.16, [['BOLETO', 50], ['VENCIDO', 40, SEF.red]])), luz: papel(0.3, 0.2, [['CONTA DE LUZ', 40], ['VENCIDA', 50, SEF.red]], '#fff3c4'),
    pago: floatText('PAGO ✔', '#7CFC9A')}), []);
  const VG = X('vgeo'), RR = useMemo(() => { if (!VG) return null; Object.assign(R, {ped: pedR(), bag: bolsaReal(), stamp: carimboReal(1.15)}); R.fx.pb = pomboReal(); toPBR(R.pn.g, .5); const esc = (g: any, k: number) => g?.traverse?.((o: any) => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: any) => { if (m.color && !m.userData.esc) { m.color.multiplyScalar(k); m.userData.esc = 1; } }); }); [...R.bol, R.luz].forEach((q) => esc(q, .74));   // com sol real, objeto claro estoura: baixa o albedo
    return {rel: relR(), pai: paiR()}; }, []);
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P, hand} = K;
  const held = (n: string, o: THREE.Object3D, k: string, dx = 0.36, dy = 0, sc = 1) => { const h = hand(n, dx, dy); if (!h) return; o.position.copy(h.p); o.lookAt(cam); o.scale.setScalar(sc); P(o, k); };
  /** HUMANO: ponto da mão de verdade (do esqueleto). lado 1 = mão da direita na tela, -1 = esquerda */
  const HU = X('humano');
  const mao = (n: string, lado = 1) => { const c = st.people.find((p) => p.who === n); if (!c) return null; const q = charPts(c, f, cam), rt = V(cam.x - q.hips.x, 0, cam.z - q.hips.z).normalize().cross(V(0, 1, 0)).negate();
    const s = q.handR.clone().sub(q.handL).dot(rt) * lado > 0 ? q.handR : q.handL; return {p: s.clone(), rt, to: V(cam.x - s.x, 0, cam.z - s.z).normalize()}; };
  const heldH = (n: string, o: THREE.Object3D, k: string, sc = 1, dx = 0.115, dy = 0.035, dz = -0.012, lado = 1) => { const m = mao(n, lado); if (!m) return; o.position.copy(m.p).addScaledVector(m.rt, dx * lado).addScaledVector(m.to, dz).add(V(0, dy, 0)); o.rotation.set(0, 0, 0); faceCam(o, cam); o.scale.setScalar(sc); P(o, k); };   // zera antes: a inclinação extra não pode somar de um quadro para o outro
  if (HU && sh !== 'bordao') {
    if (sh === 'hook') { heldH('woman', R.bol[0], 'b0', 1, -0.165, 0.03, 0.1); heldH('man', R.bol[1], 'b1', 1, -0.165, 0.03, 0.1); }
    if (sh === 'fila') { heldH('beto', R.bol[2], 'b2'); heldH('man', R.bol[3], 'b3'); }
    if (sh === 'meia' || sh === 'praca' || (sh === 'cida' && t < UNSTONE_T())) heldH('beto', R.bol[2], 'b2', 1, -0.165, 0.03, 0.1);
    if (sh === 'fila') { R.pn.set(Math.floor(t * 2) % 2 ? '17' : '  '); R.pn.g.position.set(...PAINEL); P(R.pn.g, 'pn'); if (RR) P(RR.pai, 'pai'); }
    if (RR) P(RR.rel, 'rel');
    if (['praca', 'cida', 'ateque', 'virada', 'nova'].includes(sh)) { R.ped.position.set(...PED); R.ped.rotation.y = 0.25; P(R.ped, 'ped'); const hd = K.head('prefeito'); if (hd) K.pomboAt([hd.x - 0.03, hd.y + (VG ? 0.035 : -0.02), hd.z + (VG ? 0.06 : 0)], VG ? 0.35 : 0.6, 0.75); heldH('prefeito', R.luz, 'luz', 1.1, 0.13, 0.05); }
    if (sh === 'cida' && t < UNSTONE_T() + 0.6 && t > w('cida', 'Dona') - 0.15) { const pg = t >= w('cida', 'pagou') + 0.15; R.ph.set(pg ? 'b' : 'a', pg ? [['✔', 120, '#fff'], ['PAGO', 60, '#fff']] : [['BOLETO', 40, '#fff'], ['R$ 89,90', 52, '#fff']], pg ? '#2BB673' : SEF.ink);
      heldH('cida', R.ph.g, 'ph', sm((t - w('cida', 'Dona') + 0.15) / 0.2) * 1.15 + 0.01, 0.03, 0.12, 0.02); const k = sm((t - w('cida', 'pagou')) / 0.3) * (1 - sm((t - UNSTONE_T()) / 0.4)); if (k > 0.01) { R.pago.position.set(0.6, 2.3, 5.8); R.pago.scale.set(1.2 * k, 0.45 * k, 1); P(R.pago, 'pago'); } }
    if (sh === 'cida') K.poof(V(0.6, 1.1, 5.7), UNSTONE_T() - 0.05, 1.3);
    if (sh === 'meia') K.poof(V(9.4, 1.1, 6.7), STONE_T() - 0.05, 1.3);
    if (sh === 'hook') K.poof(V(1.1, 1.1, 5.9), w('hook', 'estátua.') - 0.05, 1.2);
    if (['ateque', 'virada', 'nova'].includes(sh)) { heldH('cida', R.bag, 'bag', 0.9, 0.03, -0.345, 0.06); if (VG) R.bag.rotateY(0.38);   // alça na mão, de três quartos
      const tb = w('virada', 'bolsa.') - 0.06, k = sh === 'nova' ? 1 : sh === 'virada' ? sm((t - tb) / 0.16) : 0;
      if (k > 0.02) { heldH('cida', R.stamp, 'stamp', 0.95 * k + 0.01, VG ? (sh === 'nova' ? 0.035 : -0.045) : 0, (VG ? -0.26 : -0.3) * k, 0.03, -1); if (VG) { R.stamp.rotateY(-0.34); R.stamp.rotateX(0.10); } if (sh !== 'nova' || t > w('nova', 'Idoso') - 0.05) K.glowAt(R.stamp.position.clone().add(V(0, 0.1, 0)), sh === 'nova' ? 0.5 : k * 0.8, 0.9); } }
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
