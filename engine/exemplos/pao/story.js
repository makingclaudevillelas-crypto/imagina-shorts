// "pao-de-amanha" — 51.57 s, 1547 frames. Catchphrase freeze from f1398.
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1547;
const BX = 120;
export const SHOTS = [
  { id: 'hook', a: 0, b: 120, light: 'golden' },
  { id: 'oven', a: 121, b: 300, light: 'golden' },
  { id: 'queue', a: 301, b: 560, light: 'golden' },
  { id: 'lurdes', a: 561, b: 685, light: 'storm' },
  { id: 'toninho', a: 686, b: 797, light: 'day' },
  { id: 'broken', a: 798, b: 900, light: 'dusk' },
  { id: 'eats', a: 901, b: 1075, light: 'dusk' },
  { id: 'never', a: 1076, b: 1195, light: 'night' },
  { id: 'study', a: 1196, b: 1268, light: 'night' },
  { id: 'morning', a: 1269, b: 1546, light: 'morning' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  golden: { ...base, az: 20, el: 16, sky: '#9a90c8', ground: '#6a4c40', hemi: 1.15, sun: '#ffb46c', sunI: 2.6, fog: '#f0b88c', fogNear: 60, fogFar: 600, skyTop: '#6f6eb0', skyHor: '#ffc27e', sat: 1.12, gain: '#fff2e2', vig: 0.24, shadowExt: 18 },
  day: { ...base, az: 140, el: 50, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.2, sun: '#fff1dc', sunI: 2.4, fog: '#cadcf0', fogNear: 60, fogFar: 700, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.2, shadowExt: 16 },
  storm: { ...base, az: 140, el: 50, sky: '#9aa4b4', ground: '#5a5a5a', hemi: 1.15, sun: '#d8dce6', sunI: 0.9, fog: '#8a94a4', fogNear: 40, fogFar: 400, skyTop: '#5a6274', skyHor: '#9aa4b4', sat: 0.95, vig: 0.3, shadowExt: 16 },
  dusk: { ...base, az: 200, el: 8, sky: '#7a6aa0', ground: '#3a2a30', hemi: 1.0, sun: '#ff8a5a', sunI: 1.6, fog: '#8a5a70', fogNear: 40, fogFar: 400, skyTop: '#3a3a78', skyHor: '#e08a6a', sat: 1.05, vig: 0.32, shadowExt: 16 },
  night: { ...base, az: 200, el: 40, sky: '#4a5a98', ground: '#1a1a30', hemi: 0.95, sun: '#ffcf8a', sunI: 1.2, fog: '#1d2448', fogNear: 40, fogFar: 400, skyTop: '#0c1030', skyHor: '#2a3470', sat: 1.0, vig: 0.36, shadowExt: 14 },
  morning: { ...base, az: 100, el: 22, sky: '#d0e0f4', ground: '#8a8262', hemi: 1.3, sun: '#ffe2b8', sunI: 2.5, fog: '#f4dcc8', fogNear: 60, fogFar: 700, skyTop: '#5a9ae0', skyHor: '#ffe0c0', sat: 1.12, vig: 0.2, shadowExt: 16 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

// world positions
const OVEN = [BX + 14, 1.25, -19.8], JUV = [BX + 15.2, 0, -18.0], BENCH = [BX + 9.8, 0, -20.5];
const LINE = [BX - 16, 2.45, -19], LUR = [BX - 15.2, 0, -17.6], TON = [BX - 4, 0, 4.6];
const CAMS = {
  hook: [{ f: 0, pos: [BX - 2.5, 2.0, 19], look: [BX, 3.4, -2], fov: 46 }, { f: 120, pos: [BX, 3.6, 13.0], look: [BX, 4.4, -2], fov: 46 }],
  oven: [{ f: 121, pos: [BX + 14.4, 1.8, -13.6], look: [BX + 14.6, 1.5, -18.8], fov: 42 }, { f: 290, pos: [BX + 14.6, 1.75, -14.6], look: [BX + 14.7, 1.5, -18.6], fov: 39 }, { f: 300, pos: [BX + 14.6, 1.75, -14.8], look: [BX + 14.7, 1.5, -18.6], fov: 38 }],
  queue: [{ f: 301, pos: [BX + 7, 2.2, 10], look: [BX + 4, 1.6, -1], fov: 44 }, { f: 430, pos: [BX + 6.2, 1.9, 6.5], look: [BX + 5, 1.6, -0.6], fov: 42 }, { f: 560, pos: [BX + 5.6, 1.8, 4.6], look: [BX + 5.4, 1.65, -0.6], fov: 40 }],
  lurdes: [{ f: 561, pos: [BX - 14.4, 1.9, -11.6], look: [BX - 15.6, 1.9, -18.6], fov: 44 }, { f: 685, pos: [BX - 14.8, 1.8, -12.6], look: [BX - 15.6, 1.8, -18.6], fov: 40 }],
  toninho: [{ f: 686, pos: [BX - 4.3, 1.5, 1.4], look: [BX - 4, 1.5, 4.6], fov: 40 }, { f: 797, pos: [BX - 4.15, 1.5, 2.1], look: [BX - 4, 1.55, 4.6], fov: 36 }],
  broken: [{ f: 798, pos: [BX + 14.6, 1.7, -14.4], look: [BX + 14.8, 1.5, -18.6], fov: 40, ease: 'easeOut' }, { f: 900, pos: [BX + 15.2, 1.9, -13.2], look: [BX + 14.9, 1.5, -18.6], fov: 44, roll: 3 }],
  eats: [{ f: 901, pos: [BX + 15.05, 1.95, -15.2], look: [BX + 15.2, 1.85, -18.0], fov: 40 }, { f: 1075, pos: [BX + 15.1, 1.95, -15.9], look: [BX + 15.2, 1.9, -18.0], fov: 37 }],
  never: [{ f: 1076, pos: [BX + 14.7, 1.85, -14.9], look: [BX + 15.1, 1.65, -18.0], fov: 42 }, { f: 1195, pos: [BX + 14.85, 1.85, -15.6], look: [BX + 15.15, 1.7, -18.0], fov: 38, roll: -3 }],
  study: [{ f: 1196, pos: [BX + 10.6, 1.95, -15.6], look: [BX + 10.2, 1.35, -20.4], fov: 42 }, { f: 1268, pos: [BX + 10.5, 1.9, -16.4], look: [BX + 10.2, 1.35, -20.4], fov: 39 }],
  morning: [{ f: 1269, pos: [BX + 15.6, 1.7, -14.2], look: [BX + 14.6, 1.5, -19.2], fov: 42 }, { f: 1397, pos: [BX + 16.3, 1.9, -12.6], look: [BX + 14.9, 1.5, -19.0], fov: 46 }],
};
const KICKS = [{ f: sec(27.4), a: 0.05 }, { f: sec(43.1), a: 0.02 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS });
  c.flash = (f >= 1269 && f < 1275) ? 0.5 * (1 - (f - 1269) / 6) : 0; c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => {
  const S = shotAt(f), c = camAt(f);
  switch (S.id) {
    case 'hook': return { focus: d3(c.pos, [BX, 4.6, -2]), cinf: 3, near: 0 };
    case 'queue': return { focus: d3(c.pos, [BX + 5, 1.6, -0.6]), cinf: 4, near: 0 };
    case 'lurdes': return { focus: d3(c.pos, [LUR[0], 1.8, LUR[2]]), cinf: 6, near: 0 };
    case 'toninho': return { focus: d3(c.pos, [TON[0], 1.4, TON[2]]), cinf: 9, near: 0 };
    case 'study': return { focus: d3(c.pos, [BX + 10.2, 1.6, -19.4]), cinf: 7, near: 0 };
    default: return { focus: d3(c.pos, [JUV[0], 1.7, JUV[2]]), cinf: 7, near: 0 };
  }
};
export const worldAt = (f) => { const S = shotAt(f);
  const off = ['broken', 'eats', 'never', 'study'].includes(S.id) && !(S.id === 'broken' && f < sec(27.3));
  return { ovenGlow: off ? 'off' : (S.id === 'morning' ? '#ffb04a' : '#ff8a2a') }; };

const Q = [['viz1', 3.6, 21], ['fila2', 4.8, 22], ['toninho', 6.0, 23], ['fila4', 7.2, 24], ['viz2', 8.4, 25], ['fila1', 9.6, 26]];
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const juv = (o) => out.push(C(T, f, 'juvenal', { seed: 7, ...o }, JUV));
  switch (S.id) {
    case 'hook': Q.slice(0, 3).forEach(([w, x, s]) => out.push(C(T, f, w, { seed: s, expr: 'smile' }, [BX + x, 0, -0.4]))); break;
    case 'oven': juv({ expr: f > sec(9.9) ? 'grin' : 'smile', R: f > sec(6.7) ? 'reach' : 'hang', L: 'hip', look: -0.5 }); break;
    case 'queue': Q.forEach(([w, x, s], i) => { const eat = f > sec(13.7) + i * 6; out.push(C(T, f, w, { seed: s, expr: eat ? (i % 2 ? 'grin' : 'smile_closed') : 'neutral', R: eat ? 'cheek' : 'hang', look: -0.6 }, [BX + x, 0, -0.5 + (i % 2) * 0.4])); }); break;
    case 'lurdes': { const grab = f > sec(20.8); out.push(C(T, f, 'lurdes', { seed: 9, expr: grab ? 'grin' : 'smug', L: grab ? 'lift' : 'hip', R: grab ? 'lift' : 'point', look: 0.3 }, LUR)); break; }
    case 'toninho': out.push(C(T, f, 'toninho', { seed: 23, expr: f > sec(24.8) ? 'laugh' : 'grin', R: 'up', L: 'hip' }, TON, { s: 0.82 })); break;
    case 'broken': juv({ expr: f > sec(27.3) ? 'shock' : 'smile', L: f > sec(27.3) ? 'cheek' : 'hang', R: f > sec(27.3) ? 'cheek' : 'hang', headTilt: q(wig(f, sec(29.1), 8, 24), 1) }); break;
    case 'eats': juv({ expr: f < sec(31.8) ? 'smile_closed' : f < sec(35.2) ? 'nervous' : 'shock', R: f < sec(31.8) ? 'cheek' : f > sec(35.2) ? 'cross' : 'hang', look: 0.1 }); break;
    case 'never': juv({ expr: 'nervous', L: 'temple', R: 'hang', swirl: q((f * 0.35) % 6.283, 1), look: 0.4 }); break;
    case 'study': out.push(C(T, f, 'juvenal', { seed: 7, expr: f % 50 < 6 ? 'sleep' : 'stern', L: 'reach', R: 'hang', look: -0.2 }, [BX + 10.6, 0, -19.6])); break;
    case 'morning': juv({ expr: f > sec(43.1) ? 'laugh' : 'grin', R: f > sec(43.1) ? 'thumb' : 'up', L: 'hip', look: -0.3 }); break;
  }
  return out;
};

export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const add = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, x, y, w, sc, ex) => { if (sc <= 0.01) return; const r = scr(c, x, y, 1.2, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  if (S.id === 'hook') ui('vila', (p) => T.fxLabel(p, [['VILA SERENA', 68, '#241726']], '#fff6d8', 540), 0, -0.62, 0.8, pop(f, 12));
  if (S.id === 'oven') {
    ui('clk', (p) => T.fxClock(p, 6, 0), -0.5, 0.6, 0.36, pop(f, sec(5.2)));
    ui('18h', (p) => T.fxLabel(p, [['18:00', 110, '#241726']], '#fff6d8', 400), 0.25, 0.62, 0.5, pop(f, sec(5.4)));
    if (f > sec(7.6)) ui('bread', (p) => T.fxBread(p, 'AMANHÃ'), 0, -0.35, 0.9, pop(f, sec(7.6)));
    if (f > sec(9.9)) for (let i = 0; i < 3; i++) { const k = q(((f - sec(9.9)) / 40 + i / 3) % 1, 2); ui('st' + i + k, (p) => T.fxSmoke(p, k), -0.15 + i * 0.15, -0.05, 0.4, 1, { alpha: 0.6 }); }
  }
  if (S.id === 'queue') {
    if (f < sec(13.7)) ui('fila', (p) => T.fxLabel(p, [['FILA!', 110, '#e0302c']], '#fff6d8', 420), 0, 0.6, 0.55, pop(f, sec(11.6)));
    Q.forEach(([w, x], i) => { const t0 = sec(14.6) + i * 8; add('th' + i, (p) => T.fxThought(p, (pp) => T.fxCal(pp, 'AMANHÃ', '?', ['#3f6fb0', '#3a8a4a', '#c8302c'][i % 3])), [BX + x + 0.2, 2.25, -0.5 + (i % 2) * 0.4], 0.85 * pop(f, t0)); });
  }
  if (S.id === 'lurdes') {
    const t = q((f % 20) / 20, 2);
    ui('rain' + t, (p) => T.fxRainCloud(p, t), 0.3, 0.55, 0.75, pop(f, sec(19.6)));
    if (f < sec(20.9)) ['#e0302c', '#3f6fb0', '#f2c23a'].forEach((col, i) => add('sh' + i, (p) => T.fxShirt(p, col), [LINE[0] - 1.6 + i * 1.6, LINE[1] - 1.05, LINE[2] + 0.05], 0.55, { yaw: 0, roll: q(0.05 * Math.sin(f * 0.2 + i), 2) }));
    else ['#e0302c', '#3f6fb0', '#f2c23a'].forEach((col, i) => add('sh' + i, (p) => T.fxShirt(p, col), [LUR[0] + 0.15 + i * 0.12, 0.65 + i * 0.1, LUR[2] + 0.35], 0.4));
    ui('chuva', (p) => T.fxLabel(p, [['VAI CHOVER', 80, '#3f6fb0']], '#fff6d8', 520), 0, -0.6, 0.75, pop(f, sec(19.9)));
  }
  if (S.id === 'toninho') { ui('prova', (p) => T.fxPaper(p, '10'), 0.42, -0.25, 0.62, pop(f, sec(25.0)) * (1 + wig(f, sec(25.0), 0.08)));
    ui('surp', (p) => T.fxLabel(p, [['PROVA SURPRESA', 54, '#241726']], '#fff6d8', 560), 0, 0.62, 0.85, pop(f, sec(23.4))); }
  if (S.id === 'broken') { if (f > sec(27.3)) for (let i = 0; i < 4; i++) { const k = q(((f - sec(27.3)) / 45 + i / 4) % 1, 2); add('sm' + i + k, (p) => T.fxSmoke(p, k), [OVEN[0] - 0.4 + i * 0.25, OVEN[1] + 0.3, OVEN[2] + 0.4], 0.8); }
    ui('qb', (p) => T.fxLabel(p, [['QUEBROU!', 110, '#e0302c']], '#fff6d8', 520), 0, 0.62, 0.75, pop(f, sec(27.6))); }
  if (S.id === 'eats') {
    if (f < sec(31.8)) add('lastbread', (p) => T.fxBread(p, ''), [JUV[0] + 0.25, 1.35, JUV[2] + 0.35], 0.32);
    ui('thw', (p) => T.fxThought(p, (pp) => { T.romanFront(pp, 'juvenal', { seed: 7, expr: 'grin', R: 'up', L: 'hip' }); pp.g.save(); pp.g.translate(150, -60); pp.g.scale(0.6, 0.6); T.fxWrench(pp); pp.g.restore(); }), 0.25, 0.52, 0.8, pop(f, sec(32.6)));
    ui('ele', (p) => T.fxLabel(p, [['ELE MESMO!', 100, '#e0302c']], '#fff6d8', 540), 0, -0.6, 0.8, pop(f, sec(35.25)));
  }
  if (S.id === 'never') ui('books', (p) => T.fxBooks(p), -0.4, -0.35, 0.7, pop(f, sec(37.8)));
  if (S.id === 'study') { const h = 22 + Math.floor((f - 1196) / 12); ui('clk' + h, (p) => T.fxClock(p, h % 12, ((f - 1196) * 37) % 60), 0.5, 0.6, 0.36, pop(f, 1198));
    add('bk', (p) => T.fxBooks(p), [BX + 9.6, 1.05, -20.9], 0.42); }
  if (S.id === 'morning') {
    ui('sol', (p) => T.fxSun(p, 0), -0.5, 0.62, 0.34, pop(f, 1272));
    if (f > sec(43.1)) ui('ok', (p) => T.fxCheck(p), 0.45, 0.6, 0.42, pop(f, sec(43.1)));
    if (f > sec(44.8)) ui('bread2', (p) => T.fxBread(p, 'AVISEI!'), 0, -0.45, 0.8, pop(f, sec(44.8)));
  }
  return out;
};
