// "serie-joaozinho-1" — 54.67 s, 1640 frames. End card ("PARTE 2 / NO PERFIL") freeze from f1597.
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1640;
const CP = [260, 0, 220];
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const PA = CP, BA = a3(CP, [40, 0, 0]), SA = a3(CP, [80, 0, 0]);
export const SHOTS = [
  { id: 'hook', a: 0, b: 139, light: 'day' },
  { id: 'meta', a: 140, b: 343, light: 'day' },
  { id: 'contas', a: 344, b: 725, light: 'day' },
  { id: 'seg', a: 726, b: 837, light: 'day' },
  { id: 'selfie', a: 838, b: 1035, light: 'bath' },
  { id: 'kleber', a: 1036, b: 1283, light: 'day' },
  { id: 'vibra', a: 1284, b: 1639, light: 'dusk' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  day: { ...base, az: 140, el: 55, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.3, sun: '#fff1dc', sunI: 2.3, fog: '#cadcf0', fogNear: 60, fogFar: 700, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.2, shadowExt: 14 },
  bath: { ...base, az: 160, el: 70, sky: '#e8f4f8', ground: '#a8b8bc', hemi: 1.6, sun: '#ffffff', sunI: 1.4, fog: '#dcecf0', fogNear: 30, fogFar: 300, skyTop: '#8ab8e0', skyHor: '#dcecf0', sat: 1.05, vig: 0.22, shadowExt: 8 },
  dusk: { ...base, az: 250, el: 16, sky: '#f0b890', ground: '#6a5a4a', hemi: 1.1, sun: '#ffb070', sunI: 2.2, fog: '#e8a888', fogNear: 60, fogFar: 600, skyTop: '#6a5a9a', skyHor: '#f0a878', sat: 1.12, vig: 0.3, shadowExt: 14 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

const CAMS = {
  hook: [{ f: 0, pos: a3(PA, [0.4, 2.4, 6.5]), look: a3(PA, [0, 1.7, -1]), fov: 46 }, { f: 139, pos: a3(PA, [0.1, 1.8, 3.6]), look: a3(PA, [0, 1.6, -0.5]), fov: 42 }],
  meta: [{ f: 140, pos: a3(PA, [1.4, 1.4, 6.5]), look: a3(PA, [0, 3.4, -10]), fov: 50 }, { f: 343, pos: a3(PA, [0.9, 1.6, 5.2]), look: a3(PA, [0.2, 3.0, -10]), fov: 50 }],
  contas: [{ f: 344, pos: a3(PA, [-5.6, 1.5, 6.0]), look: a3(PA, [-5.9, 1.35, 1.4]), fov: 44 }, { f: 700, pos: a3(PA, [-5.8, 1.5, 5.4]), look: a3(PA, [-5.9, 1.3, 1.4]), fov: 42 }, { f: 725, pos: a3(PA, [-5.85, 1.5, 5.3]), look: a3(PA, [-5.9, 1.3, 1.4]), fov: 42 }],
  seg: [{ f: 726, pos: a3(PA, [1.6, 0.9, 3.6]), look: a3(PA, [0.2, 1.7, -0.5]), fov: 46 }, { f: 837, pos: a3(PA, [1.2, 1.0, 3.0]), look: a3(PA, [0.2, 1.7, -0.5]), fov: 44 }],
  selfie: [{ f: 838, pos: a3(BA, [1.3, 1.7, 3.8]), look: a3(BA, [-0.1, 1.4, -2]), fov: 44 }, { f: 1035, pos: a3(BA, [1.1, 1.65, 3.3]), look: a3(BA, [-0.1, 1.4, -2]), fov: 44 }],
  kleber: [{ f: 1036, pos: a3(SA, [-0.7, 1.6, 3.4]), look: a3(SA, [-0.7, 1.6, 0.6]), fov: 42 }, { f: 1120, pos: a3(SA, [0, 1.7, 5.9]), look: a3(SA, [0, 1.55, 0]), fov: 46 }, { f: 1283, pos: a3(SA, [0.1, 1.7, 5.4]), look: a3(SA, [0.1, 1.55, 0]), fov: 46 }],
  vibra: [{ f: 1284, pos: a3(PA, [2.2, 1.7, 6.6]), look: a3(PA, [0, 1.9, 0.4]), fov: 46 }, { f: 1596, pos: a3(PA, [0.4, 1.6, 4.4]), look: a3(PA, [0, 1.9, 0.4]), fov: 44 }, { f: 1639, pos: a3(PA, [0.38, 1.6, 4.35]), look: a3(PA, [0, 1.9, 0.4]), fov: 44 }],
};
const KICKS = [{ f: sec(22.9), a: 0.02 }, { f: sec(30.6), a: 0.02 }, { f: sec(44.9), a: 0.03 }, { f: sec(51.7), a: 0.04 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const S = shotAt(f), c = camAt(f);
  if (S.id === 'meta') return { focus: 10, cinf: 0, near: 0 };
  return { focus: d3(c.pos, c.look), cinf: 6, near: 0 }; };
export const worldAt = (f) => ({});

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], who = (w, pos, o, s = 0.9) => out.push(C(T, f, w, { seed: 11 + w.length * 3, ...o }, pos, { s }));
  switch (S.id) {
    case 'hook': who('joaozinho', a3(PA, [0, 0, 0.3]), { expr: f > sec(1.2) ? 'grin' : 'neutral', R: f > sec(2.4) ? 'up' : 'hang', L: 'hip' });
      who('colega1', a3(PA, [-2.6, 0, -1.4]), { expr: 'smile', R: 'reach' }); who('colega2', a3(PA, [2.8, 0, -1.8]), { expr: 'smile' }); break;
    case 'meta': who('joaozinho', a3(PA, [0.75, 0, 1.6]), { expr: f > sec(5.6) ? 'nervous' : 'neutral', R: f > sec(7.3) ? 'temple' : 'hang', look: -0.3 }); break;
    case 'contas': who('joaozinho', a3(PA, [-6.15, 0, 2.6]), { expr: f > sec(21.9) ? 'shock' : f > sec(16.2) ? 'nervous' : 'neutral', R: 'reach', L: f > sec(21.9) ? 'cheek' : 'hang' }, 0.85); break;
    case 'seg': who('joaozinho', a3(PA, [0.2, 0, -0.3]), { expr: f > sec(25.3) ? 'nervous' : 'dazed', L: 'hip', R: f > sec(25.3) ? 'point' : 'hang' }); break;
    case 'selfie': {
      const o = { expr: f > sec(32.9) ? 'pained' : f > sec(30.6) ? 'nervous' : 'grin', R: 'reach', L: 'hip' };
      who('joaozinho', a3(BA, [-0.35, 0, -0.6]), o); who('joaozinho', a3(BA, [-0.35, 0, -3.4]), { ...o, seed: 11 + 27 }); break; }
    case 'kleber': {
      const laugh = f > sec(39.9);
      who('joaozinho', a3(SA, [-0.65, 0, 0.9]), { expr: laugh ? 'pained' : 'nervous', L: 'cheek' }, 0.85);
      who('kleber', a3(SA, [0.6, 0, 0.3]), { expr: laugh ? 'laugh' : 'smug', R: laugh ? 'belly' : 'up', L: 'hip', tilt: laugh ? q(Math.sin(f * 0.6) * 3, 1) : 0 });
      who('colega1', a3(SA, [2.2, 0, -2.8]), { expr: laugh ? 'laugh' : 'smile', look: -0.5 }, 0.85); who('colega3', a3(SA, [-2.0, 0, -2.8]), { expr: laugh ? 'laugh' : 'smile', look: 0.5 }, 0.85); break; }
    case 'vibra': {
      const e = f > sec(51.7) ? 'shock' : f > sec(49.6) ? 'shock' : f > sec(44.8) ? 'dazed' : 'pained';
      who('joaozinho', a3(PA, [0, 0, 0.4]), { expr: e, R: f > sec(44.8) ? 'reach' : 'hang', L: f > sec(51.7) ? 'cheek' : 'hang', look: f > sec(44.8) ? 0.4 : 0 }); break; }
  }
  return out;
};

const GREEN = '#3cc060', RED = '#e0302c';
const BILLS = [['MENSALIDADE', '2.500'], ['BECA', '300'], ['IMPRESSÃO TCC', '500'], ['FORMATURA', '700']];
const BILL_T = [11.46, 14.53, 16.25, 19.15];
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const add = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, x, y, w, sc, ex, dist = 1.2) => { if (sc <= 0.01) return; const r = scr(c, x, y, dist, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  const t = (f % 120) / 120;
  // fixed HUD: PARTE 1 badge + money counter
  if (f > 6) ui('badge', (p) => T.fxBadge(p, 'PARTE 1'), -0.6, 0.84, 0.3, pop(f, 6), { order: 11 }, 1.0);
  if (f > sec(5.6)) { const tem = f > sec(31.8) ? '3' : '0'; ui('cnt' + tem, (p) => T.fxCounter(p, tem, GREEN), 0.4, 0.84, 0.5, pop(f, sec(5.6)) * (1 + wig(f, sec(31.8), 0.08)), { order: 11 }, 1.0); }
  if (S.id === 'hook') {
    const hp = pop(f, sec(1.1)); ui('heart', (p) => T.fxHeart(p), -0.42, 0.25, 0.32, hp * (f < sec(2.6) ? 1 : 0));
    if (f > sec(2.6)) ui('coin', (p) => T.fxCoin(p, 'R$1'), -0.42, 0.25 + Math.sin(f * 0.15) * 0.02, 0.3, pop(f, sec(2.6)));
    ui('regra', (p) => T.fxLabel(p, [['1 CURTIDA', 72, '#241726'], ['= R$ 1', 96, GREEN]], '#fff6d8', 520), 0.3, 0.3, 0.5, pop(f, sec(2.5)));
  }
  if (S.id === 'meta') {
    ui('cal', (p) => T.fxCal(p, 'PRAZO', '7'), -0.5, 0.25, 0.4, pop(f, sec(7.3)));
    ui('dias', (p) => T.fxLabel(p, [['7 DIAS', 90, RED]], '#fff6d8', 420), -0.5, -0.05, 0.4, pop(f, sec(7.6)));
    ui('sem', (p) => T.fxLabel(p, [['ÚLTIMO', 70, '#241726'], ['SEMESTRE', 70, '#241726']], '#fff6d8', 460), 0.45, 0.3, 0.45, pop(f, sec(8.6)));
  }
  if (S.id === 'contas') {
    const n = BILL_T.filter((s) => f >= sec(s)).length;
    if (f < sec(21.9)) ui('bills' + n, (p) => T.fxBills(p, BILLS, n), 0.45, 0.28, 0.48, pop(f, sec(11.46)) * (1 + wig(f, sec(BILL_T[n - 1] || 0), 0.04)));
    if (f > sec(21.9)) ui('pagar', (p) => T.fxLabel(p, [['SE NÃO PAGAR,', 70, '#241726'], ['NÃO SE FORMA', 70, RED]], '#fff6d8', 560), 0, 0.42, 0.78, pop(f, sec(21.9)));
    if (f > sec(22.9)) ui('xbeca', (p) => T.fxX(p), 0.6, 0.0, 0.26, pop(f, sec(22.9)));
  }
  if (S.id === 'seg') ui('seg', (p) => T.fxLabel(p, [['37', 200, RED], ['SEGUIDORES', 70, '#241726']], '#fff6d8', 520), 0.05, 0.3, 0.6, pop(f, sec(25.9)) * (1 + wig(f, sec(25.9), 0.06)));
  if (S.id === 'selfie') {
    const likes = f > sec(30.6) ? '3 curtidas' : '0 curtidas';
    const face = (p) => { p.ell(300, 430, 70, 80, '#f5c9a0', 6); p.ell(300, 380, 74, 46, '#3b2a20', 0); p.poly([[210, 600], [230, 520], [370, 520], [390, 600]], '#3f7fd0', 6); };
    ui('ph' + likes, (p) => T.fxPhone(p, (pp) => T.scrPost(pp, likes, face)), 0.55, -0.4, 0.36, pop(f, sec(28.6)) * (1 + wig(f, sec(30.6), 0.06)));
    if (f > sec(30.6)) ui('h3', (p) => T.fxLabel(p, [['3 CURTIDAS', 76, RED]], '#fff6d8', 500), -0.25, 0.5, 0.55, pop(f, sec(30.6)));
    if (f > sec(32.95)) ui('mae', (p) => T.fxLabel(p, [['1 É DA MÃE', 70, '#241726']], '#fff6d8', 480), -0.3, 0.3, 0.5, pop(f, sec(32.95)));
  }
  if (S.id === 'kleber') {
    if (f > sec(36.0)) ui('inf', (p) => T.fxLabel(p, [['INFLUENCER', 60, '#241726']], '#f2c23a', 460), -0.4, 0.62, 0.42, pop(f, sec(36.0)));
    if (f > sec(37.6)) ui('2m', (p) => T.fxLabel(p, [['2.000.000', 92, GREEN], ['SEGUIDORES', 60, '#241726']], '#fff6d8', 520), -0.4, 0.4, 0.5, pop(f, sec(37.6)) * (1 + wig(f, sec(37.6), 0.05)));
    if (f > sec(40.6)) ui('xerox', (p) => T.fxSpeech(p, 'NEM A XEROX!', 46), 0.4, 0.38, 0.55, pop(f, sec(40.6)));
    if (f > sec(39.9)) { const k = (f - sec(39.9)) % 30 / 30; ui('ha' + q(k, 1), (p) => T.fxBig(p, 'HA', 180, '#f2c23a'), 0.72, -0.02 + k * 0.1, 0.22, 1); }
  }
  if (S.id === 'vibra') {
    const sh = f > sec(44.8) && f < sec(46.1) ? Math.sin(f * 2.2) : 0;
    if (f > sec(44.8) && f < sec(46.1)) ui('phv' + q(sh, 1), (p) => T.fxPhone(p, (pp) => { pp.poly([[150, 190], [450, 190], [450, 790], [150, 790]], '#2a2430', 0); }, q(sh, 1)), 0.45, 0.25, 0.4, pop(f, sec(44.8)));
    if (f > sec(46.1)) {
      const st = f > sec(51.7) ? 3 : f > sec(49.6) ? 2 : 1;
      const L = [[['...', 90, '#8a8690']], [['EU TE DOU', 60, '#241726'], ['4.000 CURTIDAS', 58, GREEN]], [['EU TE DOU', 60, '#241726'], ['4.000 CURTIDAS', 58, GREEN], ['MAS TEM UMA', 52, RED], ['CONDIÇÃO', 64, RED]]][st - 1];
      ui('dm' + st, (p) => T.fxDM(p, 'anônimo', L), 0, 0.3, 0.66, pop(f, sec(46.1)) * (1 + wig(f, sec([0, 46.1, 49.6, 51.7][st]), 0.05)));
    }
  }
  return out;
};
