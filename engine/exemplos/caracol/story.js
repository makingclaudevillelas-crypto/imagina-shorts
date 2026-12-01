// "caracol-no-poco" — 46.99 s, 1410 frames. Catchphrase freeze from f1263.
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1410;
const X0 = -120; // well set origin x
export const SHOTS = [
  { id: 'hook', a: 0, b: 104, light: 'day' },       // crane down the well to the snail
  { id: 'choose', a: 105, b: 262, light: 'day' },   // buckets 7/8/10
  { id: 'climb', a: 263, b: 334, light: 'day' },    // +3 m
  { id: 'slide', a: 335, b: 430, light: 'night' },  // -2 m
  { id: 'saldo', a: 431, b: 500, light: 'day' },    // +1 m/dia
  { id: 'frog', a: 501, b: 703, light: 'day' },     // sapo: 10 dias, facil
  { id: 'nope', a: 704, b: 820, light: 'day' },     // 10 X, 7 X
  { id: 'lapse', a: 821, b: 940, light: 'day' },    // days 2-7 time-lapse, sleeps at 7 m
  { id: 'eight', a: 941, b: 1100, light: 'day' },   // day 8: out!
  { id: 'alone', a: 1101, b: 1409, light: 'golden' }, // frog talking alone
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  day: { ...base, az: 150, el: 55, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.25, sun: '#fff1dc', sunI: 2.4, fog: '#cadcf0', fogNear: 60, fogFar: 700, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.2, shadowExt: 16 },
  night: { ...base, az: 200, el: 40, sky: '#3a4a88', ground: '#1a1a30', hemi: 0.75, sun: '#9ab0ff', sunI: 0.8, fog: '#1d2448', fogNear: 40, fogFar: 500, skyTop: '#0c1030', skyHor: '#2a3470', sat: 0.95, vig: 0.35, shadowExt: 16, gain: '#c8d4ff' },
  golden: { ...base, az: 20, el: 14, sky: '#9a90c8', ground: '#6a4c40', hemi: 1.1, sun: '#ffb46c', sunI: 2.6, fog: '#f0b88c', fogNear: 60, fogFar: 600, skyTop: '#6f6eb0', skyHor: '#ffc27e', sat: 1.12, gain: '#fff2e2', vig: 0.26, shadowExt: 16 },
};
// time-lapse: flicker day/night
const lapseNight = (f) => { if (f < 828 || f > 915) return f > 915; const t = (f - 828) / ((915 - 828) / 6); return (t % 1) > 0.55; };
export const lightFor = (S, f) => {
  if (S.id === 'lapse') return { ...LIGHTS[lapseNight(f) ? 'night' : 'day'] };
  if (S.id === 'slide' && f < 345) return { ...LIGHTS.day };
  return { ...LIGHTS[S.light] };
};

