// "serie-joaozinho-2" — 56.1 s, 1683 frames. End card ("PARTE 3 / NO PERFIL") freeze from f1637.
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1683;
const CP = [260, 0, 220];
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const PA = CP, SA = a3(CP, [80, 0, 0]), BJ = a3(CP, [-45, 0, 0]);
export const SHOTS = [
  { id: 'hook', a: 0, b: 254, light: 'day' },
  { id: 'fila', a: 255, b: 452, light: 'day' },
  { id: 'danca', a: 453, b: 689, light: 'day' },
  { id: 'likes', a: 690, b: 938, light: 'day' },
  { id: 'kleber', a: 939, b: 1143, light: 'day' },
  { id: 'noite', a: 1144, b: 1346, light: 'night' },
  { id: 'dm2', a: 1347, b: 1441, light: 'night' },
  { id: 'otavio', a: 1442, b: 1682, light: 'day' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  day: { ...base, az: 140, el: 55, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.3, sun: '#fff1dc', sunI: 2.3, fog: '#cadcf0', fogNear: 60, fogFar: 700, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.2, shadowExt: 14 },
  night: { ...base, az: 200, el: 45, sky: '#7a8ad0', ground: '#2a2a40', hemi: 1.0, sun: '#b8c4f0', sunI: 0.9, fog: '#1a2048', fogNear: 30, fogFar: 260, skyTop: '#0c1030', skyHor: '#2a3470', sat: 1.0, vig: 0.4, shadowExt: 12 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

const CAMS = {
  hook: [{ f: 0, pos: a3(PA, [1.2, 1.9, 6.6]), look: a3(PA, [0, 1.5, -1]), fov: 46 }, { f: 254, pos: a3(PA, [0.5, 1.7, 4.2]), look: a3(PA, [0, 1.5, -0.5]), fov: 44 }],
  fila: [{ f: 255, pos: a3(BJ, [2.2, 1.9, 5.6]), look: a3(BJ, [-0.4, 1.2, -2.6]), fov: 50 }, { f: 377, pos: a3(BJ, [1.4, 1.8, 4.4]), look: a3(BJ, [-0.6, 1.2, -2.6]), fov: 48 },
    { f: 378, pos: a3(BJ, [-0.6, 1.6, 2.2]), look: a3(BJ, [-1.4, 1.4, -2.6]), fov: 44 }, { f: 452, pos: a3(BJ, [-0.8, 1.6, 1.6]), look: a3(BJ, [-1.4, 1.4, -2.6]), fov: 42 }],
  danca: [{ f: 453, pos: a3(BJ, [0.2, 1.4, 5.0]), look: a3(BJ, [0, 1.6, 0.5]), fov: 48 }, { f: 497, pos: a3(BJ, [0.4, 1.3, 4.6]), look: a3(BJ, [0, 1.9, 0]), fov: 50 }, { f: 620, pos: a3(BJ, [1.0, 1.1, 3.9]), look: a3(BJ, [0, 2.0, 0]), fov: 50 },
    { f: 621, pos: a3(BJ, [-2.0, 1.4, 3.4]), look: a3(BJ, [0.2, 1.4, -1.6]), fov: 54 }, { f: 689, pos: a3(BJ, [-1.7, 1.4, 3.0]), look: a3(BJ, [0.2, 1.4, -1.6]), fov: 54 }],
  likes: [{ f: 690, pos: a3(BJ, [0.6, 1.7, 1.2]), look: a3(BJ, [-1.0, 1.5, -3.2]), fov: 46 }, { f: 938, pos: a3(BJ, [0.2, 1.65, 0.3]), look: a3(BJ, [-1.0, 1.5, -3.2]), fov: 44 }],
  kleber: [{ f: 939, pos: a3(SA, [0.4, 1.6, 4.6]), look: a3(SA, [0.4, 1.55, 0]), fov: 44 }, { f: 1143, pos: a3(SA, [0.4, 1.6, 3.6]), look: a3(SA, [0.4, 1.55, 0]), fov: 42 }],
  noite: [{ f: 1144, pos: a3(PA, [-2.0, 2.0, 0.5]), look: a3(PA, [-5.4, 1.2, -6.6]), fov: 48 }, { f: 1346, pos: a3(PA, [-4.0, 1.6, -3.4]), look: a3(PA, [-5.2, 1.3, -6.8]), fov: 46 }],
  dm2: [{ f: 1347, pos: a3(PA, [-3.4, 1.5, -2.6]), look: a3(PA, [-5.2, 1.4, -6.8]), fov: 50 }, { f: 1441, pos: a3(PA, [-3.8, 1.5, -3.2]), look: a3(PA, [-5.2, 1.4, -6.8]), fov: 50 }],
  otavio: [{ f: 1442, pos: a3(SA, [-1.2, 1.7, 2.0]), look: a3(SA, [-2.7, 1.5, -4.6]), fov: 46 }, { f: 1636, pos: a3(SA, [-2.3, 1.65, -0.6]), look: a3(SA, [-2.7, 1.5, -4.6]), fov: 44 }, { f: 1682, pos: a3(SA, [-2.32, 1.65, -0.64]), look: a3(SA, [-2.7, 1.5, -4.6]), fov: 44 }],
};
const KICKS = [{ f: sec(16.6), a: 0.02 }, { f: sec(23.0), a: 0.03 }, { f: sec(42.5), a: 0.04 }, { f: sec(44.9), a: 0.03 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const c = camAt(f); return { focus: d3(c.pos, c.look), cinf: 6, near: 0 }; };
export const worldAt = (f) => ({});

const QUEUE = [[-3.6, -3.3], [-2.4, -3.2], [-0.6, -3.3], [0.8, -3.2], [2.2, -3.3], [3.6, -3.2]];
const FILA = ['fila1', 'colega2', null, 'fila3', 'colega1', 'fila4'];
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], who = (w, pos, o, s = 0.9) => out.push(C(T, f, w, { seed: 11 + w.length * 3, ...o }, pos, { s }));
  switch (S.id) {
    case 'hook': who('joaozinho', a3(PA, [0, 0, 0.3]), { expr: f > sec(6.2) ? 'grin' : f > sec(1.6) ? 'nervous' : 'neutral', R: 'reach', L: 'hip', look: 0.3 });
      who('colega1', a3(PA, [-2.8, 0, -2.0]), { expr: 'smile' }, 0.85); who('colega3', a3(PA, [3.0, 0, -2.4]), { expr: 'smile', look: -0.4 }, 0.85); break;
    case 'fila': {
      const close = f >= 378;
      QUEUE.forEach(([x, z], i) => { if (FILA[i]) who(FILA[i], a3(BJ, [x, 0, z + 0.6]), { expr: 'smile', look: i < 2 ? 0.4 : -0.4, seed: 20 + i }, 0.85); });
      who('joaozinho', a3(BJ, [-1.4, 0, -2.4]), { expr: close ? 'nervous' : f > sec(9.9) ? 'shock' : 'neutral', R: close ? 'temple' : 'reach', L: close ? 'cheek' : 'hang', look: 0.2 }, 0.9);
      who('neide', a3(BJ, [-2.4, 0, -5.4]), { expr: 'smile' }, 0.85); break; }
    case 'danca': {
      const up = f >= sec(16.6), film = f >= sec(20.7) || f >= 621;
      QUEUE.forEach(([x, z], i) => { if (FILA[i]) who(FILA[i], a3(BJ, [x, 0, z + 0.6]), { expr: up ? (i % 2 ? 'laugh' : 'grin') : 'smile', R: film ? 'reach' : 'hang', look: x > 0 ? -0.5 : 0.5, seed: 20 + i }, 0.85); });
      who('neide', a3(BJ, [-2.4, 0, -5.4]), { expr: up ? 'laugh' : 'smile' }, 0.85);
      if (!up) who('joaozinho', a3(BJ, [0, 0, 1.6]), { expr: f > sec(15.1) ? 'relief' : 'nervous', R: 'belly', L: 'hang' });
      else { const ph = Math.floor((f - sec(16.6)) / 7) % 4, A = ['up', 'wave', 'hip', 'up'][ph], B = ['wave', 'up', 'up', 'hip'][ph];
        who('joaozinho', a3(BJ, [0, 0.86, 0]), { expr: ph % 2 ? 'grin' : 'nervous', R: A, L: B, tilt: q(Math.sin(f * 0.45) * 6, 1), bob: q(Math.abs(Math.sin(f * 0.45)) * 0.04, 3) }); }
      break; }
    case 'likes': who('joaozinho', a3(BJ, [-1.0, 0, -2.9]), { expr: f > sec(29.0) ? 'nervous' : f > sec(26.2) ? 'pained' : 'grin', R: 'reach', L: f > sec(26.2) && f < sec(29.0) ? 'cheek' : 'hip', look: 0.2 }, 0.9);
      who('neide', a3(BJ, [-2.2, 0, -5.4]), { expr: 'smile', look: 0.4 }, 0.85); break;
    case 'kleber': who('kleber', a3(SA, [0.4, 0, 0.2]), { expr: f > sec(32.6) ? 'shock' : f > sec(31.3) ? 'laugh' : 'smug', R: 'reach', L: f > sec(33.8) ? 'cheek' : 'hip' });
      who('colega3', a3(SA, [-1.6, 0, -2.6]), { expr: 'smile', look: 0.5 }, 0.85); who('colega2', a3(SA, [2.2, 0, -2.8]), { expr: 'smile', look: -0.5 }, 0.85); break;
    case 'noite': case 'dm2': {
      const drop = f >= sec(42.5);
      who('joaozinho', a3(PA, [-5.2, 0, -6.6]), { expr: drop ? 'shock' : f > sec(41.06) ? 'dazed' : f > sec(38.6) ? 'neutral' : 'smile', R: drop ? 'cheek' : 'reach', L: drop ? 'cheek' : 'hang', look: 0.3 }, 0.9); break; }
    case 'otavio': {
      who('otavio', a3(SA, [-2.7, 0, -4.6]), { expr: 'stern', L: 'cross', R: 'cross' }, 0.95); break; }
  }
  return out;
};

const GREEN = '#3cc060', RED = '#e0302c', INKC = '#241726';
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const ui = (k, draw, x, y, w, sc, ex, dist = 1.2) => { if (sc <= 0.01) return; const r = scr(c, x, y, dist, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  const add = (k, draw, pos, s) => { if (s > 0.01) out.push(FX(k, draw, pos, s)); };
  // fixed HUD: PARTE 2 badge + money counter
  ui('badge', (p) => T.fxBadge(p, 'PARTE 2'), -0.6, 0.84, 0.3, pop(f, 4), { order: 11 }, 1.0);
  { const tem = f > sec(24.9) ? '903' : '3'; ui('cnt' + tem, (p) => T.fxCounter(p, tem, GREEN), 0.4, 0.84, 0.5, pop(f, 4) * (1 + wig(f, sec(24.9), 0.08)), { order: 11 }, 1.0); }
  if (S.id === 'hook') {
    const st = f > sec(6.2) ? 2 : f > sec(3.97) ? 1 : 0;
    const L = [[['...', 90, '#8a8690']], [['1 DESAFIO', 70, INKC], ['POR DIA', 70, INKC]], [['1 DESAFIO POR DIA', 50, INKC], ['CUMPRIU =', 60, GREEN], ['CURTIDA', 60, GREEN]]][st];
    if (f > sec(1.6)) ui('dm' + st, (p) => T.fxDM(p, 'anônimo', L), 0, 0.32, 0.66, pop(f, sec(1.6)) * (1 + wig(f, sec([1.6, 3.97, 6.2][st]), 0.05)));
    if (f > sec(7.0)) ui('heart', (p) => T.fxHeart(p), 0.55, -0.2, 0.26, pop(f, sec(7.0)));
  }
  if (S.id === 'fila') {
    if (f < 378) ui('d1', (p) => T.fxLabel(p, [['DESAFIO 1', 64, RED], ['DANÇAR NA FILA', 58, INKC], ['DO BANDEJÃO', 58, INKC]], '#fff6d8', 560), 0, 0.42, 0.74, pop(f, sec(8.55)));
    else ui('nunca', (p) => T.fxLabel(p, [['NUNCA DANÇOU', 64, RED], ['NA VIDA', 64, INKC]], '#fff6d8', 540), 0, 0.45, 0.7, pop(f, sec(13.2)) * (1 + wig(f, sec(13.2), 0.05)));
  }
  if (S.id === 'danca') {
    if (f < sec(16.6) && f > sec(15.1)) ui('resp', (p) => T.fxLabel(p, [['RESPIRA...', 70, INKC]], '#fff6d8', 480), 0, 0.42, 0.5, pop(f, sec(15.2)));
    if (f >= sec(16.6) && f < 621) { const k = (f % 40) / 40; ui('vent' + q(k, 1), (p) => T.fxLabel(p, [['VENTILADOR', 60, INKC], ['QUEBRADO', 60, RED]], '#fff6d8', 500), 0.0, 0.42 + Math.sin(k * 6.28) * 0.005, 0.55, pop(f, sec(18.3))); }
    if (f >= 621) {
      QUEUE.forEach(([x, z], i) => { if (!FILA[i]) return; const bx = x > 0 ? -0.36 : 0.36; add('rec' + i, (p) => T.fxRec(p), a3(BJ, [x + bx * 0.85, 0.95, z + 0.9]), 0.28 * pop(f, 621 + i * 3)); });
      ui('filmou', (p) => T.fxLabel(p, [['A FILA INTEIRA', 58, INKC], ['FILMOU', 76, RED]], '#fff6d8', 520), 0, 0.45, 0.56, pop(f, 624));
    }
  }
  if (S.id === 'likes') {
    const lk = f > sec(23.0) ? '900 curtidas' : '0 curtidas';
    const img = (p) => { p.poly([[230, 470], [370, 470], [380, 500], [220, 500]], '#d9b07a', 6); p.ell(300, 370, 40, 46, '#f5c9a0', 5); p.poly([[260, 470], [270, 410], [330, 410], [340, 470]], '#3f7fd0', 5); p.stroke([[270, 420], [220, 340]], 12); p.stroke([[330, 420], [385, 345]], 12); };
    ui('ph' + lk, (p) => T.fxPhone(p, (pp) => T.scrPost(pp, lk.split(' ')[0], img)), 0.55, -0.45, 0.34, pop(f, 692) * (1 + wig(f, sec(23.0), 0.06)));
    if (f > sec(23.0)) ui('900', (p) => T.fxLabel(p, [['900', 150, GREEN], ['CURTIDAS', 64, INKC]], '#fff6d8', 480), -0.35, 0.45, 0.48, pop(f, sec(23.0)) * (1 + wig(f, sec(23.0), 0.06)));
    if (f > sec(24.9)) ui('coin', (p) => T.fxCoin(p, '+900'), 0.45, 0.47, 0.3, pop(f, sec(24.9)));
    if (f > sec(26.4) && f < sec(29.0)) ui('feijao', (p) => T.fxLabel(p, [['CHOROU NA FRENTE', 50, INKC], ['DO FEIJÃO', 64, '#8a5a34']], '#fff6d8', 560), 0, 0.16, 0.6, pop(f, sec(26.4)));
    if (f > sec(29.0)) ui('faltam', (p) => T.fxLabel(p, [['FALTAM', 64, INKC], ['R$ 3.097', 96, RED]], '#fff6d8', 500), 0, 0.16, 0.52, pop(f, sec(29.0)) * (1 + wig(f, sec(29.0), 0.06)));
  }
  if (S.id === 'kleber') {
    const img = (p) => { p.ell(300, 370, 40, 46, '#f5c9a0', 5); p.poly([[260, 470], [270, 410], [330, 410], [340, 470]], '#3f7fd0', 5); p.stroke([[270, 420], [220, 340]], 12); p.stroke([[330, 420], [385, 345]], 12); };
    ui('kph', (p) => T.fxPhone(p, (pp) => T.scrPost(pp, '900', img)), 0.55, -0.4, 0.32, pop(f, 945));
    if (f > sec(32.4)) ui('stop', (p) => T.fxLabel(p, [['PAROU DE RIR', 64, RED]], '#fff6d8', 500), -0.2, 0.5, 0.52, pop(f, sec(32.4)));
    if (f > sec(33.9)) ui('rank', (p) => T.fxLabel(p, [['CURTIDAS HOJE', 50, INKC], ['JOÃOZINHO 900', 54, GREEN], ['KLÉBER 850', 54, RED]], '#fff6d8', 560), -0.2, 0.28, 0.62, pop(f, sec(33.9)) * (1 + wig(f, sec(33.9), 0.05)));
  }
  if (S.id === 'noite' || S.id === 'dm2') {
    ui('moon', (p) => T.fxSun(p, 1), 0.62, 0.55, 0.22, 1, { order: 8 });
    if (f > sec(38.6) && f < sec(42.5)) { const sh = f < sec(39.4) ? Math.sin(f * 2.2) : 0; ui('ding' + q(sh, 1) + (f > sec(41.06) ? 'r' : ''), (p) => T.fxPhone(p, (pp) => { pp.poly([[150, 190], [450, 190], [450, 790], [150, 790]], '#fbfbf6', 0); pp.ell(300, 330, 50, 50, '#b8b4be', 6); pp.poly([[170, 430], [430, 430], [430, 560], [170, 560]], '#e8e4ee', 0); pp.poly([[170, 590], [400, 590], [400, 700], [170, 700]], '#e8e4ee', 0); }, q(sh, 1)), 0.4, 0.05, 0.36, pop(f, sec(38.6)));
      ui('d2', (p) => T.fxLabel(p, [['2º DESAFIO', 74, RED]], '#fff6d8', 480), -0.1, 0.48, 0.5, pop(f, sec(39.6))); }
    if (f > sec(41.06) && f < sec(42.5)) ui('rele', (p) => T.fxBig(p, f > sec(41.8) ? 'RELÊ...' : 'LÊ...', 130, '#ffffff'), -0.35, 0.25, 0.4, 1);
    if (f >= sec(42.5) && f < 1347) { const k = clamp((f - sec(42.5)) / 14); const g = (p) => { p.g.save(); p.g.translate(300, 500); p.g.rotate(k * 2.4); p.g.translate(-300, -500); T.fxPhone(p, null); p.g.restore(); };
      ui('fall' + q(k, 2), g, 0.1, 0.05 - k * 0.55, 0.3, 1); if (f > sec(42.8)) ui('plaft', (p) => T.fxBig(p, 'PLAFT!', 150, '#f2c23a'), 0.0, -0.55, 0.45, pop(f, sec(42.9))); }
    if (S.id === 'dm2') ui('dm2', (p) => T.fxDM(p, 'anônimo', [['DESAFIO 2:', 60, RED], ['FOTO COM O', 56, INKC], ['PROF. OTÁVIO', 56, INKC], ['SORRINDO', 64, GREEN]]), 0, 0.42, 0.66, pop(f, 1349) * (1 + wig(f, sec(46.6), 0.05)));
  }
  if (S.id === 'otavio') {
    if (f > sec(48.1)) ui('30', (p) => T.fxLabel(p, [['SEM SORRIR', 60, INKC], ['HÁ 30 ANOS', 74, RED]], '#fff6d8', 500), 0.3, 0.5, 0.5, pop(f, sec(48.2)) * (1 + wig(f, sec(49.6), 0.05)));
    if (f > sec(50.84)) ui('ban', (p) => T.fxBanner(p, 'FESTA DE', 'APOSENTADORIA'), 0, -0.6, 0.7, pop(f, sec(50.9)));
    if (f > sec(53.25)) ui('adiada', (p) => T.fxStamp(p, 'ADIADA', 110), 0.05, -0.62, 0.62, pop(f, sec(53.3), 1e9, 5) * (1 + wig(f, sec(53.3), 0.1)), { order: 10 }, 1.1);
  }
  return out;
};
