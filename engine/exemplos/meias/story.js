// "meias-no-escuro" — 33.15 s, 994 frames. Catchphrase freeze from f853.
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 994;
const RZ = 140; // room set z
export const SHOTS = [
  { id: 'blackout', a: 0, b: 99, light: 'dark' },
  { id: 'drawer', a: 100, b: 262, light: 'dark' },
  { id: 'ask', a: 263, b: 403, light: 'dark' },
  { id: 'taxi', a: 404, b: 455, light: 'dark' },
  { id: 'pick', a: 456, b: 737, light: 'dark' },
  { id: 'shoes', a: 738, b: 993, light: 'dark' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  lit: { ...base, az: 120, el: 60, sky: '#fff0d8', ground: '#5a4a40', hemi: 1.5, sun: '#fff1dc', sunI: 1.2, fog: '#202030', fogNear: 30, fogFar: 120, skyTop: '#0c1030', skyHor: '#2a3470', sat: 1.1, vig: 0.25, shadowExt: 8 },
  dark: { ...base, az: 200, el: 40, sky: '#4a5aa8', ground: '#10101c', hemi: 0.55, sun: '#8a9ad0', sunI: 0.25, fog: '#0a0c18', fogNear: 20, fogFar: 90, skyTop: '#0c1030', skyHor: '#1a2050', sat: 0.95, vig: 0.5, shadowExt: 8, gain: '#c8d0ff' },
};
export const lightFor = (S, f) => ({ ...LIGHTS[f < 9 ? 'lit' : S.light] });
const DRAWER = [1.6, 1.25, RZ - 2.1], WIN = [2.2, 2.4, RZ - 3.38];
const CAMS = {
  blackout: [{ f: 0, pos: [-1.0, 1.65, RZ + 3.0], look: [1.2, 1.3, RZ - 2.6], fov: 50 }, { f: 99, pos: [0.4, 1.65, RZ + 1.0], look: [1.5, 1.2, RZ - 2.3], fov: 46 }],
  drawer: [{ f: 100, pos: [1.2, 2.2, RZ - 0.6], look: [1.6, 1.15, RZ - 2.1], fov: 46 }, { f: 262, pos: [1.35, 2.1, RZ - 1.0], look: [1.6, 1.15, RZ - 2.1], fov: 42 }],
  ask: [{ f: 263, pos: [1.0, 1.8, RZ + 0.4], look: [1.5, 1.4, RZ - 2.3], fov: 46 }, { f: 403, pos: [1.1, 1.8, RZ - 0.2], look: [1.55, 1.4, RZ - 2.3], fov: 42 }],
  taxi: [{ f: 404, pos: [2.0, 2.3, RZ - 1.2], look: [2.2, 2.3, RZ - 3.4], fov: 46, ease: 'easeOut' }, { f: 455, pos: [2.1, 2.3, RZ - 1.6], look: [2.2, 2.3, RZ - 3.4], fov: 42 }],
  pick: [{ f: 456, pos: [1.3, 2.05, RZ - 0.9], look: [1.6, 1.3, RZ - 2.1], fov: 46 }, { f: 737, pos: [1.4, 2.0, RZ - 1.1], look: [1.6, 1.35, RZ - 2.1], fov: 44 }],
  shoes: [{ f: 738, pos: [0.6, 1.65, RZ + 0.2], look: [-3.0, 1.2, RZ + 1.2], fov: 46, ease: 'easeOut' }, { f: 780, pos: [-1.6, 1.6, RZ + 0.8], look: [-3.0, 0.2, RZ + 1.0], fov: 50 }, { f: 852, pos: [-1.7, 1.55, RZ + 0.8], look: [-2.6, 0.0, RZ + 0.9], fov: 48 }],
};
const KICKS = [{ f: 9, a: 0.03 }, { f: sec(13.5), a: 0.02 }, { f: sec(22.45), a: 0.03 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS });
  // handheld wobble (POV)
  c.look = [c.look[0] + 0.015 * Math.sin(f * 0.13), c.look[1] + 0.012 * Math.sin(f * 0.21 + 1), c.look[2]];
  c.flash = f >= 8 && f < 10 ? -0 : 0; c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const S = shotAt(f), c = camAt(f);
  if (S.id === 'taxi') return { focus: d3(c.pos, WIN), cinf: 4, near: 0 };
  if (S.id === 'shoes') return { focus: 3, cinf: 0, near: 0 };
  return { focus: d3(c.pos, DRAWER), cinf: 6, near: 0 }; };
export const worldAt = (f) => {
  const S = shotAt(f), c = camAt(f);
  const torch = f < 12 ? null : { i: 14 * (f < 16 ? (f % 2) : 1), pos: [c.pos[0] + 0.1, c.pos[1] - 0.15, c.pos[2]], at: S.id === 'taxi' ? WIN : S.id === 'shoes' ? [-2.6, 0, RZ + 0.9] : DRAWER };
  return { torch, taxi: f > 20 && (S.id !== 'shoes'), lamp: f < 9 };
};
export const actorsAt = (f, T) => [];

