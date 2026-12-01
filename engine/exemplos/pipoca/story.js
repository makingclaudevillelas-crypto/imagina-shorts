// "pipoca-e-refri" — 46.92 s, 1407 frames. Catchphrase freeze from f1276 (finish.py).
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1407;
export const SHOTS = [
  { id: 'hook', a: 0, b: 98, light: 'lobby' },       // combo R$ 11
  { id: 'diff', a: 99, b: 198, light: 'lobby' },     // pipoca = +10
  { id: 'ask', a: 199, b: 278, light: 'lobby' },     // quanto custa? timer
  { id: 'queue', a: 279, b: 460, light: 'lobby' },   // "um real!" bubbles
  { id: 'test', a: 461, b: 713, light: 'lobby' },    // calculator 1 + 11 = 12
  { id: 'torto', a: 714, b: 788, light: 'lobby' },   // Dona Cida side-eye
  { id: 'right', a: 789, b: 1078, light: 'lobby' },  // 0,50 + 10,50 = 11 ✓
  { id: 'brain', a: 1079, b: 1406, light: 'lobby' }, // quick answer costs R$1
];
export const shotAt = shotFinder(SHOTS);
export const LIGHTS = {
  lobby: { az: 120, el: 62, sky: '#fff0e0', ground: '#6a3a40', hemi: 1.55, sun: '#fff1dc', sunI: 1.6, fog: '#3a2030', fogNear: 30, fogFar: 140,
    skyTop: '#2a1a30', skyHor: '#4a2a3a', sat: 1.12, vig: 0.28, shadowExt: 9, waterDeep: '#000', waterShal: '#000', glint: '#000' },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

const CIDA = [0.32, 0.3, -3.45], FACE = [0.32, 1.9, -3.45], COMBO = [-0.2, 1.45, -2.55], POP = [-0.42, 1.5, -2.55], SODA = [0.0, 1.45, -2.55];
const CAMS = {
  hook: [{ f: 0, pos: [-1.9, 1.75, 1.6], look: [-0.15, 1.6, -2.9], fov: 40 }, { f: 98, pos: [-0.35, 1.8, 0.1], look: [-0.05, 1.65, -2.9], fov: 38 }],
  diff: [{ f: 99, pos: [-0.75, 1.62, -0.95], look: [-0.38, 1.5, -2.55], fov: 36 }, { f: 150, pos: [-0.6, 1.62, -0.95], look: [-0.25, 1.5, -2.55], fov: 36 }, { f: 198, pos: [-0.45, 1.65, -0.75], look: [-0.15, 1.52, -2.55], fov: 40 }],
  ask: [{ f: 199, pos: [0.05, 1.9, -1.2], look: [0.32, 1.8, -3.45], fov: 40 }, { f: 278, pos: [0.12, 1.9, -1.55], look: [0.32, 1.82, -3.45], fov: 37 }],
  queue: [{ f: 279, pos: [0.3, 2.0, 8.4], look: [0, 1.6, 2.4], fov: 40 }, { f: 360, pos: [0.0, 2.1, 7.6], look: [0, 1.7, 2.4], fov: 42 }, { f: 460, pos: [-0.6, 2.5, 10.0], look: [0, 1.6, 1.2], fov: 46 }],
  test: [{ f: 461, pos: [-0.1, 1.85, 0.2], look: [0.15, 1.75, -3.3], fov: 42 }, { f: 713, pos: [0.05, 1.85, -0.3], look: [0.2, 1.75, -3.3], fov: 39 }],
  torto: [{ f: 714, pos: [0.15, 1.92, -1.2], look: [0.32, 1.88, -3.45], fov: 36, ease: 'easeOut' }, { f: 732, pos: [0.22, 1.92, -1.85], look: [0.32, 1.9, -3.45], fov: 32, roll: -4, ease: 'easeOut' }, { f: 788, pos: [0.24, 1.92, -1.95], look: [0.32, 1.9, -3.45], fov: 31, roll: -5 }],
  right: [{ f: 789, pos: [-0.35, 1.8, 0.0], look: [-0.05, 1.7, -2.9], fov: 42 }, { f: 1078, pos: [-0.2, 1.8, -0.4], look: [-0.05, 1.7, -2.9], fov: 39 }],
  brain: [{ f: 1079, pos: [-1.2, 1.75, 5.4], look: [0.3, 1.55, 2.4], fov: 36 }, { f: 1190, pos: [-0.9, 1.85, 5.2], look: [0.3, 1.55, 1.6], fov: 40 }, { f: 1275, pos: [-0.5, 2.3, 7.0], look: [0.2, 1.5, -1.6], fov: 44 }],
};
const KICKS = [{ f: sec(21.5), a: 0.03 }, { f: sec(22.4), a: 0.03 }, { f: sec(34.4), a: 0.02 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = (f >= 279 && f < 283) ? 0.25 * (1 - (f - 279) / 4) : 0; c.shadowAt = [0.5, 1, -2.4]; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => {
  const S = shotAt(f), c = camAt(f);
  switch (S.id) {
    case 'hook': return { focus: d3(c.pos, COMBO), cinf: lerp(3, 7, ramp(f, 0, 98)), near: 0 };
    case 'diff': return { focus: d3(c.pos, POP), cinf: 9, near: 0 };
    case 'ask': case 'torto': return { focus: d3(c.pos, FACE), cinf: 10, near: 0 };
    case 'queue': return { focus: d3(c.pos, [0, 1.6, 2.6]), cinf: 3, near: 0 };
    case 'test': case 'right': return { focus: d3(c.pos, [0.1, 1.75, -3.0]), cinf: 5, near: 0 };
    case 'brain': return { focus: d3(c.pos, [0.3, 1.6, 2.4]), cinf: 4, near: 0 };
  }
  return { focus: 6, cinf: 0 };
};
export const worldAt = (f) => ({});

// ---------- actors ----------
const QUEUE = [['fila1', -2.6, 11], ['fila2', -1.2, 12], ['fila3', 0.3, 13], ['fila4', 1.8, 14], ['viz1', 3.2, 15]];
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  // Dona Cida behind the counter (always there)
  let ce = { seed: 5, expr: 'smile', look: 0 };
  if (S.id === 'ask') ce = { ...ce, expr: 'smug', L: 'hip', R: 'point', look: -0.3, headTilt: q(wig(f, 205, 6, 20), 1) };
  if (S.id === 'test') ce = { ...ce, expr: f > sec(22.3) ? 'shock' : 'neutral', R: f > sec(16.2) ? 'point' : 'hang', look: 0.5 };
  if (S.id === 'torto') ce = { ...ce, expr: 'stubborn', L: 'hip', R: 'hip', look: -0.7, headTilt: -6 };
  if (S.id === 'right') ce = { ...ce, expr: f > sec(34.3) ? 'grin' : 'smile', R: f > sec(34.3) ? 'thumb' : 'point', look: 0.5 };
  if (S.id === 'brain') ce = { ...ce, expr: f > sec(40.9) ? 'grin' : 'smile', R: f > sec(40.9) && f < sec(42.4) ? 'up' : 'hang', look: -0.4 };
  out.push(C(T, f, 'cida', ce, CIDA));
  // the queue in front of the counter
  if (S.id === 'queue' || S.id === 'brain' || S.id === 'hook') {
    QUEUE.forEach(([who, x, seed], i) => {
      let o = { seed, expr: 'neutral', look: 0 };
      if (S.id === 'queue') { const t0 = 285 + i * 7; o = f > t0 ? { seed, expr: 'grin', R: 'up', L: i % 2 ? 'hip' : 'hang', headTilt: q(wig(f, t0, 8, 16), 1) } : o; if (f > 330 && f < 366) o = { seed, expr: 'smile', R: 'thumb', look: 0.3 }; if (f >= 366) o = { seed, expr: 'laugh', L: 'belly', R: 'up' }; }
      if (S.id === 'brain' && i === 2) o = { seed, expr: f > sec(38.8) ? 'nervous' : 'smile', R: f > sec(40.9) ? 'reach' : 'hang', look: 0 };
      out.push(C(T, f, who, o, S.id === 'brain' && i === 2 ? [0.3, 0, 2.4] : [x, 0, 2.7 - (i % 2) * 0.35]));
    });
  }
  return out;
};

// ---------- fx: labels, bubbles, calculator ----------
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const add = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, sx, sy, w, sc, ex) => { if (sc <= 0.01) return; const r = scr(c, sx, sy, 1.2, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  if (S.id === 'hook') ui('tag11', (p) => T.fxLabel(p, [['COMBO', 70], ['R$ 11', 150, '#e0302c']], '#fff6d8', 470), 0, 0.5, 0.8, pop(f, sec(1.6)));
  if (S.id === 'diff') {
    ui('pip10', (p) => T.fxLabel(p, [['PIPOCA', 64], ['+ R$ 10', 120, '#3a8a4a']], '#fff6d8', 470), -0.1, 0.55, 0.82, pop(f, sec(4.4)));
    ui('ref?', (p) => T.fxLabel(p, [['REFRI', 64], ['R$ ?', 120, '#3f6fb0']], '#fff6d8', 400), 0.35, -0.55, 0.62, pop(f, sec(5.6)));
  }
  if (S.id === 'ask') {
    ui('q', (p) => T.fxSpeech(p, 'REFRI = ?', 96), -0.25, 0.55, 0.85, pop(f, 205) * (1 + wig(f, 205, 0.08)));
    const k = clamp((f - sec(7.9)) / 75), n = Math.max(1, Math.ceil(3 - k * 3));
    if (f >= sec(7.9)) ui('tm' + n + q(k, 1), (p) => T.fxTimer(p, n, q(k, 1)), 0.45, -0.45, 0.55, pop(f, sec(7.9)));
  }
  if (S.id === 'queue') {
    QUEUE.forEach(([w, x], i) => { const t0 = 285 + i * 7; add('um' + i, (p) => T.fxSpeech(p, 'UM REAL!', 100), [x + 0.1, 2.3 + (i % 2) * 0.35, 2.7 - (i % 2) * 0.35], 0.95 * pop(f, t0) * (1 + wig(f, t0, 0.1))); });
    if (f > 330) for (let i = 0; i < 16; i++) { const t = ((f - 330) * 0.02 + i / 16) % 1; add('cf' + (i % 4), (p) => p.poly([[260, 440], [340, 440], [340, 560], [260, 560]], ['#f2c23a', '#e0302c', '#3f6fb0', '#3cc060'][i % 4], 8), [-3.5 + i * 0.47, 4.2 - t * 4, 1.6 + (i % 3) * 0.6], 0.16, { roll: q(t * 9 + i, 1) }); }
  }
  if (S.id === 'test') {
    let disp = '', alarm = 0;
    if (f >= sec(16.3)) disp = 'REFRI 1'; if (f >= sec(18.0)) disp = '+ 10'; if (f >= sec(19.9)) disp = 'PIPOCA 11'; if (f >= sec(20.7)) disp = '1 + 11'; if (f >= sec(21.5)) { disp = '= 12'; alarm = 1; }
    ui('calc' + disp, (p) => T.fxCalc(p, disp || '0', alarm), -0.45, -0.3, 0.8, pop(f, 466) * (1 + wig(f, sec(21.5), 0.06)));
    ui('mais1', (p) => T.fxLabel(p, [['PASSOU', 64], ['+ R$ 1', 130, '#e0302c']], '#fff6d8', 470), 0.42, 0.6, 0.62, pop(f, sec(22.4)));
  }
  if (S.id === 'torto') ui('grr', (p) => T.fxBig(p, '!!', 260, '#e0302c'), 0.55, 0.55, 0.4, pop(f, 726));
  if (S.id === 'right') {
    ui('r50', (p) => T.fxLabel(p, [['REFRI', 60], ['R$ 0,50', 110, '#3f6fb0']], '#fff6d8', 470), 0.42, -0.42, 0.62, pop(f, sec(27.4)));
    ui('p1050', (p) => T.fxLabel(p, [['PIPOCA', 60], ['R$ 10,50', 104, '#3a8a4a']], '#fff6d8', 500), -0.4, -0.12, 0.66, pop(f, sec(29.4)));
    ui('dif', (p) => T.fxLabel(p, [['DIFERENÇA', 58], ['10', 120, INKC]], '#ffffff', 470), -0.5, 0.62, 0.48, pop(f, sec(31.4)));
    ui('tot', (p) => T.fxLabel(p, [['TOTAL', 58], ['11', 120, '#e0302c']], '#ffffff', 470), 0.5, 0.62, 0.48, pop(f, sec(33.2)));
    ui('ok', (p) => T.fxCheck(p), 0.0, 0.25, 0.5, pop(f, sec(34.4)));
  }
  if (S.id === 'brain') {
    add('th', (p) => T.fxThought(p, (pp) => T.fxBig(pp, '1 REAL!', 200, '#f2c23a')), [0.55, 1.95, 2.3], 0.7 * pop(f, sec(36.2), sec(40.6)));
    ui('mais1b', (p) => T.fxLabel(p, [['+ R$ 1', 130, '#e0302c']], '#fff6d8', 420), 0.3, 0.6, 0.6, pop(f, sec(41.2)));
    ui('coin', (p) => { p.ell(300, 500, 200, 200, '#e8b83a', 14); p.ell(300, 500, 150, 150, '#f2cc5a', 8); T.fxBig(p, '1', 220, '#ffffff'); }, -0.35, 0.55, 0.35, pop(f, sec(40.9)) , { roll: q((f % 30) / 30 * 6.28, 1) });
  }
  return out;
};
const INKC = '#241726';
