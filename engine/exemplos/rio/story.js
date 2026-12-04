// "rio-das-palavras" — 61.31 s, 1839 frames. Catchphrase freeze from f1714 (line 2 at f1790).
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1839;
const RV = [-260, 0, -420], BEACH = [60, 0, -270];
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
export const SHOTS = [
  { id: 'hook', a: 0, b: 178, light: 'day' },
  { id: 'segredo', a: 179, b: 280, light: 'day' },
  { id: 'pescador', a: 281, b: 390, light: 'day' },
  { id: 'carteiro', a: 391, b: 430, light: 'day' },
  { id: 'senha', a: 431, b: 555, light: 'day' },
  { id: 'nando', a: 556, b: 760, light: 'golden' },
  { id: 'sussurra', a: 761, b: 935, light: 'golden' },
  { id: 'alto', a: 936, b: 1080, light: 'golden' },
  { id: 'grita', a: 1081, b: 1374, light: 'golden' },
  { id: 'sim', a: 1375, b: 1535, light: 'golden' },
  { id: 'mar', a: 1536, b: 1838, light: 'beach' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  day: { ...base, az: 140, el: 50, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.25, sun: '#fff1dc', sunI: 2.4, fog: '#cadcf0', fogNear: 60, fogFar: 500, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.12, vig: 0.2, shadowExt: 16 },
  golden: { ...base, az: 30, el: 16, sky: '#9a90c8', ground: '#6a4c40', hemi: 1.15, sun: '#ffb46c', sunI: 2.5, fog: '#f0b88c', fogNear: 60, fogFar: 500, skyTop: '#6f6eb0', skyHor: '#ffc27e', sat: 1.12, gain: '#fff2e2', vig: 0.24, shadowExt: 16 },
  beach: { ...base, az: 140, el: 55, sky: '#c4e0f8', ground: '#c8b088', hemi: 1.25, sun: '#fff4dc', sunI: 2.6, fog: '#d0e8f8', fogNear: 80, fogFar: 700, skyTop: '#3f90e0', skyHor: '#cce8fa', sat: 1.15, vig: 0.18, shadowExt: 14 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

const R = (x, y, z) => a3(RV, [x, y, z]);
const CAMS = {
  hook: [{ f: 0, pos: R(0.5, 2.0, 7.5), look: R(-3.0, 1.0, -0.5), fov: 46 }, { f: 178, pos: R(0.8, 1.9, 5.5), look: R(-2.0, 0.8, -2.0), fov: 44 }],
  segredo: [{ f: 179, pos: R(-2.4, 1.7, 3.8), look: R(-6.6, 1.4, -0.8), fov: 42 }, { f: 280, pos: R(-2.8, 1.7, 3.0), look: R(-6.6, 1.4, -0.8), fov: 40 }],
  pescador: [{ f: 281, pos: R(2.0, 1.8, -36.5), look: R(4.8, 1.4, -40.4), fov: 42 }, { f: 390, pos: R(2.4, 1.8, -37.0), look: R(4.8, 1.4, -40.4), fov: 40 }],
  carteiro: [{ f: 391, pos: R(-5.0, 1.6, -4.4), look: R(-7.5, 1.4, -8.0), fov: 40 }, { f: 430, pos: R(-5.2, 1.6, -5.0), look: R(-7.5, 1.4, -8.0), fov: 38 }],
  senha: [{ f: 431, pos: R(2.5, 1.6, 2.0), look: R(0, 0.5, -6), fov: 44 }, { f: 555, pos: R(2.0, 1.5, 1.0), look: R(0, 0.5, -6), fov: 42 }],
  nando: [{ f: 556, pos: R(-3.0, 1.7, 7.2), look: R(-5.8, 1.4, 3.8), fov: 42 }, { f: 700, pos: R(-3.2, 1.7, 6.6), look: R(-5.8, 1.4, 3.8), fov: 40 }, { f: 760, pos: R(-2.0, 2.6, 7.4), look: R(0, 0.6, -30), fov: 40 }],
  sussurra: [{ f: 761, pos: R(-3.4, 1.4, 5.8), look: R(-5.6, 1.2, 3.6), fov: 40 }, { f: 860, pos: R(1.2, 1.6, -1.0), look: R(-1.2, 0.3, -6), fov: 42 }, { f: 935, pos: R(1.4, 1.6, -1.6), look: R(-1.2, 0.3, -6), fov: 40 }],
  alto: [{ f: 936, pos: R(2.0, 2.0, -12), look: R(0, 1.4, -20), fov: 46 }, { f: 1080, pos: R(2.0, 2.2, -13), look: R(0, 1.4, -20), fov: 48 }],
  grita: [{ f: 1081, pos: R(-3.6, 1.6, 6.2), look: R(-5.8, 1.6, 3.8), fov: 42 }, { f: 1130, pos: R(0, 7, -20), look: R(0, 2, -50), fov: 50 }, { f: 1270, pos: R(0, 7, -40), look: R(0, 2, -70), fov: 50 }, { f: 1300, pos: R(3.2, 1.8, -41.5), look: R(5.8, 1.5, -46), fov: 42 }, { f: 1374, pos: R(3.0, 1.8, -42.5), look: R(5.8, 1.5, -46), fov: 40 }],
  sim: [{ f: 1375, pos: R(2.0, 2.4, -42), look: R(0, 0.6, -52), fov: 46 }, { f: 1535, pos: R(1.5, 4.0, -46), look: R(0, 0.4, -75), fov: 48 }],
  mar: [{ f: 1536, pos: a3(BEACH, [0.4, 1.8, 6.0]), look: a3(BEACH, [0, 1.3, 0]), fov: 44 }, { f: 1713, pos: a3(BEACH, [0.2, 1.7, 4.4]), look: a3(BEACH, [0, 1.35, 0]), fov: 40 }],
};
const KICKS = [{ f: sec(36.2), a: 0.05 }, { f: sec(44.6), a: 0.03 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const S = shotAt(f), c = camAt(f); if (['grita', 'sim', 'hook', 'alto'].includes(S.id)) return { focus: 10, cinf: 0, near: 0 }; return { focus: d3(c.pos, c.look), cinf: 6, near: 0 }; };
export const worldAt = (f) => ({});

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], add = (w, o, pos, s = 1) => out.push(C(T, f, w, { seed: 70, ...o }, pos, { s }));
  switch (S.id) {
    case 'hook': add('viz1', { expr: 'grin', R: 'up', L: 'hip', seed: 71 }, R(-5.8, 0, -0.5)); break;
    case 'segredo': add('viz2', { expr: 'nervous', L: 'cheek', R: 'cheek', seed: 72 }, R(-6.0, 0, -0.4)); add('fila1', { expr: 'shock', L: 'cheek', R: 'cheek', seed: 73 }, R(-7.4, 0, -1.2)); break;
    case 'pescador': add('pescador', { expr: 'grin', R: 'up', L: 'hip', seed: 74 }, R(5.2, 0.4, -40.6)); break;
    case 'carteiro': add('carteiro', { expr: 'nervous', headTilt: 10, seed: 75 }, R(-7.5, 0, -8.0)); break;
    case 'senha': add('fila4', { expr: 'stern', R: 'point', seed: 76 }, R(-5.8, 0, -3)); break;
    case 'nando': add('nando', { expr: f > sec(22.4) ? 'nervous' : 'smile', L: 'cheek', seed: 77 }, R(-5.8, 0, 3.8)); add('bia', { expr: 'smile', seed: 78 }, R(5.8, 0, -46)); break;
    case 'sussurra': add('nando', { expr: 'nervous', R: 'cheek', seed: 77 }, R(-5.8, 0, 3.8)); break;
    case 'alto': break;
    case 'grita': { const bia = f > sec(42.58);
      if (f < 1110) add('nando', { expr: 'laugh', R: 'up', L: 'up', seed: 77 }, R(-5.8, 0, 3.8));
      if (f >= 1110 && f < 1300) [[-7, -38], [7, -48], [-7, -58], [7, -66]].forEach(([x, z], i) => add(['viz1', 'viz2', 'fila3', 'fila2'][i], { expr: 'shock', L: 'cheek', R: 'cheek', seed: 80 + i }, R(x, 0, z)));
      if (f >= 1300) add('bia', { expr: f > sec(44.5) ? 'laugh' : 'grin', R: 'up', L: 'up', seed: 78 }, R(5.8, 0, -46)); break; }
    case 'sim': add('bia', { expr: f > sec(47.3) ? 'shock' : 'laugh', R: f > sec(47.3) ? 'cheek' : 'up', L: f > sec(47.3) ? 'cheek' : 'up', seed: 78 }, R(5.8, 0, -46)); break;
    case 'mar': add('pescador2', { expr: f > sec(53.5) ? 'shock' : 'smile', R: 'up', L: 'hip', seed: 85 }, a3(BEACH, [0, 0, 0])); break;
  }
  return out;
};

export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const add = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, x, y, w, sc, ex) => { if (sc <= 0.01) return; const r = scr(c, x, y, 1.2, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  const float = (k, s, col, px, x, z0, speed, f0, sc, bob = 0.06) => { const z = z0 - (f - f0) * speed; add(k, (p) => T.fxLetters(p, s, col, px), R(x, -0.55 + Math.sin(f * 0.15 + x) * bob, z), sc, { order: 5 }); };
  if (S.id === 'hook') { float('oi', 'OI! TUDO BEM?', '#ffffff', 90, -1.6, 1.0, 0.025, sec(2.2), f > sec(2.2) ? 1.4 : 0);
    float('bd', 'BOM DIA!', '#f2c23a', 110, 0.4, -2.5, 0.025, 0, 1.3);
    ui('t', (p) => T.fxLabel(p, [['O QUE VOCÊ FALA', 50, '#241726'], ['CAI NO RIO', 90, '#3f6fb0']], '#fff6d8', 540), 0, 0.6, 0.8, pop(f, sec(1.2))); }
  if (S.id === 'segredo') ui('seg', (p) => T.fxLabel(p, [['SEGREDO?', 90, '#e0302c'], ['NA MARGEM, NUNCA', 50, '#241726']], '#fff6d8', 540), 0, 0.6, 0.8, pop(f, sec(7.0)));
  if (S.id === 'pescador') ui('net', (p) => T.fxNet(p, (pp) => T.fxLetters(pp, 'FOFOCA', '#e0302c', 100)), 0.38, -0.3, 0.6, pop(f, sec(10.6)) * (1 + wig(f, sec(11.6), 0.08)));
  if (S.id === 'carteiro') ui('mail', (p) => T.fxMail(p), 0.4, 0.4, 0.5, pop(f, sec(13.1)));
  if (S.id === 'senha') { float('pw', 'SENHA: 1234', '#ffffff', 90, 0.4, -2.5, 0.015, 431, 1.4);
    ui('pr', (p) => T.fxLabel(p, [['PROIBIDO', 100, '#e0302c'], ['FALAR SENHA', 64, '#241726']], '#fff6d8', 540), 0, 0.6, 0.8, pop(f, sec(15.4)));
    ui('x', (p) => T.fxX(p), 0.4, -0.2, 0.3, pop(f, sec(16.6))); }
  if (S.id === 'nando') { if (f > sec(18.69) && f < 700) ui('heart', (p) => { p.ell(240, 450, 110, 110, '#e0302c', 12); p.ell(360, 450, 110, 110, '#e0302c', 0); p.poly([[135, 490], [300, 760], [465, 490]], '#e0302c', 0); p.ell(360, 450, 110, 110, null, 12); }, 0.35, 0.5, 0.35, pop(f, sec(19.4)) * (1 + 0.08 * Math.sin(f * 0.4)));
    if (f > sec(22.4) && f < 700) ui('tim', (p) => T.fxLabel(p, [['TÍMIDO DEMAIS', 64, '#241726']], '#fff6d8', 520), 0, -0.6, 0.75, pop(f, sec(22.4))); }
  if (S.id === 'sussurra') {
    if (f < 860) { if (f > sec(27.3)) ui('ss', (p) => T.fxSpeech(p, 'bia, eu te amo...', 60), 0.2, 0.55, 0.6, pop(f, sec(27.3))); }
    else { const z = Math.max(-4.3, -1.5 - (f - 860) * 0.05); add('tiny', (p) => T.fxLetters(p, 'bia, eu te amo', '#ffffff', 70), R(0.3, -0.55, z), 1.1, { order: 5 });
      if (f > sec(29.6)) ui('enr', (p) => T.fxLabel(p, [['ENGANCHOU!', 80, '#e0302c']], '#fff6d8', 480), 0, 0.6, 0.6, pop(f, sec(29.6))); }
  }
  if (S.id === 'alto') { add('big', (p) => T.fxLetters(p, 'BIA, EU TE AMO!', '#ffffff', 80), R(0, -0.6, -19.2), 2.6, { order: 5 });
    ui('ent', (p) => T.fxLabel(p, [['ENTUPIU A PONTE', 60, '#241726']], '#fff6d8', 540), 0, 0.62, 0.8, pop(f, sec(34.0))); }
  if (S.id === 'grita') {
    if (f < 1110) ui('grito', (p) => T.fxSpeech(p, 'BIA!!!', 140), 0.2, 0.55, 0.7, pop(f, sec(36.2)));
    if (f >= 1110 && f < 1300) { const z = -30 - (f - 1110) * 0.22; add('navio', (p) => T.fxLetters(p, 'BIA, EU TE AMO!', '#e0302c', 80), R(0, -0.6, z), 6, { order: 5 });
      if (f > sec(39.5)) ui('cid', (p) => T.fxLabel(p, [['A CIDADE INTEIRA LEU', 42, '#241726']], '#fff6d8', 560), 0, 0.62, 0.85, pop(f, sec(39.5))); }
    if (f >= 1300 && f > sec(44.5)) ui('sim', (p) => T.fxSpeech(p, 'SIM!', 160), -0.2, 0.55, 0.6, pop(f, sec(44.5)));
  }
  if (S.id === 'sim') { const z = -48 - (f - 1375) * 0.12; add('simf', (p) => T.fxLetters(p, 'SIM!', '#f2c23a', 200), R(0, -0.6, z), 2.6, { order: 5 });
    if (f > sec(46.05)) ui('ns', (p) => T.fxLabel(p, [['RIO NÃO SOBE', 80, '#e0302c']], '#fff6d8', 520), 0, 0.62, 0.75, pop(f, sec(46.05))); }
  if (S.id === 'mar') { ui('net2', (p) => T.fxNet(p, (pp) => T.fxLetters(pp, 'SIM!', '#f2c23a', 150)), 0.4, -0.2, 0.55, pop(f, sec(52.4)));
    if (f > sec(53.5)) ui('noivo', (p) => T.fxLabel(p, [['NOIVO?!', 110, '#e0302c']], '#fff6d8', 440), 0, 0.62, 0.6, pop(f, sec(53.5))); }
  return out;
};
