// CENA: galáxia, planetinha, casinha da Dona Cida, última lua e o DEVORADOR DE LUAS.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {loadReal, loadExtra, real, pbr, NOINK} from '../../engine/kits/sef/real/mats';
import {VMesh} from '../../engine/kits/sef/real/vgeo';
import {devorador} from '../../engine/kits/sef/real/devorador';
import {planeta, lua, casinha, TETO, CZ} from '../../engine/kits/sef/real/espaco';
import {shotAt} from '../../engine/core/clock';
import {stage, BX} from './stage';
import {estado, LUA, LUA_R0, ALVOS, sm} from './monstro';
import {Metas} from './hud';
export const AUDIO = {voice: null as string | null, bed: null as string | null};
export const ready = () => Promise.all([loadReal(), loadExtra(['dv_cranio', 'dv_mandibula', 'dv_garra', 'dv_pe', 'dv_chinelo'])]);
export const useSetData = () => ({});
const adit = (frag: string, u: any, vert?: string) => new THREE.ShaderMaterial({transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: u, vertexShader: vert ?? 'varying vec2 v; void main(){ v = uv * 2.0 - 1.0; vec4 p = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); p.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * p; }', fragmentShader: frag});
function monta() { const G = new THREE.Group(), D = devorador(), P = planeta(), C = casinha(), L = lua(3, LUA_R0), G12 = ALVOS.map((_, i) => lua(20 + (i % 4), 1, '#ffeec4', 40)), rim = new THREE.DirectionalLight('#9a5cff', 1.6), rim2 = new THREE.DirectionalLight('#ff5aa8', .5);
  L.g.position.set(...LUA); G.add(D.g, P, C.g, L.g, ...G12.map((q) => q.g), rim, rim.target, rim2, rim2.target);
  // onda do empurrão / do soco / do estalo
  const onda = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), adit('varying vec2 v; uniform float q; uniform vec3 c; void main(){ float r = length(v), w = .05 + .10 * (1.0 - q); float a = exp(-pow((r - q * .9) / w, 2.0)); gl_FragColor = vec4(c * a * (1.0 - q) * 1.5 + c * .10 * (1.0 - q) * smoothstep(1.0, 0.0, r) , 0.0) * step(r, 1.0); }', {q: {value: 1}, c: {value: new THREE.Color('#cfe0ff')}})); onda.layers.set(NOINK); onda.frustumCulled = false; G.add(onda);
  const brilho = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), adit('varying vec2 v; uniform float q; void main(){ float r = length(v), a = exp(-r * 7.0) + .8 * exp(-abs(v.x) * 34.0 - abs(v.y) * 2.4) + .8 * exp(-abs(v.y) * 34.0 - abs(v.x) * 2.4); gl_FragColor = vec4(vec3(1.0, .93, .75) * a * q * 4.0 * smoothstep(1.0, .5, r), 0.0); }', {q: {value: 0}})); brilho.layers.set(NOINK); brilho.frustumCulled = false; G.add(brilho);
  // aura do Beto: recorta braços e pernas pretos contra o céu quando ele usa a força
  const aura = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), adit('varying vec2 v; uniform float q, t; void main(){ vec2 p = vec2(v.x * 1.25, v.y); float r = length(p), a = atan(p.y, p.x), m = 1.0 + .07 * sin(a * 5.0 + t * 2.1) + .05 * sin(a * 9.0 - t * 3.3), k = max(0.0, 1.0 - r * m); gl_FragColor = vec4((vec3(.34, .52, 1.0) * pow(k, 1.5) * 1.05 + vec3(1.0, .80, .45) * pow(k, 4.0) * .55) * q, 0.0); }', {q: {value: 0}, t: {value: 0}})); aura.layers.set(NOINK); aura.frustumCulled = false; aura.renderOrder = -1; G.add(aura);
  // pé e chinelo (close)
  const pe = new THREE.Group(), chi = new VMesh('dv_chinelo', pbr('', {vc: true, rough: .52, mac: [.08, 0, 1, 0], phys: {clearcoat: .22, clearcoatRoughness: .5}})), pel = new VMesh('dv_pe', pbr('', {vc: true, col: '#b4aeb0', rough: .62, mac: [.03, 0, 1, .2], phys: {sheen: .3, sheenRoughness: .6, sheenColor: '#ffb9a8'} as any})); const ca = new THREE.Mesh(new THREE.CylinderGeometry(.036, .038, .5, 40, 1, true), pbr('', {col: '#1a1216', rough: .9, side: THREE.DoubleSide, mac: [.1, 0, 1, 0]})); ca.position.set(0, .345, -.073); const ba = new THREE.Mesh(new THREE.TorusGeometry(.0385, .005, 12, 48).rotateX(Math.PI / 2), pbr('', {col: '#120c10', rough: .9})); ba.position.set(0, .097, -.073); for (const q of [ca, ba]) q.castShadow = q.receiveShadow = true; pe.add(chi, pel, ca, ba); pe.scale.setScalar(1.25); pe.traverse((q) => q.layers.set(NOINK)); G.add(pe);
  // poeira que o pisão levanta
  return {G, D, P, C, L, G12, rim, rim2, onda, brilho, pe, aura}; }
