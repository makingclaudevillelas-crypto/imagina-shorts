// "serie-joaozinho-5" — 61.6 s, 1849 frames. End card ("PARTE 6 / NO PERFIL") freeze from f1802.
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1849;
const CP = [260, 0, 220];
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const PA = CP, SA = a3(CP, [80, 0, 0]), S12 = a3(CP, [160, 0, 0]), CO = a3(CP, [200, 0, 0]);
export const SHOTS = [
  { id: 'dm', a: 0, b: 173, light: 'dawn' },
  { id: 'treme', a: 174, b: 251, light: 'dim' },
  { id: 'gira', a: 252, b: 317, light: 'dim' },
  { id: 'otavio', a: 318, b: 433, light: 'dim' },
  { id: 'explica', a: 434, b: 662, light: 'dim' },
  { id: 'coord', a: 663, b: 734, light: 'day' },
  { id: 'volta', a: 735, b: 868, light: 'day' },
  { id: 'falta', a: 869, b: 965, light: 'day' },
  { id: 'desafio', a: 966, b: 1227, light: 'day' },
  { id: 'live', a: 1228, b: 1442, light: 'night' },
  { id: 'preta', a: 1443, b: 1579, light: 'night' },
  { id: 'wifi', a: 1580, b: 1665, light: 'dark' },
  { id: 'cabo', a: 1666, b: 1848, light: 'dark' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  day: { ...base, az: 140, el: 55, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.3, sun: '#fff1dc', sunI: 2.3, fog: '#cadcf0', fogNear: 60, fogFar: 700, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.2, shadowExt: 14 },
  dawn: { ...base, az: 100, el: 25, sky: '#e0b8b0', ground: '#7a6a5a', hemi: 1.15, sun: '#ffc890', sunI: 1.9, fog: '#e8c0a8', fogNear: 50, fogFar: 500, skyTop: '#6a7ac0', skyHor: '#f4c0a0', sat: 1.05, vig: 0.3, shadowExt: 14 },
  dim: { ...base, az: 150, el: 35, sky: '#a8a0c8', ground: '#5a5060', hemi: 0.95, sun: '#ffc890', sunI: 1.5, fog: '#a8a0c0', fogNear: 40, fogFar: 400, skyTop: '#3a3a78', skyHor: '#d8a8a0', sat: 1.0, vig: 0.42, shadowExt: 10 },
  night: { ...base, az: 200, el: 50, sky: '#7a88b8', ground: '#3a3848', hemi: 1.05, sun: '#c8d4ff', sunI: 1.4, fog: '#2a3050', fogNear: 40, fogFar: 300, skyTop: '#0e1430', skyHor: '#2a3460', sat: 1.0, vig: 0.4, shadowExt: 10 },
  dark: { ...base, az: 200, el: 60, sky: '#4a5070', ground: '#22202a', hemi: 0.75, sun: '#9aa8e0', sunI: 0.8, fog: '#141828', fogNear: 18, fogFar: 60, skyTop: '#080a18', skyHor: '#141828', sat: 0.9, vig: 0.55, shadowExt: 10 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

// placements
const JD = a3(CO, [0.2, 0, 1.0]);                       // Joaozinho in the corridor at dawn (dm)
const CH = a3(S12, [0.5, 0, -1.4]), J12 = a3(S12, [-0.6, 0, 0.3]);
const KC = a3(CO, [-1.35, 0, -1.4]);                    // Kleber at the COORDENACAO door
const JP = a3(PA, [-0.1, 0, 0.9]), DUCK = a3(PA, [1.6, 0.72, -1.4]);
const JS = a3(SA, [0.4, 0, -4.4]);                      // Joaozinho in front of the chalkboard
const SG = a3(CO, [-0.3, 0, -24.5]);                    // silhouette at the far end
const CAMS = {
  dm: [{ f: 0, pos: a3(CO, [0.9, 1.9, 6.4]), look: a3(CO, [0, 1.3, -6]), fov: 50 }, { f: 120, pos: a3(JD, [0.4, 1.6, 3.6]), look: a3(JD, [0, 1.35, 0]), fov: 46 }, { f: 173, pos: a3(JD, [0.35, 1.6, 3.3]), look: a3(JD, [0, 1.4, 0]), fov: 46 }],
  treme: [{ f: 174, pos: a3(S12, [-0.2, 1.7, 5.6]), look: a3(S12, [-0.3, 1.1, -0.8]), fov: 50 }, { f: 251, pos: a3(S12, [-0.3, 1.65, 5.0]), look: a3(S12, [-0.2, 1.1, -0.8]), fov: 50 }],
  gira: [{ f: 252, pos: a3(CH, [0.1, 1.3, 3.4]), look: a3(CH, [0, 0.95, 0]), fov: 44 }, { f: 317, pos: a3(CH, [0.05, 1.25, 2.6]), look: a3(CH, [0, 1.0, 0]), fov: 44 }],
  otavio: [{ f: 318, pos: a3(CH, [0.05, 1.25, 2.6]), look: a3(CH, [0, 1.0, 0]), fov: 44 }, { f: 433, pos: a3(CH, [0, 1.25, 2.1]), look: a3(CH, [0, 1.05, 0]), fov: 44 }],
  explica: [{ f: 434, pos: a3(S12, [0.0, 1.6, 5.0]), look: a3(S12, [-0.05, 1.05, -0.6]), fov: 48 }, { f: 600, pos: a3(S12, [0.3, 1.5, 4.4]), look: a3(S12, [0.0, 1.05, -0.8]), fov: 48 }, { f: 662, pos: a3(CH, [0.1, 1.25, 2.4]), look: a3(CH, [0, 1.05, 0]), fov: 44 }],
  coord: [{ f: 663, pos: a3(KC, [2.9, 1.7, 3.0]), look: a3(KC, [-0.3, 1.6, -0.2]), fov: 50 }, { f: 734, pos: a3(KC, [2.7, 1.6, 1.7]), look: a3(KC, [0, 1.55, -0.3]), fov: 50 }],
  volta: [{ f: 735, pos: a3(JP, [0.5, 1.6, 3.4]), look: a3(JP, [0, 1.4, 0]), fov: 46 }, { f: 868, pos: a3(JP, [0.3, 1.55, 2.7]), look: a3(JP, [0, 1.45, 0]), fov: 46 }],
  falta: [{ f: 869, pos: a3(JP, [-1.0, 1.7, 4.2]), look: a3(JP, [0.2, 1.3, -0.4]), fov: 48 }, { f: 965, pos: a3(JP, [-0.8, 1.65, 3.6]), look: a3(JP, [0.2, 1.35, -0.4]), fov: 48 }],
  desafio: [{ f: 966, pos: a3(JS, [0.3, 1.7, 4.6]), look: a3(JS, [-0.2, 1.5, -0.4]), fov: 50 }, { f: 1227, pos: a3(JS, [0.2, 1.65, 3.7]), look: a3(JS, [-0.2, 1.5, -0.4]), fov: 50 }],
  live: [{ f: 1228, pos: a3(JS, [0.2, 1.6, 4.4]), look: a3(JS, [0.55, 1.5, -0.4]), fov: 50 }, { f: 1442, pos: a3(JS, [0.3, 1.55, 3.4]), look: a3(JS, [0.55, 1.5, -0.4]), fov: 50 }],
  preta: [{ f: 1443, pos: a3(JS, [0.3, 1.55, 3.4]), look: a3(JS, [0.55, 1.5, -0.4]), fov: 50 }, { f: 1579, pos: a3(JS, [0.3, 1.55, 2.7]), look: a3(JS, [0.5, 1.5, -0.4]), fov: 48 }],
  wifi: [{ f: 1580, pos: a3(CO, [0.6, 1.5, 4.0]), look: a3(CO, [0, 1.8, -6]), fov: 52 }, { f: 1665, pos: a3(CO, [0.4, 1.5, 2.6]), look: a3(CO, [0, 1.7, -8]), fov: 52 }],
  cabo: [{ f: 1666, pos: a3(CO, [0.3, 1.6, 0.0]), look: a3(SG, [0, 1.2, 0]), fov: 46 }, { f: 1790, pos: a3(CO, [0.15, 1.5, -19.2]), look: a3(SG, [0, 1.2, 0]), fov: 40 }, { f: 1848, pos: a3(CO, [0.14, 1.5, -19.5]), look: a3(SG, [0, 1.2, 0]), fov: 40 }],
};
const KICKS = [{ f: 318, a: 0.03 }, { f: 408, a: 0.02 }, { f: 663, a: 0.03 }, { f: 735, a: 0.03 }, { f: 1515, a: 0.05 }, { f: 1544, a: 0.03 }, { f: 1742, a: 0.04 }];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; c.shadowAt = c.look;
  if (f >= 1228 && f < 1236) c.flash = q(0.7 * (1 - (f - 1228) / 8), 2); return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const c = camAt(f); return { focus: d3(c.pos, c.look), cinf: 6, near: 0 }; };
export const worldAt = (f) => ({ lampsOff: f >= 1515 });

const chairK = (f) => f < 262 ? 0 : f >= 314 ? 1 : M.smoothstep ? M.smoothstep((f - 262) / 52) : q((f - 262) / 52, 2);
const LIVE0 = 1316, LIVE1 = 1515;
const likes = (f) => f < 1300 ? 0 : Math.round(460 * M.easeOut(clamp((Math.min(f, LIVE1) - 1300) / (LIVE1 - 1300))));
const viewers = (f) => f < LIVE0 ? 12 : f < 1358 ? 100 : f < 1392 ? 200 : f < 1431 ? 300 : Math.min(300 + Math.round((Math.min(f, LIVE1) - 1431) * 1.6), 440);
const brl = (n) => String(n).replace(/(\d)(\d{3})$/, '$1.$2');

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], who = (w, pos, o, s = 0.9) => out.push(C(T, f, w, { seed: 11 + w.length * 3, ...o }, pos, { s }));
  const shake = q(Math.sin(f * 2.1) * 0.012, 3);
  const chair = (k, opts) => out.push(FX('chair' + q(k, 2) + (k >= 0.5 ? JSON.stringify(opts) : ''), (p) => T.fxChair(p, k, 'otavio', opts), CH, 0.9, { shadow: true, blob: true, order: 5 }));
  switch (S.id) {
    case 'dm': who('joaozinho', JD, { expr: f > 120 ? 'nervous' : 'shock', R: 'reach', L: 'hang', look: 0.2 }); break;
    case 'treme': who('joaozinho', J12, { expr: 'nervous', R: 'cheek', L: 'cheek', look: 0.6, bob: Math.abs(shake) }); chair(0); break;
    case 'gira': who('joaozinho', J12, { expr: f > 290 ? 'shock' : 'nervous', R: 'cheek', L: 'cheek', look: 0.6, bob: Math.abs(shake) }); chair(chairK(f), { expr: 'smile', R: 'belly', L: 'belly', seed: 7, blink: 0 }); break;
    case 'otavio': chair(1, { expr: f >= 375 ? 'grin' : 'smile', R: f >= 408 ? 'wave' : 'belly', L: 'belly', seed: 7, blink: f % 90 < 4 ? 1 : 0 });
      who('joaozinho', J12, { expr: 'shock', R: 'cheek', L: 'cheek', look: 0.6 }); break;
    case 'explica': { const talk = Math.floor(f / 7) % 2; chair(1, { expr: f >= 598 ? 'grin' : talk ? 'smile' : 'neutral', R: f >= 598 ? 'point' : f >= 558 ? 'belly' : 'hip', L: 'belly', seed: 7, blink: f % 80 < 4 ? 1 : 0 });
      who('joaozinho', J12, { expr: f >= 598 ? 'smile' : 'neutral', R: f >= 598 ? 'cheek' : 'hang', L: 'hang', look: 0.6 }); break; }
    case 'coord': who('kleber', KC, { expr: 'nervous', R: 'cheek', L: 'hang', look: 0.3, bob: Math.abs(shake) * 0.6 }, 0.92); break;
    case 'volta': who('joaozinho', JP, { expr: f >= 760 ? 'laugh' : 'shock', R: f >= 760 ? 'up' : 'reach', L: f >= 760 ? 'up' : 'hang', bob: f >= 760 ? q(Math.abs(Math.sin(f * 0.35)) * 0.03, 3) : 0 }); break;
    case 'falta': who('joaozinho', JP, { expr: f >= 940 ? 'nervous' : 'neutral', R: f >= 940 ? 'temple' : 'reach', L: 'hang', look: -0.2 }); break;
    case 'desafio': who('joaozinho', JS, { expr: f >= 1146 ? 'grin' : f >= 1030 ? 'shock' : 'nervous', R: f >= 1146 ? 'thumb' : 'reach', L: f >= 1030 && f < 1146 ? 'cheek' : 'hang', look: 0.2 }); break;
    case 'live': who('joaozinho', JS, { expr: f >= 1392 ? 'grin' : 'smile', R: Math.floor(f / 24) % 2 ? 'point' : 'wave', L: 'hip', look: -0.3 }); break;
    case 'preta': who('joaozinho', JS, { expr: f >= 1515 ? 'shock' : 'grin', R: f >= 1515 ? 'cheek' : 'point', L: f >= 1515 ? 'cheek' : 'hip', look: -0.3 }); break;
    case 'wifi': break;
    case 'cabo': out.push(FX('sil' + (Math.floor(f / 20) % 2), (p) => T.fxShadowGuy(p, 'kleber', { R: 'reach', L: 'hang', seed: 5, bob: Math.floor(f / 20) % 2 ? 0.01 : 0 }), SG, 0.9, { blob: true, shadow: false, order: 5 }));
      out.push(FX('cable', (p) => T.fxCable(p), a3(SG, [0, 0, 0.03]), 0.9, { order: 6 })); break;
  }
  return out;
};

