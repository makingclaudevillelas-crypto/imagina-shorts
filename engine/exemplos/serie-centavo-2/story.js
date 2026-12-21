// "serie-centavo-2" — A cidade do centavo, parte 2. 51.4 s, 1542 frames. End card ("PARTE 3 / NO PERFIL") freeze from f1497.
import { M, clamp, lerp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1542;
const PARTE = 'PARTE 2';
const debt = (f) => f < 1040 ? 'ZERO' : f < 1066 ? '1 CASTELO' : f < 1092 ? '1 CASTELO|+ 1 AVIÃO' : '1 CASTELO|+ 1 AVIÃO + 1 ZOO';
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const SA = [-60, 0, 320], US = a3(SA, [150, 0, 0]), CA = a3(SA, [200, 0, 0]), ZO = a3(SA, [250, 0, 0]);
export const SHOTS = [
  ['hook', 0, 'dia'], ['vale', 71, 'dia'], ['troco', 163, 'dia'], ['pastel', 216, 'dia'], ['desmaia', 277, 'dia'],
  ['luz', 328, 'dia'], ['usina', 391, 'dia'], ['devendo', 460, 'dia'], ['banco', 506, 'dia'], ['cidades', 566, 'ouro'],
  ['caminhoes', 613, 'dia'], ['celeb', 681, 'dia'], ['estatua', 768, 'dia'], ['radio', 812, 'ouro'], ['primos', 842, 'dia'],
  ['fiado', 912, 'dia'], ['espera', 975, 'dia'], ['castelo', 1011, 'dia'], ['aviao', 1058, 'dia'], ['zoo', 1083, 'dia'], ['caderno', 1116, 'ouro'],
  ['dia', 1169, 'dia'], ['cidade', 1221, 'dia'], ['escorrega', 1284, 'tarde'], ['camera', 1340, 'tarde'], ['quica', 1377, 'tarde'], ['rola', 1427, 'tarde'],
].map(([id, a, light], i, L) => ({ id, a, b: i + 1 < L.length ? L[i + 1][1] - 1 : TOTAL - 1, light }));
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  dia: { ...base, az: 62, el: 50, sky: '#e4f2ff', ground: '#c0b090', hemi: 1.35, sun: '#fff0cc', sunI: 2.0, fog: '#cfe8f4', fogNear: 40, fogFar: 240, skyTop: '#3f9ae0', skyHor: '#cfeaf8', sat: 1.16, vig: 0.22, shadowExt: 13 },
  tarde: { ...base, az: 40, el: 34, sky: '#ffe2c0', ground: '#b08a68', hemi: 1.2, sun: '#ffcf8a', sunI: 2.1, fog: '#f0c8a0', fogNear: 40, fogFar: 240, skyTop: '#6a90c8', skyHor: '#ffd8a8', sat: 1.12, vig: 0.32, shadowExt: 13 },
  quarto: { ...base, az: 100, el: 55, sky: '#ffe8c8', ground: '#a87a58', hemi: 1.2, sun: '#ffe4b0', sunI: 1.7, fog: '#ffe0b0', fogNear: 60, fogFar: 400, skyTop: '#ffe0b0', skyHor: '#ffe0b0', sat: 1.12, vig: 0.38, shadowExt: 8 },
  ouro: { ...base, az: 80, el: 50, sky: '#fff0c0', ground: '#d0a040', hemi: 1.4, sun: '#fff0b0', sunI: 2.0, fog: '#ffdf80', fogNear: 10, fogFar: 60, skyTop: '#f2a92a', skyHor: '#ffe690', sat: 1.15, vig: 0.42, shadowExt: 8 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });


