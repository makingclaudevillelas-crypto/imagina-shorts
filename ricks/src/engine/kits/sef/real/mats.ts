// Materiais PBR do fundo (metal/rugosidade): albedo, normal e ORM de tools/vgeo/mat.py, com variação de mundo para não repetir o azulejo.
import * as THREE from 'three';
import {staticFile} from 'remotion';
import {loadV} from './vgeo';
export const NOINK = 3;
const T = new Map<string, THREE.Texture>();
const load = (k: string, srgb: boolean) => new THREE.TextureLoader().loadAsync(staticFile(`vgeo/${k}.jpg`)).then((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; T.set(k, t); });
export const TW: Record<string, Float32Array> = {};
const NAMES = ['paver', 'asphalt', 'stucco', 'brick', 'concrete', 'bark', 'wood', 'fabric', 'soil', 'car'];
export const SIZE: Record<string, number> = {paver: 2, asphalt: 2, stucco: 3, brick: 1.6, concrete: 2, bark: 1, wood: 1.6, fabric: 0.5, soil: 1};
let P: Promise<void> | null = null;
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
export function real<M extends THREE.MeshStandardMaterial>(m: M, mac: [number, number, number, number] = [0.12, 0, 1, 0]): M { m.userData.real = true; m.userData.premium = true; const u = {value: new THREE.Vector4(...mac)};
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
  #ifdef OPAQUE
    gl_FragColor.a = 0.0;
  #endif`); };
  m.customProgramCacheKey = () => 'real1'; return m; }
const cache = new Map<string, THREE.MeshStandardMaterial>();
type O = {col?: string; rough?: number; metal?: number; nk?: number; mac?: [number, number, number, number]; vc?: boolean; side?: THREE.Side; phys?: Partial<THREE.MeshPhysicalMaterialParameters>; env?: number};
/** material PBR com texturas (name) ou liso (name = '') */
export function pbr(name: string, o: O = {}): THREE.MeshStandardMaterial { const k = name + JSON.stringify(o); let m = cache.get(k); if (m) return m; const p: any = {color: new THREE.Color(o.col ?? '#ffffff').multiplyScalar(name === 'asphalt' ? 1.9 : 1), roughness: o.rough ?? (name ? 1 : 0.6), metalness: o.metal ?? 0, vertexColors: o.vc ?? false, side: o.side ?? THREE.FrontSide, envMapIntensity: o.env ?? 1, ...(o.phys ?? {})};
  if (name) { p.map = T.get(name + '_c'); p.normalMap = T.get(name + '_n'); p.roughnessMap = p.aoMap = T.get(name + '_o'); p.normalScale = new THREE.Vector2(1, 1).multiplyScalar(o.nk ?? 1); if (name === 'car') p.metalnessMap = p.roughnessMap; }
  m = real(o.phys ? new THREE.MeshPhysicalMaterial(p) : new THREE.MeshStandardMaterial(p), o.mac ?? (name ? [0.12, 0, 1, 0] : [0, 0, 1, 0])); cache.set(k, m); return m; }
/** converte um objeto toon (props antigos) para PBR sem contorno; sprites e brilhos ficam como estão */
export function toPBR<G extends THREE.Object3D>(g: G, rough = 0.6): G { g.traverse((o: any) => { if (!o.isMesh || !o.material) return; const f = (m: any) => { if (m.userData?.real || !(m.isMeshToonMaterial || m.isMeshLambertMaterial)) return m;
    return real(new THREE.MeshStandardMaterial({color: m.color, map: m.map, side: m.side, vertexColors: m.vertexColors, transparent: m.transparent, alphaTest: m.alphaTest, opacity: m.opacity, roughness: rough, emissive: m.emissive, emissiveIntensity: m.emissiveIntensity ?? 1}), [0, 0, 1, 0]); };
  o.material = Array.isArray(o.material) ? o.material.map(f) : f(o.material); if (!o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } o.layers.set(NOINK); }); return g; }