const BLK = '#2a2430', WHT = '#f4f1ea';
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const add = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, x, y, w, sc, ex) => { if (sc <= 0.01) return; const r = scr(c, x, y, 0.45, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  if (S.id === 'blackout') {
    ui('pov', (p) => T.fxLabel(p, [['POV', 120, '#241726']], '#fff6d8', 360), 0, 0.66, 0.42, pop(f, 2));
    ui('luz', (p) => T.fxLabel(p, [['ACABOU A LUZ', 76, '#e0302c']], '#fff6d8', 560), 0, -0.55, 0.85, pop(f, 10));
    ui('taxi', (p) => T.fxTaxi(p), 0.45, 0.25, 0.42, pop(f, sec(1.6)) * (1 + wig(f, sec(1.6), 0.1)));
    ui('phone', (p) => { p.poly([[200, 300], [400, 300], [400, 900], [200, 900]], '#2a2430', 12); p.poly([[222, 340], [378, 340], [378, 840], [222, 840]], '#9ab0ff', 0); }, -0.45, -0.95, 0.4, f > 12 ? 1 : 0);
  }
  if (S.id === 'drawer') {
    ui('10p', (p) => { T.fxSock(p, BLK); }, -0.45, 0.45, 0.3, pop(f, sec(3.4)));
    ui('10pt', (p) => T.fxBig(p, '10', 260, '#ffffff'), -0.45, 0.15, 0.36, pop(f, sec(3.5)));
    ui('10b', (p) => { T.fxSock(p, WHT); }, 0.45, 0.45, 0.3, pop(f, sec(4.6)));
    ui('10bt', (p) => T.fxBig(p, '10', 260, '#ffffff'), 0.45, 0.15, 0.36, pop(f, sec(4.7)));
    if (f > sec(5.8)) for (let i = 0; i < 8; i++) { const a = (f - sec(5.8)) * 0.12 + i * 0.785; ui('sw' + (i % 2), (p) => T.fxSock(p, i % 2 ? WHT : BLK), Math.cos(a) * 0.4, -0.2 + Math.sin(a) * 0.25, 0.18, 1, { roll: q(a * 2, 1) }); }
    if (f > sec(7.0)) ui('nada', (p) => T.fxLabel(p, [['NÃO ENXERGA NADA', 60, '#241726']], '#fff6d8', 560), 0, -0.68, 0.85, pop(f, sec(7.0)));
  }
  if (S.id === 'ask') {
    ui('q', (p) => T.fxLabel(p, [['QUANTAS MEIAS', 64, '#241726'], ['PRA 1 PAR?', 80, '#e0302c']], '#fff6d8', 560), 0, 0.55, 0.9, pop(f, sec(8.9)));
    [[-0.55, '2?'], [0, '3?'], [0.55, '11?']].forEach(([x, s], i) => ui('o' + i, (p) => T.fxSpeech(p, s, 150), x, -0.25, 0.34, pop(f, sec(10.0) + i * 6) * (1 + wig(f, sec(10.0) + i * 6, 0.1))));
    if (f > sec(12.3)) { const k = clamp((f - sec(12.3)) / 45), n = Math.max(1, Math.ceil(3 - k * 3)); ui('tm' + n + q(k, 1), (p) => T.fxTimer(p, n, q(k, 1)), 0, -0.62, 0.36, pop(f, sec(12.3))); }
  }
  if (S.id === 'taxi') { ui('cab', (p) => T.fxTaxi(p), 0, -0.2, 0.75, pop(f, 406) * (1 + wig(f, sec(13.5), 0.08)));
    ui('bii', (p) => T.fxSpeech(p, 'BI BI!', 120), 0.2, 0.55, 0.6, pop(f, sec(13.5)) * (1 + wig(f, sec(13.5), 0.15))); }
  if (S.id === 'pick') {
    const pinch = (t) => f > sec(t) && f < sec(t) + 12 ? 1 : 0;
    const pz = pinch(15.4) || pinch(17.1) || pinch(19.0);
    ui('hand' + pz, (p) => T.fxHand(p, pz), 0.1, -0.95, 0.95, 1);
    ui('s1', (p) => T.fxSock(p, BLK, f > sec(20.6) ? 1 : 0), -0.55, 0.42, 0.34, pop(f, sec(15.5)), { roll: -0.2 });
    ui('n1', (p) => T.fxBig(p, '1', 240, '#ffffff'), -0.55, 0.12, 0.25, pop(f, sec(15.6)));
    ui('s2', (p) => T.fxSock(p, WHT), 0.0, 0.42, 0.34, pop(f, sec(17.2)));
    ui('n2', (p) => T.fxBig(p, '2', 240, '#ffffff'), 0.0, 0.12, 0.25, pop(f, sec(17.3)));
    ui('s3', (p) => T.fxSock(p, BLK, f > sec(20.6) ? 1 : 0), 0.55, 0.42, 0.34, pop(f, sec(19.1)), { roll: 0.2 });
    ui('n3', (p) => T.fxBig(p, '3', 240, '#ffffff'), 0.55, 0.12, 0.25, pop(f, sec(19.2)));
    if (f > sec(20.6)) ui('par', (p) => T.fxLabel(p, [['PAR!', 110, '#3a8a4a']], '#fff6d8', 380), 0, 0.72, 0.5, pop(f, sec(20.6)));
    if (f > sec(22.4)) ui('tres', (p) => T.fxBig(p, '3', 420, '#f2c23a'), 0, -0.25, 0.7, pop(f, sec(22.4)) * (1 + wig(f, sec(23.1), 0.12)));
    if (f > sec(23.1)) ui('sempre', (p) => T.fxLabel(p, [['SEMPRE 3', 100, '#241726']], '#fff6d8', 520), 0, -0.7, 0.75, pop(f, sec(23.1)));
  }
  if (S.id === 'shoes') {
    if (f < sec(25.6)) ui('ok', (p) => T.fxCheck(p), 0.4, 0.55, 0.4, pop(f, sec(24.4)));
    if (f > sec(26.0)) ui('feet', (p) => T.fxSneakers(p), 0, -0.25, 0.95, pop(f, sec(26.0)) * (1 + wig(f, sec(27.0), 0.05)));
    if (f > sec(27.0)) ui('wut', (p) => T.fxBig(p, '?!', 300, '#e0302c'), 0.5, 0.6, 0.4, pop(f, sec(27.0)));
  }
  return out;
};
