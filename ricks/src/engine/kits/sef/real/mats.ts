// Materiais PBR do fundo (metal/rugosidade): albedo, normal e ORM de tools/vgeo/mat.py, com variação de mundo para não repetir o azulejo.
import * as THREE from 'three';
import {staticFile} from 'remotion';
import {loadV} from './vgeo';
import {TEC, POCA} from './tec';
/** tec: x = molhado, y = musgo, z = reboco descascado (tijolo por baixo) */
const TK: Record<string, [number, number, number]> = {paver: [1, .25, 0], asphalt: [1, 0, 0], stucco: [0, .35, 1], concrete: [0, .6, 0], bark: [0, .7, 0], brick: [0, .35, 0]};
export const NOINK = 3;
const T = new Map<string, THREE.Texture>();
const load = (k: string, srgb: boolean) => new THREE.TextureLoader().loadAsync(staticFile(`vgeo/${k}.jpg`)).then((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; T.set(k, t); });
export const TW: Record<string, Float32Array> = {};
const NAMES = ['paver', 'asphalt', 'stucco', 'brick', 'concrete', 'bark', 'wood', 'fabric', 'soil', 'car'];
export const SIZE: Record<string, number> = {paver: 2, asphalt: 2, stucco: 3, brick: 1.6, concrete: 2, bark: 1, wood: 1.6, fabric: 0.5, soil: 1};
let P: Promise<void> | null = null;
/** malhas extras de uma história (ex.: o Devorador) */
export const loadExtra = (L: string[]) => (typeof document === 'undefined' ? Promise.resolve() : Promise.all(L.map(loadV)).then(() => undefined));
export const loadReal = () => (P ??= (async () => { if (typeof document === 'undefined') return;
  await Promise.all([...NAMES.flatMap((n) => [load(n + '_c', true), load(n + '_n', false), load(n + '_o', false)]), ...['paver', 'asphalt', 'dragon', 'sheep', 'tree1', 'tree2', 'car'].map(loadV),
    ...['tree1', 'tree2'].map(async (n) => { TW[n] = new Float32Array(await (await fetch(staticFile(`vgeo/${n}_tw.bin`))).arrayBuffer()); })]); })());
