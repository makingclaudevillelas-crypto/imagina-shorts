// "trem-dos-sonhos" — 55.25 s, 1657 frames. Catchphrase freeze from f1532 (line 2 at f1607).
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1657;
const TZ = -240;                // train set z
const CAR = [0, 0, TZ - 30];    // car interior origin
const BEACH = [60, 0, TZ - 30], CHURCH = [-60, 0, TZ - 30], CAB = [0, 0, TZ - 60];
export const SHOTS = [
  { id: 'hook', a: 0, b: 115, light: 'nightExt' },
  { id: 'cafe', a: 116, b: 202, light: 'car' },
  { id: 'palito', a: 203, b: 317, light: 'car' },
  { id: 'praia', a: 318, b: 440, light: 'beach' },
  { id: 'lei', a: 441, b: 574, light: 'car' },
  { id: 'rose', a: 575, b: 830, light: 'car' },
  { id: 'maq', a: 831, b: 1035, light: 'cab' },
  { id: 'stop', a: 1036, b: 1100, light: 'nightExt' },
  { id: 'dorme', a: 1101, b: 1240, light: 'car' },
  { id: 'altar', a: 1241, b: 1370, light: 'church' },
  { id: 'noiva', a: 1371, b: 1656, light: 'car' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  nightExt: { ...base, az: 200, el: 40, sky: '#6a7ac8', ground: '#2a2a40', hemi: 1.35, sun: '#b0c4ff', sunI: 1.8, fog: '#1d2448', fogNear: 60, fogFar: 500, skyTop: '#0c1030', skyHor: '#2a3470', sat: 1.0, vig: 0.32, shadowExt: 20, gain: '#d0d8ff' },
  car: { ...base, az: 120, el: 60, sky: '#fff0d8', ground: '#5a3a30', hemi: 1.4, sun: '#ffe2b8', sunI: 1.3, fog: '#2a2030', fogNear: 30, fogFar: 140, skyTop: '#0c1030', skyHor: '#2a3470', sat: 1.1, vig: 0.28, shadowExt: 10 },
  cab: { ...base, az: 150, el: 50, sky: '#c8b0a0', ground: '#3a2020', hemi: 1.1, sun: '#ffd0a0', sunI: 1.0, fog: '#1a1020', fogNear: 20, fogFar: 90, skyTop: '#0c1030', skyHor: '#2a3470', sat: 1.05, vig: 0.38, shadowExt: 8 },
  beach: { ...base, az: 140, el: 55, sky: '#c4e0f8', ground: '#c8b088', hemi: 1.25, sun: '#fff4dc', sunI: 2.6, fog: '#d0e8f8', fogNear: 80, fogFar: 700, skyTop: '#3f90e0', skyHor: '#cce8fa', sat: 1.15, vig: 0.18, shadowExt: 14 },
  church: { ...base, az: 120, el: 60, sky: '#fff4e8', ground: '#8a7060', hemi: 1.45, sun: '#fff1dc', sunI: 1.4, fog: '#e8d8c8', fogNear: 30, fogFar: 160, skyTop: '#8ab0e0', skyHor: '#f0e0d0', sat: 1.08, vig: 0.24, shadowExt: 12 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

const trainX = (f) => { const S = shotAt(f); if (S.id === 'hook') return -20 + f * 0.28; return 0; };
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const CAMS = {
  hook: [{ f: 0, pos: [-30, 3.0, TZ + 16], look: [-22, 2.2, TZ], fov: 46 }, { f: 115, pos: [4, 2.6, TZ + 10], look: [10, 2.4, TZ], fov: 44 }],
  cafe: [{ f: 116, pos: a3(CAR, [-1.6, 1.75, 3.2]), look: a3(CAR, [-0.6, 1.55, -1]), fov: 42 }, { f: 202, pos: a3(CAR, [-0.9, 1.75, 2.6]), look: a3(CAR, [-0.4, 1.55, -1]), fov: 40 }],
  palito: [{ f: 203, pos: a3(CAR, [1.6, 1.75, 1.4]), look: a3(CAR, [1.6, 1.65, -0.8]), fov: 38 }, { f: 317, pos: a3(CAR, [1.6, 1.78, 0.9]), look: a3(CAR, [1.6, 1.7, -0.8]), fov: 34 }],
  praia: [{ f: 318, pos: a3(BEACH, [0.4, 1.8, 6.5]), look: a3(BEACH, [0, 1.3, 0]), fov: 44 }, { f: 440, pos: a3(BEACH, [0.2, 1.7, 4.8]), look: a3(BEACH, [0, 1.35, 0]), fov: 40 }],
  lei: [{ f: 441, pos: a3(CAR, [3.6, 1.9, 3.4]), look: a3(CAR, [2.6, 1.7, -1.2]), fov: 44 }, { f: 574, pos: a3(CAR, [3.2, 1.9, 2.8]), look: a3(CAR, [2.6, 1.7, -1.2]), fov: 42 }],
  rose: [{ f: 575, pos: a3(CAR, [-2.9, 1.75, 2.6]), look: a3(CAR, [-2.9, 1.6, -0.8]), fov: 40 }, { f: 760, pos: a3(CAR, [-2.9, 1.8, 1.9]), look: a3(CAR, [-2.9, 1.65, -0.8]), fov: 38 }, { f: 830, pos: a3(CAR, [-2.2, 1.95, 3.6]), look: a3(CAR, [-1.8, 1.6, -0.8]), fov: 46 }],
  maq: [{ f: 831, pos: a3(CAB, [0.6, 1.8, 2.6]), look: a3(CAB, [0.0, 1.6, -0.5]), fov: 42 }, { f: 1035, pos: a3(CAB, [0.5, 1.8, 1.9]), look: a3(CAB, [0.0, 1.6, -0.5]), fov: 40 }],
  stop: [{ f: 1036, pos: [-2, 3.2, TZ + 16], look: [-6, 2.2, TZ], fov: 48 }, { f: 1100, pos: [-2, 4.0, TZ + 20], look: [-6, 2.0, TZ], fov: 50 }],
  dorme: [{ f: 1101, pos: a3(CAR, [-2.9, 2.1, 2.4]), look: a3(CAR, [-2.9, 1.4, -0.8]), fov: 40 }, { f: 1240, pos: a3(CAR, [-2.9, 2.0, 1.8]), look: a3(CAR, [-2.9, 1.45, -0.8]), fov: 37 }],
  altar: [{ f: 1241, pos: a3(CHURCH, [0, 1.8, 3.6]), look: a3(CHURCH, [0, 1.6, -2.4]), fov: 44, ease: 'easeOut' }, { f: 1370, pos: a3(CHURCH, [0.3, 1.8, 2.4]), look: a3(CHURCH, [0, 1.6, -2.4]), fov: 42 }],
  noiva: [{ f: 1371, pos: a3(CAR, [4.4, 1.8, 3.4]), look: a3(CAR, [4.2, 1.6, -0.8]), fov: 42 }, { f: 1531, pos: a3(CAR, [4.3, 1.8, 2.5]), look: a3(CAR, [4.2, 1.65, -0.8]), fov: 39 }],
};
const KICKS = [{ f: sec(33.0), a: 0.04 }, { f: sec(34.6), a: 0.05 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS });
  if (S.id === 'hook' || S.id === 'cafe' || S.id === 'palito' || S.id === 'lei' || S.id === 'rose' || S.id === 'dorme' || S.id === 'noiva') c.look = [c.look[0], c.look[1] + 0.012 * Math.sin(f * 0.9), c.look[2]]; // rails rumble
  c.flash = 0; c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const S = shotAt(f), c = camAt(f);
  if (S.id === 'hook' || S.id === 'stop') return { focus: 12, cinf: 0, near: 0 };
  return { focus: d3(c.pos, c.look), cinf: 7, near: 0 }; };
export const worldAt = (f) => ({ trainX: trainX(f) });

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], at = (o, d) => a3(o, d);
  const pax = (who, d, o = {}) => out.push(C(T, f, who, { seed: d[0] * 3 + 7, expr: 'sleep', ...o }, at(CAR, d)));
  switch (S.id) {
    case 'cafe': out.push(C(T, f, 'vendedor', { seed: 4, expr: 'grin', R: 'up', L: 'hip' }, at(CAR, [-0.6 + (f - 116) * 0.006, 0, -0.3])));
      pax('fila1', [-3.4, 0, -0.9], { expr: 'nervous' }); pax('fila2', [1.6, 0, -0.9], { expr: 'stern' }); break;
    case 'palito': pax('sonolento', [1.6, 0, -0.8], { expr: 'shock', blink: 0 }); break;
    case 'praia': out.push(C(T, f, 'praia', { seed: 9, expr: f > sec(12.6) ? 'shock' : 'sleep', L: 'cheek', R: 'cheek' }, at(BEACH, [0, 0, 0]))); break;
    case 'lei': pax('fila1', [1.4, 0, -0.8], { expr: 'nervous' }); pax('viz2', [3.8, 0, -0.8], { expr: 'neutral' }); break;
    case 'rose': {
      const sing = f > sec(25.76);
      out.push(C(T, f, 'rose', { seed: 11, expr: sing ? 'laugh' : 'stubborn', L: sing ? 'up' : 'hip', R: sing ? 'up' : 'cheek', headTilt: sing ? q(8 * Math.sin(f * 0.3), 1) : 0 }, at(CAR, [-2.9, 0, -0.7])));
      pax('fila2', [-0.2, 0, -0.9], { expr: sing ? 'stubborn' : 'sleep', L: sing ? 'cheek' : 'hang', R: sing ? 'cheek' : 'hang' });
      pax('fila4', [-5.4, 0, -0.9], { expr: sing ? 'shock' : 'sleep' }); break; }
    case 'maq': { if (f < sec(33.0)) out.push(C(T, f, 'maquinista', { seed: 13, expr: f > sec(29.4) ? 'sleep' : 'neutral', headTilt: f > sec(29.4) ? q(10 + 6 * Math.sin(f * 0.12), 1) : 0, R: 'reach' }, at(CAB, [0.1, 0, -0.4]))); break; }
    case 'dorme': out.push(C(T, f, 'rose', { seed: 11, expr: f > sec(38.0) ? 'sleep' : 'nervous', headTilt: f > sec(38.0) ? 14 : 0 }, at(CAR, [-2.9, 0, -0.7]))); break;
    case 'altar': {
      const lost = f > sec(45.74);
      out.push(C(T, f, 'rose', { seed: 11, expr: f < sec(43.5) ? 'shock' : lost ? 'nervous' : 'grin', L: lost ? 'cheek' : 'hang', R: lost ? 'cheek' : 'up', look: lost ? q(Math.sin(f * 0.2), 1) : 0 }, at(CHURCH, [0.5, 0, -2.2])));
      out.push(C(T, f, 'padre', { seed: 15, expr: lost ? 'nervous' : 'smile', R: lost ? 'hang' : 'reach' }, at(CHURCH, [-0.3, 0, -4.2])));
      out.push(C(T, f, 'viz1', { seed: 16, expr: lost ? 'shock' : 'smile' }, at(CHURCH, [-2.6, 0, 0.6])));
      out.push(C(T, f, 'fila3', { seed: 17, expr: lost ? 'shock' : 'smile' }, at(CHURCH, [2.8, 0, 0.6]))); break; }
    case 'noiva': out.push(C(T, f, 'noiva', { seed: 19, expr: f > sec(49.4) ? 'grin' : 'smile', R: 'cheek', L: 'hip', look: -0.3 }, at(CAR, [4.2, 0, -0.7])));
      pax('fila1', [1.4, 0, -0.9]); break;
  }
  return out;
};

