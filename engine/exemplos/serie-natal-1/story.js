// "serie-natal-1" — 52.22 s, 1567 frames. End card ("PARTE 2 / NO PERFIL") freeze from f1524.
import { M, clamp, lerp, ramp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30, TOTAL = 1567;
// per-part values
const PARTE = 'PARTE 1', VALOR = 0, META = 500, DIAS = '5 DIAS';
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const SA = [250, 0, -180], RU = a3(SA, [50, 0, 0]), SH = a3(SA, [100, 0, 0]);
export const SHOTS = [
  { id: 'hook', a: 0, b: 90, light: 'sala' },
  { id: 'prob', a: 91, b: 222, light: 'sala' },
  { id: 'precisa', a: 223, b: 345, light: 'rua' },
  { id: 'sanf', a: 346, b: 395, light: 'rua' },
  { id: 'flash', a: 396, b: 505, light: 'sepia' },
  { id: 'zero', a: 506, b: 610, light: 'sala' },
  { id: 'rifa', a: 611, b: 696, light: 'rua' },
  { id: 'noel', a: 697, b: 853, light: 'shop' },
  { id: 'regra', a: 854, b: 1077, light: 'rua' },
  { id: 'voce', a: 1078, b: 1162, light: 'rua' },
  { id: 'cem', a: 1163, b: 1280, light: 'sala' },
  { id: 'mil', a: 1281, b: 1389, light: 'sala' },
  { id: 'vo', a: 1390, b: 1458, light: 'sala' },
  { id: 'relogio', a: 1459, b: 1566, light: 'rua' },
];
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  sala: { ...base, az: 115, el: 52, sky: '#ffe2c0', ground: '#9a6a4a', hemi: 1.35, sun: '#ffe2b0', sunI: 2.0, fog: '#2a3a70', fogNear: 60, fogFar: 400, skyTop: '#1c2a5c', skyHor: '#3a4c8a', sat: 1.12, vig: 0.3, shadowExt: 9 },
  rua: { ...base, az: 70, el: 42, sky: '#b8c8f4', ground: '#8088a8', hemi: 1.35, sun: '#dfe4ff', sunI: 1.5, fog: '#8294cc', fogNear: 14, fogFar: 120, skyTop: '#2a3a80', skyHor: '#8a9cd4', sat: 1.12, vig: 0.3, shadowExt: 11 },
  sepia: { ...base, az: 70, el: 48, sky: '#ffe8c0', ground: '#a88a60', hemi: 1.4, sun: '#ffe8c0', sunI: 1.9, fog: '#e0c898', fogNear: 14, fogFar: 110, skyTop: '#c8a870', skyHor: '#ecd8a8', sat: 0.42, gain: '#fff0cc', vig: 0.5, shadowExt: 11 },
  shop: { ...base, az: 110, el: 60, sky: '#ffffff', ground: '#b0a0b0', hemi: 1.45, sun: '#fff4e0', sunI: 1.7, fog: '#d8e4f0', fogNear: 40, fogFar: 300, skyTop: '#8ab8e0', skyHor: '#d8e4f0', sat: 1.1, vig: 0.22, shadowExt: 9 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

const K = (o, arr) => arr.map(([f, p, l, fov, x]) => ({ f, pos: a3(o, p), look: a3(o, l), fov, ...x }));
const CAMS = {
  hook: K(SA, [[0, [0.5, 1.9, 6.3], [-0.1, 2.0, -1.5], 47], [90, [0.1, 1.8, 5.2], [-0.05, 1.95, -1.5], 46]]),
  prob: K(SA, [[91, [-0.9, 1.4, 3.6], [-0.15, 1.95, -0.6], 46], [222, [0.1, 1.45, 3.1], [-0.15, 1.95, -0.6], 45]]),
  precisa: K(RU, [[223, [3.0, 2.2, 7.4], [-0.2, 2.5, -2.4], 48], [345, [0.3, 1.9, 4.9], [-0.35, 2.3, -2.4], 45]]),
  sanf: K(RU, [[346, [-0.2, 1.9, 1.5], [-0.9, 2.15, -2.5], 42], [395, [-0.65, 1.85, 0.6], [-0.9, 2.1, -2.5], 40]]),
  flash: K(RU, [[396, [-1.4, 1.9, 6.0], [0.2, 2.15, -1.2], 46], [505, [0.1, 1.8, 5.5], [0.25, 2.0, -1.2], 46]]),
  zero: K(SA, [[506, [1.0, 1.6, 4.2], [0.05, 1.85, -0.4], 46], [582, [0.5, 1.6, 3.8], [0.05, 1.85, -0.4], 45], [594, [0.3, 1.6, 2.9], [0.05, 1.85, -0.4], 45], [610, [0.28, 1.6, 2.85], [0.05, 1.85, -0.4], 45]]),
  rifa: K(RU, [[611, [-1.7, 1.6, 5.4], [-2.0, 2.0, 0], 46], [696, [-2.2, 1.6, 4.5], [-2.0, 1.95, 0], 45]]),
  noel: K(SH, [[697, [0.4, 2.0, 5.9], [0, 2.2, -1.6], 46], [762, [0.1, 1.9, 5.0], [0, 2.2, -1.6], 46], [853, [-0.2, 1.8, 4.7], [0, 2.1, -1.4], 46]]),
  regra: K(RU, [[854, [0.9, 1.5, 6.6], [0.2, 2.3, -0.6], 46], [940, [0.6, 1.5, 5.6], [0.2, 2.3, -0.6], 46], [1077, [0.1, 1.5, 4.9], [0.2, 2.25, -0.6], 46]]),
  voce: K(RU, [[1078, [-0.3, 1.5, 4.2], [0.2, 2.0, -0.4], 45], [1162, [0.15, 1.6, 3.2], [0.2, 1.95, -0.4], 44]]),
  cem: K(SA, [[1163, [-0.8, 1.6, 4.7], [0, 2.1, -0.6], 46], [1280, [-0.2, 1.6, 4.1], [0, 2.05, -0.6], 46]]),
  mil: K(SA, [[1281, [0.2, 1.4, 4.0], [0, 2.1, -0.6], 46], [1389, [0.8, 1.6, 4.6], [0, 2.1, -0.6], 46]]),
  vo: K(SA, [[1390, [3.4, 1.7, 3.2], [4.0, 1.75, -2.4], 46], [1458, [3.9, 1.6, 2.4], [4.0, 1.75, -2.4], 45]]),
  relogio: K(RU, [[1459, [2.4, 1.5, 8.0], [3.6, 2.9, 0.6], 46], [1523, [3.4, 1.8, 6.5], [3.7, 2.95, 0.6], 46], [1566, [3.4, 1.8, 6.5], [3.7, 2.95, 0.6], 46]]),
};
const KICKS = [{ f: sec(19.48), a: 0.03 }, { f: sec(25.54), a: 0.03 }, { f: sec(43.84), a: 0.02 }];
const FL = [396, 506];
export const camAt = (f) => { const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS }); c.flash = 0; for (const t of FL) if (f >= t && f < t + 6) c.flash = 0.8 * (1 - (f - t) / 6); c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => { const S = shotAt(f), c = camAt(f); if (S.id === 'precisa' || S.id === 'relogio' || S.id === 'hook') return { focus: 8, cinf: 0, near: 0 }; return { focus: d3(c.pos, c.look) + 0.3, cinf: 5, near: 0 }; };
export const worldAt = (f) => ({ natal: 1, cam: camAt(f).pos, noSanf: f >= 396 && f < 506, clock: 18.5 + (f > 1459 ? M.easeInOut ? (Math.min(f, 1523) - 1459) / 64 * 5 : (f - 1459) / 13 : 0) });

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const who = (w, pos, o, s = 0.9) => out.push(C(T, f, w, { seed: 11 + w.length * 3, ...o }, pos, { s }));
  const J = (pos, o, s = 0.9) => who('joaozinho', pos, o, s);
  const via = (fn, w, pos, o, s = 0.9) => { const c = C(T, f, w, { seed: 11 + w.length * 3, ...o }, pos, { s }), opts = JSON.parse(c.key.slice(w.length)); out.push({ ...c, key: fn + c.key, draw: (p) => fn === 'romanVo' ? T.romanVo(p, opts) : T[fn](p, w, opts) }); };
  const vo = (pos, o, s) => via('romanVo', 'voCida', pos, o, s), noel = (w, pos, o, s) => via('romanNoel', w, pos, { ...o }, s);
  switch (S.id) {
    case 'hook': noel('joaozinho', a3(SA, [-0.1, 0.05, 0.2]), { expr: 'grin', R: 'wave', L: 'hip', wv: q(f * 0.3, 1) }); break;
    case 'prob': J(a3(SA, [-0.15, 0.05, 0]), { expr: f > 160 ? 'nervous' : 'neutral', R: f > 160 ? 'temple' : 'hang', L: f > 160 ? 'hang' : 'hip' }); break;
    case 'precisa': J(a3(RU, [0.55, 0.03, 0.2]), { expr: f > 300 ? 'smile' : 'nervous', R: 'hang', L: 'point', look: -0.5 }); break;
    case 'flash': vo(a3(RU, [-0.55, 0.03, 0.2]), { expr: f > 440 ? 'pained' : 'smile', R: 'reach', look: 0.4 }); noel('donoLoja', a3(RU, [1.05, 0.03, -0.1]), { expr: 'smile', L: 'reach', look: -0.4 });
      if (f > 455) who('joaoKid', a3(RU, [0.25, 0.03, 1.0]), { expr: 'smile', R: 'up' }, 0.58 * pop(f, 455)); break;
    case 'zero': J(a3(SA, [-0.35, 0.05, 0]), { expr: f > 584 ? 'shock' : 'pained', L: f > 584 ? 'cheek' : 'hang', R: 'reach' }); break;
    case 'rifa': J(a3(RU, [-2.3, 0.03, 0.3]), { expr: f > 661 ? 'dazed' : 'grin', R: 'reach', L: 'hip' }); if (f > 640) who('colega1', a3(RU, [-1.2, 0.03, -0.9]), { expr: 'smile', L: 'reach', look: -0.4 }, 0.85); break;
    case 'noel': { const fired = f >= 766;
      noel('joaoNoel', a3(SH, [0, 0.31, -1.2]), { expr: fired ? 'shock' : 'grin', cotton: 1, R: fired ? 'cheek' : 'wave', L: fired ? 'hang' : 'belly', wv: q(f * 0.3, 1) });
      who('pedro9', a3(SH, [-0.78, 0.03, 0.2]), { expr: fired ? 'pained' : 'grin', R: 'up', look: 0.3 }, 0.6); who('bia', a3(SH, [0.8, 0.03, 0.2]), { expr: fired ? 'pained' : 'smile', L: fired ? 'point' : 'up', look: -0.3 }, 0.6); break; }
    case 'regra': J(a3(RU, [-0.35, 0.03, 0.4]), { expr: f > 941 ? 'grin' : 'neutral', R: f > 941 ? 'up' : 'hang', L: f > 941 ? 'up' : 'hip', look: 0.2 }); break;
    case 'voce': J(a3(RU, [0.2, 0.03, 0]), { expr: 'smile', R: 'point', L: 'hip' }); break;
    case 'cem': J(a3(SA, [-0.1, 0.05, 0]), { expr: f > 1212 ? 'grin' : 'smile', R: f > 1212 ? 'thumb' : 'hang', L: 'hip' }); break;
    case 'mil': noel('joaozinho', a3(SA, [0, 0.05 + Math.abs(Math.sin((f - 1281) * 0.2)) * 0.07, 0]), { expr: 'laugh', R: 'belly', L: 'belly', tilt: q(Math.sin(f * 0.2) * 4, 1) }); break;
    case 'vo': J(a3(SA, [4.85, 0.62, -3.35]), { expr: 'nervous', L: 'cheek', look: -0.5 }, 0.9);
      vo(a3(SA, [3.85, -0.02, -1.75]), { expr: 'smile', L: 'belly', R: 'belly' }, 0.8); break;
    case 'relogio': J(a3(RU, [3.15, 0.03, 1.7]), { expr: 'shock', R: 'up', L: 'cheek', look: 0.5 }, 0.8); break;
  }
  return out;
};

