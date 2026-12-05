// "serie-joaozinho-3" — 53.9 s, 1617 frames. End card ("PARTE 4 / NO PERFIL") freeze from f1565.
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1617;
const CP = [260, 0, 220];
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const PA = CP, SA = a3(CP, [80, 0, 0]);
export const SHOTS = [
  { id: 'hook', a: 0, b: 170, light: 'day' },
  { id: 'piada', a: 171, b: 280, light: 'day' },
  { id: 'cao', a: 281, b: 414, light: 'day' },
  { id: 'livia', a: 415, b: 554, light: 'day' },
  { id: 'gravata', a: 555, b: 688, light: 'day' },
  { id: 'costas', a: 689, b: 825, light: 'day' },
  { id: 'queda', a: 826, b: 949, light: 'day' },
  { id: 'sorriu', a: 950, b: 1058, light: 'day' },
  { id: 'foto', a: 1059, b: 1274, light: 'day' },
  { id: 'noite', a: 1275, b: 1390, light: 'night' },
  { id: 'susp', a: 1391, b: 1616, light: 'night' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  day: { ...base, az: 140, el: 55, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.3, sun: '#fff1dc', sunI: 2.3, fog: '#cadcf0', fogNear: 60, fogFar: 700, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.2, shadowExt: 14 },
  night: { ...base, az: 200, el: 45, sky: '#7a8ad0', ground: '#2a2a40', hemi: 1.0, sun: '#b8c4f0', sunI: 0.9, fog: '#1a2048', fogNear: 30, fogFar: 260, skyTop: '#0c1030', skyHor: '#2a3470', sat: 1.0, vig: 0.4, shadowExt: 12 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

// classroom positions
const OT = a3(SA, [-1.25, 0, -4.4]), JO = a3(SA, [0.15, 0, -3.9]);
// patio positions (fountain at PA + [0,0,-3], rim radius ~2.7)
const OTP = a3(PA, [-2.6, 0, 1.6]), LIP = a3(PA, [2.6, 0, 1.4]);
const CAMS = {
  hook: [{ f: 0, pos: a3(SA, [-0.9, 1.7, 1.2]), look: a3(OT, [0, 1.45, 0]), fov: 46 }, { f: 170, pos: a3(SA, [-1.1, 1.65, -1.0]), look: a3(OT, [0, 1.5, 0]), fov: 44 }],
  piada: [{ f: 171, pos: a3(SA, [-0.2, 1.6, 1.4]), look: a3(SA, [-0.55, 1.3, -4.1]), fov: 54 }, { f: 280, pos: a3(SA, [-0.3, 1.6, 0.9]), look: a3(SA, [-0.55, 1.3, -4.1]), fov: 54 }],
  cao: [{ f: 281, pos: a3(SA, [-0.4, 1.6, 0.9]), look: a3(SA, [-0.55, 1.3, -4.1]), fov: 54 }, { f: 414, pos: a3(SA, [-0.45, 1.55, 0.4]), look: a3(SA, [-0.55, 1.3, -4.1]), fov: 54 }],
  livia: [{ f: 415, pos: a3(SA, [3.05, 1.6, 3.6]), look: a3(SA, [3.05, 1.3, -1.3]), fov: 54 }, { f: 554, pos: a3(SA, [3.05, 1.6, 3.0]), look: a3(SA, [3.05, 1.3, -1.3]), fov: 54 }],
  gravata: [{ f: 555, pos: a3(OT, [0.3, 1.6, 3.6]), look: a3(OT, [0, 1.5, 0]), fov: 42 }, { f: 688, pos: a3(OT, [0.15, 1.55, 2.6]), look: a3(OT, [0, 1.5, 0]), fov: 42 }],
  costas: [{ f: 689, pos: a3(PA, [0.8, 1.7, 9.5]), look: a3(PA, [0.4, 1.2, 0]), fov: 46 }, { f: 825, pos: a3(PA, [0.6, 1.8, 8.4]), look: a3(PA, [0.3, 1.1, -1.0]), fov: 48 }],
  queda: [{ f: 826, pos: a3(PA, [0.4, 1.8, 6.0]), look: a3(PA, [0.3, 1.1, -1.2]), fov: 48 }, { f: 949, pos: a3(PA, [0.4, 1.8, 3.8]), look: a3(PA, [0.35, 1.3, -1.8]), fov: 46 }],
  sorriu: [{ f: 950, pos: a3(OTP, [0.5, 1.6, 4.2]), look: a3(OTP, [0, 1.5, 0]), fov: 44 }, { f: 1058, pos: a3(OTP, [0.25, 1.55, 2.6]), look: a3(OTP, [0, 1.55, 0]), fov: 42 }],
  foto: [{ f: 1059, pos: a3(PA, [3.6, 1.7, 6.4]), look: a3(PA, [1.6, 1.2, -0.4]), fov: 48 }, { f: 1274, pos: a3(PA, [3.2, 1.7, 5.6]), look: a3(PA, [1.6, 1.2, -0.4]), fov: 48 }],
  noite: [{ f: 1275, pos: a3(PA, [-2.0, 2.0, 0.5]), look: a3(PA, [-5.4, 1.2, -6.6]), fov: 48 }, { f: 1390, pos: a3(PA, [-3.4, 1.7, -2.6]), look: a3(PA, [-5.2, 1.3, -6.8]), fov: 46 }],
  susp: [{ f: 1391, pos: a3(PA, [-3.4, 1.5, -2.6]), look: a3(PA, [-5.2, 1.4, -6.8]), fov: 50 }, { f: 1564, pos: a3(PA, [-3.9, 1.5, -3.3]), look: a3(PA, [-5.2, 1.4, -6.8]), fov: 50 }, { f: 1616, pos: a3(PA, [-3.92, 1.5, -3.32]), look: a3(PA, [-5.2, 1.4, -6.8]), fov: 50 }],
};
const FALL = 845;
const KICKS = [{ f: sec(8.43), a: 0.02 }, { f: FALL, a: 0.05 }, { f: sec(33.3), a: 0.02 }, { f: sec(46.43), a: 0.04 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; c.shadowAt = c.look;
  if (f >= sec(35.6) && f < sec(35.6) + 10) c.flash = q(0.85 * (1 - (f - sec(35.6)) / 10), 2); return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const c = camAt(f); return { focus: d3(c.pos, c.look), cinf: 6, near: 0 }; };
export const worldAt = (f) => ({});

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], who = (w, pos, o, s = 0.9) => out.push(C(T, f, w, { seed: 11 + w.length * 3, ...o }, pos, { s }));
  switch (S.id) {
    case 'hook': who('otavio', OT, { expr: 'stern', L: 'cross', R: 'cross' }, 0.95);
      who('colega1', a3(SA, [-4.2, 0, 1.2]), { expr: 'nervous', look: 0.4 }, 0.85); who('colega2', a3(SA, [1.4, 0, 1.4]), { expr: 'nervous', look: -0.4 }, 0.85); break;
    case 'piada': who('otavio', OT, { expr: 'stern', L: 'cross', R: 'cross' }, 0.95);
      who('joaozinho', JO, { expr: f > sec(8.43) ? 'nervous' : 'grin', R: f > sec(8.43) ? 'temple' : 'wave', L: 'hip', look: -0.5 }); break;
    case 'cao': who('otavio', OT, { expr: 'stern', L: f > sec(11.18) ? 'reach' : 'cross', R: 'cross' }, 0.95);
      who('joaozinho', JO, { expr: f > sec(11.6) ? 'shock' : 'grin', R: 'reach', L: 'reach', look: -0.5 }); break;
    case 'livia': who('joaozinho', a3(SA, [2.5, 0, -1.4]), { expr: 'pained', R: 'cheek', L: 'hang', look: 0.4 });
      who('livia', a3(SA, [3.6, 0, -1.2]), { expr: f > sec(16.5) ? 'grin' : 'smile', R: f > sec(16.5) ? 'up' : 'hip', L: 'hang', look: -0.5 }, 0.88); break;
    case 'gravata': who('otavio', OT, { expr: f > sec(19.94) ? 'smug' : 'stern', L: f > sec(19.94) ? 'belly' : 'cross', R: 'cross' }, 0.95); break;
    case 'costas': { const k = ramp(f, 721, 825), z = lerp(4.2, 0.2, k);
      who('joaozinho', a3(PA, [0.4, 0, z]), { expr: f > sec(26.19) ? 'dazed' : 'pained', R: 'temple', L: 'hang', look: 0.2, bob: q(Math.abs(Math.sin(f * 0.35)) * 0.03, 3) });
      who('otavio', OTP, { expr: 'stern', L: 'cross', R: 'cross' }, 0.95); who('livia', LIP, { expr: f > 790 ? 'shock' : 'neutral', R: f > 790 ? 'cheek' : 'hang', L: 'hang', look: -0.6 }, 0.88); break; }
    case 'queda': { const k = clamp((f - 826) / (FALL - 826)), y = f < FALL ? lerp(0, 0.9, Math.sin(k * Math.PI) ) * (1 - k) + 0.7 * k * k : 0.25, z = f < FALL ? lerp(0.2, -1.8, k) : -1.8;
      who('joaozinho', a3(PA, [0.4, y, z]), { expr: f < FALL ? 'shock' : f > sec(30.08) ? 'dazed' : 'shock', R: 'up', L: 'up', tilt: f < FALL ? q(-k * 25, 1) : 0 });
      who('otavio', OTP, { expr: 'stern', L: 'cross', R: 'cross' }, 0.95); who('livia', LIP, { expr: 'shock', R: 'cheek', L: 'cheek', look: -0.6 }, 0.88); break; }
    case 'sorriu': who('otavio', OTP, { expr: f > sec(33.29) ? 'grin' : 'stern', L: f > sec(33.29) ? 'hip' : 'cross', R: f > sec(33.29) ? 'hip' : 'cross' }, 0.95); break;
    case 'foto': who('livia', LIP, { expr: f > sec(36.93) ? 'grin' : 'smile', R: 'reach', L: 'reach', look: -0.6 }, 0.88);
      who('joaozinho', a3(PA, [0.4, 0.25, -1.8]), { expr: f > sec(36.93) ? 'grin' : 'dazed', R: f > sec(39.17) ? 'up' : 'hang', L: f > sec(39.17) ? 'up' : 'hang' }); break;
    case 'noite': case 'susp': {
      const bad = f >= sec(46.43);
      who('joaozinho', a3(PA, [-5.2, 0, -6.6]), { expr: bad ? 'shock' : f > sec(44.61) ? 'neutral' : 'smile', R: bad ? 'cheek' : 'reach', L: bad ? 'cheek' : 'hang', look: 0.3 }, 0.9); break; }
  }
  return out;
};

const GREEN = '#3cc060', RED = '#e0302c', INKC = '#241726';
const puppy = (p, t = 0) => { const w = Math.sin(t * 0.8) * 30; p.stroke([[430, 560], [500 + w, 470]], 30, INKC); p.stroke([[430, 560], [500 + w, 470]], 16, '#d9a05a');
  p.ell(320, 600, 150, 100, '#d9a05a', 12); p.ell(220, 450, 110, 100, '#d9a05a', 12); p.ell(140, 400, 40, 70, '#8a5a34', 10); p.ell(300, 400, 40, 70, '#8a5a34', 10);
  p.dot(190, 440, 14); p.dot(250, 440, 14); p.ell(220, 490, 22, 16, INKC, 0); for (const x of [230, 300, 380]) p.ell(x, 690, 28, 22, '#d9a05a', 8); };
const tie = (p) => { p.poly([[250, 200], [350, 200], [320, 280], [280, 280]], '#8a5a34', 12); p.poly([[280, 280], [320, 280], [380, 760], [300, 860], [220, 760]], '#8a5a34', 12);
  for (let i = 0; i < 5; i++) p.stroke([[250, 360 + i * 100], [350, 330 + i * 100]], 10, '#c8a060'); };
const fontImg = (p) => { p.poly([[150, 470], [450, 470], [450, 600], [150, 600]], '#5aa6d6', 0); p.poly([[170, 470], [430, 470], [420, 520], [180, 520]], '#a8a49a', 6);
  p.ell(300, 380, 38, 44, '#f5c9a0', 5); p.poly([[262, 470], [270, 420], [330, 420], [338, 470]], '#3f7fd0', 5); p.stroke([[272, 430], [225, 350]], 12); p.stroke([[328, 430], [375, 350]], 12);
  p.ell(300, 320, 34, 22, '#f6f0dc', 5); p.poly([[330, 318], [352, 324], [330, 330]], '#f2a23a', 3); };
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const ui = (k, draw, x, y, w, sc, ex, dist = 1.2) => { if (sc <= 0.01) return; const r = scr(c, x, y, dist, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  const add = (k, draw, pos, s) => { if (s > 0.01) out.push(FX(k, draw, pos, s)); };
  // fixed HUD: PARTE 3 badge + money counter
  ui('badge', (p) => T.fxBadge(p, 'PARTE 3'), -0.6, 0.84, 0.3, pop(f, 4), { order: 11 }, 1.0);
  { const tem = f > sec(39.17) ? '2.903' : '903', col = f >= sec(46.43) ? RED : GREEN; ui('cnt' + tem + col, (p) => T.fxCounter(p, tem, col), 0.4, 0.84, 0.5, pop(f, 4) * (1 + wig(f, sec(39.17), 0.08) + wig(f, sec(46.43), 0.08)), { order: 11 }, 1.0); }
  if (S.id === 'hook') {
    if (f > sec(1.44)) ui('miss', (p) => T.fxDM(p, 'anônimo', [['DESAFIO 2:', 60, RED], ['FAZER O', 56, INKC], ['PROF. OTÁVIO', 56, INKC], ['SORRIR', 70, GREEN]]), 0, 0.36, 0.62, pop(f, sec(1.44), sec(3.6)));
    if (f > sec(3.73)) ui('ning', (p) => T.fxLabel(p, [['NINGUÉM NUNCA', 60, INKC], ['CONSEGUIU', 74, RED]], '#fff6d8', 520), 0, 0.4, 0.68, pop(f, sec(3.73)) * (1 + wig(f, sec(3.73), 0.05)));
  }
  if (S.id === 'piada') {
    if (f < sec(8.43)) ui('jk2', (p) => T.fxLabel(p, [['PIADA DE', 60, INKC], ['ENGENHEIRO', 66, '#3f6fb0']], '#fff6d8', 500), 0, 0.46, 0.7, pop(f, sec(5.9)));
    if (f >= sec(8.43)) ui('nada', (p) => T.fxBig(p, 'NADA.', 170, '#ffffff'), 0, 0.42, 0.6, pop(f, sec(8.43)) * (1 + wig(f, sec(8.43), 0.08)));
  }
  if (S.id === 'cao') {
    add('pup' + (f % 16 < 8 ? 0 : 1), (p) => puppy(p, f % 16 < 8 ? 0 : 3), a3(JO, [-0.05, 0.95, 0.4]), 0.42);
    if (f > sec(9.6) && f < sec(11.18)) ui('filhote', (p) => T.fxLabel(p, [['FILHOTE', 70, '#8a5a34']], '#fff6d8', 440), 0, 0.46, 0.55, pop(f, sec(9.6)));
    if (f >= sec(11.18)) ui('nota', (p) => T.fxPaper(p, '3'), -0.4, 0.22, 0.38, pop(f, sec(11.3)) * (1 + wig(f, sec(12.3), 0.08)));
    if (f >= sec(12.3)) ui('nota3', (p) => T.fxLabel(p, [['NOTA 3', 76, RED], ['PRO CACHORRO', 52, INKC]], '#fff6d8', 480), 0.25, 0.48, 0.6, pop(f, sec(12.3)));
  }
  if (S.id === 'livia') {
    if (f > sec(14.5)) ui('amiga', (p) => T.fxLabel(p, [['LÍVIA', 76, '#3a9a5a'], ['A ÚNICA AMIGA', 50, INKC]], '#fff6d8', 480), 0, 0.45, 0.62, pop(f, sec(14.5), sec(16.6)));
    if (f > sec(16.8)) ui('elog2', (p) => T.fxLabel(p, [['ELOGIA A', 60, INKC], ['GRAVATA!', 76, '#8a5a34']], '#fff6d8', 480), 0.0, 0.44, 0.66, pop(f, sec(16.8)) * (1 + wig(f, sec(17.4), 0.05)));
  }
  if (S.id === 'gravata') {
    if (f > sec(18.6)) ui('tie', tie, -0.55, -0.25, 0.3, pop(f, sec(18.6)));
    if (f > sec(19.94)) ui('cal', (p) => T.fxCal(p, 'DESDE', '1994', '#8a5a34'), 0.45, 0.3, 0.42, pop(f, sec(21.2)) * (1 + wig(f, sec(21.2), 0.08)));
    if (f > sec(19.94)) ui('mesma', (p) => T.fxLabel(p, [['É A MESMA', 64, INKC]], '#fff6d8', 440), -0.3, 0.55, 0.55, pop(f, sec(19.94)));
  }
  if (S.id === 'costas') {
    if (f < sec(26.19)) ui('desesp', (p) => T.fxLabel(p, [['DESESPERADO', 66, RED]], '#fff6d8', 520), 0, 0.5, 0.7, pop(f, 691));
    else ui('pens', (p) => T.fxThought(p, (pp) => T.fxBig(pp, '?!', 260, '#3f6fb0')), -0.35, 0.36, 0.34, pop(f, sec(26.19)));
  }
  if (S.id === 'queda') {
    const fl = f >= FALL;
    if (fl) { const k = clamp((f - FALL) / 20); add('spl' + q(k, 1), (p) => { const g = p.g; g.save(); g.globalAlpha = 1 - k * 0.7; for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 8), r = 180 + k * 160; p.ell(300 + Math.cos(a) * r, 700 + Math.sin(a) * r * 1.2, 40 - k * 15, 60 - k * 20, '#bfe6ff', 8); } g.restore(); }, a3(PA, [0.4, 0.2, -1.2]), 0.75); }
    if (fl) ui('splash', (p) => T.fxBig(p, 'SPLASH!', 125, '#5aa6d6'), 0, 0.45, 0.7, pop(f, FALL) * (1 + wig(f, FALL, 0.1)));
    if (f > sec(30.08)) { add('duck', (p) => T.fxDuck(p, Math.sin(f * 0.2)), a3(PA, [0.35, 1.68, -1.7]), 0.22); ui('pato', (p) => T.fxLabel(p, [['COM PATO', 64, INKC], ['E TUDO', 64, '#d9a020']], '#fff6d8', 440), 0, -0.4, 0.56, pop(f, sec(30.08))); }
  }
  if (S.id === 'sorriu') {
    if (f > sec(31.69) && f < sec(33.29)) ui('aconteceu', (p) => T.fxLabel(p, [['E AÍ...', 80, INKC]], '#fff6d8', 400), 0, 0.46, 0.4, pop(f, sec(31.7)));
    if (f >= sec(33.29)) { ui('sorriu', (p) => T.fxLabel(p, [['ELE', 60, INKC], ['SORRIU!', 96, GREEN]], '#fff6d8', 480), 0, 0.46, 0.62, pop(f, sec(33.29)) * (1 + wig(f, sec(33.29), 0.1)));
      ui('conf', (p) => T.fxConfetti(p, (f - sec(33.29)) / 30), 0, 0.05, 0.9, 1, { order: 8 }); }
  }
  if (S.id === 'foto') {
    const lk = f > sec(36.93) ? '2000' : '0';
    if (f > sec(35.6)) ui('ph' + lk, (p) => T.fxPhone(p, (pp) => T.scrPost(pp, lk, fontImg)), 0.5, -0.42, 0.34, pop(f, sec(35.7)) * (1 + wig(f, sec(36.93), 0.06)));
    if (f < sec(35.6)) ui('click', (p) => T.fxLabel(p, [['CLIQUE!', 76, INKC]], '#fff6d8', 400), 0.0, 0.45, 0.42, pop(f, sec(35.3)));
    if (f > sec(36.93) && f < sec(40.62)) ui('2000', (p) => T.fxLabel(p, [['2.000', 140, GREEN], ['CURTIDAS EM 1H', 50, INKC]], '#fff6d8', 500), -0.3, 0.45, 0.5, pop(f, sec(36.93)) * (1 + wig(f, sec(36.93), 0.06)));
    if (f > sec(39.17)) ui('coin', (p) => T.fxCoin(p, '+2000'), 0.45, 0.47, 0.3, pop(f, sec(39.17)));
    if (f > sec(40.62)) ui('faltam', (p) => T.fxLabel(p, [['FALTAM', 64, INKC], ['R$ 1.097', 96, RED]], '#fff6d8', 500), -0.25, 0.42, 0.52, pop(f, sec(40.62)) * (1 + wig(f, sec(40.62), 0.06)));
  }
  if (S.id === 'noite' || S.id === 'susp') {
    ui('moon', (p) => T.fxSun(p, 1), 0.62, 0.55, 0.22, 1, { order: 8 });
    if (S.id === 'noite' && f < sec(44.61)) ui('mesma', (p) => T.fxLabel(p, [['NA MESMA NOITE', 58, INKC]], '#fff6d8', 520), 0, 0.5, 0.7, pop(f, 1278));
    if (f > sec(44.61) && f < sec(46.43)) { const sh = Math.sin(f * 2.2); ui('plim' + q(sh, 1), (p) => T.fxPhone(p, null, q(sh, 1)), 0.35, 0.0, 0.34, pop(f, sec(44.61)));
      ui('apita', (p) => T.fxBig(p, 'PLIM!', 150, '#f2c23a'), -0.2, 0.42, 0.45, pop(f, sec(44.7))); }
    if (f >= sec(46.43)) {
      const scrn = (pp) => { pp.poly([[150, 190], [450, 190], [450, 790], [150, 790]], '#fbeaea', 0); pp.ell(300, 330, 80, 80, RED, 8); T.fxBig(pp, '!', 120, '#ffffff');
        pp.g.save(); pp.g.translate(300, 330); pp.g.scale(0.0001 + 1, 1); pp.g.restore(); };
      ui('susp', (p) => T.fxLabel(p, [['CONTA', 80, RED], ['SUSPENSA', 80, RED], ['POR DENÚNCIA', 56, INKC]], '#ffffff', 540), 0, 0.36, 0.64, pop(f, sec(46.43)) * (1 + wig(f, sec(46.43), 0.08)));
      ui('lock', (p) => { p.poly([[200, 480], [400, 480], [400, 700], [200, 700]], '#f2c23a', 12); const g = p.g; g.save(); g.lineWidth = 40; g.strokeStyle = INKC; g.beginPath(); g.arc(300, 470, 80, Math.PI, 0); g.stroke(); g.lineWidth = 22; g.strokeStyle = '#b8c0c8'; g.beginPath(); g.arc(300, 470, 80, Math.PI, 0); g.stroke(); g.restore(); p.dot(300, 580, 22); }, 0.6, 0.62, 0.2, pop(f, sec(46.9)), { order: 12 });
    }
    if (f >= sec(48.95)) ui('quem', (p) => T.fxLabel(p, [['DENUNCIADO POR:', 52, INKC], ['? ? ? ? ?', 90, RED]], '#fff6d8', 520), 0, -0.45, 0.68, pop(f, sec(48.95)) * (1 + wig(f, sec(50.2), 0.06)));
  }
  return out;
};
