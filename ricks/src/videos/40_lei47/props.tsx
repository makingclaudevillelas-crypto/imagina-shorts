// Props Lei 47: painel de SENHA na fachada do banco (número muda com a história), a senha de papel na mão, a cadeira de praia da Cida
// (PISTA), placa PREFERENCIAL, ponto + ônibus 047 PRAIA, carrinho do prefeito-bebê com a senha "1", pombo fiscal no toldo.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {painel, papel, cadeiraPraia, placaPreferencial, ponto, onibus, carrinho, floatText, SEF} from '../../engine/kits/sef/sef';
import {kit, mkFx, V, faceCam, sm, clamp01} from '../../engine/kits/sef/helpers';
import {stage, Q, PAINEL, PONTO} from './stage';
const w = (s: string, word: string, n = 1) => wordT(s, word, n);
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const sh = shotAt(f).name;
  const R = useMemo(() => ({fx: mkFx(), pn: painel(), tk: ['18', '90', '1', '8'].map((n) => papel(0.16, 0.12, [['SENHA', 30], [n, 120, SEF.red]])), chair: cadeiraPraia(), pref: placaPreferencial(),
    ponto: ponto('047'), bus: onibus('047 PRAIA'), car: carrinho(), gratis: floatText('GRÁTIS!', SEF.yellow), um: floatText('SENHA 1', '#ffffff')}), []);
  const st = stage(f), K = kit(f, cam, st.people, R.fx), {t, P, hand} = K;
  // painel na fachada do banco
  const num = sh === 'hook' ? (t < w('hook', 'idade') ? String(20 + Math.floor(t * 9) % 60) : '8') : sh === 'senha' ? String(10 + Math.floor(t * 7) % 80) : sh === 'beto' ? (t < w('beto', 'dezoito.') ? '--' : '18')
    : sh === 'cida' ? (t < w('cida', 'noventa.') ? '18' : '90') : sh === 'bebe' ? '1' : sh === 'bordao' ? '8' : '18';
  R.pn.set(num); R.pn.g.position.set(...PAINEL); P(R.pn.g, 'pn');
  // senha na mão
  const ticket = (n: string, i: number, k = 1) => { const h = hand(n, 0.34, 0.05); if (!h) return; const o = R.tk[i]; o.position.copy(h.p); o.lookAt(cam); o.scale.setScalar(k * 1.6); P(o, 'tk' + i + n); };
  if (sh === 'beto' && t > w('beto', 'senha') ) ticket('beto', 0, sm((t - w('beto', 'senha')) / 0.3));
  if (sh === 'cida' && t > w('cida', 'noventa.') - 0.4) ticket('cida', 1);
  if (sh === 'hook' && t > w('hook', 'idade')) ticket('girl', 3);
  if (sh === 'bordao') ticket('girl', 3);
  // cadeira de praia (PISTA) na mão da Cida / do lado dela
  if (['cida', 'virada'].includes(sh)) { const h = hand('cida', -0.42, -0.25, 0.1); if (h) { R.chair.position.copy(h.p).add(V(0, -0.35, 0)); faceCam(R.chair, cam, Math.PI / 2); R.chair.scale.setScalar(0.85); P(R.chair, 'chair'); } }
  if (sh === 'pref') { R.chair.position.set(PONTO[0] + 1.4, 0, 7.6); R.chair.rotation.y = -0.6; R.chair.scale.setScalar(1); P(R.chair, 'chair'); }
  // placa PREFERENCIAL + ponto + ônibus
  if (['espera', 'ateque', 'virada', 'pref'].includes(sh)) { R.ponto.position.set(PONTO[0] + 0.9, 0, 7.9); R.ponto.rotation.y = -0.2; P(R.ponto, 'ponto'); }
  if (['virada', 'pref'].includes(sh)) { R.pref.position.set(PONTO[0] + 0.3, 0, 7.95); R.pref.rotation.y = -0.15; P(R.pref, 'pref'); }
  if (sh === 'pref') { const k = sm((t - (w('pref', 'ônibus') - 0.6)) / 1.0); R.bus.position.set(PONTO[0] - 9 + k * 9.5, 0, 9.6); P(R.bus, 'bus');
    const tg = w('pref', 'graça.'); if (t > tg - 0.1) { const kk = sm((t - tg + 0.1) / 0.25); R.gratis.position.set(PONTO[0] + 0.6, 2.4 + kk * 0.2, 7.6); R.gratis.scale.set(1.3 * kk, 0.49 * kk, 1); P(R.gratis, 'gr'); } }
  // prefeito-bebê no carrinho
  if (sh === 'bebe') { R.car.position.set(0.9, 0, 5.9); R.car.rotation.y = 0.4 + Math.sin(t * 3) * 0.05; P(R.car, 'car'); const k = sm((t - w('bebe', 'um:')) / 0.3); R.um.position.set(0.9, 2.0, 6.0); R.um.scale.set(1.1 * k, 0.41 * k, 1); P(R.um, 'um');
    K.poof(V(0.9, 1.1, 6.0), s0('bebe'), 1.2); }
  if (sh === 'hook') K.poof(V(Q(0)[0], 1.0, Q(0)[2]), w('hook', 'idade') - 0.05, 1.1);
  if (sh === 'espera' && t < w('espera', 'passou')) K.glowAt(V(6.2, 1.4, 6.3), sm((t - w('espera', 'lindo,') + 0.2) / 0.3), 1.0);
  if (sh === 'virada') K.glowAt(K.head('cida') ?? V(0, 0, 0), sm((t - w('virada', 'passou')) / 0.3) * (1 - sm((t - w('virada', 'mundo.') - 0.3) / 0.4)), 0.9);
  // pombo fiscal no toldo da padaria/banco (aparece em todos os planos da fila do banco)
  K.pomboAt([5.3, 3.05, 4.6], 0.4);
  return <>{K.out}</>;
};
import {SHOT_REAL as s0R} from './timeline';
const s0 = (n: string) => s0R[n];