const K = (o, arr) => arr.map(([f, p, l, fov, x]) => ({ f, pos: a3(o, p), look: a3(o, l), fov, ...x }));
const CAMS = {
  hook: K(SA, [[0, [16.6, 1.0, 5.4], [18.0, 2.25, -4.0], 50], [70, [18.6, 1.25, 4.4], [18.0, 2.25, -4.0], 48, { ease: 'easeOut' }]]),
  vale: K(SA, [[71, [20.6, 1.4, 5.4], [18.1, 1.55, -3.6], 47], [162, [18.4, 1.3, 4.2], [18.1, 1.6, -3.6], 46]]),
  troco: K(SA, [[163, [0.8, 1.6, 7.0], [0, 1.65, 0], 46], [215, [0, 1.6, 6.0], [0, 1.65, 0], 46]]),
  pastel: K(SA, [[216, [6.4, 1.8, 1.6], [8.3, 1.75, -6.2], 46], [276, [7.4, 1.8, 0.3], [8.3, 1.75, -6.2], 45]]),
  desmaia: K(SA, [[277, [8.6, 1.7, 1.6], [8.5, 1.75, -4.4], 46], [327, [8.5, 1.6, 0.9], [8.5, 1.7, -4.4], 46]]),
  luz: K(US, [[328, [-3.4, 1.5, 7.5], [0.8, 2.6, -4], 48], [390, [-0.6, 1.5, 6.6], [0.8, 2.5, -4], 47]]),
  usina: K(US, [[391, [2.2, 2.0, 11.5], [1.0, 3.1, -6], 50], [459, [0.6, 1.8, 9.2], [1.0, 3.0, -6], 50]]),
  devendo: K(US, [[460, [2.0, 1.4, 5.8], [1.0, 1.6, 0], 46], [505, [1.2, 1.4, 5.0], [1.0, 1.6, 0], 45]]),
  banco: K(SA, [[506, [-12.4, 1.5, -0.6], [-10.1, 2.9, -12], 50], [565, [-11.0, 1.5, -2.0], [-9.9, 2.8, -12], 49]]),
  cidades: K(SA, [[566, [0, 32.2, 5.2], [0, 32.1, 0], 45], [612, [0, 32.2, 4.7], [0, 32.1, 0], 45]]),
  caminhoes: K(SA, [[613, [5.4, 2.2, 15.0], [-1.6, 1.7, 7.6], 50], [650, [7.4, 4.8, 15.4], [-6, 1.5, 8.6], 52], [680, [8.4, 5.6, 15.4], [-7, 1.4, 8.8], 52]]),
  celeb: K(SA, [[681, [-1.8, 1.4, 6.0], [0, 1.6, 0.8], 46], [767, [0.6, 1.4, 4.8], [0, 1.6, 0.8], 45]]),
  estatua: K(SA, [[768, [2.2, 1.2, 1.7], [3.4, 2.7, -4.5], 50], [811, [4.2, 1.1, 2.4], [3.4, 2.75, -4.5], 50]]),
  radio: K(SA, [[812, [0.2, 32.3, 4.8], [0, 32.2, 0], 45], [841, [0, 32.2, 4.4], [0, 32.2, 0], 45]]),
  primos: K(SA, [[842, [3.4, 2.7, 8.4], [0.4, 1.7, -1.4], 48], [911, [1.2, 3.1, 8.0], [0.2, 1.75, -1.4], 48]]),
  fiado: K(SA, [[912, [-1.2, 1.5, 6.0], [0, 1.6, 0.8], 46], [974, [0.3, 1.5, 5.3], [0, 1.6, 0.8], 46]]),
  espera: K(SA, [[975, [1.4, 1.5, 6.0], [0.2, 1.6, 0], 46], [1010, [0.7, 1.5, 5.5], [0.2, 1.6, 0], 46]]),
  castelo: K(CA, [[1011, [3.0, 1.3, 13.0], [0, 5.3, -7], 56], [1057, [0.8, 1.3, 11.6], [0, 5.3, -7], 56]]),
  aviao: K(CA, [[1058, [1.0, 1.2, 10.2], [-0.2, 4.6, -4], 58], [1082, [0.2, 1.2, 11.2], [0.3, 4.6, -4], 58]]),
  zoo: K(ZO, [[1083, [0.8, 1.5, 9.6], [0, 3.3, -3], 56], [1115, [0, 1.5, 8.4], [0, 3.3, -3], 56]]),
  caderno: K(SA, [[1116, [0.2, 32.2, 5.2], [0, 32.1, 0], 45], [1168, [0, 32.2, 4.7], [0, 32.1, 0], 45]]),
  dia: K(SA, [[1169, [3.2, 2.0, 9.2], [-0.4, 2.9, -2], 50], [1220, [0.6, 1.8, 8.0], [-0.2, 2.9, -2], 50]]),
  cidade: K(SA, [[1221, [0.4, 1.8, 3.4], [0, 1.9, -4], 50], [1283, [0.2, 3.6, 7.4], [0, 1.6, -3], 52, { ease: 'easeOut' }]]),
  escorrega: K(SA, [[1284, [-0.9, 1.6, 5.4], [0.1, 1.95, 0.9], 46], [1339, [0.2, 1.5, 5.0], [0.25, 1.85, 0.9], 46, { roll: 4 }]]),
  camera: K(SA, [[1340, [0.9, 2.3, 3.8], [0.3, 1.55, 1.0], 46], [1376, [0.8, 1.1, 3.9], [0.4, 0.9, 1.4], 46]]),
  quica: K(SA, [[1377, [2.4, 0.75, 5.6], [0.5, 0.95, 1.4], 48], [1426, [2.0, 0.8, 5.0], [0.0, 0.8, 1.2], 47]]),
  rola: K(SA, [[1427, [2.3, 1.4, 4.6], [0, 0.55, 0.9], 47], [1466, [1.7, 1.75, 4.4], [-0.1, 0.8, 0.2], 47], [1496, [1.3, 1.9, 4.3], [-0.15, 0.95, 0], 47], [1541, [1.3, 1.9, 4.3], [-0.15, 0.95, 0], 47]]),
};
const KICKS = [{ f: 0, a: 0.035 }, { f: 127, a: 0.03 }, { f: 189, a: 0.025 }, { f: 318, a: 0.04 }, { f: 449, a: 0.03 }, { f: 641, a: 0.03 }, { f: 786, a: 0.03 }, { f: 1040, a: 0.03 }, { f: 1309, a: 0.03 }, { f: 1384, a: 0.03 }, { f: 1405, a: 0.025 }, { f: 1474, a: 0.045 }];
const FL = [328, 681, 1011, 1169];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; for (const t of FL) if (f >= t && f < t + 6) c.flash = 0.7 * (1 - (f - t) / 6);
  if (S.id === 'celeb') for (const t of [700, 712, 726, 739, 748, 758]) if (f >= t && f < t + 3) c.flash = 0.35; c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const NEAR = ['vale', 'devendo', 'celeb', 'fiado', 'espera', 'escorrega', 'camera'];
