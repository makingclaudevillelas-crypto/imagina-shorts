// "serie-natal-2" — Joãozinho vende a própria sombra. Gerado por gen.py a partir de story.tpl.js + marked.txt.
import { M, clamp, lerp, camFromKeys, q, sec, C, FX, pop, wig, shotFinder, scr } from './storylib.js';
export const FPS = 30;
/*FRAMES*/
const PARTE = 'PARTE 2', VALOR = 58, META = 500, DIAS = '4 DIAS', t = T_;
const a3 = (o, d) => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const SA = [250, 0, -180], RU = a3(SA, [50, 0, 0]), PR = a3(SA, [150, 0, 0]);
export const SHOTS = [
  ['hook', 0, 'praia'], ['presente', t.presente, 'rua'], ['regra', t.regra, 'rua'], ['dias', t.dias, 'rua'], ['ontem', t.ontem, 'sala'], ['tem', t.tem, 'sala'],
  ['sonho', t.sonho, 'rua'], ['flash', t.flash, 'sepia'], ['coco', t.coco, 'praia'], ['oferta', t.oferta, 'praia'], ['fechado', t.fechado, 'praia'], ['igual', t.igual, 'praia'], ['dormiu', t.dormiu, 'praia'], ['derrub', t.derrub, 'praia'],
  ['volta', t.volta, 'praia'], ['fugiu', t.fugiu, 'rua'], ['noite', t.noite, 'noite'], ['cade', t.cade, 'noite'], ['gelou', t.gelou, 'gelo'], ['parede', t.parede, 'noite'], ['sozinha', t.sozinha, 'noite'], ['segura', t.segura, 'noite'], ['pedido', t.pedido, 'rua'],
].map(([id, a, light], i, L) => ({ id, a: i ? a - 3 : 0, b: i + 1 < L.length ? L[i + 1][1] - 4 : TOTAL - 1, light }));
export const shotAt = shotFinder(SHOTS);
const base = { waterDeep: '#000', waterShal: '#000', glint: '#000' };
export const LIGHTS = {
  sala: { ...base, az: 115, el: 52, sky: '#ffe2c0', ground: '#9a6a4a', hemi: 1.35, sun: '#ffe2b0', sunI: 2.0, fog: '#2a3a70', fogNear: 60, fogFar: 400, skyTop: '#1c2a5c', skyHor: '#3a4c8a', sat: 1.12, vig: 0.3, shadowExt: 9 },
  noite: { ...base, az: 115, el: 52, sky: '#c8b8e0', ground: '#7a5a5a', hemi: 1.15, sun: '#ffd0a0', sunI: 1.5, fog: '#2a3a70', fogNear: 60, fogFar: 400, skyTop: '#141c44', skyHor: '#2a3870', sat: 1.08, vig: 0.48, shadowExt: 9 },
  gelo: { ...base, az: 115, el: 52, sky: '#b8dcff', ground: '#7a9ac0', hemi: 1.4, sun: '#d0ecff', sunI: 1.5, fog: '#2a3a70', fogNear: 60, fogFar: 400, skyTop: '#141c44', skyHor: '#2a3870', sat: 0.85, vig: 0.5, shadowExt: 9 },
  rua: { ...base, az: 70, el: 42, sky: '#b8c8f4', ground: '#8088a8', hemi: 1.35, sun: '#dfe4ff', sunI: 1.5, fog: '#8294cc', fogNear: 14, fogFar: 120, skyTop: '#2a3a80', skyHor: '#8a9cd4', sat: 1.12, vig: 0.3, shadowExt: 11 },
  sepia: { ...base, az: 70, el: 48, sky: '#ffe8c0', ground: '#a88a60', hemi: 1.4, sun: '#ffe8c0', sunI: 1.9, fog: '#e0c898', fogNear: 14, fogFar: 110, skyTop: '#c8a870', skyHor: '#ecd8a8', sat: 0.42, gain: '#fff0cc', vig: 0.5, shadowExt: 11 },
  praia: { ...base, az: 60, el: 62, sky: '#e8f6ff', ground: '#d8b880', hemi: 1.4, sun: '#fff0c0', sunI: 2.1, fog: '#c8ecf8', fogNear: 60, fogFar: 400, skyTop: '#2f8fe0', skyHor: '#c0ecff', sat: 1.18, vig: 0.22, shadowExt: 11 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });
// cameras: [origin, startPos, startLook, endPos, endLook, fov, ease?]
const V = {
  hook: [PR, [-0.6, 1.3, 5.6], [0.05, 1.85, 0], [0.25, 1.35, 4.7], [0.05, 1.85, 0], 47, 'easeOut'],
  presente: [RU, [-0.4, 1.7, 5.4], [-0.6, 2.1, -1.6], [-0.7, 1.7, 4.6], [-0.6, 2.1, -1.6], 47],
  regra: [RU, [0.9, 1.5, 6.0], [0.2, 2.1, -0.6], [0.2, 1.5, 5.2], [0.2, 2.1, -0.6], 46],
  dias: [RU, [-1.0, 1.5, 4.8], [0.2, 1.95, -0.4], [-0.2, 1.5, 4.2], [0.2, 1.95, -0.4], 46],
  ontem: [SA, [1.0, 1.6, 4.6], [0.05, 1.9, -0.4], [0.4, 1.6, 4.0], [0.05, 1.9, -0.4], 46],
  tem: [SA, [-0.6, 1.5, 4.2], [0, 1.95, -0.4], [-0.1, 1.5, 3.6], [0, 1.95, -0.4], 46],
  sonho: [RU, [0.2, 2.0, 2.6], [-0.9, 2.2, -2.5], [-0.65, 1.9, 1.3], [-0.9, 2.15, -2.5], 44],
  flash: [RU, [-1.4, 1.9, 6.0], [0.2, 2.1, -1.2], [0.1, 1.8, 5.5], [0.25, 2.0, -1.2], 46],
  coco: [PR, [1.8, 1.5, 4.6], [0.1, 1.9, -2], [0.4, 1.5, 3.4], [0.05, 1.85, -2], 48],
  oferta: [PR, [-1.4, 1.5, 4.8], [0.2, 1.8, -1], [-0.3, 1.5, 4.4], [0.2, 1.8, -1], 47],
  fechado: [PR, [0.7, 1.4, 4.2], [0.2, 1.75, -1], [0.3, 1.4, 3.6], [0.2, 1.75, -1], 47],
  igual: [PR, [0.9, 1.4, 5.4], [0, 1.75, 0], [0.1, 1.4, 4.6], [0, 1.75, 0], 46],
  dormiu: [PR, [-1.3, 1.5, 4.4], [0.5, 1.5, -2.2], [-0.2, 1.5, 3.9], [0.7, 1.5, -2.2], 48],
  derrub: [PR, [0.4, 1.2, 5.2], [0.8, 1.35, -1.6], [0.8, 1.2, 5.8], [0.8, 1.35, -1.6], 48],
  volta: [PR, [1.0, 1.5, 4.8], [0.1, 1.8, -0.6], [0.2, 1.5, 4.2], [0.1, 1.8, -0.6], 46],
  fugiu: [RU, [0.6, 1.4, 6.8], [0.2, 1.7, 0], [-0.4, 1.4, 7.2], [-0.6, 1.7, 0], 48],
  noite: [SA, [1.6, 1.6, 5.4], [0, 1.85, -0.8], [0.6, 1.6, 4.8], [0, 1.85, -0.8], 47],
  cade: [SA, [-0.5, 1.5, 3.8], [0.2, 1.8, -0.6], [0.0, 1.5, 3.2], [0.15, 1.8, -0.6], 46],
  gelou: [SA, [0.2, 1.5, 3.2], [-0.1, 1.7, 0], [0.0, 1.5, 2.6], [-0.1, 1.7, 0], 46, 'easeOut'],
  parede: [SA, [0.4, 1.4, 4.2], [0, 2.1, -3.6], [0.1, 1.4, 3.0], [0, 2.25, -3.6], 48],
  sozinha: [SA, [0.1, 1.5, 2.4], [0, 2.75, -3.6], [0, 1.6, 1.9], [0, 2.75, -3.6], 47],
  segura: [SA, [0.0, 1.6, 2.4], [0, 2.1, -3.6], [0, 1.5, 4.0], [0, 2.1, -3.6], 47, 'easeOut'],
  pedido: [RU, [0.7, 1.5, 6.0], [0.2, 2.15, -0.6], [0.1, 1.5, 5.2], [0.2, 2.15, -0.6], 46],
};
const KICKS = [{ f: 0, a: 0.035 }, { f: t.real, a: 0.02 }, { f: t.tem + 8, a: 0.02 }, { f: t.duz, a: 0.025 }, { f: t.fechado, a: 0.035 }, { f: t.cocos, a: 0.03 }, { f: t.gelou, a: 0.03 }, { f: t.parede, a: 0.03 }, { f: t.segura, a: 0.03 }];
const FL = [t.flash - 3, t.coco - 3, t.noite - 3];
export const camAt = (f) => { const S = shotAt(f), [o, p0, l0, p1, l1, fov, e] = V[S.id]; const end = S.id === 'pedido' ? t.fim : S.b; const c = camFromKeys([{ f: S.a, pos: a3(o, p0), look: a3(o, l0), fov }, { f: Math.max(S.a + 2, end), pos: a3(o, p1), look: a3(o, l1), fov: fov - 1, ...(e ? { ease: e } : {}) }], f, { kicks: KICKS }); c.flash = 0; for (const x of FL) if (f >= x && f < x + 6) c.flash = 0.8 * (1 - (f - x) / 6); c.shadowAt = c.look; return c; };
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const NEAR = ['dias', 'ontem', 'tem', 'cade', 'gelou'];
export const dofAt = (f) => { const S = shotAt(f), c = camAt(f); if (!NEAR.includes(S.id)) return { focus: 8, cinf: 0, near: 0 }; return { focus: d3(c.pos, c.look) + 0.3, cinf: 5, near: 0 }; };
export const worldAt = (f) => ({ natal: 1, cam: camAt(f).pos, noSanf: f >= t.flash - 3 && f < t.coco - 3, clock: 18.5, cocos: f >= t.derrub - 3 && f < t.volta - 3 ? (f - t.derrub + 1) / 30 : f >= t.volta - 3 ? 9 : -1 });
/** dinheiro no contador: 58; +200 do vendedor de coco; volta a 58 */
const money = (f) => { const up = clamp((f - t.fechado) / 14), dn = clamp((f - t.devol) / 12); return Math.round(VALOR + 200 * up - 200 * dn); };

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const who = (w, pos, o, s = 0.9, ex) => out.push(C(T, f, w, { seed: 11 + w.length * 3, ...o }, pos, { s, ...ex }));
  const J = (pos, o, s = 0.9, ex) => who('joaozinho', pos, o, s, ex);
  const via = (fn, w, pos, o, s = 0.9, ex) => { const c = C(T, f, w, { seed: 11 + w.length * 3, ...o }, pos, { s, ...ex }), opts = JSON.parse(c.key.slice(w.length)); out.push({ ...c, key: fn + c.key, draw: (p) => fn === 'romanVo' ? T.romanVo(p, opts) : T[fn](p, w, opts) }); };
  const vo = (pos, o, s) => via('romanVo', 'voCida', pos, { seed: 29, ...o }, s);
  const som = (pos, o, s = 0.9, ex) => via('romanSombra', 'joaozinho', pos, o, s, { shadow: false, ...ex });
  const hop = (k = 0, a = 0.1) => Math.abs(Math.sin(f * 0.22 + k)) * a;
  switch (S.id) {
    case 'hook': J(a3(PR, [-0.62, 0.03, 0.2]), { expr: 'grin', R: 'point', L: 'hip', look: 0.5 }); som(a3(PR, [0.72, 0.03, 0.1]), { mood: f > t.sombra ? 'oh' : 'sly', L: 'hip', R: 'wave', wv: q(f * 0.35, 1), look: -0.8 }, 0.9 * (1 + wig(f, 2, 0.05))); break;
    case 'presente': J(a3(RU, [0.4, 0.03, 0.4]), { expr: 'smile', L: 'point', R: 'hang', look: -0.6 }); break;
    case 'regra': J(a3(RU, [-0.4, 0.03, 0.2]), { expr: f > t.real ? 'grin' : 'neutral', L: f > t.real ? 'up' : 'hip', R: f > t.real ? 'up' : 'hang', look: 0.3 }); break;
    case 'dias': J(a3(RU, [0.35, 0.03, 0.2]), { expr: 'nervous', R: 'temple', L: 'hang' }); break;
    case 'ontem': J(a3(SA, [-0.35, 0.05, 0]), { expr: 'grin', L: 'up', R: 'reach', look: 0.5 }); break;
    case 'tem': J(a3(SA, [-0.2, 0.05 + hop(0, 0.06), 0]), { expr: 'smile', L: 'thumb', R: 'hip' }); break;
    case 'flash': vo(a3(RU, [-0.55, 0.03, 0.2]), { expr: f > t.escola ? 'pained' : 'smile', R: 'reach', look: 0.4 }, 0.9); via('romanNoel', 'donoLoja', a3(RU, [1.05, 0.03, -0.1]), { expr: 'smile', L: 'reach', look: -0.4 }); if (f > t.escola) who('joaoKid', a3(RU, [0.25, 0.03, 1.0]), { expr: 'smile', R: 'up' }, 0.58 * pop(f, t.escola)); break;
    case 'coco': who('cocoZe', a3(PR, [-0.55, 0.03, -1.6]), { expr: f > t.sol - 4 ? 'pained' : 'smile', L: 'hang', R: 'temple', headTilt: q(4 * Math.sin(f * 0.3), 1) }, 1.12); break;
    case 'oferta': who('cocoZe', a3(PR, [1.0, 0.03, -0.6]), { expr: 'smile', L: 'reach', R: 'hip', look: -0.5 }); J(a3(PR, [-0.55, 0.03, -0.5]), { expr: f > t.duz ? 'shock' : 'neutral', R: f > t.duz ? 'cheek' : 'hang', L: 'hip', look: 0.5 }); break;
    case 'fechado': who('cocoZe', a3(PR, [0.95, 0.03, -0.6]), { expr: 'grin', L: 'reach', R: 'thumb', look: -0.5 }); J(a3(PR, [-0.5, 0.03, -0.5]), { expr: 'grin', R: 'reach', L: 'up', look: 0.5 }); break;
    case 'igual': J(a3(PR, [-0.65, 0.03, 0]), { expr: 'dazed', L: 'hip', R: 'temple', seed: 40 }); som(a3(PR, [0.65, 0.03, 0]), { mood: 'sly', L: 'hip', R: 'temple', seed: 40 }); break;
    case 'dormiu': som(a3(PR, [1.6, 0.6, -0.4]), { mood: 'sleep', L: 'hang', R: 'belly' }, 0.82, { roll: 1.45, blob: false }); break;
    case 'derrub': som(a3(PR, [0.95, 0.4, -0.3]), { mood: 'sleep', L: 'hang', R: 'belly' }, 0.8, { roll: 1.45, blob: false }); who('cocoZe', a3(PR, [1.9, 0.03, -0.9]), { expr: 'shock', L: 'cheek', R: 'cheek', look: -0.5 }, 0.9); break;
    case 'volta': who('cocoZe', a3(PR, [0.95, 0.03, -0.4]), { expr: 'stubborn', L: 'reach', R: 'hip', look: -0.5 }); J(a3(PR, [-0.5, 0.03, -0.3]), { expr: 'pained', L: 'hang', R: 'reach', look: 0.5 }); break;
    case 'fugiu': { const k = (f - t.fugiu) / Math.max(20, t.noite - t.fugiu); som(a3(RU, [lerp(1.5, -1.9, k), 0.03 + hop(0, 0.18), 1.4]), { mood: 'sly', L: 'up', R: 'up', step: q((f * 0.09) % 1, 2), tilt: -9, look: -0.8 }, 0.92); J(a3(RU, [lerp(2.6, 0.8, k), 0.03 + hop(1, 0.08), 0.2]), { expr: 'shock', L: 'reach', R: 'up', step: q((f * 0.07) % 1, 2), look: -0.6 }, 0.88); break; }
    case 'noite': vo(a3(SA, [-0.85, 0.05, -0.4]), { expr: 'squint', R: 'temple', L: 'hip', look: 0.5 }, 0.86); J(a3(SA, [0.75, 0.05, 0]), { expr: 'neutral', L: 'hang', R: 'hang', look: -0.4 }); break;
    case 'cade': vo(a3(SA, [-0.5, 0.05, 0]), { expr: 'squint', R: 'point', L: 'hip', look: 0.6 }, 0.86); J(a3(SA, [0.62, 0.05, -0.2]), { expr: 'nervous', L: 'hang', R: 'temple', look: -0.4 }); break;
    case 'gelou': J(a3(SA, [-0.1 + 0.015 * Math.sin(f * 2.2), 0.05, 0.2]), { expr: 'shock', L: 'cheek', R: 'cheek', blink: 0 }, 0.9, { tint: '#b4dcff' }); break;
    case 'parede': case 'sozinha': case 'segura': { const has = S.id === 'segura'; const s = 1.45 * (S.id === 'parede' ? M.easeOut((f - S.a) / 16) : 1); som(a3(SA, [0.02, 0.5, -3.62]), { mood: S.id === 'sozinha' ? 'sly' : has ? 'sly' : 'oh', L: has ? 'reach' : 'hip', R: has ? 'reach' : 'wave', wv: q(f * 0.3, 1), look: 0, col: '#1a1230' }, s, { blob: false });
      if (S.id === 'parede') { vo(a3(SA, [-0.85, 0.05, -0.6]), { expr: 'shock', R: 'cheek', L: 'cheek', look: 0.3 }, 0.8); J(a3(SA, [0.95, 0.05, -0.5]), { expr: 'shock', L: 'up', R: 'cheek', look: -0.3 }, 0.82); } if (has) { vo(a3(SA, [-0.98, 0.05, -0.9]), { expr: f > t.sanf2 ? 'shock' : 'nervous', R: 'cheek', L: 'cheek', look: 0.3 }, 0.76); J(a3(SA, [1.05, 0.05, -0.8]), { expr: 'shock', L: 'point', R: 'cheek', look: -0.3 }, 0.78); } break; }
    case 'pedido': { const F = Math.min(f, t.fim - 1); J(a3(RU, [-0.55, 0.03, 0.4]), { expr: 'grin', R: 'hang', L: 'up', look: 0.2 }, 0.88); som(a3(RU, [0.62, 0.03, -0.1]), { mood: 'sly', L: 'up', R: 'up', look: -0.3 }, 0.88); break; }
  }
  return out;
};