/** névoa atmosférica: rgb = cor do horizonte, w = densidade por metro */
export const HAZE = {value: new THREE.Vector4(.6, .72, .9, .0012)};
const NOISE = /* glsl */`
varying vec3 vRW; uniform vec4 rMac; uniform vec4 rHaze;
float rh(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(rh(i), rh(i + vec3(1,0,0)), f.x), mix(rh(i + vec3(0,1,0)), rh(i + vec3(1,1,0)), f.x), f.y), mix(mix(rh(i + vec3(0,0,1)), rh(i + vec3(1,0,1)), f.x), mix(rh(i + vec3(0,1,1)), rh(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
/** mac: x = força da variação de mundo, y = sujeira subindo do chão (0..1), z = altura da sujeira; w = translucidez (folha/tecido) */
export function real<M extends THREE.MeshStandardMaterial>(m: M, mac: [number, number, number, number] = [0.12, 0, 1, 0], tec: [number, number, number] = [0, 0, 0]): M { m.userData.real = true; m.userData.premium = true; const u = {value: new THREE.Vector4(...mac)};
  m.onBeforeCompile = (sh) => { sh.uniforms.rMac = u; sh.uniforms.rHaze = HAZE;
    sh.vertexShader = 'varying vec3 vRW;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  { vec4 q = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    q = instanceMatrix * q;
  #endif
    vRW = (modelMatrix * q).xyz; }`);
    sh.fragmentShader = NOISE + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  if (rMac.x > 0.0) { float a = rn(vRW * .45) * .6 + rn(vRW * 1.9 + 7.0) * .4; diffuseColor.rgb *= 1.0 + rMac.x * (a - .5) * 2.0; }
  if (rMac.y > 0.0) { float g = 1.0 - smoothstep(0.0, rMac.z, vRW.y + (rn(vRW * 3.0) - .5) * rMac.z * .8); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.42, .38, .30), g * rMac.y); }`)
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;', `vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += rMac.w * saturate(-dot(geometryNormal, directLight.direction)) * directLight.color * RECIPROCAL_PI * material.diffuseColor * vec3(.85, 1.15, .45);`))
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
  gl_FragColor.rgb = mix(gl_FragColor.rgb, rHaze.rgb, 1.0 - exp(-max(0.0, length(vViewPosition) - 6.0) * rHaze.w));
  if (any(isnan(gl_FragColor.rgb)) || any(isinf(gl_FragColor.rgb))) gl_FragColor.rgb = vec3(0.0); gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(14.0));
  #ifdef OPAQUE
    gl_FragColor.a = 0.0;
  #endif`); };
  if (!TEC) { m.customProgramCacheKey = () => 'real1'; return m; }
  // ---- TEC: rugosidade molhada, musgo, reboco descascado e sombra macia de 16 amostras
  const f0 = m.onBeforeCompile, W = tec[0] > 0, MU = tec[1] > 0, PE = tec[2] > 0, tu = {value: new THREE.Vector3(...tec)};
  m.onBeforeCompile = (sh, r) => { f0.call(m, sh, r); sh.uniforms.rTec = tu; if (PE) { sh.uniforms.tBr = {value: T.get('brick_c')}; sh.uniforms.tBrN = {value: T.get('brick_n')}; }
    const inc = (k: string) => (THREE.ShaderChunk as any)[k] as string, col = '#include <color_fragment>';
    let s = sh.fragmentShader; const put = (a: string, b: string) => { if (!s.includes(a)) throw new Error('tec: falta ' + a.slice(0, 40)); s = s.replace(a, b); };
    s = 'uniform vec3 rTec;\n' + (PE ? 'uniform sampler2D tBr, tBrN;\n' : '') + s; put('float rn(vec3 x)', 'float rn(vec3 x);\nfloat rn(vec3 x)'); put('void main() {', (W ? POCA : '') + 'void main() {\n  float tMu = 0.0, tUm = 0.0, tPo = 0.0, tPe = 0.0, tEd = 0.0; vec3 tN = normalize(cross(dFdx(vRW), dFdy(vRW)));');
    put(col, col + (PE ? `
  { float a = rn(vec3(vRW.xy * 1.05, vRW.z * .3 + 4.0)) * .62 + rn(vRW * 3.6) * .26 + rn(vRW * 13.0) * .12, th = mix(.575, .735, smoothstep(.2, 3.4, vRW.y)); float up = 1.0 - smoothstep(.4, .6, abs(tN.y)); tPe = smoothstep(th, th + .012, a) * up; tEd = smoothstep(th - .035, th, a) * (1.0 - tPe) * up; vec3 br = texture2D(tBr, vMapUv * 1.875).rgb; float in1 = 1.0 - smoothstep(th + .012, th + .05, a); diffuseColor.rgb = mix(diffuseColor.rgb * (1.0 + .16 * tEd), br * (1.0 - .45 * in1), tPe); }` : '') + (MU ? `
  { float u2 = clamp(abs(tN.y), 0.0, 1.0), a = rn(vRW * 1.7 + 11.0) * .55 + rn(vRW * 7.0) * .3 + rn(vRW * 26.0) * .15; tMu = smoothstep(.56, .68, a + .10 * u2 - .10 * smoothstep(.2, 1.6, vRW.y) * (1.0 - u2)) * rTec.y; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.085, .135, .022) * (.6 + rn(vRW * 40.0) * 1.0), tMu); }` : '') + (W ? `
  { tUm = umido(vRW.xz); tPo = smoothstep(.555, .60, tUm) * rTec.x; tUm = smoothstep(.44, .565, tUm) * rTec.x; diffuseColor.rgb *= mix(1.0, .46, tUm); }` : ''));
    put('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  roughnessFactor = mix(roughnessFactor, .95, tMu); roughnessFactor = mix(roughnessFactor, .32, tUm * .8); roughnessFactor = mix(roughnessFactor, .05, tPo); roughnessFactor = mix(roughnessFactor, .85, tPe);');
    if (W || PE) { let q = inc('normal_fragment_maps'); if (!q.includes('mapN.xy *= normalScale;')) throw new Error('tec: normalScale'); q = q.replace(/mapN\.xy \*= normalScale;/g, (W ? 'mapN.xy *= normalScale * (1.0 - .94 * tPo);' : 'mapN.xy *= normalScale;') + (PE ? ' mapN = mix(mapN, (texture2D(tBrN, vNormalMapUv * 1.875).xyz * 2.0 - 1.0) * vec3(1.5, 1.5, 1.0), tPe); mapN.xy += vec2(dFdx(tPe + tEd), dFdy(tPe + tEd)) * -1.2;' : '')); put('#include <normal_fragment_maps>', q); }
    { let q = inc('shadowmap_pars_fragment'); const a = q.indexOf('float getShadow( sampler2DShadow'); const e = q.indexOf('#elif', a); if (a < 0 || e < 0) throw new Error('tec: getShadow'); q = q.slice(0, a) + `float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			shadowCoord.xyz /= shadowCoord.w; shadowCoord.z += shadowBias; if (shadowCoord.x < 0.0 || shadowCoord.x > 1.0 || shadowCoord.y < 0.0 || shadowCoord.y > 1.0 || shadowCoord.z > 1.0) return 1.0;
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318, s = 0.0; vec2 rr = shadowRadius / shadowMapSize; for (int i = 0; i < 16; i++) s += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 16, phi ) * rr, shadowCoord.z ) ); return mix( 1.0, s / 16.0, shadowIntensity ); }
	` + q.slice(e); put('#include <shadowmap_pars_fragment>', q); }
    sh.fragmentShader = s; };
  m.customProgramCacheKey = () => 'tec1' + +W + +MU + +PE; return m; }
