// Geometria virtualizada (mesma ideia do Nanite): malha -> clusters de ~124 triangulos -> grupos -> simplifica com borda travada -> re-divide -> DAG.
// Cada cluster guarda o proprio erro e o erro do pai (esfera + erro do grupo): em tempo real o corte certo sai de um teste local por cluster.
import fs from 'fs'; import {execFileSync} from 'child_process';
import {MeshoptClusterizer as MC, MeshoptSimplifier as MS, MeshoptEncoder as ME} from 'meshoptimizer';
const [,, src, dst, nOnly] = process.argv; await Promise.all([MC.ready, MS.ready]);
const rd = (k, T) => { const b = execFileSync('python3', ['-I', '-c', `import numpy as np,sys;sys.stdout.buffer.write(np.load(sys.argv[1])[sys.argv[2]].tobytes())`, src, k], {maxBuffer: 1 << 30}); return new T(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const P = rd('p', Float32Array), N = rd('n', Float32Array), UV = rd('uv', Float32Array), C = rd('c', Float32Array), I0 = rd('i', Uint32Array), nv = P.length / 3;
const attr = new Float32Array(nv * 6); for (let i = 0; i < nv; i++) { attr.set(N.subarray(i * 3, i * 3 + 3), i * 6); attr.set(C.subarray(i * 3, i * 3 + 3), i * 6 + 3); }
// solda por posicao (para achar vizinhos entre clusters)
const key = new Map(), weld = new Uint32Array(nv); for (let i = 0; i < nv; i++) { const k = Math.round(P[i * 3] * 2e4) + ',' + Math.round(P[i * 3 + 1] * 2e4) + ',' + Math.round(P[i * 3 + 2] * 2e4); let w = key.get(k); if (w === undefined) key.set(k, w = i); weld[i] = w; }
const split = (idx) => { const b = MC.buildMeshlets(idx, P, 3, 64, 124, 0.25), o = []; for (let m = 0; m < b.meshletCount; m++) { const q = MC.extractMeshlet(b, m), t = new Uint32Array(q.triangles.length); for (let j = 0; j < t.length; j++) t[j] = q.vertices[q.triangles[j]]; o.push(t); } return o; };
const bound = (list) => { let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (const t of list) for (const v of t) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], P[v * 3 + k]); mx[k] = Math.max(mx[k], P[v * 3 + k]); }
  const c = mn.map((a, k) => (a + mx[k]) / 2); let r = 0; for (const t of list) for (const v of t) r = Math.max(r, Math.hypot(P[v * 3] - c[0], P[v * 3 + 1] - c[1], P[v * 3 + 2] - c[2])); return [...c, r]; };
const union = (S) => { const c = [0, 1, 2].map((k) => S.reduce((a, s) => a + s[k], 0) / S.length); return [...c, Math.max(...S.map((s) => Math.hypot(s[0] - c[0], s[1] - c[1], s[2] - c[2]) + s[3]))]; };
const all = []; const mk = (t, lod, sph, err) => { const o = {t, lod, own: bound([t]), sph, err, psph: null, perr: 1e9}; all.push(o); return o; };
let cur = split(I0).map((t) => mk(t, 0, null, 0)); for (const c of cur) c.sph = c.own; const levels = [cur.length];
for (let lod = 1; cur.length > 1 && lod < 24; lod++) {
  const vc = new Map(); cur.forEach((c, i) => { for (const v of new Set(Array.from(c.t, (x) => weld[x]))) { let a = vc.get(v); if (!a) vc.set(v, a = []); a.push(i); } });
  const adj = cur.map(() => new Map()); for (const a of vc.values()) for (const i of a) for (const j of a) if (i !== j) adj[i].set(j, (adj[i].get(j) || 0) + 1);
  const used = new Uint8Array(cur.length), groups = [], order = [...cur.keys()].sort((a, b) => (cur[a].own[0] - cur[b].own[0]) || (cur[a].own[2] - cur[b].own[2]));
  for (const s of order) { if (used[s]) continue; const g = [s]; used[s] = 1; while (g.length < 6) { const sc = new Map(); for (const i of g) for (const [j, w] of adj[i]) if (!used[j]) sc.set(j, (sc.get(j) || 0) + w); let b = -1, bw = 0; for (const [j, w] of sc) if (w > bw) { bw = w; b = j; }
      if (b < 0 && g.length < 2) { let bd = 1e9; for (const j of order) if (!used[j]) { const d = Math.hypot(cur[j].own[0] - cur[s].own[0], cur[j].own[1] - cur[s].own[1], cur[j].own[2] - cur[s].own[2]); if (d < bd) { bd = d; b = j; } } } if (b < 0) break; used[b] = 1; g.push(b); } groups.push(g.map((i) => cur[i])); }
  const next = []; const scale = MS.getScale(P, 3); let shrunk = 0;
  for (const g of groups) { const n = g.reduce((a, c) => a + c.t.length, 0), m = new Uint32Array(n); let o = 0; for (const c of g) { m.set(c.t, o); o += c.t.length; }
    const target = Math.floor(n / 6) * 3; let [r, e] = MS.simplifyWithAttributes(m, P, 3, attr, 6, [.02, .02, .02, .03, .03, .03], null, target, 1, ['LockBorder']);
    if (r.length > n * .8) { next.push(...g); continue; } shrunk++;
    const sph = union(g.map((c) => c.sph)), err = Math.max(...g.map((c) => c.err)) + e * scale; for (const c of g) { c.psph = sph; c.perr = err; } for (const t of split(r)) next.push(mk(t, lod, sph, err)); }
  cur = next; levels.push(cur.length); if (!shrunk) break; }
// grava: vertices compactos + indices por cluster + cabecalho
const remap = new Int32Array(nv).fill(-1); const ord = []; for (const c of all) for (const v of c.t) if (remap[v] < 0) { remap[v] = ord.length; ord.push(v); }
const n = ord.length, p = new Float32Array(n * 3), nn = new Int8Array(n * 4), uv = new Float32Array(n * 2), col = new Uint8Array(n * 4); ord.forEach((v, i) => { for (let k = 0; k < 3; k++) { p[i * 3 + k] = P[v * 3 + k]; nn[i * 4 + k] = Math.round(N[v * 3 + k] * 127); col[i * 4 + k] = Math.round(Math.min(1, Math.max(0, C[v * 3 + k])) ** (1 / 2.2) * 255); } col[i * 4 + 3] = 255; uv[i * 2] = UV[v * 2]; uv[i * 2 + 1] = UV[v * 2 + 1]; });
const tot = all.reduce((a, c) => a + c.t.length, 0), idx = new Uint32Array(tot), meta = new Float32Array(all.length * 12), rng = new Uint32Array(all.length * 2); let o = 0;
all.forEach((c, i) => { meta.set([...c.sph, c.err, ...(c.psph || c.sph), c.perr], i * 12); meta[i * 12 + 10] = c.lod; rng[i * 2] = o; rng[i * 2 + 1] = c.t.length; for (const v of c.t) idx[o++] = remap[v]; });
const own = new Float32Array(all.length * 4); all.forEach((c, i) => own.set(c.own, i * 4));
const head = new Uint32Array([0x4f45_4756, n, tot, all.length]); fs.writeFileSync(dst, Buffer.concat([head, p, nn, uv, col, idx, meta, own, rng].map((a) => Buffer.from(a.buffer))));
console.log(dst.split('/').pop(), 'tri', I0.length / 3, 'clusters', all.length, 'niveis', levels.join('>'), (fs.statSync(dst).size / 1e6).toFixed(1) + 'MB');
