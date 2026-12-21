// "serie-centavo-1" — A cidade do centavo, parte 1. 50.6 s, 1518 frames. End card ("PARTE 2 / NO PERFIL") freeze from f1476.
import { M, clamp, lerp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1518;
// per-part values
const PARTE = 'PARTE 1', DIVIDA = 'ZERO', DIV_AT = 559;
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const SA = [-60, 0, 320], PH = a3(SA, [55, 0, 0]), VO = a3(SA, [100, 0, 0]), LOT = [18, 0, -5];
export const SHOTS = [
  { id: 'hook', a: 0, b: 43, light: 'dia' }, { id: 'vale', a: 44, b: 95, light: 'dia' },
  { id: 'carro', a: 96, b: 165, light: 'dia' }, { id: 'casa', a: 166, b: 239, light: 'dia' },
  { id: 'carteira', a: 240, b: 316, light: 'dia' }, { id: 'pinca', a: 317, b: 351, light: 'dia' },
  { id: 'transito', a: 352, b: 417, light: 'dia' }, { id: 'gari', a: 418, b: 497, light: 'dia' }, { id: 'chao', a: 498, b: 558, light: 'dia' },
  { id: 'caio', a: 559, b: 624, light: 'tarde' }, { id: 'gaveta', a: 625, b: 698, light: 'quarto' }, { id: 'brilho', a: 699, b: 755, light: 'quarto' }, { id: 'pesada', a: 756, b: 810, light: 'quarto' },
  { id: 'real', a: 811, b: 867, light: 'ouro' }, { id: 'cem', a: 868, b: 908, light: 'ouro' },
  { id: 'cidade', a: 909, b: 983, light: 'dia' }, { id: 'duas', a: 984, b: 1020, light: 'dia' },
  { id: 'corre', a: 1021, b: 1105, light: 'dia' }, { id: 'fila', a: 1106, b: 1160, light: 'dia' }, { id: 'amigos', a: 1161, b: 1216, light: 'dia' },
  { id: 'blindado', a: 1217, b: 1312, light: 'dia' }, { id: 'detalhe', a: 1313, b: 1390, light: 'tarde' },
  { id: 'caixa', a: 1391, b: 1429, light: 'dia' }, { id: 'troco', a: 1430, b: 1517, light: 'dia' },
];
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
  hook: K(SA, [[0, [22.0, 1.6, 7.0], [18.3, 1.85, -4.0], 46], [43, [19.8, 1.35, 5.6], [18.1, 1.8, -4.0], 45, { ease: 'easeOut' }]]),
  vale: K(SA, [[44, [0.7, 1.35, 4.6], [0.0, 1.42, 1.0], 45], [95, [0.2, 1.3, 3.7], [0.0, 1.42, 1.0], 44]]),
  carro: K(SA, [[96, [15.4, 1.5, 5.0], [17.2, 1.4, -3.0], 46], [165, [16.4, 1.4, 3.8], [17.2, 1.35, -3.0], 45]]),
  casa: K(PH, [[166, [1.1, 3.6, 10.5], [0, 2.3, -3], 46], [239, [-0.05, 2.7, 8.6], [0, 2.1, -3], 46]]),
  carteira: K(SA, [[240, [-1.4, 1.5, 6.6], [0, 1.4, 1.2], 45], [316, [-0.2, 1.5, 5.8], [0, 1.4, 1.2], 45]]),
  pinca: K(SA, [[317, [0.6, 1.35, 4.4], [0.0, 1.42, 1.2], 45], [351, [0.2, 1.3, 3.8], [0.0, 1.42, 1.2], 44]]),
  transito: K(SA, [[352, [2.2, 0.75, 10.9], [-1.6, 1.3, 7.6], 52], [417, [2.8, 1.0, 11.6], [-1.6, 1.4, 7.6], 50]]),
  gari: K(SA, [[418, [-1.2, 1.2, 6.4], [0, 1.4, 0.6], 46], [497, [0.5, 1.2, 5.0], [0, 1.35, 0.6], 45]]),
  chao: K(SA, [[498, [1.8, 3.4, 4.6], [0, 0.8, 1.2], 46], [558, [0.7, 2.7, 4.9], [0, 0.95, 1.2], 45]]),
  caio: K(SA, [[559, [-2.0, 1.3, 6.6], [0.2, 1.4, 1.6], 45], [624, [-0.3, 1.3, 5.2], [0.2, 1.35, 1.6], 45]]),
  gaveta: K(VO, [[625, [1.6, 1.8, 4.6], [0.1, 1.5, -2.4], 46], [698, [0.5, 1.7, 3.9], [0.2, 1.5, -2.4], 45]]),
  brilho: K(VO, [[699, [0.5, 1.95, 1.9], [0, 1.6, -2.4], 45], [755, [0.1, 1.8, 1.0], [0, 1.6, -2.4], 44]]),
  pesada: K(VO, [[756, [-1.0, 1.3, 3.4], [0, 1.5, -1.0], 45], [810, [-0.2, 1.3, 2.9], [0, 1.5, -1.0], 45]]),
  real: K(SA, [[811, [0.6, 20.6, 5.4], [0, 20, 0], 44], [867, [0.1, 20.2, 4.5], [0, 20, 0], 42]]),
  cem: K(SA, [[868, [0, 20.2, 5.4], [0, 20.2, 0], 45], [908, [0, 20.2, 5.0], [0, 20.2, 0], 45]]),
  cidade: K(SA, [[909, [5, 8.5, 14.5], [-2, 5.0, -12], 58], [983, [-1.5, 10.5, 14.6], [-3, 5.4, -12], 58]]),
  duas: K(SA, [[984, [-2.6, 10, 13.4], [-3, 6.0, -12], 58], [1020, [-3, 9.6, 11.5], [-3, 6.2, -12], 58]]),
  corre: K(SA, [[1021, [0.7, 1.1, 8.6], [0.2, 1.5, -4], 48], [1105, [0.35, 1.25, 9.8], [0.2, 1.5, 4.0], 46]]),
  fila: K(SA, [[1106, [4.6, 2.3, 8.2], [1.4, 1.5, -1.0], 48], [1160, [3.6, 2.3, 7.8], [1.3, 1.5, -1.4], 48]]),
  amigos: K(SA, [[1161, [-0.6, 1.5, 5.4], [0, 1.7, 1.0], 46], [1216, [0.3, 1.5, 4.8], [0, 1.65, 1.0], 45]]),
  blindado: K(SA, [[1217, [6.8, 1.3, 15.6], [1.6, 1.7, 7.6], 48], [1312, [6.2, 1.6, 16.2], [2.2, 1.75, 7.6], 47]]),
  detalhe: K(SA, [[1313, [0.3, 1.4, 5.0], [0, 1.45, 1.2], 45], [1390, [0.0, 1.4, 4.0], [0, 1.4, 1.2], 43, { roll: 3 }]]),
  caixa: K(SA, [[1391, [7.4, 1.75, 0.6], [8.5, 1.7, -6.4], 44], [1429, [7.9, 1.75, -0.4], [8.5, 1.75, -6.4], 43]]),
  troco: K(SA, [[1430, [0.8, 1.7, 8.4], [0, 1.75, 1.0], 46], [1475, [0, 1.7, 7.2], [0, 1.7, 1.0], 46], [1517, [0, 1.7, 7.2], [0, 1.7, 1.0], 46]]),
};
const KICKS = [{ f: 0, a: 0.035 }, { f: 140, a: 0.03 }, { f: 762, a: 0.02 }, { f: 811, a: 0.035 }, { f: 960, a: 0.03 }, { f: 984, a: 0.035 }, { f: 1262, a: 0.03 }, { f: 1432, a: 0.03 }];
const FL = [559, 811, 909];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; for (const t of FL) if (f >= t && f < t + 6) c.flash = 0.75 * (1 - (f - t) / 6); c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const WIDE = ['hook', 'casa', 'transito', 'cidade', 'duas', 'corre', 'fila', 'blindado', 'real', 'cem', 'brilho'];
export const dofAt = (f) => { const S = shotAt(f), c = camAt(f); if (WIDE.includes(S.id)) return { focus: 8, cinf: 0, near: 0 }; return { focus: d3(c.pos, c.look) + 0.4, cinf: 6, near: 0 }; };