const GREEN = '#3cc060', RED = '#e0302c', INKC = '#241726', PURP = '#6a4ab0';
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const ui = (k, draw, x, y, w, sc, ex, dist = 1.2) => { if (sc <= 0.01) return; const r = scr(c, x, y, dist, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  const add = (k, draw, pos, s) => { if (s > 0.01) out.push(FX(k, draw, pos, s)); };
  // fixed HUD: PARTE 5 badge + money counter (red/frozen until the account comes back at f735; rises with live likes; red again when the wifi dies)
  const back = f >= 735, money = 2903 + likes(f), dead = f >= LIVE1;
  ui('badge', (p) => T.fxBadge(p, 'PARTE 5'), -0.6, 0.84, 0.3, pop(f, 4), { order: 11 }, 1.0);
  const col = !back || dead ? RED : GREEN;
  ui('cnt' + money + col, (p) => T.fxCounter(p, brl(money), col), 0.4, 0.84, 0.5, pop(f, 4) * (1 + wig(f, 735, 0.1) + wig(f, LIVE1, 0.08)), { order: 11 }, 1.0);
  if (!back) ui('lock', (p) => { p.poly([[200, 480], [400, 480], [400, 700], [200, 700]], '#f2c23a', 12); const g = p.g; g.save(); g.lineWidth = 40; g.strokeStyle = INKC; g.beginPath(); g.arc(300, 470, 80, Math.PI, 0); g.stroke(); g.lineWidth = 22; g.strokeStyle = '#b8c0c8'; g.beginPath(); g.arc(300, 470, 80, Math.PI, 0); g.stroke(); g.restore(); p.dot(300, 580, 22); }, 0.9, 0.66, 0.12, pop(f, 6), { order: 12 }, 1.0);
  if (S.id === 'dm') {
    ui('dm', (p) => T.fxDM(p, 'anônimo', [['ENCONTRO', 60, INKC], ['SALA 12', 90, RED], ['ÀS 7H DA MANHÃ', 50, INKC]]), 0, 0.3, 0.7, pop(f, 52) * (1 + wig(f, 120, 0.06)));
  }
  if (S.id === 'treme') ui('trem', (p) => T.fxLabel(p, [['CHEGOU', 60, INKC], ['TREMENDO', 84, PURP]], '#fff6d8', 460), 0, 0.5, 0.56, pop(f, 178) * (1 + wig(f, 200, 0.06)));
  if (S.id === 'gira') ui('dev', (p) => T.fxLabel(p, [['A CADEIRA', 56, INKC], ['GIROU...', 80, PURP]], '#fff6d8', 460), 0, 0.55, 0.5, pop(f, 256));
  if (S.id === 'otavio') {
    if (f < 375) ui('era', (p) => T.fxLabel(p, [['ANÔNIMO =', 56, INKC], ['PROF. OTÁVIO', 70, RED]], '#ffffff', 520), 0, 0.52, 0.64, pop(f, 320) * (1 + wig(f, 320, 0.1)));
    else ui('sor' + (f >= 408 ? 1 : 0), (p) => T.fxLabel(p, f >= 408 ? [['SORRINDO', 64, INKC], ['DE NOVO!', 86, GREEN]] : [['SORRINDO', 80, GREEN]], '#fff6d8', 460), 0, 0.52, 0.56, pop(f, 375) * (1 + wig(f, 408, 0.1)));
  }
  if (S.id === 'explica') {
    if (f < 558) ui('ex1', (p) => T.fxSpeech(p, ''), 0.05, 0.38, 0.0, 0);
    const lines = f >= 598 ? [['AGORA É', 64, INKC], ['A MINHA VEZ', 70, GREEN]] : f >= 558 ? [['ALGUÉM', 64, INKC], ['ME AJUDOU', 70, PURP]] : f >= 470 ? [['EU TAMBÉM FUI', 52, INKC], ['UM ALUNO', 52, INKC], ['SEM DINHEIRO', 58, RED]] : [['ELE EXPLICOU:', 60, INKC]];
    const k0 = f >= 598 ? 598 : f >= 558 ? 558 : f >= 470 ? 470 : 438;
    ui('exp' + k0, (p) => T.fxLabel(p, lines, '#ffffff', 500), 0, 0.5, 0.62, pop(f, k0));
  }
  if (S.id === 'coord') ui('cd', (p) => T.fxStamp(p, 'COORDENAÇÃO', 46), 0, -0.5, 0.7, pop(f, 680) * (1 + wig(f, 680, 0.1)));
  if (S.id === 'volta') {
    ui('vol', (p) => T.fxLabel(p, [['A CONTA', 60, INKC], ['VOLTOU!', 100, GREEN]], '#fff6d8', 480), 0, 0.48, 0.58, pop(f, 742) * (1 + wig(f, 760, 0.08)));
    if (f >= 795) ui('coin', (p) => T.fxCoin(p, '2.903'), -0.4, -0.45, 0.36, pop(f, 795) * (1 + wig(f, 795, 0.1)));
    add('duck' + (f % 20 < 10 ? 0 : 1), (p) => T.fxDuck(p, f % 20 < 10 ? 0 : 0.5), DUCK, 0.24);
    if (f >= 760) ui('conf', (p) => T.fxConfetti(p, (f - 760) / 30), 0, 0.05, 0.9, 1, { order: 8 });
  }
  if (S.id === 'falta') {
    ui('fal', (p) => T.fxLabel(p, [['FALTAM', 60, INKC], ['R$ 1.097', 100, RED]], '#fff6d8', 480), 0, 0.5, 0.58, pop(f, 878) * (1 + wig(f, 885, 0.06)));
    if (f >= 936) ui('cal', (p) => T.fxCal(p, 'DIA', '1'), 0.45, -0.35, 0.3, pop(f, 936) * (1 + wig(f, 940, 0.1)));
  }
  if (S.id === 'desafio') {
    if (f < 1146) ui('dm2', (p) => T.fxDM(p, 'anônimo', [['ÚLTIMO DESAFIO:', 52, INKC], ['APRESENTAR', 54, INKC], ['O TCC NUMA', 54, INKC], ['LIVE!', 96, RED]]), 0, 0.3, 0.7, pop(f, 984) * (1 + wig(f, 1024, 0.05)));
    else { ui('regra', (p) => T.fxLabel(p, [['CADA CURTIDA', 56, INKC], ['DA LIVE', 56, INKC], ['= R$ 1', 100, GREEN]], '#fff6d8', 480), 0, 0.46, 0.6, pop(f, 1146) * (1 + wig(f, 1160, 0.06)));
      for (let i = 0; i < 4; i++) { const t = ((f - 1146) * 0.03 + i * 0.25) % 1; ui('h' + i + q(t, 1), (p) => T.fxHeart(p), -0.6 + i * 0.35, -0.7 + t * 0.6, 0.1, (1 - t) * pop(f, 1150), { order: 8 }); } }
  }
  if (S.id === 'live' || S.id === 'preta') {
    const dark = f >= LIVE1, v = viewers(f), lk = likes(f), sh = f >= LIVE1 && f < LIVE1 + 12 ? Math.sin(f * 2.4) : 0;
    ui('live' + v + '_' + lk + (dark ? 'd' : '') + q(sh, 1), (p) => T.fxPhone(p, (pp) => T.scrLive(pp, String(v), String(lk), dark), q(sh, 1)), 0.42, -0.3, 0.5, pop(f, 1240));
    if (f < LIVE0) ui('8h', (p) => T.fxLabel(p, [['20:00', 110, '#f2c23a'], ['A LIVE COMEÇA', 52, INKC]], '#fff6d8', 480), 0, 0.5, 0.56, pop(f, 1240));
    else if (f < 1443) { const n = f >= 1431 ? 'SOBE!' : f >= 1392 ? '300' : f >= 1358 ? '200' : '100';
      ui('vw' + n, (p) => T.fxLabel(p, n === 'SOBE!' ? [['O CONTADOR', 54, INKC], ['SOBE!', 100, GREEN]] : [[n, 130, GREEN], ['PESSOAS', 52, INKC]], '#fff6d8', 460), 0, 0.5, 0.52, pop(f, f >= 1431 ? 1431 : f >= 1392 ? 1392 : f >= 1358 ? 1358 : LIVE0) * 1);
      for (let i = 0; i < 5; i++) { const t = ((f - LIVE0) * 0.035 + i * 0.2) % 1; ui('lh' + i + q(t, 1), (p) => T.fxHeart(p), 0.25 + (i % 3) * 0.15, -0.75 + t * 0.9, 0.08, (1 - t), { order: 8 }); } }
    if (S.id === 'preta' && f < LIVE1) ui('rep', (p) => T.fxLabel(p, [['E DE', 60, INKC], ['REPENTE...', 70, INKC]], '#fff6d8', 480), 0, 0.5, 0.56, pop(f, 1446));
    if (dark) { ui('blk', (p) => { p.g.save(); p.g.fillStyle = '#05040a'; p.g.globalAlpha = 0.82; p.g.fillRect(-2000, -2000, 5000, 5000); p.g.restore(); }, 0, 0, 1.2, 1, { order: 7 }, 1.25);
      if (f >= 1544) ui('semc', (p) => T.fxLabel(p, [['SEM', 80, '#ffffff'], ['CONEXÃO', 96, RED]], '#241726', 480), 0, 0.46, 0.6, pop(f, 1544) * (1 + wig(f, 1544, 0.1)), { order: 10 }); }
  }
  if (S.id === 'wifi') {
    ui('wifi', (p) => T.fxWifiX(p), 0, 0.05, 0.5, pop(f, 1586) * (1 + wig(f, 1586, 0.1)));
    ui('caiu', (p) => T.fxLabel(p, [['O WI-FI DA', 54, INKC], ['FACULDADE', 54, INKC], ['CAIU!', 100, RED]], '#fff6d8', 480), 0, 0.5, 0.58, pop(f, 1600));
  }
  if (S.id === 'cabo') {
    if (f < 1742) ui('alg', (p) => T.fxLabel(p, [['ALGUÉM', 70, INKC], ['NO FUNDO DO', 50, INKC], ['CORREDOR...', 60, PURP]], '#fff6d8', 480), 0, 0.5, 0.58, pop(f, 1672));
    else ui('cab', (p) => T.fxLabel(p, [['SEGURANDO', 64, INKC], ['O CABO!', 96, RED]], '#fff6d8', 480), 0, 0.5, 0.56, pop(f, 1742) * (1 + wig(f, 1750, 0.08)));
  }
  return out;
};
