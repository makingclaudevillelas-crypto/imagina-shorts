// LUZ REAL: céu procedural (gradiente físico + nuvens + sol/lua/estrelas) que também ilumina a cena (IBL via PMREM), sol com sombra e postes à noite.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {HAZE} from './mats';
import {TEC, SOL} from './tec';
export type Ceu = {dir: THREE.Vector3; sunCol: THREE.Color; sunI: number; gold: number; night: number; cloud: number; t: number; env?: number; ceuDir?: THREE.Vector3; vol?: number};
const FS = /* glsl */`
varying vec3 vD; uniform vec3 sDir, sCol; uniform float gold, night, cover, tt, env;
float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fb(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 6; i++) { s += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
void main(){ vec3 d = normalize(vD); float y = d.y, u = max(y, 0.0);
  vec3 zen = mix(vec3(.085,.22,.56), vec3(.14,.17,.36), gold), hor = mix(vec3(.60,.74,.90), vec3(1.05,.56,.28), gold);
  float s = max(dot(d, sDir), 0.0); hor = mix(hor, hor * vec3(.62,.62,.85), gold * (1.0 - s) * .75);
  vec3 c = mix(hor, zen, pow(u, .42)); c += sCol * (pow(s, 6.0) * .16 + pow(s, 60.0) * .35) * (1.0 - night * .8);
  vec3 nz = vec3(.006,.012,.036), nh = vec3(.030,.048,.105); c = mix(c, mix(nh, nz, pow(u, .5)), night);
  if (y > .01) { vec2 q = d.xz / (y + .12) * .75 + tt * .004; float f = fb(q + fb(q * 1.7) * .5), k = smoothstep(cover, cover + .28, f); float f2 = fb(q + sDir.xz * .16 + fb(q * 1.7) * .5);
    float lit = clamp(.62 + (f - f2) * 2.6, .25, 1.25); vec3 cc = mix(mix(vec3(.95), vec3(1.15,.66,.42), gold) * lit, vec3(.035,.045,.085) * lit, night); c = mix(c, cc, k * smoothstep(.01, .16, y) * .92); }
  if (night > .3 && y > .02 && env < .5) { vec2 g = floor(d.xz / (y + .3) * 130.0); float st = step(.9965, h(g)); c += st * vec3(.7,.8,1.) * h(g + 3.1) * night; }
  if (y < 0.0 && env > .5) { vec3 gr = mix(mix(vec3(.24,.19,.16), vec3(.30,.19,.12), gold), vec3(.016,.018,.03), night); c = mix(c, gr, smoothstep(0.0, -.05, y)); }
  if (env < .5) c += sCol * smoothstep(.99955, .9998, s) * 6.0 * (1.0 - night);
  gl_FragColor = vec4(c, 1.0); }`;
const mk = (env: number) => new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false, vertexShader: 'varying vec3 vD; void main(){ vD = (modelMatrix * vec4(position, 0.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: FS,
  uniforms: {sDir: {value: new THREE.Vector3()}, sCol: {value: new THREE.Color()}, gold: {value: 0}, night: {value: 0}, cover: {value: .5}, tt: {value: 0}, env: {value: env}}});