const GREEN = '#3cc060', RED = '#e0302c', INK = '#241726', CREAM = '#fff6d8';
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const at = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, x, y, w, sc, ex, dist = 1.2) => { if (sc <= 0.01) return; const r = scr(c, x, y, dist, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  const lab = (k, lines, x, y, w, t, bg = CREAM, bw = 520) => ui(k, (p) => T.fxLabel(p, lines, bg, bw), x, y, w, f >= t ? pop(f, t) * (1 + wig(f, t, 0.04)) : 0);
  ui('hud', (p) => T.fxNatalHud(p, PARTE, VALOR, META, DIAS), 0, 0.735, 0.86, 1 + wig(f, 584, 0.05), { order: 12 }, 1.0);
  switch (S.id) {
    case 'hook': ui('tit', (p) => T.fxLabel(p, [['ESPECIAL DE', 62, '#ffffff'], ['NATAL', 120, '#ffd24a']], '#c8262a', 540), 0, 0.27, 0.66, 1 + 0.02 * Math.sin(f * 0.2)); break;
    case 'prob': ui('cal', (p) => T.fxCal(p, 'NATAL EM', '5'), -0.48, 0.25, 0.4, pop(f, 98)); lab('dias', [['DIAS', 90, RED]], -0.48, -0.03, 0.28, 118, CREAM, 420);
      if (f > 164) ui('ex', (p) => T.fxBig(p, '!', 420, '#f2c23a'), 0.5, 0.36 + 0.01 * Math.sin(f * 0.4), 0.3, pop(f, 164)); break;
    case 'precisa': lab('q', [['R$ 500', 130, RED]], -0.1, 0.38, 0.56, 244);
      if (f > 300) { const V = C(T, f, 'voCida', { expr: 'smile', seed: 29 }, [0, 0, 0]), o = JSON.parse(V.key.slice(6)); ui('th' + V.key, (p) => T.fxThought(p, (pp) => { pp.g.save(); pp.g.translate(300, 620); pp.g.scale(0.95, 0.95); pp.g.translate(-300, -500); T.romanVo(pp, o); pp.g.restore(); }), 0.5, 0.14, 0.42, pop(f, 300)); } break;
    case 'sanf': lab('sv', [['SANFONA', 84, RED], ['VERMELHA', 84, RED]], 0, 0.36, 0.54, 356); break;
    case 'flash': { const k = ramp ? clamp((f - 412) / 34, 0, 1) : 0, e = k * k * (3 - 2 * k);
      at('sf', (p) => T.fxSanfona(p, 0.1), a3(RU, [lerp(-0.2, 0.65, e), 0.42, 0.55]), 0.62); at('cash', (p) => T.fxLabel(p, [['R$', 200, GREEN]], '#e4f4d8', 420), a3(RU, [lerp(0.7, -0.25, e), 1.0, 0.5]), 0.3 * pop(f, 420));
      lab('anos', [['ANOS ATRÁS', 74, INK]], 0, 0.42, 0.56, 400); if (f > 462) lab('esc', [['PRA PAGAR', 60, INK], ['A ESCOLA DELE', 60, RED]], 0, 0.14, 0.56, 462, CREAM, 560); break; }
    case 'zero': ui('pig' + (f > 584), (p) => T.fxPig(p, 1), 0.48, -0.12, 0.42, pop(f, 508) * (1 + wig(f, 584, 0.08))); if (f >= 584) ui('z', (p) => T.fxBig(p, 'R$ 0', 210, RED), 0, 0.36, 0.8, pop(f, 584)); else lab('tem', [['JOÃOZINHO TEM:', 60, INK]], 0, 0.42, 0.62, 520, CREAM, 560); break;
    case 'rifa': if (f < 661) ui('rf', (p) => T.fxRifa(p), 0.28, 0.32, 0.6, pop(f, 618)); else { ui('pao', (p) => T.fxBread(p), 0.25, 0.3, 0.66, pop(f, 661)); lab('gp', [['GANHOU 1 PÃO', 66, RED]], 0.1, 0.0, 0.56, 668, CREAM, 560); } break;
    case 'noel': if (f < 766) lab('pn', [['PAPAI NOEL', 70, '#ffffff'], ['DE SHOPPING', 60, '#ffd24a']], 0, -0.7, 0.6, 706, '#c8262a'); else { ui('dem', (p) => { p.poly([[20, 350], [580, 350], [580, 650], [20, 650]], CREAM, 12); T.fxStamp(p, 'DEMITIDO', 84); }, 0, 0.3, 0.64, pop(f, 766)); at('cd', (p) => T.fxCandy(p), a3(SH, [-0.5, 0.3, -0.75]), 0.42 * pop(f, 786)); const n = Math.floor((f - 786) / 8); if (n >= 0) ui('nh' + (n % 2), (p) => T.fxBig(p, 'NHAC!', 130, '#ffd24a'), 0.45, -0.42 + (n % 2) * 0.03, 0.42, pop(f, 800)); } break;
    case 'regra': {
      lab('reg', [['A REGRA', 110, RED]], 0, 0.38, 0.56, 858 + (f > 940 ? 1e6 : 0)); if (f > 940) {
        ui('r1', (p) => T.fxLabel(p, [['1 CURTIDA', 88, RED], ['NESTE VÍDEO', 62, INK], ['= R$ 1', 110, GREEN], ['PRO JOÃOZINHO', 54, INK]], CREAM, 560), 0.1, 0.22, 0.7, pop(f, 941));
        ui('ht', (p) => T.fxHeart(p), -0.7, 0.42, 0.3, pop(f, 946) * (1 + 0.12 * Math.max(0, Math.sin(f * 0.42))), { order: 11 });
        const land = (f - 985) % 18; ui('pg' + (f > 985 && land < 4), (p) => T.fxPig(p, 0, f > 985 && land < 4 ? 1 : 0), 0.52, -0.5, 0.42, pop(f, 965));
        for (let i = 0; i < 2; i++) { const k = ((f - 967 + i * 18) % 36) / 18; if (f > 975 && k < 1) ui('cn', (p) => T.fxCoin(p, 'R$1'), 0.5, lerp(-0.05, -0.4, k * k), 0.15, 1, { order: 8 }); } } break; }
    case 'voce': lab('vc', [['QUANTO ELE', 72, INK], ['VAI TER', 72, INK], ['AMANHÃ?', 92, RED]], 0, 0.26, 0.6, 1086); break;
    case 'cem': { const v = Math.round(clamp((f - 1212) / 24, 0, 1) * 100); ui('s1' + v, (p) => T.fxSeDer(p, 'SE DER 100 CURTIDAS', 'R$ ' + v, v / 500), 0, 0.28, 0.78, pop(f, 1166)); ui('h1', (p) => T.fxHeart(p), 0.66, 0.07, 0.22, pop(f, 1172) * (1 + 0.1 * Math.max(0, Math.sin(f * 0.42))), { order: 11 }); break; }
    case 'mil': { const v = Math.round(clamp((f - 1290) / 24, 0, 1) * 100) * 10, t = v >= 1000 ? '1.000' : String(v); ui('s2' + v + (f > 1352), (p) => T.fxSeDer(p, f > 1352 ? 'E AINDA SOBRA R$ 500!' : 'SE DER 1.000 CURTIDAS', 'R$ ' + t, Math.min(1, v / 500)), 0, 0.28, 0.78, pop(f, 1283) * (1 + wig(f, 1353, 0.06)));
      at('play' + q(0.5 + 0.5 * Math.sin(f * 0.25), 1), (p) => T.fxSanfona(p, q(0.5 + 0.5 * Math.sin(f * 0.25), 1)), a3(SA, [0, 0.12, 0.35]), 0.72 * pop(f, 1312));
      if (f > 1312) ui('cf' + q((f - 1312) / 60, 2), (p) => T.fxConfetti(p, q((f - 1312) / 60, 2)), 0, 0.0, 1.1, 1, { order: 7 }); break; }
    case 'vo': at('kn' + q(Math.sin(f * 0.5), 0), (p) => T.fxKnit(p, f * 0.5), a3(SA, [3.8, 0.0, -1.45]), 0.46); ui('sh', (p) => T.fxSpeech(p, 'SHHH!', 120), 0.45, 0.3, 0.4, pop(f, 1400)); ui('nt' + q(f / 40, 1), (p) => T.fxNotes(p, f / 40), -0.62, 0.22, 0.3, 1); break;
    case 'relogio': for (const s of [-1, 1]) { const b = 0.02 * Math.sin(f * 1.2 + s); ui('tt' + s, (p) => T.fxBig(p, s < 0 ? 'TIC' : 'TAC', 190, '#ffd24a'), s < 0 ? -0.6 : 0.68, (s < 0 ? 0.36 : -0.12) + b, 0.32, (Math.floor(f / 10) % 2 === (s > 0 ? 1 : 0)) ? 1 : 0.8); } break;
  }
  return out;
};