const GREEN = '#3cc060', RED = '#e0302c', INK = '#241726', CREAM = '#fff6d8', YEL = '#ffd24a';
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [], c = camAt(f);
  const at = (k, draw, pos, s, ex) => { if (s > 0.01) out.push(FX(k, draw, pos, s, ex)); };
  const ui = (k, draw, x, y, w, sc, ex, dist = 1.2) => { if (sc <= 0.01) return; if (y > 0.15 && !k.startsWith('hud')) y -= 0.16; /* abaixo do HUD */ const r = scr(c, x, y, dist, w * sc); out.push(FX(k, draw, r.p, r.s, { order: 9, ...ex })); };
  const lab = (k, lines, x, y, w, t0, bg = CREAM, bw = 560) => ui(k, (p) => T.fxLabel(p, lines, bg, bw), x, y, w, f >= t0 ? pop(f, t0) * (1 + wig(f, t0, 0.04)) : 0);
  const v = money(f), hw = [t.tem, t.fechado, t.devol].reduce((a, x) => a + wig(f, x, 0.06), 0);
  ui('hud' + v, (p) => T.fxNatalHud(p, PARTE, v, META, DIAS), 0, 0.64, 0.72, 1 + hw, { order: 12 }, 1.0);
  const heart = (x, y, w, t0) => ui('ht', (p) => T.fxHeart(p), x, y, w, pop(f, t0) * (1 + 0.12 * Math.max(0, Math.sin(f * 0.42))), { order: 11 });
  const pig = (x, y, w, t0, hit = 0) => ui('pg' + hit, (p) => T.fxPig(p, 0, hit), x, y, w, pop(f, t0));
  const rain = (x, y0, y1, t0, n = 3, per = 36) => { for (let i = 0; i < n; i++) { const k = ((f - t0 + i * per / n) % per) / (per * 0.6); if (f > t0 && k < 1 && k >= 0) ui('cn' + i, (p) => T.fxCoin(p, 'R$1'), x + (i - 1) * 0.05, lerp(y0, y1, k * k), 0.15, 1, { order: 8 }); } };
  switch (S.id) {
    case 'hook': ui('ven', (p) => T.fxLabel(p, [['ELE VENDEU A', 74, INK], ['PRÓPRIA SOMBRA', 74, RED]], CREAM, 600), 0, 0.42, 0.88, 1 + 0.12 * Math.max(0, 1 - f / 7) + 0.012 * Math.sin(f * 0.25)); at('tag', (p) => { p.stroke([[300, 330], [300, 420]], 10); T.fxLabel(p, [['VENDE-SE', 92, RED]], YEL, 540); }, a3(PR, [0.76, 0.12, 0.5]), 0.42 * pop(f, 4)); break;
    case 'presente': lab('pr', [['PRESENTE', 84, INK], ['DE NATAL: R$ 500', 62, RED]], 0, 0.42, 0.74, t.presente + 4); break;
    case 'regra': lab('r1', [['1 CURTIDA', 104, RED], ['= R$ 1', 120, GREEN]], 0.06, 0.4, 0.72, t.curtida - 3); heart(-0.68, 0.5, 0.28, t.curtida); { const h = f > t.real && (f - t.real) % 12 < 4 ? 1 : 0; pig(0.5, -0.42, 0.42, t.regra + 4, h); rain(0.5, 0.12, -0.34, t.curtida); } break;
    case 'dias': ui('cal', (p) => T.fxCal(p, 'NATAL EM', '4'), -0.5, 0.24, 0.42, pop(f, t.quatro - 4)); if (f >= t.quatro) lab('di', [['DIAS', 90, RED]], -0.5, -0.04, 0.28, t.quatro + 2, CREAM, 420); if (f >= t.quinh - 2) lab('q5', [['FALTA MUITO!', 78, RED]], 0.3, 0.44, 0.56, t.quinh); break;
    case 'ontem': { const n = Math.round(clamp((f - t.c58) / 26) * 58); ui('on' + n, (p) => T.fxLabel(p, [['ONTEM VOCÊS DERAM', 52, INK], [n + ' CURTIDAS', 84, RED]], CREAM, 580), 0, 0.42, 0.84, pop(f, t.ontem + 3)); const h = f > t.c58 && (f - t.c58) % 10 < 4 ? 1 : 0; pig(0.46, -0.3, 0.5, t.ontem, h); rain(0.46, 0.2, -0.2, t.c58 - 8, 4, 30); heart(-0.72, 0.08, 0.22, t.c58); break; }
    case 'tem': ui('t58', (p) => T.fxBig(p, 'R$ 58', 200, GREEN), 0, 0.42, 0.86, pop(f, t.tem) * (1 + 0.02 * Math.sin(f * 0.4))); pig(0.5, -0.36, 0.42, 0, 0); break;
    case 'sonho': lab('sv', [['O PRESENTE DA', 64, INK], ['VÓ CIDA', 100, RED]], 0, 0.42, 0.66, t.sanf); break;
    case 'flash': { const k = clamp((f - t.flash - 14) / 34), e = k * k * (3 - 2 * k); at('sf', (p) => T.fxSanfona(p, 0.1), a3(RU, [lerp(-0.2, 0.65, e), 0.42, 0.55]), 0.62); at('cash', (p) => T.fxLabel(p, [['R$', 200, GREEN]], '#e4f4d8', 420), a3(RU, [lerp(0.7, -0.25, e), 1.0, 0.5]), 0.3 * pop(f, t.flash + 16)); if (f < t.escola) lab('anos', [['ANOS ATRÁS', 74, INK]], 0, 0.44, 0.56, t.flash); else lab('esc', [['PRA PAGAR', 60, INK], ['A ESCOLA DELE', 60, RED]], 0, 0.42, 0.6, t.escola); break; }
    case 'coco': ui('sun' + q(f * 0.02, 2), (p) => T.fxSunHot(p, f * 0.02), 0.62, 0.42, 0.46, pop(f, t.coco) * (1 + 0.04 * Math.sin(f * 0.3)), { order: 5 }); at('sw' + q((f * 0.03) % 1, 1), (p) => T.fxSweat(p, q((f * 0.03) % 1, 1)), a3(PR, [-0.55, 1.2, -1.4]), 0.5); if (f >= t.sol) lab('tq', [['TORRANDO!', 88, RED]], -0.24, 0.42, 0.6, t.sol); break;
    case 'oferta': if (f >= t.duz) { ui('nt', (p) => T.fxNota(p), 0, 0.4, 0.8, pop(f, t.duz)); } else lab('qs', [['QUERO ESSA', 70, INK], ['SOMBRA!', 96, RED]], 0, 0.42, 0.62, t.oferta + 2); break;
    case 'fechado': ui('fe', (p) => T.fxStamp(p, 'FECHADO!', 84), 0, 0.38, 0.84, pop(f, t.fechado, 1e9, 5)); break;
    case 'igual': lab('ig', [['IGUALZINHA', 84, INK], ['AO DONO', 84, RED]], 0, 0.42, 0.66, t.iguz); break;
    case 'dormiu': lab('do', [['DORMIU', 92, INK], ['NO SERVIÇO', 80, RED]], 0, 0.42, 0.66, t.dormiu + 3); ui('zz' + q((f * 0.02) % 1, 2), (p) => T.fxZzz(p, (f * 0.02) % 1), -0.35, 0.02, 0.5, 1); break;
    case 'derrub': if (f >= t.cocos - 4) ui('pc', (p) => T.fxBig(p, 'PLOC! PLOC!', 92, YEL), 0, 0.42, 0.9, pop(f, t.cocos - 4, 1e9, 5) * (1 + 0.03 * Math.sin(f * 0.7))); ui('zz' + q((f * 0.02) % 1, 2), (p) => T.fxZzz(p, (f * 0.02) % 1), -0.55, 0.12, 0.36, 1); break;
    case 'volta': lab('vo', [['- R$ 200', 124, RED]], 0, 0.42, 0.72, t.devol); break;
    case 'fugiu': lab('fu', [['A SOMBRA', 84, INK], ['FUGIU!', 110, RED]], 0, 0.42, 0.62, t.fuga); break;
    case 'noite': ui('hm', (p) => T.fxBig(p, '?', 420, YEL), -0.5, 0.36 + 0.012 * Math.sin(f * 0.3), 0.3, pop(f, t.noite + 14)); break;
    case 'cade': lab('cq', [['CADÊ A SUA', 80, INK], ['SOMBRA?', 110, RED]], 0, 0.42, 0.68, t.cade + 8, '#ffffff'); break;
    case 'gelou': ui('ic', (p) => { p.g.save(); T.fxIce(p); p.g.restore(); }, 0, -0.1, 1.15, pop(f, t.gelou, 1e9, 5), { order: 7, alpha: 0.42 }); break;
    case 'sozinha': lab('sz', [['SOZINHA...', 96, '#ffffff']], 0, 0.44, 0.66, t.sozinha, INK); break;
    case 'segura': at('sg' + q(0.5 + 0.5 * Math.sin(f * 0.2), 1), (p) => T.fxSanfona(p, q(0.5 + 0.5 * Math.sin(f * 0.2), 1)), a3(SA, [0.02, 0.98, -3.4]), 0.98 * pop(f, t.segura + 2)); if (f > t.sanf2) ui('nt' + q(f / 40, 1), (p) => T.fxNotes(p, f / 40), 0.68, 0.3, 0.32, 1); break;
    case 'pedido': ui('r2', (p) => T.fxLabel(p, [['1 CURTIDA', 92, RED], ['NESTE VÍDEO', 62, INK], ['= R$ 1', 104, GREEN], ['PRO JOÃOZINHO', 54, INK]], CREAM, 560), 0.08, 0.38, 0.58, pop(f, t.pedido)); heart(-0.68, 0.5, 0.26, t.pedido + 3); { const h = f > t.ped2 && (f - t.ped2) % 12 < 4 ? 1 : 0; pig(0.74, -0.5, 0.26, t.pedido + 2, h); rain(0.74, 0.0, -0.44, t.ped2); } break;
  }
  return out;
};
