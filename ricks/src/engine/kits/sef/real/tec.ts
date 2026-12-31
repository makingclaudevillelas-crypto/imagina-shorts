// TEC (31/12): técnicas de luz e material das referências do dono, ligadas pela opção 'tec'.
//  - mapa de rugosidade: pedra seca 0,7 -> molhada 0,05, com poças (mesma máscara no material e no reflexo)
//  - mapa normal: reboco descascado com tijolo por baixo; musgo onde a água para
//  - luz volumétrica: marcha pelo ar consultando o mapa de sombra do sol + cones dos postes
//  - reflexo em tela nas poças
import * as THREE from 'three';
import {Pass} from 'postprocessing';
import {X} from '../../../look/look';
export const TEC = X('tec');
/** estado da luz do quadro, preenchido por LuzReal / RuaReal */
export const SOL: {sun: THREE.DirectionalLight | null; vol: number; night: number; lamps: THREE.Vector3[]; t: number} = {sun: null, vol: 0, night: 0, lamps: [], t: 0};
export const N3 = /* glsl */`
float rh(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(rh(i), rh(i + vec3(1,0,0)), f.x), mix(rh(i + vec3(0,1,0)), rh(i + vec3(1,1,0)), f.x), f.y), mix(mix(rh(i + vec3(0,0,1)), rh(i + vec3(1,0,1)), f.x), mix(rh(i + vec3(0,1,1)), rh(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
export const POCA = /* glsl */`
float umido(vec2 q){ return rn(vec3(q * .52, 3.7)) * .62 + rn(vec3(q * 1.35, 9.1)) * .28 + rn(vec3(q * 5.0, 1.3)) * .10; }
`;
export class TecPass extends Pass {
  private vRT: THREE.WebGLRenderTarget; private bRT: THREE.WebGLRenderTarget; private tRT: THREE.WebGLRenderTarget; private vol: THREE.ShaderMaterial; private blur: THREE.ShaderMaterial; private comp: THREE.ShaderMaterial; private copy: THREE.ShaderMaterial;
  private sc = new THREE.Scene(); private oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private q: THREE.Mesh;
  constructor(private cam: THREE.PerspectiveCamera) { super('TecPass'); this.needsSwap = false; this.needsDepthTexture = true;
    const rt = () => new THREE.WebGLRenderTarget(1, 1, {type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false}); this.vRT = rt(); this.bRT = rt(); this.tRT = rt();
    const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', base = () => ({tDepth: {value: null}, iP: {value: new THREE.Matrix4()}, cW: {value: new THREE.Matrix4()}});
    const HEAD = 'uniform highp sampler2D tDepth; uniform mat4 iP; uniform mat4 cW; varying vec2 vUv;\nvec3 vp(vec2 uv){ float d = textureLod(tDepth, uv, 0.0).x; vec4 p = iP * vec4(vec3(uv, d) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }\n' + N3;
    const mk = (f: string, u: any) => new THREE.ShaderMaterial({vertexShader: VS, fragmentShader: HEAD + f, uniforms: {...base(), ...u}, depthTest: false, depthWrite: false, toneMapped: false});
    this.vol = mk(/* glsl */`
