// Props Lei 49: celular na mão de quem mente, NOTAS de dinheiro voando do bolso (somem), presente embrulhado, pilha de dinheiro da Cida,
// celular dela com o grupo da família (PISTA), a letra miúda da lei na mão do Beto, palanque do prefeito.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {celular, nota, papel, palanque, floatText, lupa, SEF} from '../../engine/kits/sef/sef';
import {kit, mkFx, V, faceCam, sm} from '../../engine/kits/sef/helpers';
import {X} from '../../engine/look/look';
import {charPts} from '../../engine/camera/camera';
import {pomboReal} from '../../engine/kits/sef/real/heroi';
import {palanqueR} from '../../engine/kits/sef/real/itens';
import {notaR, pilhaR, celularR, presenteR, papelLeiR, lupaR, telaChamada, telaSigma, telaGrupo} from '../../engine/kits/sef/real/dinheiro';
import {poseFone, espelho} from './cena';
import {palavra} from './timeline';
import {stage, MX, CIDA, PAL} from './stage';
import {SHOT_REAL as S0} from './timeline';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const N = 14;
/** HUMANO + cenário real: tudo PBR, preso na mão do esqueleto, longe do rosto */
const Reais: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f).name, R = useMemo(() => { const fx = mkFx(); fx.pb = pomboReal(); return {fx, ph: celularR(), notes: Array.from({length: N}, (_, i) => notaR(i % 3 ? 2 : 5, i)), gift: presenteR(), pile: pilhaR(), lei: papelLeiR(), lupa: lupaR(), pal: palanqueR(), m2: floatText('-R$ 2', '#ff6b6b'), m5: floatText('-R$ 5', '#ff6b6b'), p2: floatText('+R$ 2', '#7CFC9A')}; }, []);
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P} = K;
  const pts = (n: string) => { const c = st.people.find((p) => p.who === n); if (!c) return null; const q = charPts(c, f, cam), rt = V(cam.x - q.hips.x, 0, cam.z - q.hips.z).normalize().cross(V(0, 1, 0)).negate(), d = q.handR.clone().sub(q.handL).dot(rt) > 0; return {q, rt, r: d ? q.handR : q.handL, l: d ? q.handL : q.handR, to: V(cam.x - q.hips.x, 0, cam.z - q.hips.z).normalize()}; };
  const prende = (n: string, o: THREE.Object3D, k: string, sc = 1, dx = 0, dy = 0, dz = 0, lado = 1, yaw = 0, rz = 0) => { const m = pts(n); if (!m) return; o.position.copy(lado > 0 ? m.r : m.l).addScaledVector(m.rt, dx).addScaledVector(m.to, dz).add(V(0, dy, 0)); o.rotation.set(0, 0, 0); faceCam(o, cam); o.rotateY(yaw); o.rotateZ(rz); o.scale.setScalar(sc); P(o, k); };
  /** cédula no ar: sobe num sopro e plana balançando (sem rodopio) */
  const plana = (o: THREE.Object3D, i: number, u: number, sc = 1) => { o.rotation.set(-0.9 + 0.55 * Math.sin(u * 5.2 + i * 1.7), 0.5 * Math.sin(u * 3.1 + i * 2.3), 0.5 * Math.sin(u * 4.1 + i) + (i % 5 - 2) * 0.25); o.scale.setScalar(sc); };
  const voa = (n: string, t0: number, cnt: number, off: number, ate: (i: number) => THREE.Vector3, dur = 1.15, arco = 0.02) => { const m = pts(n); if (!m) return; for (let i = 0; i < cnt; i++) { const k = (t - t0 - i * 0.085) / dur; if (k <= 0 || k >= 1) continue; const o = R.notes[(i + off) % N], e = 1 - Math.pow(1 - k, 1.7), p0 = m.q.hips.clone().addScaledVector(m.rt, i % 2 ? 0.2 : -0.2).addScaledVector(m.to, 0.16);
    plana(o, i, (t - t0) * 1.5, 1.05 * sm(k / 0.12)); const p1 = ate(i); o.position.copy(p0).lerp(p1, e); o.position.y = p0.y + (p1.y - p0.y) * k * k + arco * Math.sin(k * Math.PI); o.position.x += 0.05 * Math.sin(t * 5 + i * 2) * k; P(o, 'n' + (i + off)); } };
  const pop = (o: THREE.Sprite, p: THREE.Vector3, t0: number, key: string) => { const k = sm((t - t0) / 0.2) * (1 - sm((t - t0 - 0.9) / 0.3)); if (k < 0.01) return; o.position.copy(p).add(V(0, 0.2 * sm((t - t0) / 1.2), 0)); o.scale.set(0.95 * k, 0.355 * k, 1); P(o, key); };
  /** celular na mão: a mesma pose que a tela espelhada usa */
  const celu = (k: string, d: any) => { const o = poseFone(f, sh === 'mansao' ? V(MX, 3, 22) : cam); const es = espelho(t); if (!o || (es.g > 0.01 && es.sai <= 0)) return;   // espelhado: a tela cheia É o aparelho (nunca dois celulares)
    R.ph.set(k, d); R.ph.g.position.copy(o.p); R.ph.g.quaternion.copy(o.q); R.ph.g.scale.setScalar(o.s); P(R.ph.g, 'ph'); };
  const fone = (n: string, nome: string, cor: string, t1: number) => { if (t < t1 - 0.101) celu('c' + nome, telaChamada(nome, cor)); else celu('s' + nome, telaSigma(n === 'beto' ? (nome === 'VÓ' ? '2,15' : '10,40') : '29,90', '- R$ 2', true)); };
  if (sh === 'hook') { const tp = w('hook', 'Pix'); fone('beto', 'MÃE', '#c05a7a', tp); voa('beto', tp - 0.1, 8, 0, (i) => V(-1.3 - (i % 4) * 0.35, 1.5 + (i % 3) * 0.5, 6.5 + (i % 2) * 0.35), 1.3); pop(R.m2, V(-0.55, 2.0, 5.9), tp, 'm2'); }
  if (sh === 'lei' || sh === 'prefeito') { R.pal.position.set(PAL[0] + 0.3, 0, PAL[2] + 0.1); R.pal.rotation.y = -0.25; R.pal.scale.setScalar(0.82); P(R.pal, 'pal'); K.pomboAt([PAL[0] + 0.52, 0.92, PAL[2] + 0.2], -0.5, 0.8); }
  if (sh === 'exemplos') { const ta = w('exemplos', 'Adorei') - 0.12; if (t < ta) { const ts = w('exemplos', 'Somem'); fone('youngwoman', 'CHEFE', '#3f6fae', ts); voa('youngwoman', ts - 0.15, 7, 0, (i) => V(-1.2 - (i % 4) * 0.3, 1.4 + (i % 3) * 0.5, 6.5 + (i % 2) * 0.3)); pop(R.m2, V(-0.5, 2.05, 5.9), ts, 'm2'); }
    else { const m = pts('kid'); if (m) { const c = m.r.clone().add(m.l).multiplyScalar(0.5); R.gift.position.copy(c).addScaledVector(m.to, 0.10).add(V(0, 0.0, 0)); R.gift.rotation.set(0, 0, 0); faceCam(R.gift, cam, 0.35); R.gift.scale.setScalar(0.86); P(R.gift, 'gift'); } const tc = w('exemplos', 'Cinco'); voa('kid', tc - 0.15, 8, 3, (i) => V(1.5 + (i % 3) * 0.3, 1.3 + (i % 4) * 0.35, 6.4)); pop(R.m5, V(0.45, 1.75, 6.0), tc, 'm5'); } }
  if (['cida', 'audio', 'ninguem', 'ateque'].includes(sh) || sh === 'vo') { R.pile.g.position.set(CIDA[0] + 0.66, 0, CIDA[2] + 0.05); R.pile.set(sh === 'cida' ? 0.25 + 0.75 * sm((t - S0.cida) / 1.7) : 1); P(R.pile.g, 'pile'); }
  if (sh === 'cida') { const tc = palavra('celular') - 0.1; for (let i = 0; i < 9; i++) { const k = (t - S0.cida) * 0.62 + i / 9 * 1.0, c = Math.floor(k), y = 3.1 - (k - c) * 3.05; if (S0.cida + (c + 1 - i / 9) / 0.62 > tc + 1.2 && t > tc + 0.9) continue; const o = R.notes[i]; plana(o, i, t * 1.4); o.position.set(CIDA[0] - 0.75 + i * 0.235 + 0.12 * Math.sin(t * 2.6 + i * 2), y, CIDA[2] + (i % 2 && i !== 3 ? 0.42 : -0.35)); P(o, 'n' + i); } }
  if (sh === 'mansao') celu('sig', telaSigma('3.482.951', '+ R$ 2', false));
  if (sh === 'audio' || sh === 'ateque' || sh === 'ninguem') { const k = sh === 'audio' ? Math.floor(t - S0.audio) + 1 : 6; celu('g' + k, telaGrupo(k)); }
  if (['audio', 'ninguem', 'ateque'].includes(sh) || (sh === 'vo' && t < w('vo', 'Comi') - 0.12)) K.pomboAt([CIDA[0] + 1.35, 0, CIDA[2] + 0.35], -0.9, 1);
  if (sh === 'hook' || sh === 'falida' || sh === 'virada') K.pomboAt(sh === 'falida' ? [0.55, 0, 6.5] : sh === 'hook' ? [-0.38, 0, 5.45] : [1.05, 0, 5.7], -0.6, 1);
  if (sh === 'virada') { prende('beto', R.lei, 'lei', 0.92, 0.17, 0.03, 0.10, -1, 0.10, 0.03); prende('beto', R.lupa, 'lupa', 0.92, 0.0, 0.205, 0.20, 1, -0.05, -0.10); }
  if (sh === 'vo' && t >= w('vo', 'Comi') - 0.12) { const tp = w('vo', 'Pix.'); fone('beto', 'VÓ', '#8a5fb0', tp); voa('beto', tp - 0.3, 8, 0, (i) => V(CIDA[0] + 0.66 + (i % 3 - 1) * 0.16, 0.3, CIDA[2] + 0.1 + (i % 2) * 0.12), 0.95, 0.35); pop(R.p2, V(-1.2, 1.95, 5.3), tp, 'p2'); }
  if (sh === 'prefeito') voa('prefeito', w('prefeito', 'Discursou.'), 13, 0, (i) => V(PAL[0] - 1.95 - (i % 4) * 0.25, 0.9 + (i % 5) * 0.3, PAL[2] + 0.5 + (i % 2) * 0.3), 1.0);
  return <>{K.out}</>;
};
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = (p) => (X('humano') && X('vgeo') && shotAt(p.f).name !== 'bordao' ? <Reais {...p} /> : <Antigos {...p} />);
const Antigos: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const R = useMemo(() => ({fx: mkFx(), ph: celular(), ph2: celular(), notes: Array.from({length: N}, (_, i) => nota(i % 3 ? 'R$ 2' : 'R$ 5')),
    gift: (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 0.26), new THREE.MeshToonMaterial({color: '#E63946'})); g.add(b); const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.27, 0.27), new THREE.MeshToonMaterial({color: SEF.yellow})); g.add(r1); const r2 = r1.clone(); r2.rotation.y = Math.PI / 2; g.add(r2); return g; })(),
    pile: (() => { const g = new THREE.Group(); for (let i = 0; i < 26; i++) { const n = nota(); n.rotation.set(-Math.PI / 2 + (i % 3) * 0.1, 0, i * 0.7); n.position.set(Math.sin(i * 2.1) * 0.35, 0.02 + i * 0.012, Math.cos(i * 1.7) * 0.25); g.add(n); } return g; })(),
    lei: papel(0.4, 0.5, [['LEI Nº 49', 50, SEF.red], ['...', 30], ['* o Pix vai pra', 34], ['quem OUVIU', 44, SEF.red], ['a mentira', 34]]), lupa: lupa(), pal: palanque(),
    m2: floatText('-R$ 2', '#ff6b6b'), m5: floatText('-R$ 5', '#ff6b6b'), p2: floatText('+R$ 2', '#7CFC9A')}), []);
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P, hand} = K;
  const held = (n: string, o: THREE.Object3D, k: string, dx = 0.34, dy = 0.1, sc = 1, up = 0.3) => { const h = hand(n, dx, dy, up); if (!h) return null; o.position.copy(h.p); o.lookAt(cam); o.scale.setScalar(sc); P(o, k); return h.p; };
  /** notas saindo do bolso de n em t0 e voando para longe (dir: -1 some para a esquerda; +1 vem para a Cida) */
  const fly = (n: string, t0: number, cnt = 6, off = 0, dir = 1, tgt?: THREE.Vector3) => { const h = hand(n, 0.1, -0.35, 0.1); if (!h) return; for (let i = 0; i < cnt; i++) { const k = (t - t0 - i * 0.09) / 1.1; if (k < 0 || k > 1) continue;
    const o = R.notes[(i + off) % N], p0 = h.p, p1 = tgt ?? p0.clone().add(V(dir * (1.5 + i * 0.25), 1.6 + (i % 3) * 0.4, 0.6));
    o.position.copy(p0).lerp(p1, sm(k)).add(V(0, Math.sin(k * Math.PI) * 0.5, 0)); o.rotation.set(t * 4 + i, t * 3 + i * 2, t * 5); o.scale.setScalar(1.3); P(o, 'n' + i + off); } };
  const pop = (o: THREE.Sprite, p: THREE.Vector3, t0: number, key: string) => { const k = sm((t - t0) / 0.2) * (1 - sm((t - t0 - 1.0) / 0.3)); if (k < 0.01) return; o.position.copy(p).add(V(0, 0.3 * sm((t - t0) / 1.2), 0)); o.scale.set(1.1 * k, 0.41 * k, 1); P(o, key); };
  if (sh === 'hook' || sh === 'bordao') { R.ph.set('call', [['📞', 90], ['MÃE', 50, '#fff']], SEF.ink); held('beto', R.ph.g, 'ph', 0.3, 0.32, 1.2, 0.55);
    if (sh === 'hook') { fly('beto', w('hook', 'Pix') - 0.1, 7, 0, -1); pop(R.m2, V(0.3, 2.3, 6.0), w('hook', 'Pix'), 'm2'); } }
  if (sh === 'lei' || sh === 'prefeito') { R.pal.position.set(PAL[0] + 0.25, 0, PAL[2] + 0.15); R.pal.rotation.y = -0.25; R.pal.scale.setScalar(0.85); P(R.pal, 'pal'); }
  if (sh === 'exemplos') { if (t < w('exemplos', 'Adorei') - 0.12) { R.ph.set('call', [['📞', 90], ['CHEFE', 50, '#fff']], SEF.ink); held('youngwoman', R.ph.g, 'ph', 0.3, 0.32, 1.2, 0.55); fly('youngwoman', w('exemplos', 'Somem') - 0.15, 6, 0, -1); pop(R.m2, V(0.4, 2.3, 6.0), w('exemplos', 'Somem'), 'm2'); }
    else { held('kid', R.gift, 'gift', 0.0, -0.05, 1, 0.2); fly('kid', w('exemplos', 'Cinco') - 0.15, 8, 3, 1); pop(R.m5, V(0.4, 1.9, 6.1), w('exemplos', 'Cinco'), 'm5'); } }
  if (['cida', 'audio', 'ninguem', 'ateque', 'vo'].includes(sh)) { R.pile.position.set(CIDA[0] + 0.55, 0, CIDA[2] + 0.1); R.pile.scale.setScalar(sh === 'cida' ? 0.4 + 0.6 * sm((t - S0.cida) / 1.5) : 1); P(R.pile, 'pile'); }
  if (sh === 'cida') { for (let i = 0; i < 6; i++) { const k = ((t - S0.cida) * 0.9 + i / 6) % 1, o = R.notes[i]; o.position.set(CIDA[0] - 0.8 + i * 0.35, 3.0 - k * 2.8, CIDA[2] + 0.3); o.rotation.set(t * 3 + i, t * 2, i); o.scale.setScalar(1.3); P(o, 'rain' + i); }
    if (t > palavra('celular')) { R.ph2.set('pix', [['Pix', 70, '#fff'], ['+R$ 2', 60, '#fff'], ['+R$ 5', 60, '#fff'], ['+R$ 2', 60, '#fff']], '#2BB673'); const p = held('cida', R.ph2.g, 'ph2', 0.32, 0.15, 1.4); if (p) R.ph2.g.position.x += Math.sin(t * 60) * 0.01; } }
  if (sh === 'audio' || sh === 'ateque' || sh === 'ninguem') { R.ph2.set('grp', [['GRUPO DA', 36, '#fff'], ['FAMÍLIA', 44, '#fff'], ['🎤 0:0' + (Math.floor(t * 2) % 9), 56, '#fff']], '#128C7E'); held('cida', R.ph2.g, 'ph2', 0.22, 0.36, 1.4, 0.62); }
  if (sh === 'virada') { held('beto', R.lei, 'lei', 0.05, 0.15, 1, 0.45); const h = hand('beto', 0.05, 0.15, 0.45); if (h) { R.lupa.position.copy(h.p).add(cam.clone().sub(h.p).normalize().multiplyScalar(0.18)).add(V(0.08, -0.03, 0)); R.lupa.lookAt(cam); R.lupa.scale.setScalar(1.3); P(R.lupa, 'lupa'); }
    K.glowAt(V(0.3, 1.5, 6.4), sm((t - w('virada', 'Pix') + 0.1) / 0.3) * (1 - sm((t - w('virada', 'mentira.')) / 0.6)), 1.0); }
  if (sh === 'vo' && t > w('vo', 'Comi') - 0.12) { R.ph.set('call', [['📞', 90], ['VÓ', 60, '#fff']], SEF.ink); held('beto', R.ph.g, 'ph', 0.3, 0.32, 1.2, 0.55); fly('beto', w('vo', 'Pix.') - 0.3, 6, 0, 1, V(-1.0, 1.0, 5.4)); pop(R.p2, V(-1.3, 2.3, 5.3), w('vo', 'Pix.'), 'p2'); }
  if (sh === 'prefeito') { const h = hand('prefeito', 0.1, -0.3, 0.1); if (h) for (let i = 0; i < N; i++) { const k = ((t - w('prefeito', 'Discursou.')) * 1.1 - i * 0.07); if (k < 0 || k > 1) continue; const o = R.notes[i]; o.position.copy(h.p).add(V(-1.5 * k - i * 0.05, 1.4 * Math.sin(k * 2.5), 0.4)); o.rotation.set(t * 4 + i, t * 3, i); o.scale.setScalar(1.3); P(o, 'pf' + i); } }
  K.pomboAt([-3.2, 2.6, 4.45], 0.3);
  return <>{K.out}</>;
};
