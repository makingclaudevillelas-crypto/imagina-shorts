// "serie-joaozinho-4" — 55.2 s, 1655 frames. End card ("PARTE 5 / NO PERFIL") freeze from f1606.
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1655;
const CP = [260, 0, 220];
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const PA = CP, SA = a3(CP, [80, 0, 0]), CT = a3(CP, [120, 0, 0]);
export const SHOTS = [
  { id: 'kleber', a: 0, b: 143, light: 'day' },
  { id: 'cong', a: 144, b: 330, light: 'day' },
  { id: 'nova', a: 331, b: 589, light: 'day' },
  { id: 'cantina', a: 590, b: 838, light: 'day' },
  { id: 'ensina', a: 839, b: 1019, light: 'day' },
  { id: 'foto', a: 1020, b: 1137, light: 'day' },
  { id: 'fila', a: 1138, b: 1210, light: 'day' },
  { id: 'recusa', a: 1211, b: 1379, light: 'day' },
  { id: 'msg', a: 1380, b: 1654, light: 'dusk' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  day: { ...base, az: 140, el: 55, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.3, sun: '#fff1dc', sunI: 2.3, fog: '#cadcf0', fogNear: 60, fogFar: 700, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.2, shadowExt: 14 },
  dusk: { ...base, az: 120, el: 30, sky: '#d0a8b8', ground: '#6a5a50', hemi: 1.1, sun: '#ffb880', sunI: 1.8, fog: '#d8a898', fogNear: 50, fogFar: 500, skyTop: '#5a4a90', skyHor: '#f0a888', sat: 1.05, vig: 0.38, shadowExt: 12 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

const KL = a3(SA, [2.8, 0, -1.0]);
const JP = a3(PA, [-0.1, 0, 0.9]), DUCK = a3(PA, [1.05, 0.72, -0.7]);
const NE = a3(CT, [0.5, 0.35, -3.4]), JC = a3(CT, [-0.45, 0, -1.4]);
const CAMS = {
  kleber: [{ f: 0, pos: a3(KL, [-0.5, 1.7, 4.4]), look: a3(KL, [0, 1.4, 0]), fov: 46 }, { f: 143, pos: a3(KL, [-0.2, 1.6, 2.7]), look: a3(KL, [0, 1.5, 0]), fov: 44 }],
  cong: [{ f: 144, pos: a3(JP, [0.5, 1.6, 3.4]), look: a3(JP, [0, 1.4, 0]), fov: 46 }, { f: 330, pos: a3(JP, [0.3, 1.55, 2.6]), look: a3(JP, [0, 1.45, 0]), fov: 46 }],
  nova: [{ f: 331, pos: a3(PA, [0.9, 1.6, 5.0]), look: a3(PA, [0.3, 1.1, -0.4]), fov: 48 }, { f: 520, pos: a3(PA, [1.0, 1.5, 4.2]), look: a3(PA, [0.5, 1.0, -0.5]), fov: 48 },
    { f: 589, pos: a3(DUCK, [0.3, 0.5, 2.2]), look: a3(DUCK, [0, 0.15, 0]), fov: 44 }],
  cantina: [{ f: 590, pos: a3(CT, [1.2, 1.8, 3.0]), look: a3(CT, [-0.2, 1.35, -2.4]), fov: 50 }, { f: 838, pos: a3(CT, [0.9, 1.75, 2.0]), look: a3(CT, [-0.2, 1.4, -2.4]), fov: 50 }],
  ensina: [{ f: 839, pos: a3(NE, [0.2, 1.45, 3.4]), look: a3(NE, [0, 1.3, 0]), fov: 44 }, { f: 1019, pos: a3(NE, [0.1, 1.4, 2.5]), look: a3(NE, [0, 1.35, 0]), fov: 44 }],
  foto: [{ f: 1020, pos: a3(CT, [0.2, 1.9, 1.4]), look: a3(CT, [-0.1, 1.35, -2.6]), fov: 50 }, { f: 1137, pos: a3(CT, [0.2, 1.85, 0.8]), look: a3(CT, [-0.1, 1.4, -2.6]), fov: 50 }],
  fila: [{ f: 1138, pos: a3(CT, [0.4, 2.4, -3.7]), look: a3(CT, [-0.6, 1.2, 2.5]), fov: 54 }, { f: 1210, pos: a3(CT, [0.3, 2.5, -4.0]), look: a3(CT, [-0.6, 1.1, 2.5]), fov: 56 }],
  recusa: [{ f: 1211, pos: a3(CT, [2.2, 1.7, 3.2]), look: a3(CT, [0, 1.45, -2.4]), fov: 48 }, { f: 1379, pos: a3(CT, [2.0, 1.7, 2.4]), look: a3(CT, [0, 1.45, -2.4]), fov: 48 }],
  msg: [{ f: 1380, pos: a3(JC, [0.4, 1.6, 3.2]), look: a3(JC, [0, 1.45, 0]), fov: 46 }, { f: 1605, pos: a3(JC, [0.15, 1.55, 2.0]), look: a3(JC, [0, 1.5, 0]), fov: 42 }, { f: 1654, pos: a3(JC, [0.14, 1.55, 1.98]), look: a3(JC, [0, 1.5, 0]), fov: 42 }],
};
const KICKS = [{ f: 45, a: 0.03 }, { f: 147, a: 0.03 }, { f: 495, a: 0.02 }, { f: 1054, a: 0.02 }, { f: 1464, a: 0.04 }, { f: 1521, a: 0.03 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; c.shadowAt = c.look;
  if (f >= 1020 && f < 1030) c.flash = q(0.8 * (1 - (f - 1020) / 10), 2); return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const c = camAt(f); return { focus: d3(c.pos, c.look), cinf: 6, near: 0 }; };
export const worldAt = (f) => ({});

const CROWD = ['colega1', 'colega2', 'colega3', 'fila1', 'fila2', 'fila3', 'fila4', 'viz1', 'viz2', 'lurdes'];
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], who = (w, pos, o, s = 0.9) => out.push(C(T, f, w, { seed: 11 + w.length * 3, ...o }, pos, { s }));
  switch (S.id) {
    case 'kleber': who('kleber', KL, { expr: f > 45 ? 'smug' : 'neutral', R: f > 45 ? 'thumb' : 'hip', L: 'hip', look: -0.2 }, 0.92);
      who('colega2', a3(SA, [0.2, 0, -2.4]), { expr: 'nervous', look: 0.5 }, 0.85); break;
    case 'cong': who('joaozinho', JP, { expr: f > 277 ? 'pained' : 'shock', R: f > 277 ? 'temple' : 'cheek', L: f > 277 ? 'hang' : 'cheek' }); break;
    case 'nova': { who('joaozinho', JP, { expr: f > 495 ? 'pained' : 'neutral', R: 'reach', L: 'hang', look: 0.3 }); break; }
    case 'cantina': who('neide', NE, { expr: f > 692 ? 'smile' : 'neutral', R: 'belly', L: 'hang', look: -0.4 }, 0.86);
      who('joaozinho', JC, { expr: 'pained', R: 'cheek', L: 'cheek', look: 0.4, bob: q(Math.abs(Math.sin(f * 0.4)) * 0.02, 3) }); break;
    case 'ensina': { const talk = f >= 932; who('neide', NE, { expr: talk ? 'grin' : 'neutral', R: talk ? 'point' : (f % 16 < 8 ? 'belly' : 'hip'), L: talk ? 'hip' : (f % 16 < 8 ? 'hip' : 'belly'), look: -0.2 }, 0.86); break; }
    case 'foto': who('neide', NE, { expr: f > 1054 ? 'laugh' : 'smile', R: 'reach', L: 'reach', look: -0.3 }, 0.86);
      who('joaozinho', JC, { expr: f > 1054 ? 'shock' : 'neutral', R: 'hang', L: 'hang', look: 0.4 }); break;
    case 'fila': { who('neide', NE, { expr: 'laugh', R: 'up', L: 'hip' }, 0.86); who('joaozinho', JC, { expr: 'grin', R: 'up', L: 'hang', look: 0.4 });
      CROWD.forEach((w, i) => { const k = M.easeOut(clamp((f - 1140 - i * 4) / 50)), x = -3.2 + (i % 5) * 1.6, z0 = 7 + (i > 4 ? 1.4 : 0); who(w, a3(CT, [x, 0, lerp(z0, z0 - 4.2, k)]), { expr: i % 2 ? 'grin' : 'smile', R: i % 3 ? 'wave' : 'hang', L: 'hang', bob: q(Math.abs(Math.sin(f * 0.4 + i)) * 0.03 * (1 - k), 3) }, 0.86); }); break; }
    case 'recusa': { const no = f >= 1275; who('neide', NE, { expr: no ? 'nervous' : 'smile', R: 'reach', L: 'reach', look: -0.3 }, 0.86);
      who('joaozinho', JC, { expr: no ? 'smile' : 'shock', R: no ? 'wave' : 'hang', L: no ? 'hip' : 'hang', look: 0.4 }); break; }
    case 'msg': { const bad = f >= 1464; who('joaozinho', JC, { expr: f >= 1521 ? 'shock' : bad ? 'nervous' : 'neutral', R: 'reach', L: bad ? 'cheek' : 'hang', look: 0.2 }); break; }
  }
  return out;
};

const GREEN = '#3cc060', RED = '#e0302c', INKC = '#241726', ICE = '#3f9ad0';
const fountImg = (p) => { p.poly([[150, 470], [450, 470], [450, 600], [150, 600]], '#5aa6d6', 0); p.poly([[170, 470], [430, 470], [420, 520], [180, 520]], '#a8a49a', 6);
  p.poly([[285, 470], [290, 360], [310, 360], [315, 470]], '#a8a49a', 4); p.ell(300, 350, 50, 14, '#a8a49a', 4); p.ell(300, 320, 18, 30, '#bfe6ff', 3);
  p.ell(390, 455, 30, 20, '#f6f0dc', 4); p.ell(408, 432, 15, 14, '#f6f0dc', 4); };
const coxImg = (p) => { p.poly([[150, 255], [450, 255], [450, 600], [150, 600]], '#f4e2b8', 0); p.ell(300, 520, 120, 30, '#ffffff', 4); /* plate */ };
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const ui = (k, draw, x, y, w, sc, ex, dist = 1.2) => { if (sc <= 0.01) return; const r = scr(c, x, y, dist, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  const add = (k, draw, pos, s) => { if (s > 0.01) out.push(FX(k, draw, pos, s)); };
  // fixed HUD: PARTE 4 badge + frozen money counter (red) with a small lock
  ui('badge', (p) => T.fxBadge(p, 'PARTE 4'), -0.6, 0.84, 0.3, pop(f, 4), { order: 11 }, 1.0);
  ui('cnt', (p) => T.fxCounter(p, '2.903', RED), 0.4, 0.84, 0.5, pop(f, 4) * (1 + wig(f, 147, 0.08)), { order: 11 }, 1.0);
  if (f >= 147) ui('lock', (p) => { p.poly([[200, 480], [400, 480], [400, 700], [200, 700]], '#f2c23a', 12); const g = p.g; g.save(); g.lineWidth = 40; g.strokeStyle = INKC; g.beginPath(); g.arc(300, 470, 80, Math.PI, 0); g.stroke(); g.lineWidth = 22; g.strokeStyle = '#b8c0c8'; g.beginPath(); g.arc(300, 470, 80, Math.PI, 0); g.stroke(); g.restore(); p.dot(300, 580, 22); }, 0.9, 0.66, 0.12, pop(f, 150), { order: 12 }, 1.0);
  if (S.id === 'kleber') {
    if (f < 45) ui('quem', (p) => T.fxLabel(p, [['DENUNCIADO POR:', 52, INKC], ['? ? ? ? ?', 90, RED]], '#fff6d8', 520), 0, 0.45, 0.68, pop(f, 2));
    else ui('kl', (p) => T.fxLabel(p, [['DENUNCIADO POR:', 52, INKC], ['KLÉBER', 110, RED]], '#fff6d8', 520), 0, 0.45, 0.68, pop(f, 45) * (1 + wig(f, 45, 0.1)));
    if (f > 70) ui('2mi', (p) => T.fxLabel(p, [['2.000.000', 64, '#d9a020'], ['SEGUIDORES', 40, INKC]], '#ffffff', 420), -0.45, -0.5, 0.42, pop(f, 72));
  }
  if (S.id === 'cong') {
    if (f < 277) { ui('ice', (p) => T.fxIce(p), 0, 0.4, 0.7, pop(f, 150), { order: 8 }); ui('cg', (p) => T.fxLabel(p, [['R$ 2.903', 96, ICE], ['CONGELADOS', 70, INKC]], null, 520), 0, 0.4, 0.66, pop(f, 155) * (1 + wig(f, 200, 0.05))); }
    if (f >= 277) ui('dias', (p) => T.fxLabel(p, [['FALTAM', 64, INKC], ['3 DIAS', 120, RED]], '#fff6d8', 480), 0, 0.42, 0.56, pop(f, 277) * (1 + wig(f, 290, 0.08)));
  }
  if (S.id === 'nova') {
    if (f < 537) { if (f < 441) ui('prof', (p) => T.fxPhone(p, (pp) => T.scrProfile(pp, 'joaozinho_2', '0')), 0.42, -0.12, 0.42, pop(f, 336));
    else ui('post' + (f >= 495 ? 1 : 0), (p) => T.fxPhone(p, (pp) => T.scrPostN(pp, 'joaozinho_2', '0', fountImg)), 0.42, -0.12, 0.42, pop(f, 441) * (1 + wig(f, 495, 0.06))); }
    if (f > 336 && f < 441) ui('nova', (p) => T.fxLabel(p, [['CONTA NOVA', 70, '#3f6fb0']], '#fff6d8', 460), 0, 0.5, 0.6, pop(f, 336));
    if (f >= 495 && f < 537) ui('zc', (p) => T.fxLabel(p, [['ZERO', 100, RED], ['CURTIDAS', 64, INKC]], '#fff6d8', 440), -0.2, 0.48, 0.5, pop(f, 495) * (1 + wig(f, 495, 0.1)));
    const turn = f >= 545; add('duck' + (turn ? 1 : 0) + (f % 20 < 10 ? 0 : 1), (p) => { if (turn) { p.g.save(); p.g.translate(600, 0); p.g.scale(-1, 1); } T.fxDuck(p, f % 20 < 10 ? 0 : 0.5); if (turn) p.g.restore(); }, DUCK, 0.24);
    if (f >= 537) ui('pato', (p) => T.fxLabel(p, [['ATÉ O PATO', 64, INKC], ['IGNOROU', 80, '#d9a020']], '#fff6d8', 460), 0, 0.42, 0.56, pop(f, 537) * (1 + wig(f, 555, 0.06)));
  }
  if (S.id === 'cantina') {
    add('cox', (p) => T.fxCoxinha(p), a3(JC, [0.25, 1.06, -0.65]), 0.16);
    add('tears' + (f % 30 < 15 ? 0 : 1), (p) => T.fxTears(p, f % 30 < 15 ? 0 : 8), a3(JC, [0, 1.05, 0.05]), 0.36);
    if (f < 692) ui('cant', (p) => T.fxLabel(p, [['CHORANDO NA', 54, INKC], ['COXINHA', 80, '#d98a20']], '#fff6d8', 460), 0, 0.5, 0.56, pop(f, 600));
    if (f >= 692) ui('neide', (p) => T.fxLabel(p, [['DONA NEIDE', 72, '#c25a7a'], ['40 ANOS', 60, INKC], ['NA CANTINA', 50, INKC]], '#fff6d8', 480), -0.1, 0.48, 0.56, pop(f, 700));
    if (f >= 785) ui('nophone', (p) => T.fxNoPhone(p), 0.55, 0.1, 0.24, pop(f, 785) * (1 + wig(f, 785, 0.1)));
  }
  if (S.id === 'ensina') {
    if (f < 932) ui('aventa', (p) => T.fxLabel(p, [['LIMPA AS MÃOS', 56, INKC], ['NO AVENTAL', 56, '#c25a7a']], '#fff6d8', 480), 0, 0.5, 0.56, pop(f, 845));
    if (f >= 932) ui('fala', (p) => T.fxLabel(p, [['ME ENSINA', 80, INKC], ['ESSE NEGÓCIO!', 70, '#c25a7a']], '#ffffff', 520), 0, 0.5, 0.66, pop(f, 932) * (1 + wig(f, 932, 0.08)));
  }
  if (S.id === 'foto') {
    const k = clamp((f - 1054) / (1112 - 1054)), lk = f < 1054 ? '0' : String(Math.round(M.easeIn ? M.easeIn(k) * 50 : k * 50) * 100).replace(/(\d)(\d{3})$/, '$1.$2');
    add('cox2', (p) => T.fxCoxinha(p), a3(CT, [-0.3, 1.06, -2.05]), 0.2);
    ui('ph' + lk, (p) => T.fxPhone(p, (pp) => { T.scrPostN(pp, 'dona.neide', lk, coxImg, '#c25a7a'); T.fxCoxinha(pp, 300, 400, 0.4); }), 0.42, -0.3, 0.42, pop(f, 1030) * (1 + wig(f, 1112, 0.06)));
    if (f < 1054) ui('pf', (p) => T.fxLabel(p, [['PRIMEIRA FOTO', 60, INKC], ['DELA', 70, '#c25a7a']], '#fff6d8', 480), 0, 0.5, 0.56, pop(f, 1022));
    if (f >= 1054) ui('em1h', (p) => T.fxLabel(p, [['5.000', 130, GREEN], ['CURTIDAS EM 1H', 50, INKC]], '#fff6d8', 500), -0.2, 0.5, 0.5, pop(f, 1100) * (1 + wig(f, 1112, 0.08)));
    if (f >= 1054) for (let i = 0; i < 5; i++) { const t = ((f - 1054) * 0.03 + i * 0.2) % 1; ui('h' + i + q(t, 1), (p) => T.fxHeart(p), -0.7 + i * 0.12, -0.6 + t * 1.0, 0.1, (1 - t) * pop(f, 1054), { order: 8 }); }
  }
  if (S.id === 'fila') {
    ui('ex', (p) => T.fxLabel(p, [['TODO EX-ALUNO', 54, INKC], ['APARECEU!', 80, GREEN]], '#fff6d8', 500), 0, 0.5, 0.62, pop(f, 1142) * (1 + wig(f, 1160, 0.06)));
    ui('conf', (p) => T.fxConfetti(p, (f - 1140) / 30), 0, 0.05, 0.9, 1, { order: 8 });
  }
  if (S.id === 'recusa') {
    if (f < 1275) ui('quer', (p) => T.fxLabel(p, [['ELA QUER', 60, INKC], ['DAR O DINHEIRO', 56, GREEN]], '#fff6d8', 500), 0, 0.5, 0.6, pop(f, 1214));
    add('coin', (p) => T.fxCoin(p, '5000'), a3(NE, [-0.6, 0.95, 1.4]), 0.28 * (f < 1275 ? 1 : 1 - 0.3 * clamp((f - 1275) / 20)));
    if (f >= 1275 && f < 1307) ui('nao', (p) => T.fxBig(p, 'NÃO!', 160, '#ffffff'), 0, 0.46, 0.5, pop(f, 1275) * (1 + wig(f, 1275, 0.1)));
    if (f >= 1307) ui('apos', (p) => T.fxLabel(p, [['É A SUA', 60, INKC], ['APOSENTADORIA', 58, '#c25a7a'], ['DONA NEIDE', 54, INKC]], '#ffffff', 520), 0, 0.48, 0.64, pop(f, 1307));
  }
  if (S.id === 'msg') {
    const sh = f < 1460 ? Math.sin(f * 2.2) : 0;
    if (f < 1464) { ui('plim' + q(sh, 1), (p) => T.fxPhone(p, null, q(sh, 1)), 0.5, -0.3, 0.3, pop(f, 1384)); ui('nessa', (p) => T.fxLabel(p, [['NESSA HORA...', 64, INKC]], '#fff6d8', 480), 0, 0.5, 0.56, pop(f, 1382)); }
    if (f >= 1464) { const l2 = f >= 1521; ui('dm' + (l2 ? 1 : 0), (p) => T.fxDM(p, 'anônimo', l2 ? [['EU SEI QUEM', 44, INKC], ['TE DENUNCIOU', 44, INKC], ['AGORA VOCÊ VAI', 44, RED], ['SABER QUEM', 44, RED], ['EU SOU', 56, RED]] : [['EU SEI QUEM', 64, INKC], ['TE DENUNCIOU', 64, RED]]), 0, 0.3, 0.7, pop(f, 1464) * (1 + wig(f, 1521, 0.06))); }
  }
  return out;
};