const runZ = (f) => lerp(-5, 5.6, clamp((f - 1021) / 84));
const armX = (f) => lerp(-13, 0.4, M.easeOut((f - 1217) / 45));
export const worldAt = (f) => {
  const S = shotAt(f), W = { centavo: 1, cam: camAt(f).pos, traffic: ['transito', 'cidade', 'duas'].includes(S.id), drawer: 0, glow: 0, cents: [] };
  const sp = (s = 1) => f * 0.11 * s;
  switch (S.id) {
    case 'hook': W.cents = [{ pos: a3(SA, [18.35, 2.5 + 0.06 * Math.sin(f * 0.15), -3.6]), s: 0.56, ry: Math.sin(f * 0.13) * 0.9 }]; break;
    case 'casa': W.cents = [0, 1].map((i) => ({ pos: a3(PH, [-0.45 + i * 0.85, 1.95 + 0.06 * Math.sin(f * 0.15 + i), 2.2]), s: 0.36 * pop(f, 170 + i * 5), ry: Math.sin(f * 0.1 + i) * 0.7 })); break;
    case 'transito': W.cents = [{ pos: a3(SA, [0.45, 0.36, 9.7]), s: 0.3, ry: 0.5 + Math.sin(f * 0.08) * 0.5, rz: 0.1 }]; break;
    case 'chao': { const k = clamp((f - 520) / 14); if (f < 536) W.cents = [{ pos: a3(SA, [0.55, 0.14 + k * 0.7, 2.1]), s: 0.2, rx: -1.3 + k * 1.3, ry: k * 6 }]; break; }
    case 'gaveta': W.drawer = M.back((f - 655) / 14); W.glow = f > 658; break;
    case 'brilho': W.drawer = 1; W.glow = 1; W.real = { pos: a3(VO, [0, lerp(0.95, 1.62, M.smooth((f - 699) / 40)), -2.75]), s: 0.4, ry: sp(0.9), rx: 0.1 }; break;
    case 'pesada': W.drawer = 1; break;
    case 'real': W.real = { pos: a3(SA, [0, 19.82, 0]), s: 0.86 * pop(f, 805, 1e9, 10), ry: (1 - M.easeOut((f - 811) / 34)) * 12 + 0.25 * Math.sin(f * 0.09) }; break;
    case 'cem': W.real = { pos: a3(SA, [0, 20.4, -0.2]), s: 0.6, ry: 0.4 * Math.sin(f * 0.12) }; W.cents = [0, 1, 2, 3, 4, 5].map((i) => ({ pos: a3(SA, [-0.74 + (i % 3) * 0.74, 19.36 - Math.floor(i / 3) * 0.62 + 4 * (1 - M.easeOut((f - 868 - i * 2) / 9)), 0]), s: 0.27, ry: 0.5 * Math.sin(f * 0.14 + i) })); break;
    case 'cidade': W.real = { pos: a3(SA, [-2.6, 11.4, -8]), s: 2.1 * pop(f, 912), ry: 0.5 * Math.sin(f * 0.07) }; break;
    case 'duas': W.real = { pos: a3(SA, [-3, 11.4, -8]), s: 2.1, ry: f * 0.25 }; break;
    case 'blindado': W.armored = { x: armX(f), z: 7.6, ry: 0, mv: f < 1264 ? 1 : 0.3 }; break;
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
  switch (S.id) {
    case 'hook': who('vendCarro', P(17.45, -0.9), { expr: 'grin', L: 'hip', R: 'point' }, 0.86); break;
    case 'vale': who('madame', P(0.35, 1.0), { expr: 'grin', L: 'up', R: 'hip', prop: [{ k: 'pinca', side: -1 }], look: -0.6 }); break;
    case 'carro': { const sold = f > 138; who('fila1', P(16.45, -2.0), { expr: sold ? 'grin' : 'smile', R: sold ? 'up' : 'thumb', L: sold ? 'up' : 'hang', prop: [{ k: sold ? 'pincaV' : 'pinca', side: 1 }], look: 0.6 }); who('vendCarro', P(17.75, -2.4), { expr: 'grin', L: sold ? 'thumb' : 'reach', R: 'hip', look: -0.5 }); break; }
    case 'casa': who('viz2', hopP(a3(PH, [-1.0, 0.03, 2.35]), 0, 0.12), { expr: 'grin', L: 'up', R: 'up' }, 0.85); who('fila4', hopP(a3(PH, [0.95, 0.03, 2.35]), 1.5, 0.12), { expr: 'laugh', L: 'up', R: 'up' }, 0.85); break;
    case 'carteira': who('fila2', P(-0.72, 1.2), { expr: 'neutral', R: 'cross', L: 'hip', look: 0.4, headTilt: q(8 * Math.sin(f * 0.35), 1) }, 0.88); who('viz1', P(0.78, 1.0), { expr: 'pained', L: 'thumb', R: 'hip', prop: [{ k: 'wallet', side: -1 }], look: -0.5 }, 0.88); break;
    case 'pinca': who('fila2', P(0.35, 1.2), { expr: 'smug', L: 'up', R: 'hip', prop: [{ k: 'pinca', side: -1 }] }); break;
    case 'transito': who('guarda', P(-0.75, 9.0), { expr: 'shock', L: 'up', R: 'point' }, 0.82); who('fila3', P(-3.6, 9.4), { expr: 'pained', L: 'cheek', R: 'up' }, 0.8); break;
    case 'gari': who('gari', P(0.1, 0.9), { expr: 'grin', L: 'hip', R: 'thumb', chain: 1, prop: [{ k: 'broom', side: 1 }] }, 0.95); break;
    case 'chao': who('gari', P(-0.2, 1.0), { expr: f > 534 ? 'grin' : 'squint', L: f > 534 ? 'up' : 'hip', R: 'thumb', chain: 1, headTilt: f > 534 ? 0 : 10, prop: [{ k: 'broom', side: 1 }, ...(f > 534 ? [{ k: 'pinca', side: -1 }] : [])] }, 0.95); break;
    case 'caio': caio(P(0.2, 1.6), { expr: f > 592 ? 'pained' : 'nervous', L: 'hang', R: f > 592 ? 'temple' : 'hang', headTilt: 6, prop: f > 592 ? [] : [{ k: 'pincaV', side: 1 }] }); break;
    case 'gaveta': caio(a3(VO, [-0.75, 0.03, -1.55]), { expr: f > 668 ? 'shock' : 'neutral', R: 'point', L: f > 668 ? 'cheek' : 'hip', look: 0.6 }); vo(a3(VO, [1.3, 0.03, -1.8]), { expr: 'smile', L: 'belly', R: 'belly', look: -0.4 }, 0.82); break;
    case 'brilho': break;
    case 'pesada': { const sh = f > 762 ? Math.sin(f * 1.4) * 0.012 : 0; caio(a3(VO, [sh, 0.03, -1.0]), { expr: f > 785 ? 'grin' : 'pained', L: 'lift', R: 'lift', prop: [{ k: 'coinHead' }] }, 0.86, { tint: '#fff2c0' }); break; }
    case 'corre': { const z = runZ(f), st = (f * 0.06) % 1; caio(a3(SA, [0.2 + 0.12 * Math.sin(f * 0.2), 0.02 + Math.abs(Math.sin(f * 0.19)) * 0.12, z]), { expr: f > 1080 ? 'laugh' : 'grin', L: 'lift', R: 'lift', step: q(st, 2), tilt: q(5 * Math.sin(f * 0.19), 0), prop: [{ k: 'coinHead' }] }, 0.95);
      who('madame', P(-1.55, -0.6), { expr: 'shock', L: 'cheek', R: 'point', look: 0.5 }, 0.85); who('fila3', P(2.0, -2.4), { expr: 'shock', L: 'up', R: 'cheek', look: -0.5 }, 0.85); break; }
    case 'fila': { const Q = ['fila1', 'madame', 'fila3', 'viz2', 'gari', 'fila2', 'viz1', 'fila4', 'menino', 'vendCarro']; caio(P(1.9, 3.0), { expr: 'nervous', L: 'thumb', R: 'hip', prop: [{ k: 'coin', side: -1 }], look: -0.3 }, 0.85);
      Q.forEach((w, i) => { const s = pop(f, 1108 + i * 3); if (s > 0) who(w, hopP(P(1.25 - i * 0.28 + 0.42 * (i % 2), 1.6 - i * 1.45), i, 0.1), { expr: i % 3 ? 'grin' : 'smile', R: i % 2 ? 'wave' : 'reach', L: 'hang', wv: q(f * 0.3 + i, 1), chain: w === 'gari' ? 1 : 0 }, 0.85 * s); }); break; }
    case 'amigos': caio(P(0, 1.0), { expr: 'dazed', L: 'thumb', R: 'hang', prop: [{ k: 'coin', side: -1 }] }, 0.86); who('fila4', hopP(P(-0.95, 0.3), 0), { expr: 'laugh', R: 'reach', L: 'up', look: 0.4 }, 0.86); who('viz2', hopP(P(1.0, 0.4), 1), { expr: 'grin', L: 'reach', R: 'up', look: -0.4 }, 0.86); who('gari', hopP(P(0.62, -0.9), 2), { expr: 'grin', L: 'up', R: 'up', chain: 1 }, 0.9); who('fila1', hopP(P(-0.55, -0.9), 3), { expr: 'grin', L: 'up', R: 'wave' }, 0.95); break;
    case 'blindado': if (f > 1256) { who('guarda', P(2.7, 10.9), { expr: 'stubborn', L: 'cross', R: 'cross' }, 0.92 * pop(f, 1256)); } caio(P(4.0, 11.4), { expr: f > 1250 ? 'grin' : 'shock', L: 'thumb', R: 'hang', prop: [{ k: 'coin', side: -1 }], look: -0.3 }, 0.86); break;
    case 'detalhe': caio(P(0, 1.2), { expr: f > 1350 ? 'shock' : 'nervous', L: 'thumb', R: f > 1350 ? 'cheek' : 'temple', prop: [{ k: 'coin', side: -1 }], swirl: 0 }); break;
    case 'caixa': who('pasteleiro', a3(SA, [8.75, 0.72, -6.7]), { expr: 'shock', L: 'up', R: 'up' }, 0.98); break;
    case 'troco': { const F = Math.min(f, 1476); caio(P(0, 2.0), { expr: 'nervous', L: 'lift', R: 'lift', prop: [{ k: 'coinHead' }] }, 0.86);
      [['gari', -1.0, 0.6], ['madame', 1.05, 0.6], ['pasteleiro', -1.55, -1.0], ['guarda', 1.6, -1.0], ['fila2', -0.55, -1.8], ['fila3', 0.6, -1.8]].forEach(([w, x, z], i) => who(w, P(x, z), { expr: i % 2 ? 'pained' : 'nervous', L: 'reach', R: 'reach', headTilt: q(7 * Math.sin(F * 0.3 + i), 1), chain: w === 'gari' ? 1 : 0 }, 0.88)); break; }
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
  ui('hud' + (f >= DIV_AT), (p) => T.fxCentHud(p, PARTE, f >= DIV_AT ? DIVIDA : null), 0, 0.735, 0.82, f >= DIV_AT ? 1 + wig(f, DIV_AT, 0.05) : 1, { order: 12 }, 1.0);
  switch (S.id) {
    case 'hook': ui('regra', (p) => T.fxLabel(p, [['1 CENTAVO', 104, RED], ['= 1 CARRO', 104, INK]], CREAM, 580), 0, 0.485, 0.74, 1 + 0.12 * Math.max(0, 1 - f / 7) + 0.015 * Math.sin(f * 0.25)); break;
    case 'vale': lab('vm', [['VALE MUITO!', 84, RED]], 0, 0.565, 0.66, 58); spark('s1', -0.42, 0.2, 0.5); break;
    case 'carro': lab('c1', [['CARRO: 1¢', 104, RED]], 0, 0.46, 0.78, 100); if (f > 138) ui('vd', (p) => T.fxStamp(p, 'VENDIDO!', 98), 0.05, -0.5, 0.75, pop(f, 139, 1e9, 5)); break;
    case 'casa': lab('c2', [['CASA COM PISCINA', 58, INK], ['2¢', 170, RED]], 0, 0.42, 0.72, 172); break;
    case 'carteira': ui('wl', (p) => T.fxWallet(p), 0, 0.42, 0.46, pop(f, 246)); if (f > 282) ui('wx', (p) => T.fxX(p), 0, 0.42, 0.5, pop(f, 283, 1e9, 5), { order: 11 }, 1.1); break;
    case 'pinca': lab('pn', [['AQUI É PINÇA!', 78, RED]], 0, 0.565, 0.68, 322); spark('s2', -0.42, 0.2, 0.5); break;
    case 'transito': lab('tr', [['PARA TUDO!', 92, RED], ['1¢ NO CHÃO', 78, INK]], 0, 0.46, 0.78, 357); for (const [i, x, y] of [[0, -0.6, 0.24], [1, 0.55, 0.2]]) if ((Math.floor(f / 8) + i) % 2) ui('bi' + i, (p) => T.fxBig(p, 'BIIII!', 150, YEL), x, y, 0.36, 1); break;
    case 'gari': lab('ga', [['O MAIS RICO', 86, RED], ['DA CIDADE', 86, INK]], 0, 0.47, 0.78, 432); spark('s3', 0, 0.02, 0.6); break;
    case 'chao': if (f > 536) lab('mc', [['+1¢', 150, GREEN]], 0.5, 0.42, 0.42, 537); break;
    case 'caio': lab('cn', [['CAIO ACHOU:', 74, INK], ['NADA', 130, RED]], 0, 0.45, 0.66, 572); break;
    case 'gaveta': lab('gv', [['GAVETA DA AVÓ', 70, INK]], 0, 0.49, 0.68, 655); if (f > 660) at('ry' + q(f * 0.02, 1), (p) => T.fxRays(p, q(f * 0.02, 1)), a3(VO, [0, 0.0, -2.1]), 0.85, { order: 1, alpha: 0.8 }); break;
    case 'brilho': at('ry' + q(f * 0.03, 1), (p) => T.fxRays(p, q(f * 0.03, 1)), a3(VO, [0, 0.42, -3.35]), 1.15, { order: 1 }); lab('dr', [['DOURADA...', 96, '#e8a010']], 0, 0.47, 0.7, 722, INK); spark('s4', 0, 0.02, 0.8); break;
    case 'pesada': lab('gp', [[f > 782 ? 'E PESADA!' : 'GROSSA...', 100, '#ffd24a']], 0, 0.5, 0.68, f > 782 ? 783 : 758, INK); break;
    case 'real': ui('ryb' + q(f * 0.03, 1), (p) => T.fxRays(p, q(f * 0.03, 1), '#fff6c8'), 0, -0.1, 2.2, 1, { order: 1 }, 9); lab('ur', [['1 REAL!', 150, RED]], 0, 0.5, 0.74, 829); break;
    case 'cem': { const n = Math.round(clamp((f - 868) / 26) * 100); ui('cc' + n, (p) => T.fxLabel(p, [['= ' + n + ' CENTAVOS', 78, INK]], CREAM, 580), 0, 0.52, 0.86, 1 + wig(f, 894, 0.06)); break; }
    case 'cidade': lab('ci', [['CIDADE INTEIRA', 66, INK], ['50¢', 160, RED]], 0, -0.52, 0.6, 950); break;
    case 'duas': ui('x2', (p) => T.fxLabel(p, [['COMPRA 2 VEZES!', 66, RED]], YEL, 580), 0, -0.52, 0.84, pop(f, 984) * (1 + wig(f, 988, 0.07))); break;
    case 'corre': if (f > 1040) ui('gr', (p) => T.fxLabel(p, [['TÔ RICOOO!', 100, RED]], '#ffffff', 580), 0, 0.5, 0.8, pop(f, 1041) * (1 + 0.04 * Math.sin(f * 0.9))); break;
    case 'fila': lab('f1', [['10 MINUTOS', 74, INK], ['DEPOIS', 74, RED]], 0, 0.47, 0.68, 1110); break;
    case 'amigos': ['AMIGO!', 'IRMÃO!', 'PRIMO!'].forEach((s, i) => ui('am' + i, (p) => T.fxSpeech(p, s, 104), [-0.5, 0.52, 0.02][i], [0.36, 0.33, 0.52][i], 0.38, pop(f, 1165 + i * 13))); break;
    case 'blindado': lab('b1', [['20 MINUTOS', 74, INK], ['DEPOIS', 74, RED]], 0, 0.47, 0.68, 1219); break;
    case 'detalhe': for (const [i, x, y] of [[0, -0.55, 0.42], [1, 0.52, 0.48], [2, 0.02, 0.58]]) ui('qq' + i, (p) => T.fxBig(p, '?', 420, i % 2 ? YEL : RED), x, y + 0.015 * Math.sin(f * 0.2 + i), 0.3, pop(f, 1330 + i * 9)); break;
    case 'caixa': lab('cx', [['TROCO: 0¢', 104, RED]], 0, 0.5, 0.76, 1396); break;
    case 'troco': ui('tn', (p) => T.fxLabel(p, [['TROCO PRA 1 REAL?', 62, INK], ['NINGUÉM TEM!', 82, RED]], CREAM, 585), 0, 0.49, 0.9, pop(f, 1431) * (1 + wig(f, 1434, 0.05))); break;
  }
  return out;
};