const cache = new Map<string, THREE.MeshStandardMaterial>();
type O = {col?: string; rough?: number; metal?: number; nk?: number; mac?: [number, number, number, number]; vc?: boolean; side?: THREE.Side; phys?: Partial<THREE.MeshPhysicalMaterialParameters>; env?: number};
/** material PBR com texturas (name) ou liso (name = '') */
export function pbr(name: string, o: O = {}): THREE.MeshStandardMaterial { const k = name + JSON.stringify(o); let m = cache.get(k); if (m) return m; const p: any = {color: new THREE.Color(o.col ?? '#ffffff').multiplyScalar(name === 'asphalt' ? 1.9 : 1), roughness: o.rough ?? (name ? 1 : 0.6), metalness: o.metal ?? 0, vertexColors: o.vc ?? false, side: o.side ?? THREE.FrontSide, envMapIntensity: o.env ?? 1, ...(o.phys ?? {})};
  if (name) { p.map = T.get(name + '_c'); p.normalMap = T.get(name + '_n'); p.roughnessMap = p.aoMap = T.get(name + '_o'); p.normalScale = new THREE.Vector2(1, 1).multiplyScalar(o.nk ?? 1); if (name === 'car') p.metalnessMap = p.roughnessMap; }
  m = real(o.phys ? new THREE.MeshPhysicalMaterial(p) : new THREE.MeshStandardMaterial(p), o.mac ?? (name ? [0.12, 0, 1, 0] : [0, 0, 1, 0]), TK[name]); cache.set(k, m); return m; }
/** converte um objeto toon (props antigos) para PBR sem contorno; sprites e brilhos ficam como estão */
export function toPBR<G extends THREE.Object3D>(g: G, rough = 0.6): G { g.traverse((o: any) => { if (!o.isMesh || !o.material) return; const f = (m: any) => { if (m.userData?.real || !(m.isMeshToonMaterial || m.isMeshLambertMaterial)) return m;
    return real(new THREE.MeshStandardMaterial({color: m.color, map: m.map, side: m.side, vertexColors: m.vertexColors, transparent: m.transparent, alphaTest: m.alphaTest, opacity: m.opacity, roughness: rough, emissive: m.emissive, emissiveIntensity: m.emissiveIntensity ?? 1}), [0, 0, 1, 0]); };
  o.material = Array.isArray(o.material) ? o.material.map(f) : f(o.material); if (!o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } o.layers.set(NOINK); }); return g; }
