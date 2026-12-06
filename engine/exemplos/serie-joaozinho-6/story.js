// "serie-joaozinho-6" — 56.3 s, 1690 frames. Final part: catchphrase freeze from f1541 ("imagina" line at f1637).
import { M, clamp, lerp, ramp, camFromKeys, idle, blinkAt, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1690;
const CP = [260, 0, 220];
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const PA = CP, CT = a3(CP, [120, 0, 0]), CO = a3(CP, [200, 0, 0]);
export const SHOTS = [
  { id: 'sil', a: 0, b: 77, light: 'dark' },
  { id: 'kleber', a: 78, b: 247, light: 'day' },
  { id: 'confessa', a: 248, b: 475, light: 'day' },
  { id: 'olha', a: 476, b: 623, light: 'day' },
  { id: 'corre', a: 624, b: 749, light: 'dim' },
  { id: 'senha', a: 750, b: 829, light: 'dim' },
  { id: 'live', a: 830, b: 954, light: 'dim' },
  { id: 'entra', a: 955, b: 1124, light: 'dim' },
  { id: 'sobe', a: 1125, b: 1237, light: 'dim' },
  { id: 'formatura', a: 1238, b: 1307, light: 'day' },
  { id: 'otavio', a: 1308, b: 1443, light: 'day' },
  { id: 'chafariz', a: 1444, b: 1689, light: 'day' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  day: { ...base, az: 140, el: 55, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.3, sun: '#fff1dc', sunI: 2.3, fog: '#cadcf0', fogNear: 60, fogFar: 700, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.2, shadowExt: 14 },
  dim: { ...base, az: 150, el: 45, sky: '#c8b8d0', ground: '#6a5a50', hemi: 1.15, sun: '#ffd8a8', sunI: 1.8, fog: '#2a3050', fogNear: 40, fogFar: 300, skyTop: '#0e1430', skyHor: '#2a3460', sat: 1.05, vig: 0.32, shadowExt: 12 },
  dark: { ...base, az: 200, el: 60, sky: '#4a5070', ground: '#22202a', hemi: 0.75, sun: '#9aa8e0', sunI: 0.8, fog: '#141828', fogNear: 18, fogFar: 60, skyTop: '#080a18', skyHor: '#141828', sat: 0.9, vig: 0.55, shadowExt: 10 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

// placements
const KS = a3(CO, [-0.3, 0, -24.5]);                        // Kleber at the far end of the corridor (where part 5 ended)
const JO = a3(CO, [0.55, 0, -22.7]);                        // Joaozinho arrives next to him
const JC = a3(CT, [-0.75, 0, -0.5]), KCt = a3(CT, [0.75, 0, -0.5]), NE = a3(CT, [0.9, 0.35, -3.4]);
const SIGN = a3(CT, [1.3, 2.75, -5.35]);
const JG = a3(PA, [-0.75, 0.52, -11.0]), KG = a3(PA, [0.75, 0.52, -11.0]), OT = a3(PA, [1.6, 0, -8.3]);
const DUCK = a3(PA, [1.6, 0.72, -1.4]);
const CAMS = {
  sil: [{ f: 0, pos: a3(CO, [0.14, 1.5, -19.5]), look: a3(KS, [0, 1.2, 0]), fov: 40 }, { f: 77, pos: a3(CO, [0.14, 1.5, -20.2]), look: a3(KS, [0, 1.2, 0]), fov: 40 }],
  kleber: [{ f: 78, pos: a3(CO, [0.2, 1.55, -21.0]), look: a3(KS, [0, 1.25, 0]), fov: 44 }, { f: 247, pos: a3(CO, [0.15, 1.5, -21.7]), look: a3(KS, [0, 1.3, 0]), fov: 44 }],
  confessa: [{ f: 248, pos: a3(CO, [-0.6, 1.55, -21.6]), look: a3(KS, [0.2, 1.3, 0]), fov: 46 }, { f: 475, pos: a3(CO, [-0.5, 1.5, -22.1]), look: a3(KS, [0.2, 1.35, 0]), fov: 46 }],
  olha: [{ f: 476, pos: a3(CO, [1.3, 1.6, -19.4]), look: a3(CO, [0.0, 1.25, -23.6]), fov: 46 }, { f: 623, pos: a3(CO, [1.1, 1.55, -20.2]), look: a3(CO, [0.1, 1.3, -23.6]), fov: 46 }],
  corre: [{ f: 624, pos: a3(CT, [1.4, 1.8, 4.6]), look: a3(CT, [-0.2, 1.3, -1.8]), fov: 52 }, { f: 749, pos: a3(CT, [1.0, 1.75, 3.4]), look: a3(CT, [-0.1, 1.35, -2.0]), fov: 52 }],
  senha: [{ f: 750, pos: a3(SIGN, [-0.2, -0.3, 5.6]), look: a3(SIGN, [0, -0.25, 0]), fov: 50 }, { f: 829, pos: a3(SIGN, [-0.1, -0.25, 4.9]), look: a3(SIGN, [0, -0.2, 0]), fov: 50 }],
  live: [{ f: 830, pos: a3(CT, [0.2, 1.7, 3.6]), look: a3(CT, [0, 1.3, -1.0]), fov: 50 }, { f: 954, pos: a3(CT, [0.15, 1.65, 3.0]), look: a3(CT, [0, 1.3, -1.0]), fov: 50 }],
  entra: [{ f: 955, pos: a3(CT, [0.4, 2.4, -3.7]), look: a3(CT, [-0.4, 1.1, 2.5]), fov: 56 }, { f: 1124, pos: a3(CT, [0.3, 2.5, -4.0]), look: a3(CT, [-0.4, 1.0, 2.5]), fov: 58 }],
  sobe: [{ f: 1125, pos: a3(CT, [0.0, 1.65, 2.6]), look: a3(CT, [0, 1.35, -0.6]), fov: 50 }, { f: 1237, pos: a3(CT, [0.0, 1.6, 2.0]), look: a3(CT, [0, 1.35, -0.6]), fov: 50 }],
  formatura: [{ f: 1238, pos: a3(PA, [0.4, 2.0, -5.9]), look: a3(PA, [0, 1.7, -11.2]), fov: 50 }, { f: 1307, pos: a3(PA, [0.3, 1.95, -6.6]), look: a3(PA, [0, 1.75, -11.2]), fov: 50 }],
  otavio: [{ f: 1308, pos: a3(OT, [0.5, 1.55, 3.0]), look: a3(OT, [-0.1, 1.3, 0]), fov: 46 }, { f: 1443, pos: a3(OT, [0.35, 1.5, 2.3]), look: a3(OT, [-0.1, 1.35, 0]), fov: 46 }],
  chafariz: [{ f: 1444, pos: a3(PA, [4.2, 2.2, 4.4]), look: a3(PA, [0.2, 1.4, -4.5]), fov: 52 }, { f: 1689, pos: a3(PA, [3.5, 2.0, 3.2]), look: a3(PA, [0.2, 1.4, -4.5]), fov: 52 }],
};
const KICKS = [{ f: 78, a: 0.04 }, { f: 203, a: 0.02 }, { f: 350, a: 0.03 }, { f: 581, a: 0.03 }, { f: 830, a: 0.03 }, { f: 1125, a: 0.03 }, { f: 1158, a: 0.03 }, { f: 1182, a: 0.05 }, { f: 1377, a: 0.03 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; c.shadowAt = c.look;
  if (f >= 78 && f < 86) c.flash = q(0.6 * (1 - (f - 78) / 8), 2); if (f >= 1238 && f < 1246) c.flash = q(0.5 * (1 - (f - 1238) / 8), 2); return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const c = camAt(f); return { focus: d3(c.pos, c.look), cinf: 6, near: 0 }; };
export const worldAt = (f) => ({ lampsOff: f < 78, grad: f >= 1238 });

// money: frozen 2.903 (red) until the live comes back (f830, green); rises with the crowd; 4.000 / 8.000 / 10.000 on the words
const money = (f) => f < 955 ? 2903 : f < 1125 ? Math.round(2903 + 900 * M.easeOut(clamp((f - 955) / 170))) : f < 1158 ? 4000 : f < 1182 ? 8000 : Math.round(8000 + 2000 * M.easeOut(clamp((f - 1182) / 20)));
const viewers = (f) => f < 955 ? 40 : Math.round(40 + 9960 * M.easeOut(clamp((f - 955) / 300)));
const brl = (n) => String(n).replace(/(\d)(\d{3})$/, '$1.$2');

const CROWD = ['colega1', 'colega2', 'colega3', 'fila1', 'fila2', 'fila3', 'fila4', 'viz1', 'viz2', 'lurdes'];
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], who = (w, pos, o, s = 0.9) => out.push(C(T, f, w, { seed: 11 + w.length * 3, ...o }, pos, { s }));
  const grad = (w, pos, o, s = 0.9) => { const seed = 11 + w.length * 3, id = idle(f, seed);
    const opts = { blink: blinkAt(f, seed), bob: q(id.bob, 3), tilt: q(id.tilt, 1), seed, ...o, headTilt: q(id.headTilt, 1) };
    out.push({ key: 'g' + w + JSON.stringify(opts), draw: (p) => T.romanGrad(p, w, opts), x: pos[0], y: pos[1], z: pos[2], ground: pos[1], s }); };
  const tears = (pos, s = 0.36) => out.push(FX('tears' + (f % 30 < 15 ? 0 : 1), (p) => T.fxTears(p, f % 30 < 15 ? 0 : 8), a3(pos, [0, 1.05, 0.05]), s, { order: 7 }));
  const cable = (pos) => out.push(FX('cable', (p) => T.fxCable(p), a3(pos, [0, 0, 0.03]), 0.92, { order: 6 }));
  switch (S.id) {
    case 'sil': out.push(FX('sil' + (Math.floor(f / 20) % 2), (p) => T.fxShadowGuy(p, 'kleber', { R: 'reach', L: 'hang', seed: 5, bob: Math.floor(f / 20) % 2 ? 0.01 : 0 }), KS, 0.92, { blob: true, shadow: false, order: 5 })); cable(KS); break;
    case 'kleber': { const cry = f >= 190; who('kleber', KS, { expr: cry ? 'nervous' : 'shock', R: 'reach', L: cry ? 'cheek' : 'hang', seed: 5, bob: cry ? q(Math.abs(Math.sin(f * 0.5)) * 0.012, 3) : 0 }, 0.92); cable(KS); if (f >= 203) tears(KS); break; }
    case 'confessa': who('kleber', KS, { expr: 'nervous', R: f >= 378 ? 'temple' : 'cheek', L: 'cheek', seed: 5, bob: q(Math.abs(Math.sin(f * 0.5)) * 0.012, 3) }, 0.92); tears(KS); break;
    case 'olha': { const idea = f >= 581;
      who('kleber', KS, { expr: 'nervous', R: 'cheek', L: 'hang', seed: 5 }, 0.92);
      who('joaozinho', JO, { expr: idea ? 'grin' : f >= 528 ? 'nervous' : 'neutral', R: idea ? 'up' : f >= 528 ? 'reach' : 'hang', L: 'hang', look: f >= 528 && !idea ? 0.5 : -0.6 }); break; }
    case 'corre': { const k = M.easeOut(clamp((f - 630) / 70)), run = f < 700;
      who('neide', NE, { expr: f >= 690 ? 'smile' : 'shock', R: f >= 690 ? 'wave' : 'belly', L: 'hang' }, 0.86);
      who('joaozinho', a3(CT, [lerp(-1.6, -0.75, k), 0, lerp(4.5, -0.5, k)]), { expr: 'grin', R: run ? 'reach' : 'point', L: 'hang', step: run ? q((f * 0.09) % 1, 2) : 0 });
      const k2 = M.easeOut(clamp((f - 660) / 70)); who('kleber', a3(CT, [lerp(2.2, 0.75, k2), 0, lerp(5.5, -0.5, k2)]), { expr: 'nervous', R: 'hang', L: 'hang', seed: 5, step: f < 730 ? q((f * 0.09) % 1, 2) : 0 }, 0.92); break; }
    case 'senha': break;
    case 'live': who('neide', NE, { expr: 'grin', R: 'thumb', L: 'hip' }, 0.86);
      who('joaozinho', JC, { expr: f >= 880 ? 'grin' : 'smile', R: Math.floor(f / 24) % 2 ? 'point' : 'wave', L: 'hip', look: 0.3 });
      who('kleber', KCt, { expr: f >= 905 ? 'smile' : 'nervous', R: f >= 905 ? 'thumb' : 'hang', L: 'hang', seed: 5, look: -0.3 }, 0.92); break;
    case 'entra': {
      who('joaozinho', JC, { expr: 'laugh', R: 'up', L: 'hang' }); who('kleber', KCt, { expr: 'grin', R: 'up', L: 'hang', seed: 5 }, 0.92);
      CROWD.forEach((w, i) => { const k = M.easeOut(clamp((f - 960 - i * 5) / 50)), x = -3.2 + (i % 5) * 1.6, z0 = 7 + (i > 4 ? 1.4 : 0);
        who(w, a3(CT, [x, 0, lerp(z0, z0 - 3.8, k)]), { expr: i % 2 ? 'grin' : 'smile', R: i % 3 ? 'wave' : 'hang', L: 'hang', bob: q(Math.abs(Math.sin(f * 0.4 + i)) * 0.03 * (1 - k), 3) }, 0.86); });
      break; }
    case 'sobe': { const big = f >= 1182;
      who('joaozinho', JC, { expr: big ? 'laugh' : 'grin', R: big ? 'up' : 'point', L: big ? 'up' : 'hip', bob: big ? q(Math.abs(Math.sin(f * 0.35)) * 0.03, 3) : 0 });
      who('kleber', KCt, { expr: big ? 'laugh' : 'grin', R: big ? 'up' : 'thumb', L: big ? 'up' : 'hang', seed: 5, bob: big ? q(Math.abs(Math.sin(f * 0.35 + 1)) * 0.03, 3) : 0 }, 0.92);
      who('neide', NE, { expr: 'laugh', R: 'up', L: 'hip' }, 0.86); break; }
    case 'formatura': { const up = f >= 1262;
      grad('joaoBeca', JG, { expr: 'laugh', R: up ? 'up' : 'hang', L: 'hang', diploma: up ? 0 : -1, look: 0.2 });
      grad('kleberBeca', KG, { expr: 'grin', R: up ? 'up' : 'thumb', L: 'hang', seed: 5, look: -0.2 }, 0.92);
      who('otavio', OT, { expr: 'smile', R: 'belly', L: 'belly', seed: 7 }); break; }
    case 'otavio': { const third = f >= 1377;
      who('otavio', OT, { expr: third ? 'grin' : 'smile', R: third ? 'wave' : 'belly', L: 'belly', seed: 7, blink: f % 90 < 4 ? 1 : 0 });
      grad('joaoBeca', JG, { expr: 'laugh', R: 'up', L: 'hang', diploma: -1 }); grad('kleberBeca', KG, { expr: 'grin', R: 'up', L: 'hang', seed: 5 }, 0.92); break; }
    case 'chafariz':
      grad('joaoBeca', JG, { expr: 'laugh', R: 'up', L: 'up' }); grad('kleberBeca', KG, { expr: 'laugh', R: 'up', L: 'up', seed: 5 }, 0.92);
      who('otavio', OT, { expr: 'grin', R: 'wave', L: 'belly', seed: 7 }); break;
  }
  return out;
};

const GREEN = '#3cc060', RED = '#e0302c', INKC = '#241726', PURP = '#6a4ab0', GOLD = '#f2a23a';
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const ui = (k, draw, x, y, w, sc, ex, dist = 1.2) => { if (sc <= 0.01) return; const r = scr(c, x, y, dist, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  const add = (k, draw, pos, s) => { if (s > 0.01) out.push(FX(k, draw, pos, s)); };
  // fixed HUD: PARTE 6 badge + money counter
  const m = money(f), col = f < 830 ? RED : GREEN;
  ui('badge', (p) => T.fxBadge(p, 'PARTE 6'), -0.6, 0.84, 0.3, pop(f, 4), { order: 11 }, 1.0);
  ui('cnt' + m + col, (p) => T.fxCounter(p, brl(m), col), 0.4, 0.84, 0.5, pop(f, 4) * (1 + wig(f, 528, 0.1) + wig(f, 830, 0.1) + wig(f, 1125, 0.08) + wig(f, 1158, 0.08) + wig(f, 1182, 0.12)), { order: 11 }, 1.0);
  if (S.id === 'sil') ui('fin', (p) => T.fxLabel(p, [['PARTE 6', 70, INKC], ['A FINAL', 100, RED]], '#fff6d8', 460), 0, 0.5, 0.56, pop(f, 6) * (1 + wig(f, 40, 0.08)));
  if (S.id === 'kleber') {
    const k0 = f >= 203 ? 203 : f >= 148 ? 148 : 82;
    const lines = f >= 203 ? [['ESTAVA', 60, INKC], ['CHORANDO', 82, '#3f6fb0']] : f >= 148 ? [['MAS ELE NÃO', 56, INKC], ['ESTAVA RINDO', 60, INKC]] : [['QUEM PUXOU:', 56, INKC], ['O KLÉBER!', 78, RED]];
    ui('kl' + k0, (p) => T.fxLabel(p, lines, '#fff6d8', 480), 0, 0.5, 0.58, pop(f, k0) * (1 + wig(f, k0, 0.08)));
  }
  if (S.id === 'confessa') {
    if (f < 378) { ui('cf', (p) => T.fxLabel(p, [['ELE CONFESSOU:', 48, INKC]], '#ffffff', 500), 0, 0.55, 0.6, pop(f, 252));
      if (f >= 289) ui('prof', (p) => T.fxPhone(p, (pp) => T.scrProfile(pp, 'kleber', '2.000.000')), 0.38, -0.32, 0.42, pop(f, 289));
      if (f >= 350) ui('stp', (p) => T.fxStamp(p, 'COMPRADOS', 70), 0.38, -0.25, 0.5, pop(f, 350) * (1 + wig(f, 350, 0.12)), { order: 12 }, 0.9); }
    else ui('cf2', (p) => T.fxLabel(p, [['SEM DINHEIRO', 60, INKC], ['NEM PRA', 52, INKC], ['FORMATURA', 76, RED]], '#ffffff', 500), 0, 0.5, 0.62, pop(f, 380) * (1 + wig(f, 400, 0.06)));
  }
  if (S.id === 'olha') {
    if (f >= 528 && f < 581) ui('par', (p) => T.fxLabel(p, [['CONTADOR', 60, INKC], ['PARADO', 90, RED]], '#fff6d8', 460), 0, 0.5, 0.54, pop(f, 530));
    if (f >= 581) ui('idea', (p) => T.fxLabel(p, [['TEVE UMA', 60, INKC], ['IDEIA!', 104, GOLD]], '#fff6d8', 460), 0, 0.5, 0.56, pop(f, 583) * (1 + wig(f, 590, 0.1)));
    if (f >= 581) ui('sun', (p) => T.fxSun(p), 0.42, 0.18, 0.2, pop(f, 586), { order: 8 });
  }
  if (S.id === 'corre') ui('can', (p) => T.fxLabel(p, [['CANTINA', 64, '#c25a7a'], ['INTERNET', 56, INKC], ['PRÓPRIA!', 70, GREEN]], '#fff6d8', 460), 0, 0.5, 0.6, pop(f, 640) * (1 + wig(f, 700, 0.06)));
  if (S.id === 'senha') { ui('sen', (p) => T.fxLabel(p, [['SENHA:', 80, INKC]], '#ffffff', 420), 0, 0.55, 0.46, pop(f, 752));
    ui('wok', (p) => T.fxWifiOk(p), 0, -0.55, 0.36, pop(f, 790) * (1 + wig(f, 795, 0.12))); }
  if (S.id === 'live' || S.id === 'entra' || S.id === 'sobe') {
    const v = viewers(f), sh = S.id === 'sobe' ? 0.5 : 0, px = S.id === 'sobe' ? 0 : 0.42, py = S.id === 'sobe' ? -0.38 : -0.32, pw = S.id === 'sobe' ? 0.52 : 0.4;
    ui('live' + v + '_' + m, (p) => T.fxPhone(p, (pp) => T.scrLive(pp, brl(v), brl(m))), px, py, pw, pop(f, S.id === 'live' ? 838 : S.a));
    for (let i = 0; i < 5; i++) { const t = ((f - 830) * 0.035 + i * 0.2) % 1; ui('lh' + i + q(t, 1), (p) => T.fxHeart(p), (S.id === 'sobe' ? -0.25 : 0.25) + (i % 3) * 0.15, -0.75 + t * 0.9, 0.08, (1 - t), { order: 8 }); }
  }
  if (S.id === 'live') ui('lv', (p) => T.fxLabel(p, [['LIVE', 90, RED], ['DE NOVO!', 70, INKC]], '#fff6d8', 440), 0, 0.5, 0.52, pop(f, 834) * (1 + wig(f, 840, 0.08)));
  if (S.id === 'entra') {
    const k0 = f >= 1070 ? 1070 : f >= 1011 ? 1011 : 958;
    const lines = f >= 1070 ? [['ATÉ O PATO', 70, INKC], ['ENTROU!', 96, GOLD]] : f >= 1011 ? [['OS FÃS DA', 60, INKC], ['COXINHA', 90, '#c25a7a']] : [['A FACULDADE', 60, INKC], ['INTEIRA', 70, INKC], ['ENTROU!', 90, GREEN]];
    ui('en' + k0, (p) => T.fxLabel(p, lines, '#fff6d8', 480), 0, 0.5, 0.6, pop(f, k0) * (1 + wig(f, k0 + 4, 0.06)));
    if (f >= 1011 && f < 1070) ui('cx', (p) => T.fxCoxinha(p), -0.45, 0.12, 0.2, pop(f, 1014) * (1 + wig(f, 1020, 0.15)), { order: 8 });
    if (f >= 1060) { const k = M.easeOut(clamp((f - 1060) / 50)); add('duck' + (f % 16 < 8 ? 0 : 1), (p) => T.fxDuck(p, f % 16 < 8 ? 0 : 0.5), a3(CT, [0.15, 0.0, lerp(3.4, 1.2, k)]), 0.4); }
  }
  if (S.id === 'sobe') {
    const n = f >= 1182 ? '10.000' : f >= 1158 ? '8.000' : '4.000', k0 = f >= 1182 ? 1182 : f >= 1158 ? 1158 : 1125;
    ui('big' + n, (p) => T.fxLabel(p, n === '10.000' ? [['R$ 10.000!', 96, GREEN], ['META BATIDA', 54, INKC]] : [['R$ ' + n, 110, GREEN]], '#fff6d8', 500), 0, 0.5, 0.6, pop(f, k0) * (1 + wig(f, k0, 0.14)));
    if (f >= 1182) ui('conf', (p) => T.fxConfetti(p, (f - 1182) / 30), 0, 0.05, 0.9, 1, { order: 8 });
    add('duck2' + (f % 20 < 10 ? 0 : 1), (p) => T.fxDuck(p, f % 20 < 10 ? 0 : 0.5), a3(CT, [-1.6, 0, 0.2]), 0.3);
  }
  if (S.id === 'formatura') {
    ui('dois', (p) => T.fxLabel(p, [['FORMATURA', 64, INKC], ['DOS DOIS!', 90, GREEN]], '#fff6d8', 480), 0, -0.62, 0.58, pop(f, 1242) * (1 + wig(f, 1262, 0.08)));
    ui('conf2', (p) => T.fxConfetti(p, (f - 1238) / 30), 0, 0.1, 0.9, 1, { order: 8 });
  }
  if (S.id === 'otavio') {
    if (f < 1377) ui('fila', (p) => T.fxLabel(p, [['PROF. OTÁVIO', 60, INKC], ['NA 1ª FILA', 64, PURP]], '#fff6d8', 480), 0, 0.5, 0.58, pop(f, 1312));
    else ui('3x', (p) => T.fxLabel(p, [['SORRIU PELA', 56, INKC], ['3ª VEZ!', 104, GREEN]], '#fff6d8', 480), 0, 0.5, 0.58, pop(f, 1379) * (1 + wig(f, 1385, 0.1)));
  }
  if (S.id === 'chafariz') {
    add('duck3' + (f % 20 < 10 ? 0 : 1), (p) => T.fxDuck(p, f % 20 < 10 ? 0 : 0.5), DUCK, 0.26);
    if (f < 1541) ui('caf', (p) => T.fxLabel(p, [['SEM NINGUÉM', 60, INKC], ['NO CHAFARIZ', 64, '#3f6fb0']], '#fff6d8', 480), 0, 0.5, 0.58, pop(f, 1450));
    ui('conf3', (p) => T.fxConfetti(p, (f - 1444) / 30), 0, 0.1, 0.9, 1, { order: 8 });
  }
  return out;
};