uniform highp sampler2DShadow sMap; uniform mat4 sMat; uniform vec3 sDir, sCol; uniform float k, night, tt; uniform vec3 L[3];
void main(){ vec3 V = vp(vUv), W = (cW * vec4(V, 1.0)).xyz, O = cW[3].xyz, D = W - O; float len = min(length(D), 24.0); D = normalize(D); float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec3 f1 = normalize(cross(sDir, vec3(0.0, 1.0, 0.0))), f2 = cross(f1, sDir); float st = len / 30.0, T = 1.0; vec3 S = vec3(0.0); float c = max(dot(D, sDir), 0.0), ph = .75 + 1.1 * pow(c, 3.0);
  for (int i = 0; i < 30; i++) { vec3 p = O + D * (float(i) + ign) * st; float dn = k * .016 * (.65 + .7 * rn(p * .9 + vec3(tt * .12, -tt * .05, 0.0))) * exp(-max(p.y, 0.0) * .10);
    vec4 q = sMat * vec4(p, 1.0); q.xyz /= q.w; float s = 1.0; if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0 && q.z < 1.0) s = texture(sMap, vec3(q.xy, q.z - .0004));
    vec2 fq = vec2(dot(p, f1), dot(p, f2)); float fx = smoothstep(.50, .66, rn(vec3(fq * 1.25, 4.0 + tt * .05)) * .7 + rn(vec3(fq * 3.1, 8.0 + tt * .07)) * .3); vec3 li = sCol * ph * s * (.10 + 3.4 * fx * (1.0 - night * .7)) * smoothstep(1.5, 4.0, length(p - O));   // feixes: o sol passa pelos vãos da copa if (night > .01) for (int j = 0; j < 3; j++) { vec3 v = p - L[j]; float r = length(v), cs = -v.y / max(r, .05); li += night * vec3(1.0, .62, .28) * 26.0 * smoothstep(.62, .95, cs) / (1.2 + r * r); }
    float a = exp(-dn * st); S += T * li * (1.0 - a); T *= a; }
  gl_FragColor = vec4(S, T); }`, {sMap: {value: null}, sMat: {value: new THREE.Matrix4()}, sDir: {value: new THREE.Vector3(0, 1, 0)}, sCol: {value: new THREE.Color()}, k: {value: 0}, night: {value: 0}, tt: {value: 0}, L: {value: [0, 1, 2].map(() => new THREE.Vector3(0, -99, 0))}});
    this.blur = mk('uniform sampler2D src; uniform vec2 dir; void main(){ float z0 = -vp(vUv).z, w = 0.0; vec4 s = vec4(0.0); for (int i = -4; i <= 4; i++) { vec2 u = vUv + dir * float(i); float g = exp(-float(i * i) / 9.0) * (.002 + max(0.0, 1.0 - abs(-vp(u).z - z0) / (.10 * z0 + .05))); s += textureLod(src, u, 0.0) * g; w += g; } gl_FragColor = s / w; }', {src: {value: null}, dir: {value: new THREE.Vector2()}});
    this.comp = mk(POCA + /* glsl */`
