// "escola-do-desenho" — 57.08 s, 1712 frames. Catchphrase freeze from f1572 (line 2 at f1662).
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1712;
const SC = [260, 0, 0], CR = SC, PT = [300, 0, 0], VD = [180, 0, 0];
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
export const SHOTS = [
  { id: 'hook', a: 0, b: 160, light: 'day' },
  { id: 'domador', a: 161, b: 255, light: 'day' },
  { id: 'leao', a: 256, b: 319, light: 'day' },
  { id: 'cachorro', a: 320, b: 490, light: 'day' },
  { id: 'lucas', a: 491, b: 680, light: 'day' },
  { id: 'minhoca', a: 681, b: 795, light: 'day' },
  { id: 'borracha', a: 796, b: 950, light: 'day' },
  { id: 'apaga', a: 951, b: 1160, light: 'day' },
  { id: 'branco', a: 1161, b: 1315, light: 'void' },
  { id: 'nova', a: 1316, b: 1490, light: 'void' },
  { id: 'prova', a: 1491, b: 1711, light: 'void' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  day: { ...base, az: 140, el: 55, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.3, sun: '#fff1dc', sunI: 2.3, fog: '#cadcf0', fogNear: 60, fogFar: 700, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.2, shadowExt: 14 },
  void: { ...base, az: 140, el: 70, sky: '#ffffff', ground: '#f0f0ea', hemi: 1.6, sun: '#ffffff', sunI: 1.0, fog: '#fbfbf6', fogNear: 6, fogFar: 26, skyTop: '#fbfbf6', skyHor: '#fbfbf6', sat: 1.05, vig: 0.08, shadowExt: 10 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

const CAMS = {
  hook: [{ f: 0, pos: a3(CR, [0.6, 2.4, 5.5]), look: a3(CR, [0, 1.2, -1]), fov: 46 }, { f: 160, pos: a3(CR, [0.2, 1.6, 1.6]), look: a3(CR, [0, 1.1, -1.6]), fov: 40 }],
  domador: [{ f: 161, pos: a3(CR, [-2.6, 1.7, 1.6]), look: a3(CR, [-3.2, 1.5, -3.2]), fov: 42 }, { f: 255, pos: a3(CR, [-2.7, 1.7, 1.0]), look: a3(CR, [-3.2, 1.5, -3.2]), fov: 40 }],
  leao: [{ f: 256, pos: a3(CR, [0, 2.2, -1.6]), look: a3(CR, [0, 2.2, -4.9]), fov: 44 }, { f: 319, pos: a3(CR, [0, 2.2, -2.2]), look: a3(CR, [0, 2.2, -4.9]), fov: 42 }],
  cachorro: [{ f: 320, pos: a3(PT, [-2.6, 1.4, 6.5]), look: a3(PT, [-2.6, 0.8, 0]), fov: 46 }, { f: 490, pos: a3(PT, [3.0, 1.4, 6.5]), look: a3(PT, [3.0, 0.8, 0]), fov: 46 }],
  lucas: [{ f: 491, pos: a3(CR, [0.6, 1.75, 1.8]), look: a3(CR, [0, 1.4, -1.6]), fov: 42 }, { f: 680, pos: a3(CR, [0.4, 1.7, 1.0]), look: a3(CR, [0, 1.45, -1.6]), fov: 38 }],
  minhoca: [{ f: 681, pos: a3(PT, [0, 1.6, 8]), look: a3(PT, [0, 2.6, 0]), fov: 48 }, { f: 795, pos: a3(PT, [1, 1.4, 7]), look: a3(PT, [0.5, 2.8, 0]), fov: 50 }],
  borracha: [{ f: 796, pos: a3(CR, [0.4, 1.7, 1.2]), look: a3(CR, [0, 1.4, -1.6]), fov: 40 }, { f: 930, pos: a3(CR, [0.6, 1.9, 2.6]), look: a3(CR, [0, 1.5, -1.6]), fov: 44 }, { f: 950, pos: a3(CR, [0.7, 2.0, 3.0]), look: a3(CR, [0, 1.5, -1.6]), fov: 46 }],
  apaga: [{ f: 951, pos: a3(PT, [0, 3.0, 12]), look: a3(PT, [0, 2.0, -4]), fov: 50 }, { f: 1160, pos: a3(PT, [0, 3.4, 14]), look: a3(PT, [0, 2.0, -4]), fov: 52 }],
  branco: [{ f: 1161, pos: a3(VD, [0, 2.6, 7.5]), look: a3(VD, [0, 1.0, 0]), fov: 46 }, { f: 1315, pos: a3(VD, [0, 1.9, 5.2]), look: a3(VD, [0, 1.1, 0]), fov: 42 }],
  nova: [{ f: 1316, pos: a3(VD, [0, 2.2, 9.5]), look: a3(VD, [0, 2.6, -3]), fov: 50 }, { f: 1490, pos: a3(VD, [0.5, 2.0, 8.5]), look: a3(VD, [0, 2.6, -3]), fov: 50 }],
  prova: [{ f: 1491, pos: a3(VD, [0, 1.8, 5.5]), look: a3(VD, [0, 1.4, 0]), fov: 44 }, { f: 1571, pos: a3(VD, [0, 1.9, 6.2]), look: a3(VD, [0, 1.5, 0]), fov: 46 }],
};
const KICKS = [{ f: sec(4.6), a: 0.02 }, { f: sec(23.2), a: 0.02 }, { f: sec(31.5), a: 0.04 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const S = shotAt(f), c = camAt(f);
  if (['apaga', 'minhoca', 'nova'].includes(S.id)) return { focus: 10, cinf: 0, near: 0 };
  return { focus: d3(c.pos, c.look), cinf: 6, near: 0 }; };
export const worldAt = (f) => ({});

const KIDS = [['lucas', 0, 21], ['aluna', 1, 22], ['aluno2', 2, 23], ['fila3', 3, 24]];
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], kid = (who, pos, o) => out.push(C(T, f, who, { seed: 30 + pos[0] * 2, ...o }, pos, { s: 0.82 }));
  switch (S.id) {
    case 'hook': kid('aluna', a3(CR, [0.1, 0, -1.0]), { expr: f > sec(4.6) ? 'shock' : 'smile', R: f > sec(4.6) ? 'cheek' : 'reach' });
      kid('aluno2', a3(CR, [-2.9, 0, 1.0]), { expr: 'smile' }); kid('fila3', a3(CR, [3.1, 0, 1.0]), { expr: f > sec(4.6) ? 'laugh' : 'smile' }); break;
    case 'domador': out.push(C(T, f, 'domador', { seed: 41, expr: 'stubborn', R: 'up', L: 'hip' }, a3(CR, [-3.4, 0, -3.0]))); break;
    case 'cachorro': kid('aluna', a3(PT, [-3.5, 0, -1.5]), { expr: 'laugh', L: 'belly', R: 'point' }); kid('aluno2', a3(PT, [4.5, 0, -1.8]), { expr: 'shock' }); break;
    case 'lucas': case 'borracha': {
      const k = S.id === 'borracha' && f > sec(29.6);
      kid('lucas', a3(CR, [0, 0, -1.0]), { expr: k ? 'grin' : f > sec(18.7) ? 'stubborn' : 'nervous', R: 'reach', L: 'hip' });
      kid('aluna', a3(CR, [-1.6, 0, -2.2]), { expr: S.id === 'lucas' && f > sec(20.5) ? 'smug' : 'smile', look: 0.6 }); kid('fila3', a3(CR, [1.7, 0, -2.2]), { expr: 'neutral', look: -0.6 }); break; }
    case 'minhoca': KIDS.forEach(([w], i) => kid(w, a3(PT, [-3 + i * 2, 0, 1.5]), { expr: i === 0 ? 'nervous' : 'laugh', R: 'up', L: i % 2 ? 'belly' : 'hip' })); break;
    case 'apaga': if (f < sec(35.0)) KIDS.forEach(([w], i) => kid(w, a3(PT, [-3 + i * 2, 0, 2.5]), { expr: 'shock', L: 'cheek', R: 'cheek' })); break;
    case 'branco': KIDS.forEach(([w], i) => kid(w, a3(VD, [-1.8 + i * 1.2, 0, 0.3 - (i % 2) * 0.3]), { expr: i === 0 ? 'nervous' : 'neutral', look: q(Math.sin(f * 0.05 + i), 1) })); break;
    case 'nova': KIDS.forEach(([w], i) => kid(w, a3(VD, [-1.8 + i * 1.2, 0, 1.6]), { expr: f > sec(46.4) ? 'laugh' : 'grin', R: 'up', L: 'hip' })); break;
    case 'prova': KIDS.forEach(([w], i) => kid(w, a3(VD, [-1.8 + i * 1.2, 0, 0.3]), { expr: f > sec(50.8) ? 'laugh' : 'grin', R: 'up', L: 'up' })); break;
  }
  return out;
};

const frogDoodle = (T) => (p) => T.fxFrog(p, 'smug', 0);
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const add = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, x, y, w, sc, ex, dist = 1.2) => { if (sc <= 0.01) return; const r = scr(c, x, y, dist, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  const t = (f % 120) / 120;
  if (S.id === 'hook') {
    if (f < sec(4.6)) ui('nb', (p) => T.fxNotebook(p, frogDoodle(T)), 0, -0.3, 0.75, pop(f, 20));
    if (f > sec(4.2)) ui('bell' + q(t, 2), (p) => T.fxBell(p, q(t, 2)), 0.45, 0.6, 0.35, pop(f, sec(4.2)));
    if (f > sec(4.6)) { const hop = Math.abs(Math.sin((f - sec(4.6)) * 0.25)) * 0.5; add('frogalive', (p) => T.fxFrog(p, 'smug', 0), a3(CR, [0.2, 0.8 + hop, -1.6]), 0.5 * pop(f, sec(4.6))); }
  }
  if (S.id === 'domador') { ui('aula', (p) => T.fxLabel(p, [['AULA DE DESENHO', 50, '#241726']], '#fff6d8', 560), 0, 0.62, 0.85, pop(f, 165));
    const hop = Math.abs(Math.sin(f * 0.25)) * 0.6; add('frog2', (p) => T.fxFrog(p, 'shock', 0), a3(CR, [-2.4, hop, -2.2]), 0.55); }
  if (S.id === 'leao') { ui('leao', (p) => T.fxLabel(p, [['PROIBIDO', 100, '#e0302c'], ['DESENHAR LEÃO', 64, '#241726']], '#fff6d8', 560), 0, 0.15, 0.85, pop(f, 258) * (1 + wig(f, 258, 0.06)));
    ui('xx', (p) => T.fxX(p), 0, -0.45, 0.4, pop(f, sec(9.6))); }
  if (S.id === 'cachorro') { const x = -3.4 + (f - 320) * 0.036; add('dog' + q(t * 4 % 1, 1), (p) => T.fxDog6(p, q(t * 4 % 1, 1)), a3(PT, [x, 0, 0.4]), 0.85, { blob: true, ground: 0 });
    ui('6p', (p) => T.fxLabel(p, [['6 PERNAS', 90, '#e0302c']], '#fff6d8', 480), 0, 0.62, 0.65, pop(f, sec(13.4))); }
  if (S.id === 'lucas') { ui('nbd', (p) => T.fxNotebook(p, (pp) => T.fxWorm(pp, 0)), 0.3, -0.35, 0.6, pop(f, sec(19.6)));
    ui('drag', (p) => T.fxLabel(p, [['UM DRAGÃO?', 80, '#241726']], '#fff6d8', 480), -0.2, 0.62, 0.65, pop(f, sec(21.0))); }
  if (S.id === 'minhoca') { const wx = -3 + (f - 681) * 0.05, wy = 3.2 + Math.sin(f * 0.1) * 0.4;
    add('worm' + q(t * 3 % 1, 2), (p) => T.fxWorm(p, q(t * 3 % 1, 2)), a3(PT, [wx, wy, 0]), 1.4);
    if (f > sec(24.0)) add('conf' + q(t, 2), (p) => T.fxConfetti(p, q(t, 2)), a3(PT, [wx + 0.8, wy - 0.4, 0.2]), 1.8);
    if (f < sec(23.6)) ui('bell2' + q(t, 2), (p) => T.fxBell(p, q(t, 2)), 0.45, 0.62, 0.32, pop(f, 682)); }
  if (S.id === 'borracha') { if (f < sec(30.6)) ui('nbe', (p) => T.fxNotebook(p, (pp) => T.fxEraser(pp)), 0.25, -0.35, 0.62, pop(f, sec(27.6)));
    if (f > sec(30.6)) ui('big', (p) => T.fxEraser(p), 0, 0.1, 1.6, pop(f, sec(30.6), 1e9, 14));
    if (f > sec(29.6)) ui('grande', (p) => T.fxLabel(p, [['GRANDE DEMAIS', 70, '#e0302c']], '#fff6d8', 520), 0, 0.66, 0.75, pop(f, sec(29.6))); }
  if (S.id === 'apaga') {
    const k = clamp((f - sec(31.7)) / (sec(38.4) - sec(31.7)));
    add('eraser', (p) => T.fxEraser(p), a3(PT, [-10 + 20 * k, 1.5 + Math.sin(f * 0.3) * 0.4, -2]), 3.2, { order: 7 });
    if (f < sec(33.95)) { const wx = -3 + (f - 951) * 0.04; add('wormx', (p) => T.fxWorm(p, 0.3), a3(PT, [wx, 3.4, 0]), 1.2); }
    ui('wipe' + q(k, 2), (p) => T.fxWipe(p, q(k, 2)), 0, -0.05, 1.25, 1, { order: 8 }, 1.4);
    [['A MINHOCA', 33.95], ['A QUADRA', 35.11], ['A CANTINA', 35.82], ['A SALA DOS PROFESSORES', 36.7]].forEach(([s, t0], i) => {
      if (f > sec(t0)) ui('lb' + i, (p) => T.fxLabel(p, [[s, i === 3 ? 36 : 60, '#241726']], '#fff6d8', 560), 0, 0.62 - i * 0.2, 0.75, pop(f, sec(t0)), { order: 10 }, 1.0); });
  }
  if (S.id === 'branco') ui('cad', (p) => T.fxNotebook(p, null), 0, -0.55, 0.42, pop(f, sec(42.6)));
  if (S.id === 'nova') { add('school', (p) => T.fxCrookedSchool(p), a3(VD, [0, 0, -3]), 4.2 * pop(f, sec(44.6), 1e9, 14), { blob: false, order: 3 });
    if (f > sec(47.4)) ui('escorr', (p) => T.fxLabel(p, [['ESCORREGADOR', 64, '#e0302c']], '#fff6d8', 520), 0, 0.66, 0.75, pop(f, sec(47.4))); }
  if (S.id === 'prova') { add('school2', (p) => T.fxCrookedSchool(p), a3(VD, [0, 0, -3]), 4.2, { order: 3 });
    ui('prova', (p) => T.fxLabel(p, [['SALA DE PROVA?', 70, '#241726']], '#fff6d8', 540), 0, 0.62, 0.8, pop(f, sec(49.6)));
    ui('x', (p) => T.fxX(p), 0.5, 0.35, 0.3, pop(f, sec(50.6))); }
  return out;
};
