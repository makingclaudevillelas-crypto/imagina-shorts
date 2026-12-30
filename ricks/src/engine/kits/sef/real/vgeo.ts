// GEOMETRIA VIRTUALIZADA (estilo Nanite) para three.js. Os .bin saem de tools/vgeo/nanite.mjs: cada malha densa vira clusters de
// ~124 triângulos num DAG de LODs. A cada quadro, cada cluster decide sozinho: desenha se o erro dele na tela <= limite e o do pai > limite.
// Clusters do mesmo grupo compartilham esfera + erro, então o corte nunca abre buraco. Só o índice muda; os vértices são compartilhados.
import * as THREE from 'three';
import {staticFile} from 'remotion';
export type VAsset = {name: string; pos: THREE.BufferAttribute; nrm: THREE.BufferAttribute; uv: THREE.BufferAttribute; col: THREE.BufferAttribute; idx: Uint32Array; meta: Float32Array; own: Float32Array; rng: Uint32Array; nc: number; src: number};
const A = new Map<string, VAsset>();
export const asset = (n: string) => { const a = A.get(n); if (!a) throw new Error('vgeo: ' + n + ' não carregado'); return a; };
export async function loadV(n: string) { const b = await (await fetch(staticFile(`vgeo/${n}.bin`))).arrayBuffer(), [, nv, ni, nc] = new Uint32Array(b, 0, 4); let o = 16;
  const f = (k: number) => { const r = new Float32Array(b, o, k); o += k * 4; return r; }, u = (k: number) => { const r = new Uint32Array(b, o, k); o += k * 4; return r; };
  const pos = new THREE.BufferAttribute(f(nv * 3), 3), nrm = new THREE.BufferAttribute(new Int8Array(b, o, nv * 4), 4, true); o += nv * 4; const uv = new THREE.BufferAttribute(f(nv * 2), 2), col = new THREE.BufferAttribute(new Uint8Array(b, o, nv * 4), 4, true); o += nv * 4;
  // cor em sRGB -> linear
  { const c = col.array as Uint8Array, L = new Float32Array(nv * 3); for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) L[i * 3 + k] = Math.pow(c[i * 4 + k] / 255, 2.2); const lin = new THREE.BufferAttribute(L, 3); const idx = u(ni), meta = f(nc * 12), own = f(nc * 4), rng = u(nc * 2);
    let src = 0; for (let i = 0; i < nc; i++) if (meta[i * 12 + 10] === 0) src += rng[i * 2 + 1] / 3; A.set(n, {name: n, pos, nrm, uv, col: lin, idx, meta, own, rng, nc, src}); } }
const _i = new THREE.Matrix4(), _c = new THREE.Vector3(), _f = new THREE.Frustum(), _m = new THREE.Matrix4(), _s = new THREE.Sphere(), _box = new THREE.Vector3();
export const VSTAT = {tris: 0, src: 0, clusters: 0};
export class VMesh extends THREE.Mesh {
  a: VAsset; buf = new Uint32Array(0); cullC: boolean; bias: number; last = '';
  constructor(n: string, mat: THREE.Material, o: {cast?: boolean; bias?: number} = {}) { const a = asset(n), g = new THREE.BufferGeometry(); g.setAttribute('position', a.pos); g.setAttribute('normal', a.nrm); g.setAttribute('uv', a.uv); g.setAttribute('color', a.col);
    super(g, mat); this.a = a; this.castShadow = o.cast ?? true; this.receiveShadow = true; this.cullC = !this.castShadow; this.bias = o.bias ?? 1; this.frustumCulled = false; const m = a.nc - 1; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(a.meta[m * 12], a.meta[m * 12 + 1], a.meta[m * 12 + 2]), a.meta[m * 12 + 3] * 1.05); }
  /** escolhe o corte do DAG para esta câmera (thr = erro máximo em pixels) */
  select(cam: THREE.PerspectiveCamera, H: number, thr: number) { const {a} = this; this.updateWorldMatrix(true, false); const sc = this.matrixWorld.getMaxScaleOnAxis();
    _i.copy(this.matrixWorld).invert(); _c.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(_i); _m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(this.matrixWorld); _f.setFromProjectionMatrix(_m);
    _s.copy(this.geometry.boundingSphere!); const vis = _f.intersectsSphere(_s); if (this.cullC && !vis) { this.geometry.setDrawRange(0, 0); return; }
    const K = H / (2 * Math.tan(cam.fov * Math.PI / 360)), T = thr * this.bias * (vis ? 1 : 10), M = a.meta, W = a.own; let n = 0; const pick: number[] = [];
    const px = (o: number) => { const d = Math.hypot(M[o] - _c.x, M[o + 1] - _c.y, M[o + 2] - _c.z) - M[o + 3]; return M[o + 4] * K / Math.max(d, 0.02 / sc); };
    for (let c = 0; c < a.nc; c++) { const o = c * 12; if (px(o) > T || px(o + 5) <= T) continue;
      if (this.cullC) { _s.center.set(W[c * 4], W[c * 4 + 1], W[c * 4 + 2]); _s.radius = W[c * 4 + 3]; if (!_f.intersectsSphere(_s)) continue; } pick.push(c); n += a.rng[c * 2 + 1]; }
    if (this.buf.length < n) { this.buf = new Uint32Array(Math.ceil(n * 1.3)); this.geometry.setIndex(new THREE.BufferAttribute(this.buf, 1).setUsage(THREE.DynamicDrawUsage)); }
    let q = 0; for (const c of pick) { const s = a.rng[c * 2], l = a.rng[c * 2 + 1]; this.buf.set(a.idx.subarray(s, s + l), q); q += l; }
    if (this.geometry.index) this.geometry.index.needsUpdate = true; this.geometry.setDrawRange(0, n); VSTAT.tris += n / 3; VSTAT.src += a.src; VSTAT.clusters += pick.length; }
}
const isShown = (o: THREE.Object3D | null) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
export function selectAll(root: THREE.Object3D, cam: THREE.PerspectiveCamera, H: number, thr = 1) { root.traverse((o) => { if (o instanceof VMesh && isShown(o)) o.select(cam, H, thr); }); }