export const dofAt = (f) => { const S = shotAt(f), c = camAt(f); if (!NEAR.includes(S.id)) return { focus: 8, cinf: 0, near: 0 }; return { focus: d3(c.pos, c.look) + 0.4, cinf: 6, near: 0 }; };

// the coin: slips (1309), falls in slow motion, two bounces (1384, 1405), rolls to the manhole and drops (1474)
const coinAt = (f) => {
  const R = 0.3; const key = [[1309, 0.35, 2.4, 1.35], [1384, 0.62, R, 2.1], [1405, 0.35, R, 2.4], [1424, 0.12, R, 2.5]];
  if (f < 1309) return { p: [0.35, 2.4, 1.35], rx: 0, ry: 0.3 * Math.sin(f * 0.1), rz: 0 };
  if (f < 1384) { const k = (f - 1309) / 75, y = 2.4 + 0.12 * Math.sin(Math.min(1, k * 2.2) * Math.PI) * (k < 0.4545 ? 1 : 0) - (2.4 - R) * k * k; return { p: [lerp(0.35, 0.62, k), Math.max(R, y), lerp(1.35, 2.1, k)], rx: 0.4 * Math.sin(k * 5), ry: k * 9, rz: k * 4 }; }
  for (let i = 1; i < 3; i++) if (f < key[i + 1][0]) { const [a, x0, , z0] = key[i], [b, x1, , z1] = key[i + 1], k = (f - a) / (b - a); return { p: [lerp(x0, x1, k), R + [0, 1.15, 0.6][i] * 4 * k * (1 - k), lerp(z0, z1, k)], rx: 0, ry: 9 + (f - 1384) * 0.16, rz: k * 3 }; }
  const k = clamp((f - 1424) / 50), z = lerp(2.5, 0.0, k * (0.6 + 0.4 * k)), x = lerp(0.12, 0.105, k), y = f < 1474 ? (z < 1.0 ? R + 0.09 : R) : R + 0.09 - 0.035 * (f - 1474) - 0.012 * (f - 1474) ** 2;
  return { p: [x, Math.max(-1.2, y), z], rx: 0, ry: Math.PI / 2 + (f < 1470 ? 0.1 * Math.sin(f * 0.3) : 0), rz: -(2.5 - z) / R };
};
export const worldAt = (f) => {
  const S = shotAt(f), W = { centavo: 1, cam: camAt(f).pos, cents: [], statue: f >= 768, table: S.id === 'dia', traffic: false };
  switch (S.id) {
    case 'hook': W.real = { pos: a3(SA, [18.0, 2.4 + 0.04 * Math.sin(f * 0.15), -1.35]), s: 0.5, ry: Math.sin(f * 0.11) * 0.7 }; break;
    case 'vale': W.cents = [{ pos: a3(SA, [17.2, 2.35 + 0.05 * Math.sin(f * 0.15), -2.6]), s: 0.42 * pop(f, 108), ry: Math.sin(f * 0.12) * 0.8 }]; break;
    case 'usina': W.ribbon = f > 430; break; case 'devendo': W.ribbon = 1; break;
    case 'cidades': W.cents = [0, 1, 2].map((i) => ({ pos: a3(SA, [-0.72 + i * 0.72, 31.55 + 0.05 * Math.sin(f * 0.2 + i * 2), 0.3]), s: 0.2 * pop(f, 570 + i * 9), ry: Math.sin(f * 0.12 + i) * 0.8 })); break;
    case 'caminhoes': W.trucks = { x: 2 + (f - 613) * 0.14 }; break;
    case 'aviao': W.plane = { p: [lerp(-8, 4.5, (f - 1056) / 27), 5.4 + 0.02 * (f - 1058), -4.5], rz: 0.14, rx: 0.18 }; break;
    case 'escorrega': case 'camera': case 'quica': case 'rola': { const c = coinAt(f); W.real = { pos: a3(SA, c.p), s: 0.3, rx: c.rx, ry: c.ry, rz: c.rz }; if (f > 1486) W.real = null; break; }
  }
  return W;
};

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const who = (w, pos, o, s = 0.9, ex) => { const c = C(T, f, w, { seed: 11 + w.length * 3, ...o }, pos, { s, ...ex }), opts = JSON.parse(c.key.slice(w.length)); out.push({ ...c, key: 'cent' + c.key, draw: (p) => T.romanCent(p, w, opts) }); };
  const vo = (pos, o, s = 0.85) => { const c = C(T, f, 'voCaio', { seed: 29, who: 'voCaio', shawl: '#3a9a7a', ...o }, pos, { s }), opts = JSON.parse(c.key.slice(6)); out.push({ ...c, key: 'vo' + c.key, draw: (p) => T.romanVo(p, opts) }); };
  const P = (x, z) => a3(SA, [x, 0.02, z]), hop = (t, a = 0.1) => Math.abs(Math.sin(f * 0.22 + t)) * a;
  const caio = (pos, o, s, ex) => who('caio', pos, o, s, ex);
  const hopP = (p, t, a) => [p[0], p[1] + hop(t, a), p[2]];
  const crowd = (list, t0 = 0, o = {}) => list.forEach(([w, x, z, e = 'shock', L = 'hang', R = 'cheek'], i) => who(w, hopP(P(x, z), i, o.hop || 0), { expr: e, L, R, look: q(clamp(-x * 0.25, -0.7, 0.7), 1), chain: w === 'gari' ? 1 : 0 }, 0.88 * (t0 ? pop(f, t0 + i * 2) : 1)));
  switch (S.id) {
    case 'hook': caio(a3(SA, [18.0, 0.04, -1.3]), { expr: 'grin', L: 'lift', R: 'lift' }, 0.9); who('vendCarro', a3(SA, [19.35, 0.04, -2.2]), { expr: 'shock', L: 'cheek', R: 'cheek', look: -0.6 }, 0.85); who('madame', a3(SA, [16.7, 0.04, -2.4]), { expr: 'shock', L: 'cheek', R: 'up', look: 0.6 }, 0.85); break;
    case 'vale': who('vendCarro', a3(SA, [19.1, 0.04, -2.1]), { expr: 'grin', L: 'point', R: 'hip', look: -0.6 }, 0.88); break;
    case 'troco': caio(P(0, 1.2), { expr: f > 188 ? 'nervous' : 'neutral', L: 'thumb', R: 'temple', prop: [{ k: 'coin', side: -1 }] }, 0.88); crowd([['gari', -1.15, 0.0, 'pained', 'reach', 'reach'], ['madame', 1.15, 0.0, 'nervous', 'reach', 'reach'], ['fila3', -0.6, -1.4, 'pained', 'up', 'up'], ['fila4', 0.7, -1.4, 'nervous', 'up', 'up']]); break;
    case 'pastel': caio(a3(SA, [7.35, 0.02, -4.2]), { expr: 'smile', R: 'reach', L: 'hip', look: 0.6, prop: [{ k: 'coin', side: 1 }] }, 0.88); who('pasteleiro', a3(SA, [8.95, 0.72, -6.7]), { expr: f > 262 ? 'shock' : 'smile', L: f > 262 ? 'cheek' : 'reach', R: 'hip', look: -0.5 }, 0.98); break;
    case 'desmaia': { const k = clamp((f - 300) / 16), fall = k * k; who('pasteleiro', a3(SA, [8.0 + (f > 296 ? 0 : 0.03 * Math.sin(f * 1.3)), 0.03 + fall * 0.32, -3.6]), { expr: f > 288 ? 'dazed' : 'shock', L: 'up', R: 'up', headTilt: q(8 * Math.sin(f * 0.4) * (1 - fall), 0) }, 0.9, { roll: -1.5 * fall, blob: fall < 0.5 }); caio(a3(SA, [7.65, 0.02, -4.7]), { expr: 'shock', L: 'cheek', R: 'cheek', look: 0.5 }, 0.88); break; }
    case 'luz': caio(a3(US, [0.1, 0.03, 0.2]), { expr: 'smile', L: 'thumb', R: 'reach', prop: [{ k: 'coin', side: 1 }], look: 0.5 }, 0.9); who('pescador2', a3(US, [1.75, 0.03, -0.2]), { expr: f > 361 ? 'nervous' : 'neutral', L: 'hip', R: f > 361 ? 'temple' : 'hang', look: -0.5 }, 0.9); break;
    case 'usina': who('pescador2', a3(US, [2.2, 0.03, 2.2]), { expr: 'nervous', L: 'up', R: 'up' }, 0.9); caio(a3(US, [0.0, 0.03, 2.4]), { expr: f > 440 ? 'shock' : 'neutral', L: 'hang', R: f > 440 ? 'cheek' : 'hang', look: 0.5 }, 0.9); break;
    case 'devendo': who('pescador2', a3(US, [1.75, 0.03, 0.4]), { expr: 'pained', L: 'reach', R: 'temple', look: -0.5, headTilt: q(6 * Math.sin(f * 0.4), 1) }, 0.9); caio(a3(US, [0.35, 0.03, 0.7]), { expr: 'smug', L: 'thumb', R: 'hip', prop: [{ k: 'coin', side: -1 }], look: 0.4 }, 0.9); break;
    case 'banco': who('guarda', a3(SA, [-10.4, 0.03, -8.4]), { expr: 'stubborn', L: 'point', R: 'hip' }, 0.95); who('fila2', hopP(a3(SA, [-11.9, 0.03, -8.0]), 0, 0.12), { expr: 'nervous', L: 'hang', R: 'up', step: q((f * 0.06) % 1, 2) }, 0.88); break;
    case 'caminhoes': who('guarda', P(3.0, 12.6), { expr: 'grin', L: 'up', R: 'wave', wv: q(f * 0.4, 1) }, 0.88); break;
    case 'celeb': caio(P(0, 1.2), { expr: 'grin', L: 'hip', R: 'up', prop: [{ k: 'coin', side: 1 }], chain: 1 }, 0.9); crowd([['madame', -1.15, 0.2, 'laugh', 'up', 'up'], ['viz2', 1.2, 0.2, 'grin', 'up', 'up'], ['fila4', -0.7, -1.2, 'laugh', 'up', 'wave'], ['menino', 0.75, -1.2, 'grin', 'up', 'up']], 0, { hop: 0.13 }); break;
    case 'estatua': { const c = C(T, 0, 'caio', { expr: 'grin', L: 'hip', R: 'up', seed: 23 }, a3(SA, [3.4, 2.18, -4.4]), { s: 1.05 * pop(f, 778, 1e9, 10), blob: false }); const o = JSON.parse(c.key.slice(4)); if (f >= 778) out.push({ ...c, key: 'st' + c.key, draw: (p) => T.romanStatue(p, 'caio', { ...o, cx: 130, cy: 190 }) }); caio(P(2.6, -1.6), { expr: 'grin', L: 'thumb', R: 'hang', look: 0.4 }, 0.75); break; }
    case 'primos': { caio(P(0, 2.4), { expr: 'dazed', L: 'hang', R: 'temple' }, 0.86); const N = 26, who_ = ['fila1', 'menino', 'viz1', 'fila3', 'toninho', 'viz2', 'fila4', 'colega1']; for (let i = 0; i < N; i++) { const row = Math.floor(i / 5), s = pop(f, 848 + i * 1.6); if (s > 0) who(who_[i % 8], hopP(P((i % 5 - 2) * 1.05 + (row % 2) * 0.5, 0.9 - row * 1.35), i, 0.12), { expr: i % 2 ? 'grin' : 'laugh', L: i % 3 ? 'wave' : 'up', R: i % 3 ? 'up' : 'wave', seed: 3 + i * 2, wv: q(f * 0.3 + i, 0) }, 0.84 * s); } break; }
    case 'fiado': caio(P(0, 1.4), { expr: 'grin', L: 'up', R: 'up' }, 0.88); crowd([['pasteleiro', -1.2, 0.5, 'grin', 'reach', 'reach'], ['madame', 1.2, 0.5, 'grin', 'reach', 'reach'], ['vendCarro', 0.7, -1.1, 'smile', 'up', 'reach'], ['fila2', -0.65, -1.1, 'smile', 'reach', 'up']], 0, { hop: 0.05 }); break;
    case 'espera': crowd([['pasteleiro', -0.65, 0.6, 'squint', 'cross', 'cross'], ['madame', 0.85, 0.6, 'squint', 'hip', 'cross'], ['vendCarro', 0.15, -0.9, 'squint', 'cross', 'cross']]); break;
    case 'castelo': caio(a3(CA, [0.1, 0.03, 6.0]), { expr: 'grin', L: 'up', R: 'hip', look: -0.3 }, 0.9); break;
    case 'aviao': caio(a3(CA, [0.1, 0.03, 6.0]), { expr: 'laugh', L: 'up', R: 'point' }, 0.9); break;
    case 'zoo': caio(a3(ZO, [0.1, 0.03, 3.4]), { expr: 'laugh', L: 'up', R: 'up' }, 0.88); break;
    case 'dia': who('guarda', P(-3.4, -0.9), { expr: 'neutral', L: 'cross', R: 'cross' }, 0.9); caio(P(0.2, 1.2), { expr: 'grin', L: 'lift', R: 'lift', prop: [{ k: 'coinHead' }] }, 0.88); crowd([['gari', 1.6, -0.6, 'grin', 'up', 'up'], ['madame', 2.5, -1.4, 'grin', 'up', 'up'], ['fila1', -1.6, -1.8, 'grin', 'up', 'wave'], ['viz2', 0.9, -2.4, 'laugh', 'up', 'up']], 0, { hop: 0.12 }); break;
    case 'cidade': { caio(P(0, 1.2), { expr: 'nervous', L: 'lift', R: 'lift', prop: [{ k: 'coinHead' }] }, 0.86); const Q = ['gari', 'madame', 'pasteleiro', 'fila1', 'viz2', 'fila3', 'guarda', 'viz1', 'fila4', 'menino', 'vendCarro', 'fila2']; for (let i = 0; i < 17; i++) { const row = i < 5 ? 0 : i < 11 ? 1 : 2, n = [5, 6, 6][row], j = i - [0, 5, 11][row]; who(Q[i % 12], P((j - (n - 1) / 2) * 1.12, -0.9 - row * 1.5), { expr: i % 3 ? 'neutral' : 'shock', L: 'hang', R: i % 4 ? 'hang' : 'cheek', seed: 5 + i * 3, look: q(clamp(-(j - (n - 1) / 2) * 0.25, -0.6, 0.6), 1), chain: Q[i % 12] === 'gari' ? 1 : 0 }, 0.88); } break; }
    case 'escorrega': { const s = f >= 1309; caio(P(0, 0.9), { expr: s ? 'shock' : 'nervous', L: s ? 'up' : 'hang', R: s ? 'up' : 'lift', tilt: s ? q(5 * Math.sin(f * 0.25), 0) : 0 }, 0.9); crowd([['gari', -1.35, -1.3, 'shock', 'cheek', 'cheek'], ['madame', 1.4, -1.3, 'shock', 'cheek', 'cheek'], ['pasteleiro', 0.1, -2.6, 'shock', 'cheek', 'cheek']]); break; }
    case 'camera': caio(P(-0.35, 0.6), { expr: 'shock', L: 'reach', R: 'reach', tilt: 6 }, 0.88); crowd([['gari', -1.5, -1.6, 'shock', 'cheek', 'cheek'], ['madame', 1.2, -1.8, 'shock', 'cheek', 'cheek']]); break;
    case 'quica': caio(P(-1.5, 0.4), { expr: 'shock', L: 'up', R: 'reach', look: 0.5, tilt: q(6 + 3 * Math.sin(f * 0.4), 0) }, 0.86); crowd([['gari', -2.4, -1.6, 'shock', 'up', 'cheek'], ['madame', -0.4, -2.2, 'shock', 'cheek', 'up'], ['pasteleiro', -1.5, -3.2, 'shock', 'up', 'up'], ['guarda', 0.8, -3.4, 'shock', 'cheek', 'up']]); break;
    case 'rola': { const F = Math.min(f, 1496); caio(P(-1.25, -0.75), { expr: 'shock', L: F > 1474 ? 'cheek' : 'reach', R: F > 1474 ? 'cheek' : 'reach', look: 0.4 }, 0.72); who('madame', P(-0.15, -1.9), { expr: 'shock', L: 'cheek', R: 'cheek' }, 0.8); who('gari', P(-2.3, -1.8), { expr: 'shock', L: 'up', R: 'cheek', chain: 1 }, 0.8); break; }
  }
  return out;
};