// snail height (top of the shaft floor = -10)
const snailY = (f) => {
  if (f < sec(8.9)) return -9.95;
  if (f < sec(11.0)) return -9.95 + 3 * M.smooth(ramp(f, sec(8.9), sec(11.0)));
  if (f < sec(11.4)) return -6.95;
  if (f < sec(14.0)) return -6.95 - 2 * M.easeIn(ramp(f, sec(11.4), sec(14.0)));
  if (f < 828) return -8.95;
  if (f <= 915) { const n = (f - 828) / ((915 - 828) / 6), d = Math.floor(n), t = n - d, y0 = -8.95 + d; return t < 0.55 ? y0 + 3 * M.smooth(t / 0.55) : y0 + 3 - 2 * M.smooth((t - 0.55) / 0.45); }
  if (f < sec(31.6)) return -2.95;
  if (f < sec(34.4)) return -2.95 + 3.05 * M.smooth(ramp(f, sec(31.6), sec(34.4)));
  return 0.1;
};
const sx = (f) => f < sec(34.4) ? 0 : 0.2 + 2.4 * M.smooth(ramp(f, sec(34.4), sec(36.4))); // walks out over the rim
const CAMS = {
  hook: [{ f: 0, pos: [X0 + 0.4, 2.6, 7.5], look: [X0, 0.3, -0.9], fov: 42 }, { f: 40, pos: [X0 + 0.3, -3, 5.2], look: [X0, -5, -0.9], fov: 42 }, { f: 92, pos: [X0 + 0.2, -9.1, 3.4], look: [X0, -9.5, -0.9], fov: 40 }, { f: 104, pos: [X0 + 0.2, -9.15, 3.2], look: [X0, -9.5, -0.9], fov: 39 }],
  choose: [{ f: 105, pos: [X0 + 4.5, 1.9, 5.6], look: [X0 + 4.5, 0.7, -1.2], fov: 44 }, { f: 262, pos: [X0 + 4.5, 1.8, 5.1], look: [X0 + 4.5, 0.7, -1.2], fov: 43 }],
  climb: [{ f: 263, pos: [X0 + 0.3, -9.0, 4.6], look: [X0, -9.0, -0.9], fov: 42 }, { f: 334, pos: [X0 + 0.3, -6.4, 4.6], look: [X0, -6.6, -0.9], fov: 42 }],
  slide: [{ f: 335, pos: [X0 - 0.4, -6.5, 4.6], look: [X0, -6.9, -0.9], fov: 42 }, { f: 430, pos: [X0 - 0.3, -7.8, 4.3], look: [X0, -8.3, -0.9], fov: 40 }],
  saldo: [{ f: 431, pos: [X0 + 0.6, -7.8, 5.2], look: [X0, -8.2, -0.9], fov: 42 }, { f: 500, pos: [X0 + 0.5, -7.7, 4.7], look: [X0, -8.2, -0.9], fov: 40 }],
  frog: [{ f: 501, pos: [X0 - 2.2, 1.2, 2.6], look: [X0 - 2.5, 0.8, -1.0], fov: 40 }, { f: 703, pos: [X0 - 2.3, 1.15, 2.2], look: [X0 - 2.5, 0.8, -1.0], fov: 37 }],
  nope: [{ f: 704, pos: [X0 + 4.5, 1.9, 5.6], look: [X0 + 4.5, 0.7, -1.2], fov: 44 }, { f: 820, pos: [X0 + 4.5, 1.8, 5.1], look: [X0 + 4.5, 0.7, -1.2], fov: 43 }],
  lapse: [{ f: 821, pos: [X0 + 1.5, -4.6, 15.5], look: [X0 + 0.8, -4.6, -0.9], fov: 42 }, { f: 940, pos: [X0 + 1.0, -3.2, 9.5], look: [X0 + 0.5, -3.2, -0.9], fov: 42 }],
  eight: [{ f: 941, pos: [X0 + 0.3, -2.4, 4.8], look: [X0, -2.6, -0.9], fov: 42 }, { f: 1030, pos: [X0 + 0.3, 0.2, 4.6], look: [X0, -0.2, -0.9], fov: 42 }, { f: 1100, pos: [X0 + 2.6, 1.6, 6.2], look: [X0 + 2.4, 0.6, -1.0], fov: 42 }],
  alone: [{ f: 1101, pos: [X0 - 2.3, 0.95, 1.4], look: [X0 - 2.45, 0.65, -1.0], fov: 40 }, { f: 1262, pos: [X0 - 2.0, 1.25, 2.6], look: [X0 - 2.2, 0.75, -1.0], fov: 42 }],
};
const KICKS = [{ f: sec(14.0), a: 0.03 }, { f: sec(24.2), a: 0.03 }, { f: sec(26.3), a: 0.03 }, { f: sec(34.7), a: 0.04 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; c.shadowAt = [c.look[0], Math.max(-10, c.look[1]), c.look[2]]; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => {
  const S = shotAt(f), c = camAt(f);
  const snail = [X0 + sx(f), snailY(f) + 0.4, -0.9];
  switch (S.id) {
    case 'choose': case 'nope': return { focus: d3(c.pos, [X0 + 4.6, 0.5, -1.2]), cinf: 6, near: 0 };
    case 'frog': case 'alone': return { focus: d3(c.pos, [X0 - 2.5, 0.6, -1.0]), cinf: 8, near: 0 };
    case 'lapse': return { focus: 10, cinf: 0, near: 0 };
    default: return { focus: d3(c.pos, snail), cinf: S.id === 'hook' ? lerp(0, 8, ramp(f, 60, 100)) : 7, near: 0 };
  }
};
export const worldAt = (f) => ({});

export const actorsAt = (f, T) => [];

export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const add = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, x, y, w, sc, ex) => { if (sc <= 0.01) return; const r = scr(c, x, y, 1.2, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  // snail (always in the shaft, or out on the grass at the end)
  const y = snailY(f), climbing = (f > sec(8.9) && f < sec(11)) || (f > sec(31.6) && f < sec(34.4)) || (S.id === 'lapse' && !lapseNight(f));
  const k = climbing ? q(0.5 + 0.5 * Math.sin(f * 0.6), 1) : 0;
  const sleeping = (S.id === 'lapse' && f > 915) || (S.id === 'eight' && f < sec(31.6));
  const hz = f >= sec(34.4) ? 1 : 0; if (S.id !== 'alone') add('snail' + k + hz, (p) => T.fxSnail(p, k, hz), [X0 + sx(f), hz ? 0.02 : y - 0.25, hz ? -0.6 : -0.95], 0.85, { order: 5 });
  if (sleeping || (S.id === 'slide' && f > sec(12))) add('zz' + q((f % 50) / 50, 2), (p) => T.fxZ(p, q((f % 50) / 50, 2)), [X0 + 0.35, y + 0.7, -0.8], 0.4);
  // frog on the grass
  const talk = (S.id === 'frog' && f > sec(17) && f < sec(23.5)) || (S.id === 'alone' && f > sec(38.4) && f < sec(41.7)) ? (f % 8 < 4 ? 1 : 0) : 0;
  const fexpr = (S.id === 'nope' || (S.id === 'eight' && f > sec(34.6))) ? 'shock' : 'smug';
  add('frog' + talk + fexpr, (p) => T.fxFrog(p, fexpr, talk), [X0 - 2.5, 0, -1.0], 0.5, { order: 4, blob: true, ground: 0 });
  // sun / moon in the sky
  const night = S.id === 'slide' && f >= 345 || (S.id === 'lapse' && lapseNight(f));
  if (['hook', 'choose', 'frog', 'nope', 'alone', 'eight'].includes(S.id)) add('sun', (p) => T.fxSun(p, 0), [X0 + 30, 38, -120], 14);
  // labels
  if (S.id === 'hook') ui('10m', (p) => T.fxLabel(p, [['10 METROS', 84, '#241726']], '#fff6d8', 520), 0, 0.62, 0.75, pop(f, sec(2.0)));
  if (S.id === 'choose') { ui('q', (p) => T.fxSpeech(p, 'QUANTOS DIAS?', 56), 0, 0.6, 0.9, pop(f, sec(3.6))); [[3.6, '7'], [4.5, '8'], [5.4, '10']].forEach(([x, n], i) => add('n' + n, (p) => T.fxBig(p, n, 260, ['#3f6fb0', '#3a8a4a', '#e0302c'][i]), [X0 + x, 1.05, -0.9], 0.5 * pop(f, sec(5.3) + i * 10) * (1 + wig(f, sec(5.3) + i * 10, 0.15)))); }
  if (S.id === 'climb') { ui('dia', (p) => T.fxSun(p, 0), -0.55, 0.62, 0.32, pop(f, 266)); ui('+3', (p) => T.fxBig(p, '+3 m', 220, '#3cc060'), 0.42, 0.45, 0.6, pop(f, sec(10.2))); ui('up', (p) => T.fxArrow(p, 1), 0.55, -0.1, 0.32, pop(f, sec(9.0), sec(10.9))); }
  if (S.id === 'slide') { if (f >= 345) ui('lua', (p) => T.fxSun(p, 1), -0.55, 0.62, 0.32, pop(f, 345)); ui('-2', (p) => T.fxBig(p, '-2 m', 220, '#e0302c'), 0.42, 0.45, 0.6, pop(f, sec(13.0))); ui('dn', (p) => T.fxArrow(p, 0), 0.55, -0.1, 0.32, pop(f, sec(13.0))); }
  if (S.id === 'saldo') ui('saldo', (p) => T.fxLabel(p, [['SALDO', 70], ['+1 m / DIA', 104, '#3a8a4a']], '#fff6d8', 540), 0, 0.55, 0.85, pop(f, sec(14.5)));
  if (S.id === 'frog') { ui('conta', (p) => { p.poly([[60, 250], [540, 250], [540, 750], [60, 750]], '#2f4a3a', 16); T.fxBig(p, '10 ÷ 1', 120, '#ffffff'); p.g.save(); p.g.translate(0, 170); T.fxBig(p, '= 10 DIAS', 96, '#f2c23a'); p.g.restore(); }, 0.25, 0.5, 0.95, pop(f, sec(19.5)));
    ui('facil', (p) => T.fxSpeech(p, 'FÁCIL!', 120), -0.45, -0.05, 0.55, pop(f, sec(22.8))); }
  if (S.id === 'nope') { [[3.6, '7'], [4.5, '8'], [5.4, '10']].forEach(([x, n], i) => add('n' + n, (p) => T.fxBig(p, n, 260, ['#3f6fb0', '#3a8a4a', '#e0302c'][i]), [X0 + x, 1.05, -0.9], 0.5));
    add('x10', (p) => T.fxX(p), [X0 + 5.4, 0.35, -0.5], 0.55 * pop(f, sec(24.6))); add('x7', (p) => T.fxX(p), [X0 + 3.6, 0.35, -0.5], 0.55 * pop(f, sec(26.4))); }
  if (S.id === 'lapse') { const day = f < 828 ? 1 : Math.min(7, 2 + Math.floor((f - 828) / ((915 - 828) / 6))); ui('cal' + day, (p) => T.fxCal(p, 'DIA', String(day)), 0.55, 0.62, 0.38, pop(f, 826));
    if (f > 915) ui('7m', (p) => T.fxLabel(p, [['7 METROS', 100, '#241726']], '#fff6d8', 500), -0.25, 0.62, 0.62, pop(f, 918)); }
  if (S.id === 'eight') { ui('cal8', (p) => T.fxCal(p, 'DIA', '8', '#3a8a4a'), 0.55, 0.62, 0.38, pop(f, 946)); ui('saiu', (p) => T.fxBig(p, 'SAIU!', 200, '#3cc060'), 0, 0.3, 0.75, pop(f, sec(34.7)));
    if (f > sec(37.2)) ui('8d', (p) => T.fxLabel(p, [['8 DIAS', 140, '#3a8a4a']], '#fff6d8', 520), 0, -0.55, 0.75, pop(f, sec(37.2))); }
  if (S.id === 'alone') { ui('bla', (p) => T.fxSpeech(p, '...10 DIAS?', 80), 0.15, 0.55, 0.75, pop(f, sec(38.6)) * (1 + wig(f, sec(38.6), 0.1)));
    if (0) add('snailgo' + q(0.5 + 0.5 * Math.sin(f * 0.6), 1), (p) => T.fxSnail(p, q(0.5 + 0.5 * Math.sin(f * 0.6), 1), 1), [X0 - 1.6 + (f - 1101) * 0.006, 0.02, 0.2], 0.7, { order: 5 }); }
  return out;
};