let MM: ReturnType<typeof monta> | null = null;
/** posição das luas dentro do monstro no instante do soco (calculada uma vez) */
let SAI: THREE.Vector3[] | null = null;
export const SetBefore: React.FC<any> = ({f, cc}) => { const {camera} = useThree(), S = useMemo(() => (MM ??= monta()), []), t = f / 30, s = shotAt(f).name;
  if (!SAI) { S.D.poe(estado(960), 32, camera); SAI = ALVOS.map((_, i) => S.D.lua(i).clone()); }
  const e = estado(f); S.D.g.visible = s !== 'chinelo' && !(f >= 1216 && f < 1225); if (S.D.g.visible) S.D.poe(e, t, camera);
  const hp = e.head; S.rim.target.position.copy(hp); S.rim.position.copy(hp).add(new THREE.Vector3(26, 14, -34)); S.rim2.target.position.copy(hp); S.rim2.position.copy(hp).add(new THREE.Vector3(-30, -16, -14)); const perto = s === 'chinelo' || s === 'beto' || s === 'regra' || s === 'estalo'; const noEsp = s === 'cabeca' || s === 'barriga'; S.rim.intensity = perto ? .5 : 2.2; S.rim2.intensity = noEsp ? .7 : .15;
  const fl = 1 + .06 * Math.sin(t * 9) * Math.sin(t * 5.3); S.C.luz(fl); S.C.folhas(t); S.C.g.visible = s !== 'barriga' && s !== 'cabeca'; S.P.visible = s !== 'barriga'; S.L.g.rotation.y = 3.7; S.L.g.visible = s !== 'barriga'; S.L.brilho(s === 'lua' ? 1.5 : 1.15);
  // a décima segunda lua entra na boca; no soco as doze voltam para o céu
  S.G12.forEach((q, i) => { q.g.visible = false; if (s === 'cabeca' && i === 0 && f < 199) { const k = sm(176, 198, f), a = new THREE.Vector3(-17, 57, -25), b = S.D.cabeca.localToWorld(new THREE.Vector3(0, -.03, .22)); q.g.visible = true; q.g.position.lerpVectors(a, b, k * k); q.g.scale.setScalar(2.6 - 1.5 * k * k); q.g.rotation.y = t; q.brilho(1.0); }
    if (s === 'soco' && f >= 960) { const u = Math.max(0, (f - 960 - i * 1.3) / 30), k = 1 - Math.exp(-3.4 * u), A = ALVOS[i]; q.g.visible = true; q.g.position.lerpVectors(SAI![i], new THREE.Vector3(...A), k); q.g.position.y += 5 * Math.sin(Math.PI * k) * (i % 2 ? 1 : -.4) + .3 * Math.sin(t * 1.3 + i); q.g.scale.setScalar(1.9 + .9 * k); q.g.rotation.set(.3 * i, u * 1.5 * (1 - k * .6) + i, 0); q.brilho(.8 + 2.2 * Math.exp(-u * 3)); } });
  const on = (a: number, d: number, x: number, y: number, z: number, r: number, c: string) => { const q = (f - a) / d; if (q < 0 || q > 1) return false; S.onda.visible = true; S.onda.position.set(x, y, z); S.onda.scale.setScalar(r); const u = (S.onda.material as THREE.ShaderMaterial).uniforms; u.q.value = 1 - Math.pow(1 - q, 2.2); (u.c.value as THREE.Color).set(c); return true; };
  S.onda.visible = false; void (on(666, 20, .6, 5.5, -1.3, 13, '#cfe0ff') || on(960, 24, 0, 11, -1, 60, '#ffd9a0') || on(1186, 18, 0, 6, -.7, 40, '#cfe0ff') || on(1329, 16, .48, 5.3, -1.3, 2.8, '#ffe9b0'));
  { const q = sm(1206, 1211, f) * (1 - sm(1212, 1223, f)), q2 = f >= 1329 && f < 1345 ? Math.exp(-(f - 1329) / 3.5) : 0; S.brilho.visible = q > 0 || q2 > 0; if (q > 0) { const c = cc.p as THREE.Vector3; S.brilho.position.copy(c).add(new THREE.Vector3(.075, .035, -1).normalize().multiplyScalar(300)); S.brilho.scale.setScalar(60); } else if (q2 > 0) { S.brilho.position.set(.47, 5.34, -.45); S.brilho.scale.setScalar(.7); } (S.brilho.material as THREE.ShaderMaterial).uniforms.q.value = Math.max(q, q2); }
  { const q = s === 'empurra' ? sm(632, 660, f) * (1 - .45 * sm(690, 720, f)) : s === 'soco' && f < 960 ? sm(900, 928, f) : s === 'rabo' && f < 1158 ? .35 + .65 * sm(1088, 1106, f) : s === 'estalo' ? .75 * sm(1304, 1326, f) : 0, b = q > 0 ? stage(f).people.find((p) => p.who === 'beto') : undefined; S.aura.visible = !!b; if (b) { const u = (S.aura.material as THREE.ShaderMaterial).uniforms; u.q.value = q; u.t.value = t; S.aura.position.set(b.p[0], b.p[1] + .95, b.p[2] - .40); S.aura.scale.setScalar(2.1); } }
  S.pe.visible = s === 'chinelo'; if (S.pe.visible) { const u = f - 404, k = 1 - sm(-3, 7, u), a = Math.exp(-Math.max(0, u - 7) / 3) * Math.sin(Math.max(0, u - 7) * 1.4) * .006; S.pe.position.set(.10, TETO - .010 + .17 * k + Math.max(0, a), -.58 - .10 * k); S.pe.rotation.set(-.30 * k, -.30, 0, 'YXZ'); }
  return <primitive object={S.G} />; };
export const SetAfter: React.FC<any> = () => null;
/** painel, tarja de prévia e quadro de impacto */
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => <>{f >= 958 && f < 960 ? <div style={{position: 'absolute', inset: 0, background: '#05020c', zIndex: 0}}><svg width={width} height={height} viewBox="0 0 1080 1920">{Array.from({length: 40}, (_, i) => { const a = i / 40 * 6.283 + (i % 3) * .05 + f, r0 = 210 + (i * 73 % 160), w = .010 + (i * 37 % 10) * .0022; return <polygon key={i} points={`${540 + Math.cos(a - w) * 1500},${1010 + Math.sin(a - w) * 1500} ${540 + Math.cos(a + w) * 1500},${1010 + Math.sin(a + w) * 1500} ${540 + Math.cos(a) * r0},${1010 + Math.sin(a) * r0}`} fill={i % 4 ? '#fff' : '#ffc94a'} />; })}</svg></div> : null}<Metas f={f} width={width} /></>;
void stage; void BX; void CZ; void real;