const GREEN = '#3cc060', RED = '#e0302c', INK = '#241726', CREAM = '#fff6d8', YEL = '#ffd24a';
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const at = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, x, y, w, sc, ex, dist = 1.2) => { if (sc <= 0.01) return; const r = scr(c, x, y, dist, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  const lab = (k, lines, x, y, w, t, bg = CREAM, bw = 560) => ui(k, (p) => T.fxLabel(p, lines, bg, bw), x, y, w, f >= t ? pop(f, t) * (1 + wig(f, t, 0.04)) : 0);
  const spark = (k, x, y, w, sp = 0.05) => { const v = q((f * sp) % 1, 1); ui(k + v, (p) => T.fxSparkle(p, v), x, y, w, 1, { order: 8 }); };
  const big = (k, s, px, col, x, y, w, t) => ui(k, (p) => T.fxBig(p, s, px, col), x, y, w, f >= t ? pop(f, t, 1e9, 5) * (1 + 0.03 * Math.sin(f * 0.6)) : 0);
  const D = debt(f), dt = f >= 1092 ? 1092 : f >= 1066 ? 1066 : 1040;
  ui('hud' + D, (p) => T.fxCentHud(p, PARTE, D), 0, 0.735, 0.82, f >= 1040 ? 1 + wig(f, dt, 0.06) : 1, { order: 12 }, 1.0);
  switch (S.id) {
    case 'hook': ui('regra', (p) => T.fxLabel(p, [['ELE TEM R$ 1', 92, INK], ['= 100 CARROS', 92, RED]], CREAM, 600), 0, 0.52, 0.8, 1 + 0.12 * Math.max(0, 1 - f / 7) + 0.015 * Math.sin(f * 0.25)); break;
    case 'vale': lab('vl', [['1 CENTAVO', 96, RED], ['= 1 CARRO', 96, INK]], 0, 0.47, 0.74, 102); break;
    case 'troco': ui('tn', (p) => T.fxLabel(p, [['TROCO PRA 1 REAL?', 58, INK], ['NINGUÉM TEM!', 82, RED]], CREAM, 585), 0, 0.47, 0.86, pop(f, 176) * (1 + wig(f, 189, 0.06))); break;
    case 'pastel': lab('pt', [['1 PASTEL,', 78, INK], ['POR FAVOR', 78, RED]], 0, 0.47, 0.66, 245); break;
    case 'desmaia': if (f >= 316) { big('pof', 'POF!', 210, YEL, 0.1, 0.1, 0.62, 316); } lab('dm', [['DESMAIOU!', 100, RED]], 0, 0.5, 0.74, 312); break;
    case 'luz': lab('lz', [['CONTA DE LUZ', 84, RED]], 0, 0.53, 0.74, 361); break;
    case 'usina': if (f >= 435) lab('us', [['LEVA A USINA', 80, INK], ['INTEIRA!', 100, RED]], 0, 0.47, 0.74, 435); break;
    case 'devendo': lab('dv', [['E AINDA', 78, INK], ['FICOU DEVENDO', 78, RED]], 0, 0.47, 0.78, 468); break;
    case 'banco': lab('bc', [['CAÇA AO', 84, INK], ['CENTAVO!', 96, RED]], 0, 0.52, 0.64, 540); break;
    case 'cidades': ui('ct', (p) => T.fxLabel(p, [['3 CIDADES', 100, RED], ['VIZINHAS', 86, INK]], CREAM, 580), 0, 0.42, 0.8, pop(f, 568)); [0, 1, 2].forEach((i) => ui('cs' + i, (p) => { T.fxCrookedSchool(p); }, -0.6 + i * 0.6, 0.0, 0.3, pop(f, 570 + i * 9))); break;
    case 'caminhoes': if (f >= 641) { const n = Math.round(clamp((f - 636) / 24) * 40); ui('cm' + n, (p) => T.fxLabel(p, [[String(n), 190, RED], ['CAMINHÕES', 84, INK]], CREAM, 560), 0, 0.47, 0.62, 1 + wig(f, 660, 0.06)); } break;
    case 'celeb': lab('cb', [['CELEBRIDADE', 84, RED]], 0, 0.54, 0.78, 726); for (const [i, t] of [700, 712, 726, 739, 748, 758].entries()) if (f >= t && f < t + 6) ui('fl' + i, (p) => T.fxSparkle(p, 0.5), [-0.7, 0.6, -0.4, 0.75, -0.75, 0.3][i], [0.1, 0.3, 0.38, -0.1, -0.3, 0.36][i], 0.55, 1); break;
    case 'estatua': lab('es', [['ESTÁTUA', 100, RED]], 0, 0.55, 0.6, 786); break;
    case 'radio': ui('rd' + q(f * 0.5, 0), (p) => T.fxRadio(p, f), 0, 0.12, 0.92, pop(f, 811) * (1 + 0.02 * Math.sin(f * 0.8))); ui('nt' + q(f / 40, 1), (p) => T.fxNotes(p, f / 40), 0.62, 0.42, 0.34, 1); ui('nu' + q(f / 40, 1), (p) => T.fxNotes(p, f / 40 + 0.5), -0.62, 0.42, 0.34, 1); lab('hi', [['"UM REAAAL..."', 70, INK]], 0, -0.52, 0.7, 818, YEL); break;
    case 'primos': { const n = Math.round(clamp((f - 850) / 30) * 80) * 10; ui('pr' + n, (p) => T.fxLabel(p, [['+' + n, 130, RED], ['PRIMOS NOVOS', 72, INK]], CREAM, 580), 0, 0.47, 0.72, pop(f, 848) * (1 + wig(f, 881, 0.06))); break; }
    case 'fiado': lab('fd', [['LEVA FIADO!', 92, RED]], 0, 0.53, 0.78, 940); break;
    case 'espera': lab('ep', [['CADÊ O TROCO?', 76, INK]], 0, 0.53, 0.78, 979); break;
    case 'castelo': lab('k1', [['1 CASTELO', 92, RED]], 0, 0.5, 0.56, 1035); break;
    case 'aviao': lab('k2', [['1 AVIÃO', 96, RED]], 0, 0.5, 0.5, 1060); break;
    case 'zoo': break;
    case 'caderno': { const R = ['1 CASTELO', '1 AVIÃO', '1 ZOOLÓGICO', '1 PASTEL', 'TROCO: ???'], n = clamp((f - 1116) / 9, 0, R.length - 0.001), i = Math.floor(n), k = q(f > 1161 ? 1 : n - i, 1); ui('cd' + i + k, (p) => T.fxCaderno(p, R.slice(0, i + 1), k), 0, 0.02, 0.95, pop(f, 1110)); break; }
    case 'cidade': if (f >= 1244) lab('ol', [['TODO MUNDO', 82, INK], ['OLHANDO...', 88, RED]], 0, 0.44, 0.7, 1246); break;
    case 'escorrega': if (f >= 1309) big('ops', 'OPS!', 200, YEL, -0.42, 0.42, 0.6, 1309); break;
    case 'camera': big('nao', 'NÃÃÃO!', 150, RED, 0, 0.46, 0.84, 1342); break;
    case 'quica': if (f >= 1384) big('p1', 'PLIM!', 150, YEL, -0.3, 0.5, 0.5, 1384); if (f >= 1405) big('p2', 'PLIM!', 150, '#ffffff', 0.42, 0.4, 0.5, 1405); break;
    case 'rola': if (f >= 1474) lab('bu', [['CAIU NO', 84, INK], ['BUEIRO!', 110, RED]], 0, 0.45, 0.64, 1475); break;
  }
  return out;
};