export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const add = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, x, y, w, sc, ex) => { if (sc <= 0.01) return; const r = scr(c, x, y, 1.2, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  if (S.id === 'hook' || S.id === 'stop') add('moon', (p) => T.fxSun(p, 1), [40, 60, TZ - 160], 16);
  if (S.id === 'hook') ui('titulo', (p) => T.fxLabel(p, [['DORMIU?', 90, '#241726'], ['ACORDA NO SONHO', 48, '#3f6fb0']], '#fff6d8', 560), 0, 0.6, 0.85, pop(f, sec(1.1)));
  if (S.id === 'cafe') ui('balde', (p) => T.fxCoffee(p), -0.4, 0.3, 0.45, pop(f, sec(4.3)) * (1 + wig(f, sec(5.6), 0.1)));
  if (S.id === 'palito') ui('sticks', (p) => T.fxSticks(p), 0.0, 0.18, 0.55, pop(f, sec(8.0)));
  if (S.id === 'praia') { ui('th', (p) => T.fxLabel(p, [['DORMIU NO TREM...', 50, '#241726']], '#fff6d8', 540), 0, 0.62, 0.8, pop(f, 320, sec(12.4)));
    ui('sunga', (p) => T.fxLabel(p, [['...ACORDOU NA PRAIA', 46, '#e0302c']], '#fff6d8', 560), 0, 0.62, 0.85, pop(f, sec(12.6))); }
  if (S.id === 'lei') { ui('proib', (p) => T.fxLabel(p, [['PROIBIDO', 90, '#e0302c'], ['HISTÓRIA DE FANTASMA', 40, '#241726']], '#fff6d8', 580), 0, 0.6, 0.85, pop(f, sec(15.6)));
    ui('ghost', (p) => T.fxGhostNo(p), 0, -0.2, 0.5, pop(f, sec(16.4))); }
  if (S.id === 'rose') {
    ui('casam', (p) => T.fxThought(p, (pp) => T.fxRings(pp)), 0.4, 0.55, 0.55, pop(f, sec(20.3), sec(23.6)));
    if (f > sec(23.85)) { const n = Math.min(12, 1 + Math.floor((f - sec(23.85)) / 4)); ui('cafes' + n, (p) => T.fxLabel(p, [[n + ' CAFÉS', 96, '#5a3420']], '#fff6d8', 480), 0.25, 0.6, 0.6, pop(f, sec(23.85), sec(25.6))); }
    if (f > sec(25.76)) { const t = q(((f - sec(25.76)) / 60) % 1, 2); ui('notes' + t, (p) => T.fxNotes(p, t), -0.35, 0.35, 0.5, 1); }
  }
  if (S.id === 'maq') {
    if (f > sec(31.3) && f < sec(33.0)) ui('cama', (p) => T.fxThought(p, (pp) => T.fxBed(pp)), 0.35, 0.55, 0.6, pop(f, sec(31.3)));
    if (f >= sec(32.8) && f < sec(34.3)) { const k = q(clamp((f - sec(32.8)) / 40), 2); add('poof' + k, (p) => T.fxSmoke(p, k), a3(CAB, [0.1, 0.4, -0.3]), 1.1); }
    if (f > sec(33.3)) ui('sumiu', (p) => T.fxLabel(p, [['SUMIU!', 120, '#e0302c']], '#fff6d8', 440), 0, -0.55, 0.6, pop(f, sec(33.3)));
  }
  if (S.id === 'stop') ui('nada', (p) => T.fxLabel(p, [['NO MEIO DO NADA', 54, '#241726']], '#fff6d8', 560), 0, 0.6, 0.85, pop(f, 1042));
  if (S.id === 'dorme') { if (f > sec(38.0)) add('zz' + q((f % 50) / 50, 2), (p) => T.fxZ(p, q((f % 50) / 50, 2)), a3(CAR, [-2.5, 1.9, -0.6]), 0.5);
    if (f > sec(41.0)) ui('sonho', (p) => T.fxThought(p, (pp) => T.fxRings(pp)), 0.35, 0.55, 0.6, pop(f, sec(41.0))); }
  if (S.id === 'altar') { ui('hora', (p) => T.fxClock(p, 6, 0), 0.55, 0.6, 0.3, pop(f, sec(44.2)));
    if (f > sec(45.74)) ui('cade', (p) => T.fxLabel(p, [['CADÊ A NOIVA?', 80, '#e0302c']], '#fff6d8', 560), 0, -0.6, 0.85, pop(f, sec(45.74))); }
  if (S.id === 'noiva') { ui('balde2', (p) => T.fxCoffee(p), 0.4, -0.25, 0.5, pop(f, sec(49.4)) * (1 + wig(f, sec(49.6), 0.1)));
    if (f < sec(47.5)) ui('lanoiva', (p) => T.fxLabel(p, [['A NOIVA...', 90, '#241726']], '#fff6d8', 460), 0, 0.62, 0.62, pop(f, 1373)); }
  return out;
};