let pm: THREE.PMREMGenerator | null = null; const E = new Map<string, THREE.Texture>();
export const LuzReal: React.FC<{c: Ceu; at: THREE.Vector3; ext: number; casa?: boolean; focus?: number}> = ({c, at, ext, casa}) => { const {gl, scene, camera} = useThree();
  const S = useMemo(() => { const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 24), mk(0)); sky.layers.set(3); sky.renderOrder = -100; sky.frustumCulled = false; const es = new THREE.Scene(), em = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 24), mk(1)); es.add(em);
    const sun = new THREE.DirectionalLight('#fff', 1), tg = new THREE.Object3D(); sun.target = tg; sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.00025; sun.shadow.normalBias = 0.018; sun.shadow.radius = 3.2; const sp = (k: string, i: number, d: number, p: number[], sh: boolean) => { const L = new THREE.PointLight(k, i, d, 1.7); L.position.set(p[0], p[1], p[2]); L.castShadow = sh; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -.002; L.shadow.normalBias = .03; L.shadow.radius = 5; return L; }; const casaL = [sp('#ffb668', 13, 9, [-2.45, 1.75, -2.0], true), sp('#ffb668', 6, 7, [.8, 1.05, -2.2], false), sp('#ffdcb4', 26, 9, [-1.8, 2.3, 1.6], true), sp('#7f9cff', 5, 7, [2.6, 1.7, -2.0], false)];
    return {sky, es, em, sun, tg, casa: casaL}; }, []);
  const set = (m: THREE.ShaderMaterial, q: number) => { const u = m.uniforms; (u.sDir.value as THREE.Vector3).copy(c.dir); (u.sCol.value as THREE.Color).copy(c.sunCol); u.gold.value = c.gold; u.night.value = c.night; u.cover.value = c.cloud; u.tt.value = q; };
  set(S.sky.material as THREE.ShaderMaterial, c.t); if (c.ceuDir) ((S.sky.material as THREE.ShaderMaterial).uniforms.sDir.value as THREE.Vector3).copy(c.ceuDir); S.sky.position.copy(camera.position); S.sky.visible = !casa;
  { const a = new THREE.Color(.62, .74, .9).lerp(new THREE.Color(1.05, .66, .44), c.gold).lerp(new THREE.Color(.03, .045, .11), c.night); HAZE.value.set(a.r, a.g, a.b, casa ? 0 : c.ceuDir ? .00055 : .0016); }
  // IBL: um ambiente por condição de luz (quantizado)
  const Q = (x: number) => Math.round(x * 12) / 12, key = casa ? 'casa' : [Q(c.dir.x), Q(c.dir.y), Q(c.dir.z), Q(c.gold), Q(c.night), c.cloud].join(); let env = E.get(key);
  if (!env) { pm ??= new THREE.PMREMGenerator(gl); if (casa) { const es = new THREE.Scene(), g = new THREE.BoxGeometry(8, 4, 8), M = (k: string, i: number) => new THREE.MeshBasicMaterial({color: new THREE.Color(k).multiplyScalar(i), side: THREE.BackSide, toneMapped: false}); es.add(new THREE.Mesh(g, [M('#7a5a40', .35), M('#6a5038', .3), M('#c9a27a', .42), M('#6a4024', .22), M('#8a6a4c', .4), M('#42506e', .3)]));
      const w = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.6), new THREE.MeshBasicMaterial({color: new THREE.Color('#ffc988').multiplyScalar(7), side: THREE.DoubleSide, toneMapped: false})); w.position.set(-3, .8, -2.5); w.rotation.y = Math.PI / 3; es.add(w); env = pm.fromScene(es, 0.03).texture; }
    else { set(S.em.material as THREE.ShaderMaterial, 0); env = pm.fromScene(S.es, 0.01, 0.1, 100, {size: 128} as any).texture; } E.set(key, env); }
  scene.environment = env; (scene as any).environmentIntensity = c.env ?? 1;
  const ex = Math.round(ext); if (S.sun.shadow.camera.right !== ex) { const k = S.sun.shadow.camera; k.left = k.bottom = -ex; k.right = k.top = ex; k.near = 1; k.far = Math.max(90, ex * 6); k.updateProjectionMatrix(); }
  // alvo preso ao texel do mapa: a sombra não treme com a câmera
  const st = 2 * ex / 4096 * 8, tx = Math.round(at.x / st) * st, tz = Math.round(at.z / st) * st; S.tg.position.set(tx, 0, tz); S.sun.position.copy(c.dir).multiplyScalar(Math.max(45, ex * 2.4)).add(S.tg.position); S.sun.color.copy(c.sunCol); S.sun.intensity = c.sunI;
  if (TEC) { S.sun.shadow.radius = 7.5; SOL.sun = S.sun; SOL.vol = c.vol ?? 0; SOL.night = c.night; SOL.t = c.t; }
  // sala: abajur de pé + abajur de mesa (com sombra) e luar frio da janela
  for (const L of S.casa) L.visible = !!casa;
  return <>{S.casa.map((L, i) => <primitive key={i} object={L} />)}<primitive object={S.sky} /><primitive object={S.tg} /><primitive object={S.sun} /></>; };
