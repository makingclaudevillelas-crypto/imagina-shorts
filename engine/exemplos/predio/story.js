// "predio-da-idade" — 54.75 s, 1643 frames. Catchphrase freeze from f1518 (line 2 at f1593).
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1643;
const TW = [-260, 0, 0], FH = 3.2;
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const FL = (n, x = 0, z = -2.4) => a3(TW, [x, n * FH, z]);
export const SHOTS = [
  { id: 'hook', a: 0, b: 137, light: 'day' },
  { id: 'desce', a: 138, b: 236, light: 'in' },
  { id: 'pizza', a: 237, b: 360, light: 'in' },
  { id: 'festa', a: 361, b: 484, light: 'in' },
  { id: 'lei', a: 485, b: 597, light: 'in' },
  { id: 'pedrinho', a: 598, b: 726, light: 'in' },
  { id: 'sobe', a: 727, b: 872, light: 'in' },
  { id: 'mais', a: 873, b: 1070, light: 'in' },
  { id: 'corre', a: 1071, b: 1310, light: 'in' },
  { id: 'bebe', a: 1311, b: 1642, light: 'garage' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  day: { ...base, az: 140, el: 50, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.25, sun: '#fff1dc', sunI: 2.4, fog: '#cadcf0', fogNear: 80, fogFar: 700, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.2, shadowExt: 30 },
  in: { ...base, az: 130, el: 55, sky: '#fff0dc', ground: '#6a5a50', hemi: 1.45, sun: '#fff1dc', sunI: 1.4, fog: '#d8c8b8', fogNear: 30, fogFar: 160, skyTop: '#8ab0e0', skyHor: '#e8d8c8', sat: 1.1, vig: 0.24, shadowExt: 10 },
  garage: { ...base, az: 130, el: 60, sky: '#c8d0e0', ground: '#3a3a40', hemi: 1.2, sun: '#e8f0ff', sunI: 1.0, fog: '#3a3a48', fogNear: 20, fogFar: 90, skyTop: '#2a2a38', skyHor: '#3a3a48', sat: 1.0, vig: 0.32, shadowExt: 10 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

// Pedrinho's floor during the climb/run (world floor index, fractional)
const climbFloor = (f) => {
  if (f < sec(24.2)) return 0;
  if (f < sec(26.6)) return 9 * M.smooth(ramp(f, sec(24.2), sec(26.6)));
  if (f < sec(29.1)) return 9;
  if (f < sec(31.15)) return 9 + 3 * M.smooth(ramp(f, sec(29.1), sec(31.15)));
  if (f < sec(35.9)) return 12;
  if (f < sec(41.6)) return 12 - 15 * M.easeIn(ramp(f, sec(35.9), sec(41.6)));
  return -3;
};
const shownAge = (f) => { // the age shown on the counter
  if (f < sec(24.2)) return 9;
  if (f < sec(26.6)) return Math.round(9 + 9 * ramp(f, sec(24.2), sec(26.6)));
  if (f < sec(29.1)) return 18;
  if (f < sec(31.15)) return Math.round(18 + 51 * M.smooth(ramp(f, sec(29.1), sec(31.15))));
  if (f < sec(35.9)) return 69;
  if (f < sec(41.6)) return Math.max(0, Math.round(69 - 69 * M.easeIn(ramp(f, sec(35.9), sec(41.6)))));
  return 0;
};
const who = (age) => age >= 50 ? 'pedro60' : age >= 15 ? 'pedro18' : age >= 4 ? 'pedro9' : 'bebe';
const camFollow = (f, fov = 50) => { const y = climbFloor(f) * FH; return { pos: a3(TW, [0.4, y + 1.9, 5.5]), look: a3(TW, [0, y + 1.4, -3]), fov }; };
const CAMS = {
  hook: [{ f: 0, pos: a3(TW, [62, 1.7, 16]), look: a3(TW, [60, 6, -14]), fov: 50 }, { f: 137, pos: a3(TW, [61, 2.2, 10]), look: a3(TW, [60, 30, -14]), fov: 56 }],
  desce: [{ f: 138, pos: a3(TW, [0.5, 2 * FH + 2.0, 6.5]), look: a3(TW, [0, 2 * FH + 1.6, -3]), fov: 50 }, { f: 236, pos: a3(TW, [0.3, 2 * FH + 1.9, 5.5]), look: a3(TW, [0, 2 * FH + 1.6, -3]), fov: 48 }],
  pizza: [{ f: 237, pos: a3(TW, [1.6, 12 * FH + 1.8, 3.2]), look: a3(TW, [1.4, 12 * FH + 1.5, -2.5]), fov: 44 }, { f: 360, pos: a3(TW, [1.5, 12 * FH + 1.8, 2.4]), look: a3(TW, [1.4, 12 * FH + 1.5, -2.5]), fov: 42 }],
  festa: [{ f: 361, pos: a3(TW, [0.5, 3 * FH + 2.2, 6]), look: a3(TW, [0, 3 * FH + 1.5, -3.5]), fov: 48 }, { f: 484, pos: a3(TW, [0.3, 3 * FH + 2.0, 5]), look: a3(TW, [0, 3 * FH + 1.5, -3.5]), fov: 46 }],
  lei: [{ f: 485, pos: a3(TW, [0, 4 * FH + 2.0, 5.5]), look: a3(TW, [0, 4 * FH + 1.6, -3]), fov: 48 }, { f: 597, pos: a3(TW, [0, 4 * FH + 2.0, 4.6]), look: a3(TW, [0, 4 * FH + 1.6, -3]), fov: 46 }],
  pedrinho: [{ f: 598, pos: a3(TW, [0.2, 1.4, 3.4]), look: a3(TW, [0, 1.1, -2.4]), fov: 44 }, { f: 726, pos: a3(TW, [0.1, 1.3, 2.6]), look: a3(TW, [0, 1.1, -2.4]), fov: 42 }],
};
const KICKS = [{ f: sec(26.5), a: 0.03 }, { f: sec(31.2), a: 0.04 }, { f: sec(41.6), a: 0.06 }];
export const camAt = (f) => { const S = shotAt(f); let c;
  if (['sobe', 'mais', 'corre'].includes(S.id)) { c = camFollow(f, S.id === 'corre' ? 54 : 50); c.roll = 0; }
  else if (S.id === 'bebe') c = { pos: a3(TW, [0.3, -3 * FH + 1.3, 3.2 - 0.002 * (f - 1311)]), look: a3(TW, [0, -3 * FH + 0.9, -2.5]), fov: 44 };
  else c = camFromKeys(CAMS[S.id], f, { kicks: KICKS });
  c.flash = 0; c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const S = shotAt(f), c = camAt(f); if (S.id === 'hook' || S.id === 'corre') return { focus: 10, cinf: 0, near: 0 }; return { focus: d3(c.pos, c.look), cinf: 6, near: 0 }; };
export const worldAt = (f) => ({});

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const add = (w, o, pos, s = 1) => out.push(C(T, f, w, { seed: 50, ...o }, pos, { s }));
  const sz = { pedro9: 0.78, pedro18: 1, pedro60: 1, bebe: 0.5 };
  switch (S.id) {
    case 'desce': add('viz1', { expr: f > sec(6.4) ? 'grin' : 'neutral', seed: 51 }, FL(2, 1.4 - (f - 138) * 0.01)); add('viz2', { expr: 'smile', seed: 52 }, FL(2, -2.0)); break;
    case 'pizza': add('pizzaiolo', { expr: 'nervous', R: 'reach', L: 'hip', headTilt: 8, seed: 53 }, FL(12, 1.4)); break;
    case 'festa': ['aluna', 'aluno2', 'fila3'].forEach((w, i) => add(w, { expr: 'laugh', R: 'up', L: i % 2 ? 'up' : 'hip', seed: 54 + i }, FL(3, -2.4 + i * 2.2, -1.8), 0.82)); break;
    case 'lei': add('fila4', { expr: 'stern', R: 'point', L: 'hip', seed: 57 }, FL(4, 2.6)); break;
    case 'pedrinho': add('pedro9', { expr: f > sec(21.5) ? 'smug' : 'smile', R: 'hip', L: 'hip', seed: 58 }, FL(0, 0.3), 0.78); add('mae', { expr: 'stern', L: 'hip', seed: 59 }, FL(0, -2.4)); break;
    case 'sobe': case 'mais': case 'corre': { const fl = climbFloor(f), age = shownAge(f), w = who(age);
      const x = S.id === 'corre' ? Math.sin(fl * 2) * 1.2 : 0.3;
      const expr = S.id === 'corre' ? 'shock' : w === 'pedro60' ? 'nervous' : 'grin';
      add(w, { expr, R: S.id === 'corre' ? 'up' : 'reach', L: S.id === 'corre' ? 'up' : 'hip', seed: 58 }, a3(TW, [x, fl * FH, -2.4]), sz[w]); break; }
    case 'bebe': add('bebe', { expr: f > sec(48.85) ? 'nervous' : 'smile', seed: 60 }, FL(-3, 0.4, -2.2), 0.5); add('mae', { expr: f > sec(48.85) ? 'smug' : 'smile', R: 'reach', seed: 59 }, FL(-3, -1.0, -2.6)); break;
  }
  return out;
};

export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const add = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, x, y, w, sc, ex) => { if (sc <= 0.01) return; const r = scr(c, x, y, 1.2, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  if (S.id === 'hook') { ui('sobe', (p) => T.fxLabel(p, [['SOBE 1 ANDAR', 70, '#241726'], ['+1 ANO', 110, '#e0302c']], '#fff6d8', 540), 0, 0.55, 0.8, pop(f, sec(1.4))); }
  if (S.id === 'desce') { ui('desce', (p) => T.fxLabel(p, [['DESCE 1 ANDAR', 64, '#241726'], ['-1 ANO', 110, '#3a8a4a']], '#fff6d8', 540), 0, 0.58, 0.8, pop(f, sec(4.7))); ui('ar', (p) => T.fxArrow(p, 0), 0.6, -0.1, 0.25, pop(f, sec(5.2))); }
  if (S.id === 'pizza') { add('pz', (p) => T.fxPizza(p), FL(12, 0.9, -1.9), 0.55); add('cane', (p) => T.fxCane(p), FL(12, 2.0, -2.0), 0.75);
    ui('ult', (p) => T.fxLabel(p, [['ÚLTIMO ANDAR', 70, '#241726']], '#fff6d8', 540), 0, 0.62, 0.8, pop(f, sec(9.6))); }
  if (S.id === 'festa') { for (let i = 0; i < 4; i++) add('cd' + i, (p) => T.fxCandles(p), a3(TW, [-3.0 + i * 1.6, 3 * FH + 0.1 + i * 0.64, -4.0]), 1.0);
    ui('parab', (p) => T.fxLabel(p, [['1 DEGRAU', 80, '#241726'], ['= 1 VELA', 80, '#e0302c']], '#fff6d8', 480), 0, 0.6, 0.7, pop(f, sec(14.6))); }
  if (S.id === 'lei') { ui('proib', (p) => T.fxLabel(p, [['PROIBIDO', 100, '#e0302c'], ['CORRIDA NA ESCADA', 50, '#241726']], '#fff6d8', 560), 0, 0.55, 0.85, pop(f, sec(16.9)) * (1 + wig(f, sec(16.9), 0.06))); }
  if (S.id === 'pedrinho') { ui('9', (p) => T.fxLabel(p, [['9 ANOS', 110, '#3f6fb0']], '#fff6d8', 440), -0.45, -0.6, 0.45, pop(f, sec(20.6)));
    ui('doce', (p) => T.fxThought(p, (pp) => T.fxCandy(pp)), 0.35, 0.5, 0.55, pop(f, sec(21.4))); }
  if (['sobe', 'mais', 'corre'].includes(S.id)) {
    const fl = climbFloor(f), age = shownAge(f), dispFloor = S.id === 'corre' && fl < 0 ? Math.round(fl * 3) : Math.round(age - 9);
    ui('fl' + dispFloor, (p) => T.fxLabel(p, [[dispFloor < 0 ? 'SUBSOLO ' + (-dispFloor) : 'ANDAR ' + dispFloor, 64, '#241726']], '#fff6d8', 440), -0.42, 0.66, 0.5, 1);
    ui('age' + age, (p) => T.fxLabel(p, [[age + (age === 1 ? ' ANO' : ' ANOS'), 80, age >= 50 ? '#e0302c' : '#3a8a4a']], '#fff6d8', 440), 0.42, 0.66, 0.5, 1);
    if (S.id === 'sobe' && f > sec(27.39)) add('bag', (p) => T.fxCandy(p), a3(TW, [0.9, fl * FH + 0.6, -2.0]), 0.45);
    if (S.id === 'sobe' && f > sec(26.3) && f < sec(27.6)) { const k = q(clamp((f - sec(26.3)) / 36), 2); add('pf' + k, (p) => T.fxSmoke(p, k), a3(TW, [0.3, fl * FH + 0.3, -2.0]), 0.9); }
    if (S.id === 'mais' && f > sec(31.2)) { ui('teeth', (p) => T.fxTeeth(p), 0.4, -0.35, 0.45, pop(f, sec(31.4)));
      add('bag2', (p) => T.fxCandy(p), a3(TW, [1.0, fl * FH + 0.6, -2.0]), 0.45);
      if (f > sec(33.6)) ui('nada', (p) => T.fxLabel(p, [['NÃO MASTIGA!', 70, '#e0302c']], '#fff6d8', 480), -0.2, -0.62, 0.65, pop(f, sec(33.6))); }
    if (S.id === 'corre') for (let i = 0; i < 3; i++) add('sp' + i, (p) => p.stroke([[300, 100], [300, 900]], 18, '#ffffff'), a3(TW, [-2 + i * 2, fl * FH + 1 + ((f * 0.3 + i) % 3), 1]), 0.6, { alpha: 0.6 });
  }
  if (S.id === 'bebe') { ui('bb', (p) => T.fxLabel(p, [['BEBÊ DE COLO', 70, '#3f6fb0']], '#fff6d8', 520), 0, 0.62, 0.75, pop(f, sec(44.0), sec(47.2)));
    if (f > sec(47.34)) ui('bowl', (p) => T.fxBowl(p), 0.35, -0.2, 0.42, pop(f, sec(47.34)));
    if (f > sec(48.85)) ui('pede', (p) => T.fxSpeech(p, 'POR FAVOR?', 80), -0.2, 0.5, 0.6, pop(f, sec(48.85))); }
  return out;
};
