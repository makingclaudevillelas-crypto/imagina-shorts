// LUZ REAL: céu procedural (gradiente físico + nuvens + sol/lua/estrelas) que também ilumina a cena (IBL via PMREM), sol com sombra e postes à noite.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {HAZE} from './mats';
import {TEC, SOL} from './tec';
export type Ceu = {dir: THREE.Vector3; sunCol: THREE.Color; sunI: number; gold: number; night: number; cloud: number; t: number; env?: number; ceuDir?: THREE.Vector3; vol?: number; /** 1 = galáxia no lugar do céu da cidade */ gal?: number; /** centro da sombra (cenas fora do chão) */ alvo?: THREE.Vector3};
const FS = /* glsl */`
varying vec3 vD; uniform vec3 sDir, sCol; uniform float gold, night, cover, tt, env, gal; uniform samplerCube neb;
float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fb(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 6; i++) { s += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float f3(vec3 p){ float a = .5, s = 0.; for (int i = 0; i < 6; i++) { s += a * n3(p); p = p * 2.03 + 1.7; a *= .5; } return s; }
vec3 estrelas(vec3 d, float n, float dens, float tam){ vec3 a = abs(d); vec2 p; float fa; if (a.x > a.y && a.x > a.z) { p = d.yz / a.x; fa = d.x > 0. ? 1. : 2.; } else if (a.y > a.z) { p = d.xz / a.y; fa = d.y > 0. ? 3. : 4.; } else { p = d.xy / a.z; fa = d.z > 0. ? 5. : 6.; } p = p * n + fa * 91.; vec2 c = floor(p), f = fract(p) - .5; float r = h(c); if (r < dens) return vec3(0.); vec2 o = (vec2(h(c + 3.3), h(c + 7.1)) - .5) * .7; float q = h(c + 1.7), b = exp(-dot(f - o, f - o) * tam / (.4 + q)); return mix(vec3(.62,.72,1.), vec3(1.,.80,.62), h(c + 5.5)) * b * (.35 + 1.9 * q * q * q); }
vec4 nebula(vec3 d){ vec3 w = vec3(f3(d * 1.6 + 3.), f3(d * 1.6 + 11.), f3(d * 1.6 + 23.)); float a = f3(d * 2.1 + w * 1.9), b = f3(d * 3.6 + w * 2.6 + 9.), po = f3(d * 5.2 + w * 3.1 + 31.); vec3 c = mix(vec3(.010,.009,.036), vec3(.034,.020,.092), smoothstep(.3,.7,a)); c += vec3(.42,.045,.30) * pow(smoothstep(.40,.80,a), 1.7) * 1.15; c += vec3(.07,.13,.52) * pow(smoothstep(.44,.82,b), 1.9) * .95; c += vec3(.95,.42,.34) * pow(smoothstep(.52,.86,a * .55 + b * .5), 3.) * .55;
  float fx = exp(-pow(dot(d, normalize(vec3(.52,.62,.58))) * 2.8 + (w.x - .5) * .9, 2.)); c += fx * (vec3(.16,.08,.26) + vec3(.5,.30,.46) * pow(b, 2.)) * .55; c *= 1. - .62 * smoothstep(.50,.74,po) * (.35 + .65 * fx);
  return vec4(pow(c, vec3(1.18)) * .40, fx); }
vec3 galaxia(vec3 d){ vec4 nb = env < .5 ? textureCube(neb, d) : nebula(d); vec3 c = nb.rgb; float fx = nb.a;
  if (env < .5) { c += estrelas(d, 120., .93, 150.) * .9 + estrelas(d, 52., .955, 210.) * 1.6 + estrelas(d, 260., .86, 60.) * .32 * (.4 + 1.6 * fx);
    vec3 gz = normalize(vec3(.34,.36,-.87)), gx = normalize(cross(vec3(0.,1.,0.), gz)), gy = cross(gz, gx); vec2 q = vec2(dot(d, gx), dot(d, gy)) / .25; q = mat2(.82,-.57,.57,.82) * q; q.y *= 2.1; float r = length(q); if (dot(d, gz) > 0. && r < 1.3) { float an = atan(q.y, q.x), br = pow(.5 + .5 * cos(2. * an - 7.5 * log(r + .06) - tt * .05), 1.8), g = exp(-r * 3.1); c += (vec3(.55,.45,1.) * br * g * 1.9 * (.55 + .9 * n3(vec3(q * 9., 2.))) + vec3(1.,.82,.60) * exp(-r * r * 46.) * 2.4 + vec3(.7,.4,.8) * g * .45) * smoothstep(1.3,.7,r) * .55; } }
  else c = mix(vec3(dot(c, vec3(.3,.5,.2))), c, .62) * vec3(.9,1.0,1.25) * 2.4; return c; }
void main(){ vec3 d = normalize(vD); float y = d.y, u = max(y, 0.0);
  if (gal > 1.5) { gl_FragColor = nebula(d); return; }
  if (gal > .5) { vec3 q = galaxia(d); if (env > .5) q += sCol * (pow(max(dot(d, sDir), 0.0), 40.0) * 5.0 + pow(max(dot(d, sDir), 0.0), 4.0) * .10); gl_FragColor = vec4(q, 1.0); return; }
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
  uniforms: {sDir: {value: new THREE.Vector3()}, sCol: {value: new THREE.Color()}, gold: {value: 0}, night: {value: 0}, cover: {value: .5}, tt: {value: 0}, env: {value: env}, gal: {value: 0}, neb: {value: null}}});
let NEB: THREE.WebGLCubeRenderTarget | null = null;
/** nebulosa assada uma vez num cubo (as estrelas continuam nítidas, calculadas por pixel) */
const nebulosa = (gl: THREE.WebGLRenderer) => { if (NEB) return NEB; NEB = new THREE.WebGLCubeRenderTarget(768, {type: THREE.HalfFloatType, generateMipmaps: false}); const s = new THREE.Scene(), m = mk(1); m.uniforms.gal.value = 2; m.blending = THREE.NoBlending; s.add(new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), m)); const c = new THREE.CubeCamera(.1, 100, NEB), rt = gl.getRenderTarget(), ac = gl.autoClear; gl.autoClear = true; c.update(gl, s); gl.setRenderTarget(rt); gl.autoClear = ac; return NEB; };
let pm: THREE.PMREMGenerator | null = null; const E = new Map<string, THREE.Texture>();
export const LuzReal: React.FC<{c: Ceu; at: THREE.Vector3; ext: number; casa?: boolean; focus?: number}> = ({c, at, ext, casa}) => { const {gl, scene, camera} = useThree();
  const S = useMemo(() => { const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 24), mk(0)); sky.layers.set(3); sky.renderOrder = -100; sky.frustumCulled = false; const es = new THREE.Scene(), em = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 24), mk(1)); es.add(em);
    const sun = new THREE.DirectionalLight('#fff', 1), tg = new THREE.Object3D(); sun.target = tg; sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.00025; sun.shadow.normalBias = 0.018; sun.shadow.radius = 3.2; const sp = (k: string, i: number, d: number, p: number[], sh: boolean) => { const L = new THREE.PointLight(k, i, d, 1.7); L.position.set(p[0], p[1], p[2]); L.castShadow = sh; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -.002; L.shadow.normalBias = .03; L.shadow.radius = 5; return L; }; const casaL = [sp('#ffb668', 13, 9, [-2.45, 1.75, -2.0], true), sp('#ffb668', 6, 7, [.8, 1.05, -2.2], false), sp('#ffdcb4', 26, 9, [-1.8, 2.3, 1.6], true), sp('#7f9cff', 5, 7, [2.6, 1.7, -2.0], false)];
    return {sky, es, em, sun, tg, casa: casaL}; }, []);
  const set = (m: THREE.ShaderMaterial, q: number) => { const u = m.uniforms; (u.sDir.value as THREE.Vector3).copy(c.dir); (u.sCol.value as THREE.Color).copy(c.sunCol); u.gold.value = c.gold; u.night.value = c.night; u.cover.value = c.cloud; u.tt.value = q; u.gal.value = c.gal ?? 0; };
  set(S.sky.material as THREE.ShaderMaterial, c.t); if (c.ceuDir) ((S.sky.material as THREE.ShaderMaterial).uniforms.sDir.value as THREE.Vector3).copy(c.ceuDir); if (c.gal) (S.sky.material as THREE.ShaderMaterial).uniforms.neb.value = nebulosa(gl).texture; S.sky.position.copy(camera.position); S.sky.visible = !casa;
  { const a = new THREE.Color(.62, .74, .9).lerp(new THREE.Color(1.05, .66, .44), c.gold).lerp(new THREE.Color(.03, .045, .11), c.night); HAZE.value.set(a.r, a.g, a.b, casa ? 0 : (c as any).haze ?? (c.ceuDir ? .00055 : .0016)); if (c.gal) HAZE.value.set(.060, .020, .085, .0006); }
  // IBL: um ambiente por condição de luz (quantizado)
  const Q = (x: number) => Math.round(x * 12) / 12, key = casa ? 'casa' : [Q(c.dir.x), Q(c.dir.y), Q(c.dir.z), Q(c.gold), Q(c.night), c.cloud, c.gal ?? 0].join(); let env = E.get(key);
  if (!env) { pm ??= new THREE.PMREMGenerator(gl); if (casa) { const es = new THREE.Scene(), g = new THREE.BoxGeometry(8, 4, 8), M = (k: string, i: number) => new THREE.MeshBasicMaterial({color: new THREE.Color(k).multiplyScalar(i), side: THREE.BackSide, toneMapped: false}); es.add(new THREE.Mesh(g, [M('#7a5a40', .35), M('#6a5038', .3), M('#c9a27a', .42), M('#6a4024', .22), M('#8a6a4c', .4), M('#42506e', .3)]));
      const w = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.6), new THREE.MeshBasicMaterial({color: new THREE.Color('#ffc988').multiplyScalar(7), side: THREE.DoubleSide, toneMapped: false})); w.position.set(-3, .8, -2.5); w.rotation.y = Math.PI / 3; es.add(w); env = pm.fromScene(es, 0.03).texture; }
    else { set(S.em.material as THREE.ShaderMaterial, 0); env = pm.fromScene(S.es, 0.01, 0.1, 100, {size: 128} as any).texture; } E.set(key, env); }
  scene.environment = env; (scene as any).environmentIntensity = c.env ?? 1;
  const ex = Math.round(ext); if (S.sun.shadow.camera.right !== ex) { const k = S.sun.shadow.camera; k.left = k.bottom = -ex; k.right = k.top = ex; k.near = 1; k.far = Math.max(90, ex * 6); k.updateProjectionMatrix(); }
  // alvo preso ao texel do mapa: a sombra não treme com a câmera
  const st = 2 * ex / 4096 * 8, tx = Math.round(at.x / st) * st, tz = Math.round(at.z / st) * st; S.tg.position.set(tx, 0, tz); if (c.alvo) S.tg.position.copy(c.alvo); S.sun.position.copy(c.dir).multiplyScalar(Math.max(45, ex * 2.4)).add(S.tg.position); S.sun.color.copy(c.sunCol); S.sun.intensity = c.sunI;
  if (TEC) { S.sun.shadow.radius = 7.5; SOL.sun = S.sun; SOL.vol = c.vol ?? 0; SOL.night = c.night; SOL.t = c.t; }
  // sala: abajur de pé + abajur de mesa (com sombra) e luar frio da janela
  for (const L of S.casa) L.visible = !!casa;
  return <>{S.casa.map((L, i) => <primitive key={i} object={L} />)}<primitive object={S.sky} /><primitive object={S.tg} /><primitive object={S.sun} /></>; };
