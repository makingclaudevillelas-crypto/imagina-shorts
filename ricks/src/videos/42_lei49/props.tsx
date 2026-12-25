// Props Lei 49: celular na mão de quem mente, NOTAS de dinheiro voando do bolso (somem), presente embrulhado, pilha de dinheiro da Cida,
// celular dela com o grupo da família (PISTA), a letra miúda da lei na mão do Beto, palanque do prefeito.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {celular, nota, papel, palanque, floatText, lupa, SEF} from '../../engine/kits/sef/sef';
import {kit, mkFx, V, faceCam, sm} from '../../engine/kits/sef/helpers';
import {stage, CIDA, PAL} from './stage';
import {SHOT_REAL as S0} from './timeline';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
const N = 14;
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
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
    if (t > w('cida', 'celular')) { R.ph2.set('pix', [['Pix', 70, '#fff'], ['+R$ 2', 60, '#fff'], ['+R$ 5', 60, '#fff'], ['+R$ 2', 60, '#fff']], '#2BB673'); const p = held('cida', R.ph2.g, 'ph2', 0.32, 0.15, 1.4); if (p) R.ph2.g.position.x += Math.sin(t * 60) * 0.01; } }
  if (sh === 'audio' || sh === 'ateque' || sh === 'ninguem') { R.ph2.set('grp', [['GRUPO DA', 36, '#fff'], ['FAMÍLIA', 44, '#fff'], ['🎤 0:0' + (Math.floor(t * 2) % 9), 56, '#fff']], '#128C7E'); held('cida', R.ph2.g, 'ph2', 0.22, 0.36, 1.4, 0.62); }
  if (sh === 'virada') { held('beto', R.lei, 'lei', 0.05, 0.15, 1, 0.45); const h = hand('beto', 0.05, 0.15, 0.45); if (h) { R.lupa.position.copy(h.p).add(cam.clone().sub(h.p).normalize().multiplyScalar(0.18)).add(V(0.08, -0.03, 0)); R.lupa.lookAt(cam); R.lupa.scale.setScalar(1.3); P(R.lupa, 'lupa'); }
    K.glowAt(V(0.3, 1.5, 6.4), sm((t - w('virada', 'Pix') + 0.1) / 0.3) * (1 - sm((t - w('virada', 'mentira.')) / 0.6)), 1.0); }
  if (sh === 'vo' && t > w('vo', 'Comi') - 0.12) { R.ph.set('call', [['📞', 90], ['VÓ', 60, '#fff']], SEF.ink); held('beto', R.ph.g, 'ph', 0.3, 0.32, 1.2, 0.55); fly('beto', w('vo', 'Pix.') - 0.3, 6, 0, 1, V(-1.0, 1.0, 5.4)); pop(R.p2, V(-1.3, 2.3, 5.3), w('vo', 'Pix.'), 'p2'); }
  if (sh === 'prefeito') { const h = hand('prefeito', 0.1, -0.3, 0.1); if (h) for (let i = 0; i < N; i++) { const k = ((t - w('prefeito', 'Discursou.')) * 1.1 - i * 0.07); if (k < 0 || k > 1) continue; const o = R.notes[i]; o.position.copy(h.p).add(V(-1.5 * k - i * 0.05, 1.4 * Math.sin(k * 2.5), 0.4)); o.rotation.set(t * 4 + i, t * 3, i); o.scale.setScalar(1.3); P(o, 'pf' + i); } }
  K.pomboAt([-3.2, 2.6, 4.45], 0.3);
  return <>{K.out}</>;
};