uniform sampler2D src, vol; uniform mat4 P, W2V; uniform vec2 px; uniform float wet;
void main(){ vec4 c = textureLod(src, vUv, 0.0); vec3 V = vp(vUv), W = (cW * vec4(V, 1.0)).xyz;
  if (wet > 0.0 && W.y < .035 && W.y > -.2 && W.z > 2.0 && W.z < 20.0 && length(V) < 22.0) {
    vec3 a = vp(vUv + vec2(px.x, 0.0)) - V, b = vp(vUv + vec2(0.0, px.y)) - V, a2 = V - vp(vUv - vec2(px.x, 0.0)), b2 = V - vp(vUv - vec2(0.0, px.y)); vec3 N = normalize(cross(dot(a,a) < dot(a2,a2) ? a : a2, dot(b,b) < dot(b2,b2) ? b : b2)); vec3 Nw = mat3(cW) * N;
    float u = umido(W.xz), m = smoothstep(.555, .60, u) * smoothstep(.55, .85, abs(Nw.y)) * wet;
    if (m > .01) { vec3 rp = vec3((rn(vec3(W.xz * 9.0, 2.0)) - .5) * .018, 1.0, (rn(vec3(W.xz * 9.0, 7.0)) - .5) * .018), nv = normalize((W2V * vec4(rp, 0.0)).xyz), I = normalize(V), R = reflect(I, nv); float F = .04 + .96 * pow(1.0 - max(dot(-I, nv), 0.0), 5.0), st = .05, tr = .03; vec3 hit = vec3(0.0); float ok = 0.0;
      for (int i = 0; i < 44; i++) { tr += st; st *= 1.085; vec3 p = V + R * tr; if (p.z > -.05) break; vec4 q = P * vec4(p, 1.0); vec2 s = q.xy / q.w * .5 + .5; if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0) break; float dz = vp(s).z - p.z; if (dz > 0.0 && dz < .10 + st * 1.6) { hit = textureLod(src, s, 0.0).rgb; vec2 e = smoothstep(vec2(0.0), vec2(.08), s) * smoothstep(vec2(0.0), vec2(.08), 1.0 - s); ok = e.x * e.y; break; } }
      c.rgb = mix(c.rgb, hit, ok * m * clamp(F * 1.5 + .16, 0.0, .82)); } }
  vec4 v = textureLod(vol, vUv, 0.0); float bon = clamp(c.a, 0.0, 1.0); vec3 lz = v.rgb; float l = dot(lz, vec3(.3, .6, .1)); lz *= smoothstep(.02, .22, l) * .85 + .15; gl_FragColor = vec4(c.rgb * mix(v.a, 1.0, .5 + .5 * bon) + lz * (1.0 - .72 * bon), 1.0); }`, {src: {value: null}, vol: {value: this.vRT.texture}, P: {value: new THREE.Matrix4()}, W2V: {value: new THREE.Matrix4()}, px: {value: new THREE.Vector2()}, wet: {value: 1}});
    this.copy = mk('uniform sampler2D src; void main(){ gl_FragColor = textureLod(src, vUv, 0.0); }', {src: {value: this.tRT.texture}});
    this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.vol); this.q.frustumCulled = false; this.sc.add(this.q); }
  override setDepthTexture(t: THREE.Texture) { for (const m of [this.vol, this.blur, this.comp]) m.uniforms.tDepth.value = t; }
  override setSize(w: number, h: number) { this.vRT.setSize(w >> 1, h >> 1); this.bRT.setSize(w >> 1, h >> 1); this.tRT.setSize(w, h); this.comp.uniforms.px.value.set(1.5 / w, 1.5 / h); }
  override render(r: THREE.WebGLRenderer, input: THREE.WebGLRenderTarget) { const s = SOL.sun, dt = s?.shadow.map?.depthTexture; if (!s || !dt) return; const ac = r.autoClear; r.autoClear = false;
    for (const m of [this.vol, this.blur, this.comp]) { m.uniforms.iP.value.copy(this.cam.projectionMatrixInverse); m.uniforms.cW.value.copy(this.cam.matrixWorld); }
    const u = this.vol.uniforms, d = (m: THREE.ShaderMaterial, t: THREE.WebGLRenderTarget) => { this.q.material = m; r.setRenderTarget(t); r.render(this.sc, this.oc); };
    u.sMap.value = dt; u.sMat.value.copy(s.shadow.matrix); u.sDir.value.copy(s.position).sub(s.target.position).normalize(); u.sCol.value.copy(s.color).multiplyScalar(s.intensity * .16); u.k.value = SOL.vol; u.night.value = SOL.night; u.tt.value = SOL.t; SOL.lamps.forEach((p, i) => u.L.value[i]?.copy(p)); d(this.vol, this.vRT);
    const b = this.blur.uniforms; b.src.value = this.vRT.texture; b.dir.value.set(1.4 / this.vRT.width, 0); d(this.blur, this.bRT); b.src.value = this.bRT.texture; b.dir.value.set(0, 1.4 / this.vRT.height); d(this.blur, this.vRT);
    const c = this.comp.uniforms; c.src.value = input.texture; c.P.value.copy(this.cam.projectionMatrix); c.W2V.value.copy(this.cam.matrixWorldInverse); d(this.comp, this.tRT); d(this.copy, input); r.autoClear = ac; }
  override dispose() { [this.vRT, this.bRT, this.tRT, this.vol, this.blur, this.comp, this.copy].forEach((x) => x.dispose()); }
}
