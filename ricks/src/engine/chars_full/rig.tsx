// Cut-out character RIG + frame-driven animation library (deterministic: everything is a pure function of the frame).
// Hierarchy:  root(yaw to camera, flip, squash) > hips(ground-solved) > legs(thigh>shin>foot)
//                                               > torso(lean/tilt) > body, arms(upper>fore>hand>prop), neck>head>face/hat
// Limbs use an ink layer + fill layer per segment (all inks below all fills) so joints read as one continuous stroke.
import React from 'react';
import * as THREE from 'three';
import {faceMaterial, bodyMaterial, FACE_U, type FaceDims} from './faceLight';
import {groundAt} from '../core/ground';
import {X, XV} from '../look/look';   // FACE-AGENT
import {CART_K, SHAPES, SK, LOOKS, FACE, Who, View, Expr, Vis, HandK, EXPR, PartTex, InkFill, limbTex, handTex, footTex, bodyTex, headTex, hatTex, eyesTex, browsTex, mouthTex, accTex, basketTex, sweatTex, setInkFlip, blushTex, tearsTex, veinTex} from './charparts';
import {X as _DX} from '../look/look';
import {shotAt} from '../core/clock';
import {molas, vn, peso, deg, LEAD, HIST} from './humano';
const HUM = _DX('humano');   // HUMANO (31/12): molas por parte do corpo, gestos novos e estátua 100% parada (ver humano.ts)
const DOPA = _DX('dopa');
const ANIM2 = _DX('anim2');   // ANIM2 (teste 25/12): antecipação, exagero com balanço, respiração e peso
const UP: Partial<Record<Expr, Expr>> = {happy: 'grin', surprised: 'shock', angry: 'rage', proud: 'smug'};   // LINE-AGENT: setInkFlip

type V3 = [number, number, number];
export type ActName = 'idle' | 'walk' | 'talk' | 'push' | 'point' | 'cross' | 'flex' | 'shrug' | 'slump' | 'bounce' | 'cheer' | 'tired' | 'tiredWalk'
  | 'wink' | 'lookSide' | 'think' | 'present' | 'proud' | 'eureka' | 'pull' | 'wave'
  | 'segura' | 'apavora' | 'boceja' | 'relogio' | 'espia' | 'treme' | 'discursa' | 'tranco' | 'mede' | 'peito' | 'digita' | 'mostra' | 'ouve' | 'sacode' | 'apalpa' | 'pergunta'
  | 'bolsa' | 'abre' | 'ergue' | 'aponta' | 'guarda' | 'comemora' | 'carimba' | 'palmas' | 'monumento'
  | 'sobe' | 'pisa' | 'empurra' | 'soco' | 'voa' | 'agarra' | 'joga' | 'estala' | 'braco' | 'encara' | 'pasma' | 'torce'
  | 'fone' | 'audio' | 'confere' | 'abraca' | 'colhe' | 'bolso' | 'faliu';
export type PersonP = {
  who: Who; p: V3; act?: ActName; expr?: Expr;
  from?: {act: ActName; expr?: Expr}; k?: number;     // cross-fade from a previous action (k: 0 = from, 1 = act)
  lf?: number;                                         // frames since `act` started (pop-in gestures)
  talk?: boolean; view?: View | 'auto'; dir?: 1 | -1; look?: number; turn?: number; pace?: number; seed?: number;
  basket?: boolean; sweat?: boolean; pointUp?: boolean;
  /** seated on a chair (front: thighs foreshortened; side: thighs forward), hip at ~0.5 m */
  sit?: boolean;
  /** background extra (culled far from camera) / sitting inside a car (checker: exempt from person-car overlap) */
  bg?: boolean; inCar?: boolean;
  /** EN glass people: 0..1 = see-through crystal body (glass-city story) */
  glass?: number;
  /** Sefossópolis: 1 = estátua de pedra (cinza, sem cor) */
  stone?: number;
  /** HUMANO: quadro da história em que a pessoa virou pedra (a pose fica congelada ali) */
  fz?: number;
  /** cart held with both hands: world cart centre p, yaw ry (handle at local x=-0.3), scale sc, id = index in carts[], k = grip weight 0..1 */
  hold?: {p: V3; ry: number; sc?: number; id?: number; k?: number};
  /** FACES: gaze target - a world point (scene partner's position / prop) or 'cam' (addressing the viewer). Drives pupils, a 3/4 face
   *  turn (features slide 10-20 % HW toward it) and a head roll. Explicit `look` / `turn` still win. */
  gaze?: V3 | 'cam';
};
/** pick the action for a local frame from a list of [startFrame, act, expr]; cross-fades over `fade` frames */
export function seq(lf: number, list: [number, ActName, Expr?][], fade = ANIM2 ? 9 : 6): Pick<PersonP, 'act' | 'expr' | 'from' | 'k' | 'lf'> {
  let i = 0; while (i + 1 < list.length && list[i + 1][0] <= lf) i++;
  const [a, act, expr] = list[i], prev = i > 0 ? list[i - 1] : null;
  return {act, expr, lf: lf - a, from: prev ? {act: prev[1], expr: prev[2]} : undefined, k: prev ? cl((lf - a) / fade) : 1};
}

// ---------- math ----------
const TAU = Math.PI * 2;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const backOut = (t: number) => { t = cl(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pos = (x: number) => Math.max(0, x);
/** 2-bone IK in the limb's "+x side" frame. Returns [upper rotation, elbow rotation]; bend +1 = elbow on the CCW side */
function ik(tx: number, ty: number, sx: number, sy: number, L1: number, L2: number, bend: 1 | -1): [number, number] {
  const dx = tx - sx, dy = ty - sy, d = cl(Math.hypot(dx, dy), Math.abs(L1 - L2) + 1e-3, L1 + L2 - 1e-3);
  const base = Math.atan2(dx, -dy);
  const A = Math.acos(cl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const B = Math.acos(cl((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
  return [base + bend * A, -bend * (Math.PI - B)];
}

// ---------- pose ----------
type Arm = [number, number, number];          // shoulder, elbow, wrist. front/back: + = outward/upward (mirrored per side); side: + = forward
type Leg = [number, number, number, number];  // hip, knee, ankle, lift (front-view foreshortening 0..1)
export type Pose = {
  x: number; y: number; sq: number; lean: number; tilt: number; tsy: number; sh: number;
  hd: number; hy: number; turn: number; look: number; lookY: number; brow: number; hat: number;
  aL: Arm; aR: Arm; lL: Leg; lR: Leg; stL: number; stR: number; hL: HandK; hR: HandK;
  expr: Expr; vis: Vis; blink: boolean; sweat: number; swing: number;
  /** HUMANO: deslocamento do quadril (pés plantados) / 1 = a ação manda no olhar */
  hx: number; own: number;
};
const NUM: (keyof Pose)[] = ['x', 'y', 'sq', 'lean', 'tilt', 'tsy', 'sh', 'hd', 'hy', 'turn', 'look', 'lookY', 'brow', 'hat', 'stL', 'stR', 'sweat', 'swing', 'hx', 'own'];
const base = (): Pose => ({x: 0, y: 0, sq: 1, lean: 0, tilt: 0, tsy: 1, sh: 0, hd: 0, hy: 0, turn: 0, look: 0, lookY: 0, brow: 0, hat: 0,
  aL: [0.08, 0.06, 0], aR: [0.08, 0.06, 0], lL: [0.03, 0, 0, 0], lR: [0.03, 0, 0, 0], stL: 1, stR: 1, hL: 'fist', hR: 'fist', expr: 'neutral', vis: 'M', blink: false, sweat: 0, swing: 0, hx: 0, own: 0});
function blend(a: Pose, b: Pose, k: number): Pose {
  const o = {...(k < 0.5 ? a : b)} as Pose;
  for (const n of NUM) (o as any)[n] = lerp(a[n] as number, b[n] as number, k);
  const la = <T extends number[]>(x: T, y: T) => x.map((v, i) => lerp(v, y[i], k)) as T;
  o.aL = la(a.aL, b.aL); o.aR = la(a.aR, b.aR); o.lL = la(a.lL, b.lL); o.lR = la(a.lR, b.lR);
  return o;
}

type Ctx = {f: number; t: number; lf: number; s: number; view: View; pace: number; dir: number; pointUp: boolean; scale: number; dist?: number};
const blinkAt = (f: number, s: number) => {
  const per = 78 + Math.floor(hash(s * 3.1) * 64), ph = (f + Math.floor(hash(s + 9) * per)) % per, cyc = Math.floor((f + Math.floor(hash(s + 9) * per)) / per);
  return ph < 3 || (hash(cyc * 1.7 + s) > 0.65 && ph >= 6 && ph < 8);
};
// hands-to-target helpers (front view, torso frame relative to hips)
const armIK = (tx: number, ty: number, bend: 1 | -1, side: View = 'front'): Arm => {
  const sx = side === 'side' ? 0.02 : SK.SX; const [a, b] = ik(tx, ty, sx, SK.SY, SK.UA, SK.FA, bend); return [a, b, 0];
};
const HIP_HAND: Arm = armIK(0.2, 0.03, 1);
/** HUMANO: mão no alvo com o cotovelo caindo (a gravidade puxa): das duas soluções, a de cotovelo mais baixo */
const mira = (tx: number, ty: number): Arm => { const a = armIK(tx, ty, 1), b = armIK(tx, ty, -1); return Math.cos(a[0]) > Math.cos(b[0]) ? a : b; };
const ALCA: Arm = [0.28, 0.45, 0];   // braço que carrega a bolsa: quase esticado pelo peso

function legSide(ph: number, amp: number, knee = 0.9): Leg {
  const th = amp * Math.sin(ph), sw = pos(Math.cos(ph));
  return [th, -(0.05 + knee * sw * sw), -0.45 * pos(-Math.sin(ph)) * pos(Math.cos(ph) + 0.2), 0];
}
const legFront = (ph: number, lift = 0.3): Leg => [0.035, 0, 0, lift * Math.pow(pos(Math.cos(ph)), 2)];

function idle(c: Ctx): Pose {
  const p = base(), t = c.t, s = c.s;
  const br = Math.sin((TAU * t) / 3.3 + s), ws = Math.sin((TAU * t) / 6.4 + s * 2.3);
  p.tsy = 1 + 0.014 * br; p.sh = 0.005 * br; p.hy = 0.004 * br;
  p.x = 0.01 * ws; p.tilt = -0.02 * ws; p.hd = 0.03 * Math.sin((TAU * t) / 4.7 + s * 1.7) + 0.02 * ws;
  const la = Math.sin((TAU * t) / 3.3 + s - 0.7);           // arms follow the breath with a lag
  p.aL = [0.09 + 0.02 * la, 0.08 + 0.02 * la, 0]; p.aR = [0.09 + 0.02 * la, 0.08 + 0.02 * la, 0];
  p.lL = [0.035, 0, 0, 0.035 * pos(ws)]; p.lR = [0.035, 0, 0, 0.035 * pos(-ws)];
  if (c.view === 'side') { p.lL = [0.06, -0.06, 0, 0]; p.lR = [-0.05 + 0.02 * ws, -0.04, 0, 0]; p.aL = [-0.08, 0.15, 0]; p.aR = [0.06 + 0.02 * la, 0.18, 0]; }
  const g = Math.floor((c.f + s * 40) / 70); p.look = (hash(g + s) - 0.5) * 0.8 * (hash(g * 3 + s) > 0.5 ? 1 : 0);   // occasional glances
  p.blink = blinkAt(c.f, s);
  return p;
}
function walk(c: Ctx, amp = 1, pace = c.pace): Pose {
  // MECH: when the character really travels, the cycle follows the ground covered (stride 1.4 m x scale): no foot sliding
  const p = idle(c), ph = c.dist !== undefined && c.dist > 0.05 ? TAU * c.dist / (1.4 * c.scale) + c.s * 2 : TAU * pace * c.t + c.s * 2;
  p.look = 0;
  if (c.view === 'side') {
    p.lR = legSide(ph, 0.44 * amp); p.lL = legSide(ph + Math.PI, 0.44 * amp);
    p.aR = [-0.55 * amp * Math.sin(ph - 0.3), 0.18 + 0.45 * pos(-Math.sin(ph - 0.7)), 0];
    p.aL = [0.55 * amp * Math.sin(ph - 0.3), 0.18 + 0.45 * pos(Math.sin(ph - 0.7)), 0];
    p.lean = 0.06 * amp; p.hd = -0.035 * Math.sin(2 * ph - 0.9);
  } else {
    p.lR = legFront(ph, 0.3 * amp); p.lL = legFront(ph + Math.PI, 0.3 * amp);
    p.x = 0.018 * Math.sin(ph); p.tilt = -0.035 * Math.sin(ph);
    p.aR = [0.12 + 0.07 * Math.sin(ph - 0.3), 0.22 + 0.18 * Math.sin(ph + 0.2), 0]; p.aL = [0.12 - 0.07 * Math.sin(ph - 0.3), 0.22 - 0.18 * Math.sin(ph + 0.2), 0];
    p.hd = 0.045 * Math.sin(ph - 0.6);
  }
  p.y = 0.03 * amp * pos(Math.cos(2 * ph));           // MECH: ~3-4 cm hip bob, lowest at heel strike, highest at passing
  p.hat = 0.012 * Math.sin(2 * ph - 1.5);             // hat lags the head bob (follow-through)
  p.hy = -0.006 * Math.cos(2 * ph - 0.8);
  p.tsy = 1 + 0.018 * Math.cos(2 * ph + 0.4);
  return p;
}
const ACTS: Record<ActName, (c: Ctx) => Pose> = {
  idle,
  walk: (c) => walk(c),
  pull: (c) => { const p = walk(c); if (c.view !== 'side') { p.aR = [0.42, -0.08, 0]; p.hR = 'fist'; } else p.aL = [-0.7, 0.1, 0]; return p; },
  talk: (c) => {
    const p = idle(c), B = 16, q = c.f + c.s * 7, bi = Math.floor(q / B), bt = (q % B) / B;
    const G: [number, number][] = [[0.35, 1.3], [0.65, 1.75], [0.25, 0.8], [0.5, 1.05], [0.8, 2.0], [0.4, 1.55]];
    const g0 = G[Math.floor(hash(bi - 1 + c.s) * G.length)], g1 = G[Math.floor(hash(bi + c.s) * G.length)], e = backOut(bt * 2.4);
    p.aR = [lerp(g0[0], g1[0], e), lerp(g0[1], g1[1], e), 0.25]; p.hR = 'open';
    const h2 = Math.sin(q * 0.11); p.aL = h2 > 0.3 ? HIP_HAND : [0.2 + 0.15 * pos(Math.sin(q * 0.17)), 0.6 + 0.6 * pos(Math.sin(q * 0.17)), 0]; p.hL = h2 > 0.3 ? 'fist' : 'open';
    p.lean = 0; p.tilt += 0.02 * Math.sin(q * 0.09);
    return p;
  },
  push: (c) => {
    const p = walk(c, 0.9), hy = (1.05 / c.scale) - (SK.T + SK.S + SK.FH);   // FACES: handle height relative to the (shorter) hip
    if (c.view === 'side') { p.aR = armIK(0.36, hy, -1, 'side'); p.aL = armIK(0.34, hy + 0.01, -1, 'side'); p.lean = 0.13; }
    else if (c.view === 'front') { p.aR = armIK(0.13, 0.27, 1); p.aL = armIK(0.13, 0.27, 1); p.tilt *= 0.5; }
    else { p.aR = armIK(0.16, 0.3, 1); p.aL = armIK(0.16, 0.3, 1); }
    p.hd *= 0.6; p.hR = p.hL = 'fist'; return p;
  },
  point: (c) => {
    const p = idle(c), e = backOut(c.lf / 9), jab = 0.07 * Math.pow(pos(Math.sin(c.f * 0.26 + c.s)), 6);
    p.aR = c.pointUp ? [2.75 * e + jab, 0.05, 0] : [1.52 * e + jab, 0.04 + 0.1 * (1 - e), 0]; p.hR = 'point';
    p.aL = HIP_HAND; p.turn = 0.25 * e; p.look = 0.8 * e; p.tilt -= 0.03 * e; p.brow = 0.008;
    return p;
  },
  cross: (c) => {
    const p = idle(c), e = sm(c.lf / 8);
    p.aR = blendArm(p.aR, armIK(-0.11, 0.24, 1), e); p.aL = blendArm(p.aL, armIK(-0.08, 0.21, 1), e);
    p.hd = 0.07 + 0.02 * Math.sin(c.t * 2); p.tilt = 0.025;
    p.lR = [0.06, 0, 0, 0.07 * Math.pow(pos(Math.sin(c.f * 0.55)), 2)];   // impatient foot tap
    return p;
  },
  flex: (c) => {
    const p = idle(c), e = backOut(c.lf / 8), pumpL = Math.pow(pos(Math.sin(c.f * 0.2)), 2), pumpR = Math.pow(pos(Math.sin(c.f * 0.2 + Math.PI)), 2);
    p.aL = blendArm(p.aL, [1.4 + 0.08 * pumpL, 1.9 - 0.25 * pumpL, 0], e); p.aR = blendArm(p.aR, [1.4 + 0.08 * pumpR, 1.9 - 0.25 * pumpR, 0], e);
    p.tilt = 0.04 * (pumpL - pumpR); p.tsy = 1.03 + 0.015 * (pumpL + pumpR); p.hd = -0.05 * (pumpL - pumpR);
    p.lL = [0.12, 0, 0, 0]; p.lR = [0.12, 0, 0, 0]; p.y = 0.008 * (pumpL + pumpR);
    return p;
  },
  shrug: (c) => {
    const p = idle(c), u = (c.lf % 40) / 40, k = sm(u / 0.2) * (1 - sm((u - 0.7) / 0.25));
    p.sh = 0.045 * k; p.hy = -0.03 * k; p.hd = 0.13 * k; p.brow = 0.02 * k;
    p.aL = [0.35 + 0.3 * k, 0.4 + 1.0 * k, 0.3]; p.aR = [0.35 + 0.3 * k, 0.4 + 1.0 * k, 0.3]; p.hL = p.hR = 'open';
    return p;
  },
  slump: (c) => {
    const p = idle(c), sigh = Math.pow(pos(Math.sin((TAU * c.t) / 2.8 + c.s)), 4);
    p.tsy = 0.96 + 0.025 * sigh; p.sh = -0.025 + 0.02 * sigh; p.hy = -0.03; p.lookY = -0.025; p.hd = 0.05;
    p.aL = [0.02, 0.03, 0]; p.aR = [0.02, 0.03, 0]; p.stL = p.stR = 1.05;
    p.lL = [0.04, 0, 0, 0.05]; p.lR = [0.04, 0, 0, 0.05]; p.tilt = 0.02 * Math.sin(c.t);
    return p;
  },
  bounce: (c) => {
    const p = idle(c), P = 17, u = ((c.f + c.s * 5) % P) / P, air = u < 0.72 ? Math.sin((Math.PI * u) / 0.72) : 0, land = u >= 0.72 ? Math.sin((Math.PI * (u - 0.72)) / 0.28) : 0;
    p.y = 0.13 * air; p.sq = 1 + 0.07 * air - 0.12 * land;
    const arm = 2.35 + 0.25 * Math.sin(TAU * u - 0.8);           // arms lag the body (overlap)
    p.aL = [arm, 0.25 + 0.2 * land, 0]; p.aR = [arm, 0.25 + 0.2 * land, 0]; p.hL = p.hR = 'open';
    p.lL = [0.06, 0, 0, 0.18 * air]; p.lR = [0.06, 0, 0, 0.18 * air]; p.hat = 0.025 * land; p.brow = 0.012;
    return p;
  },
  cheer: (c) => {
    const p = idle(c), w = Math.sin(c.f * 0.4 + c.s), e = backOut(c.lf / 8);
    p.aL = blendArm(p.aL, [2.5 + 0.12 * w, 0.3, 0], e); p.aR = blendArm(p.aR, [2.5 - 0.12 * w, 0.3, 0], e); p.hL = p.hR = 'open';
    p.y = 0.02 * pos(Math.sin(c.f * 0.4)); p.hd = 0.05 * w; return p;
  },
  tired: (c) => {
    const p = idle(c), pant = Math.sin((TAU * c.t) / 1.05 + c.s);
    p.tsy = 0.98 + 0.026 * pant; p.sh = 0.012 * pant - 0.02; p.hy = -0.02 + 0.008 * pant;
    p.aR = [0.0, 0.0, 0]; p.stR = 1.16; p.aL = [0.05, 0.04, 0]; p.stL = 1.04;
    p.tilt = -0.1 + 0.01 * Math.sin(c.t * 1.7); p.hd = 0.13; p.lookY = -0.012; p.x = -0.02 + 0.008 * Math.sin((TAU * c.t) / 1.6);
    p.lL = [0.06, 0, 0, 0.06]; p.lR = [0.02, 0, 0, 0.02]; p.sweat = 1; p.swing = 0.04 * Math.sin((TAU * c.t) / 1.6 + 1);
    if (c.view === 'side') { p.lean = 0.12; p.tilt = 0; p.hd = -0.1; p.aR = [-0.04, 0, 0]; p.lL = [0.05, -0.12, 0, 0]; p.lR = [-0.05, -0.12, 0, 0]; }
    return p;
  },
  tiredWalk: (c) => {
    const pace = c.pace * 0.62, p = walk(c, 0.72, pace), ph = TAU * pace * c.t + c.s * 2;
    p.tsy = 0.98 + 0.02 * Math.cos(2 * ph); p.sweat = 1; p.stR = 1.16; p.lookY = -0.015;
    if (c.view === 'side') { p.lean = 0.17; p.hd = -0.12 - 0.03 * Math.sin(2 * ph); p.aR = [-0.12 + 0.05 * Math.sin(ph), 0.02, 0]; p.aL = [0.3 * Math.sin(ph - 0.3), 0.15, 0]; }
    else { p.tilt = -0.09 + 0.03 * Math.sin(ph); p.hd = 0.12; p.aR = [0.0, 0.0, 0]; }
    p.swing = 0.12 * Math.sin(ph - 0.8);                 // basket swings behind the step
    p.y *= 0.4; return p;
  },
  wink: (c) => {
    const p = idle(c), e = backOut(c.lf / 7);
    p.aR = blendArm(p.aR, [0.8, 1.55, 0], e); p.hR = e > 0.4 ? 'thumb' : 'fist'; p.aL = HIP_HAND;
    p.hd = 0.11 * sm(c.lf / 6) + 0.02 * Math.sin(c.t * 2); p.turn = 0.12; p.look = 0.25; p.tilt = 0.03;
    p.y = 0.03 * Math.sin(Math.PI * cl(c.lf / 7)) * (c.lf < 7 ? 1 : 0);
    return p;
  },
  lookSide: (c) => { const p = idle(c), d = c.dir; p.turn = 0.4 * d; p.look = 0.9 * d; p.hd = -0.05 * d + 0.02 * Math.sin(c.t * 1.3); return p; },
  think: (c) => {
    const p = idle(c), e = sm(c.lf / 8);
    p.aR = blendArm(p.aR, armIK(0.04, SK.NECK + SK.HC - SK.RY * 0.92, 1), e); p.aL = blendArm(p.aL, armIK(-0.13, 0.17, 1), e);
    p.hd = 0.09 + 0.025 * Math.sin(c.f * 0.15); p.look = 0.7; p.lookY = 0.012; p.turn = 0.12;
    return p;
  },
  present: (c) => {
    const p = idle(c), e = backOut(c.lf / 9), w = Math.sin(c.f * 0.18 + c.s);
    p.aL = blendArm(p.aL, [1.05 + 0.08 * w, 0.5, 0.2], e); p.aR = blendArm(p.aR, [1.05 - 0.08 * w, 0.5, 0.2], e); p.hL = p.hR = 'open';
    p.tsy = 1.02; p.hd = 0.06 * w; p.y = 0.04 * Math.sin(Math.PI * cl(c.lf / 9)) * (c.lf < 9 ? 1 : 0);
    return p;
  },
  proud: (c) => {
    const p = idle(c), b = pos(Math.sin((TAU * c.t) / 1.3 + c.s));
    p.aL = HIP_HAND; p.aR = HIP_HAND; p.tsy = 1.03 + 0.01 * b; p.y = 0.012 * b; p.hd = 0.06; p.lL = [0.09, 0, 0, 0]; p.lR = [0.09, 0, 0, 0];
    return p;
  },
  eureka: (c) => {
    const p = idle(c), e = backOut(c.lf / 7);
    p.aR = blendArm(p.aR, [2.95, 0.05, 0], e); p.hR = 'point'; p.aL = HIP_HAND;
    p.y = 0.09 * Math.sin(Math.PI * cl(c.lf / 9)) * (c.lf < 9 ? 1 : 0); p.sq = 1 + 0.06 * Math.sin(Math.PI * cl(c.lf / 9));
    p.lookY = 0.015; p.look = 0.4; p.brow = 0.015; p.hat = 0.03 * Math.sin(Math.PI * cl((c.lf - 4) / 8));
    return p;
  },
  wave: (c) => { const p = idle(c), e = backOut(c.lf / 8); p.aR = blendArm(p.aR, [2.3, 0.35 + 0.4 * Math.sin(c.f * 0.55), 0], e); p.hR = 'open'; p.hd = 0.05; return p; },
  // ---------- HUMANO: só alvos; o caminho é das molas ----------
  segura: (c) => { const p = vivo(c), q = c.t / 1.25 + c.s, ler = Math.floor(q) % 3 !== 2 && c.lf > 8;   // lê o papel, levanta o olho, volta a ler
    p.aR = mira(0.29, ler ? 0.27 : 0.21); p.hR = 'fist'; p.aL = [0.16, 0.3 + 0.12 * vn(c.t * 1.2, c.s), 0];
    if (ler) { p.own = 1; p.look = 0.75; p.lookY = -0.02; p.turn = 0.3; p.hd -= 0.11; p.hy -= 0.012; } return p; },
  apavora: (c) => { const p = vivo(c), u = c.lf / 30, tr = 0.012 * Math.sin(c.t * 41) * Math.exp(-u * 1.6);   // recua, ombros sobem, mão ao rosto
    p.aR = mira(0.27, 0.27); p.aL = mira(0.27, 0.5); p.hL = 'open'; p.hR = 'fist'; p.sh = 0.035; p.tsy = 1.035; p.hy = 0.022; p.tilt = 0.07; p.hd = 0.05 + tr; p.hx = -0.03; p.x = 0.02; p.brow = 0.02; p.lL = [0.13, 0, 0, 0]; p.lR = [0.06, 0, 0, 0.12]; return p; },
  boceja: (c) => { const p = vivo(c), k = deg(((c.t + c.s * 1.3) % 3.4), [[0, 0], [0.5, 1], [2.0, 0]]);
    if (k) { p.aL = mira(0.02, 0.56); p.hL = 'open'; p.hd = 0.13; p.hy = 0.018; p.tsy = 1.045; p.sh = 0.02; p.vis = 'O'; p.blink = true; } else { p.tsy *= 0.985; p.hd += 0.06; p.aL = [0.1, 0.14, 0]; } p.aR = [0.24, 0.4, 0]; return p; },
  relogio: (c) => { const p = vivo(c), k = deg(((c.t + c.s) % 2.9), [[0, 0], [0.45, 1], [1.7, 0]]);   // confere o pulso, bufa, bate o pé
    if (k) { p.aL = mira(-0.06, 0.2); p.own = 1; p.look = -0.5; p.lookY = -0.022; p.turn = -0.15; p.hd = 0.1; p.hy = -0.012; } else { p.sh = -0.012; p.hd -= 0.05; p.aL = [0.14, 0.2, 0]; }
    p.aR = [0.24, 0.4, 0]; p.lL = [0.07, 0, 0, 0.05 + 0.09 * Math.pow(pos(Math.sin(c.t * 9)), 2)]; return p; },
  espia: (c) => { const p = vivo(c), k = deg(((c.t + c.s * 0.7) % 3.6), [[0, 0], [0.35, 1], [2.1, 0]]);   // estica o pescoço para ver a frente da fila
    if (k) { p.hx = 0.045; p.tilt = -0.15; p.hd = 0.05; p.hy = 0.022; p.look = 0.9; p.turn = 0.4; p.own = 1; p.lL = [0.1, 0, 0, 0.16]; p.lR = [0, 0, 0, 0]; p.aL = [0.32, 0.25, 0]; } else { p.sh = -0.015; p.aL = [0.09, 0.15, 0]; } return p; },
  treme: (c) => { const p = vivo(c), b = pos(vn(c.t * 1.7, c.s + 3)), sh = Math.sin(c.t * 2 * Math.PI * 7.5) * (0.004 + 0.010 * b);   // frio e medo: arrepio em ondas
    p.aL = mira(-0.1, 0.23); p.aR = mira(0.27, 0.3); p.sh = 0.022; p.hy = -0.016; p.x += sh; p.hd += 0.6 * sh; p.lL = [0.02, 0, 0, 0.05]; p.lR = [0.02, 0, 0, 0.05]; return p; },
  discursa: (c) => { const p = vivo(c), u = c.lf / 30, g = deg(u, [[0, 0], [0.12, 1], [0.62, 2]]);   // estufa o peito e abre os braços para a cidade
    p.tsy = 1.035; p.hd = g === 1 ? -0.05 : 0.05; p.hx = g === 1 ? 0.03 : -0.02; p.aL = g ? mira(0.4, g === 1 ? 0.33 : 0.25) : HIP_HAND; p.aR = g ? mira(0.4, g === 1 ? 0.25 : 0.36) : HIP_HAND; p.hL = p.hR = 'open'; p.aL[2] = p.aR[2] = 0.2; p.brow = 0.012; return p; },
  tranco: (c) => { const p = ACTS.discursa({...c, lf: 99}); if (c.lf < 5) { p.sq = 0.88; p.hy = -0.06; p.blink = true; p.lL = [0.12, 0, 0, 0.12]; p.lR = [0.12, 0, 0, 0.12]; p.sh = 0.03; } return p; },   // o carimbo bate na cabeça
  mede: (c) => { const p = vivo(c), k = deg(c.lf / 30, [[0, 0.27], [0.42, 0.37], [0.8, 0.41]]);   // "gigante": mostra o tamanho com as mãos
    p.aL = mira(k, 0.3); p.aR = mira(k, 0.3); p.hL = p.hR = 'open'; p.tsy = 1.02 + 0.03 * (k > 0.3 ? 1 : 0); p.brow = 0.014; p.hd = k > 0.3 ? 0.07 : -0.05; p.y = 0; return p; },
  peito: (c) => { const p = vivo(c), n = deg(c.lf / 30, [[0, 0], [0.5, 1], [0.8, 0]]); p.aR = mira(-0.05, 0.25); p.hR = 'open'; p.aL = HIP_HAND; p.tsy = 1.04; p.hd = 0.08 - 0.04 * n; p.hy = 0.01 - 0.025 * n; p.lL = [0.1, 0, 0, 0]; p.lR = [0.1, 0, 0, 0]; p.blink = p.blink || n > 0; return p; },
  digita: (c) => { const p = vivo(c), k = Math.floor(c.t * 5.2 + c.s), tap = h2(k) > 0.35 && (c.t * 5.2 + c.s) % 1 < 0.45;   // segura o celular e toca na tela
    p.aR = mira(0.25, 0.27); p.aL = mira(tap ? -0.2 : -0.13, 0.27 + 0.05 * (h2(k + 9) - 0.5) + (tap ? 0 : 0.02)); p.hL = 'point'; p.own = 1; p.look = 0.5; p.lookY = -0.024; p.turn = 0.22; p.hd = -0.08; p.hy = -0.015; return p; },
  /** olha a tela do celular na própria mão, longe do rosto: susto com a mão aberta, depois desânimo */
  tela: (c) => { const p = vivo(c), k = deg(c.lf / 30, [[0, 1], [0.7, 0]]); p.aR = mira(0.28, 0.20); p.hR = 'fist'; p.aL = k ? mira(0.30, 0.36) : [0.12, 0.16, 0]; p.hL = 'open'; if (k) p.aL[2] = 0.2; p.own = 1; p.look = 0.5; p.lookY = -0.02; p.turn = 0.2; p.hd = k ? 0.05 : -0.07; p.hy = k ? 0.01 : -0.016; p.tsy = k ? 1.03 : 0.985; return p; },
  mostra: (c) => { const p = vivo(c), n = deg(c.lf / 30, [[0, 0], [0.75, 1], [1.0, 0]]); p.aR = mira(0.33, 0.33); p.aL = HIP_HAND; p.tilt -= 0.04; p.hx = -0.025; p.hd = 0.07 + 0.05 * n; p.hy -= 0.015 * n; p.brow = 0.012; p.lL = [0.1, 0, 0, 0]; return p; },
  ouve: (c) => { const p = vivo(c), n = Math.pow(pos(Math.sin(c.t * 4.4 + c.s)), 4) * (vn(c.t * 0.8, c.s) > -0.2 ? 1 : 0);   // escuta e concorda com a cabeça
    p.aL = HIP_HAND; p.aR = [0.13, 0.22, 0]; p.hy -= 0.02 * n; p.hd += 0.04 * n; p.hx = -0.028; p.tilt = 0.03; return p; },
  sacode: (c) => { const p = vivo(c), u = c.lf / 30, a = Math.exp(-u * 2.4), w = Math.sin(u * 2 * Math.PI * 3.1);   // solta a pedra: estremece da cabeça aos pés
    p.hd = 0.2 * a * w; p.x = 0.02 * a * Math.sin(u * 2 * Math.PI * 3.1 - 0.9); p.tilt = 0.05 * a * Math.sin(u * 2 * Math.PI * 3.1 - 0.7); p.sh = 0.03 * a; p.aL = [0.5 * a + 0.15 + 0.2 * a * w, 0.7, 0]; p.aR = [0.5 * a + 0.15 - 0.2 * a * w, 0.7, 0]; p.hL = p.hR = 'open'; p.blink = u < 0.2; return p; },
  apalpa: (c) => { const p = vivo(c), k = Math.floor(c.lf / 13) % 2;   // olha uma mão, depois a outra
    p.aL = mira(0.27, k ? 0.2 : 0.33); p.aR = mira(0.27, k ? 0.33 : 0.2); p.hL = p.hR = 'open'; p.own = 1; p.look = k ? 0.8 : -0.8; p.lookY = -0.02; p.turn = k ? 0.3 : -0.3; p.hd = k ? -0.09 : 0.09; p.hy = -0.01; return p; },
  pergunta: (c) => { const p = vivo(c), g = deg(c.lf / 30, [[0, 0], [0.45, 1], [0.95, 2], [1.6, 3], [2.0, 0]]);   // gesto muda junto com as palavras
    p.aL = mira([0.3, 0.28, 0.33, 0.36][g], [0.24, 0.15, 0.22, 0.3][g]); p.aR = mira([0.3, 0.36, 0.28, 0.36][g], [0.24, 0.33, 0.15, 0.3][g]); p.hL = p.hR = 'open'; p.aL[2] = p.aR[2] = 0.25;
    p.sh = [0.012, 0, 0, 0.03][g]; p.hd = [0.04, -0.08, 0.07, 0.1][g]; p.hx = [0, 0.03, -0.03, 0][g]; p.hy = [0, -0.012, -0.012, 0.015][g]; p.brow = 0.012; return p; },
  bolsa: (c) => { const p = vivo(c); p.aR = ALCA; p.aL = mira(-0.06, 0.13); p.hd = 0.06; return p; },
  abre: (c) => { const p = vivo(c), k = deg(c.lf / 30, [[0, 0], [0.16, 1]]); p.aR = mira(0.3, 0.16); p.aL = k ? mira(-0.2, 0.18) : mira(-0.06, 0.18); p.own = 1; p.look = 0.8; p.lookY = -0.022; p.turn = 0.3; p.hd = -0.12; p.hy = -0.015; p.tilt = -0.06; p.hx = 0.02; return p; },
  ergue: (c) => { const p = vivo(c); p.aR = ALCA; p.aL = [2.15, 0.42, 0]; p.tsy = 1.035; p.hd = 0.06; p.look = 0; p.own = 1; p.turn = 0; p.hx = -0.03; p.tilt = 0.04; p.lL = [0.1, 0, 0, 0]; p.lR = [0.05, 0, 0, 0.12]; p.brow = 0.015; return p; },
  aponta: (c) => { const p = vivo(c), j = deg(c.lf / 30, [[0, 0], [0.7, 1], [0.95, 0]]); p.aR = ALCA; p.aL = [1.75 + 0.14 * j, 0.12, 0]; p.own = 1; p.look = -0.9; p.lookY = 0.015; p.turn = -0.45; p.hd = 0.1; p.hx = -0.035; p.tilt = 0.06; p.lR = [0.05, 0, 0, 0.12]; return p; },
  guarda: (c) => { const p = vivo(c), k = deg(c.lf / 30, [[0, 0], [0.42, 1], [0.62, 0], [0.78, 1]]); p.aR = ALCA; p.aL = mira(0.24, 0.38 - 0.05 * k); p.hd = -0.07 - 0.03 * k; p.tilt = -0.04; p.hx = 0.025; p.brow = 0.012; p.hy -= 0.012 * k; return p; },
  comemora: (c) => { const p = vivo(c), a = Math.sin(c.t * 2 * Math.PI * 1.25 + c.s), b = pos(a); p.aR = ALCA; p.aL = [2.35 + 0.2 * a, 0.35 + 0.35 * pos(-a), 0]; p.y = 0.018 * b; p.hx = 0.028 * a; p.tilt = -0.045 * a; p.hd = 0.07 * a; p.lL = [0.07, 0, 0, 0.12 * b]; p.lR = [0.07, 0, 0, 0.12 * pos(-a)]; return p; },
  carimba: (c) => { const p = vivo(c), k = deg(c.lf / 30, [[0, 0], [0.3, 1], [0.62, 2]]); p.aR = ALCA;   // toma impulso, desce o carimbo, comemora
    if (k === 0) { p.aL = [2.75, 0.3, 0]; p.tsy = 1.05; p.y = 0.015; p.hd = 0.08; } else if (k === 1) { p.aL = [1.05, 0.12, 0]; p.sq = 0.95; p.hy = -0.03; p.tilt = 0.1; p.hx = -0.035; p.lL = [0.12, 0, 0, 0.1]; p.lR = [0.12, 0, 0, 0.1]; } else return ACTS.comemora(c); return p; },
  palmas: (c) => { const p = vivo(c), u = (c.t * 3.1 + c.s) % 1, o = u < 0.5 ? 0.1 : -0.015, a = Math.sin(c.t * 3.1 * Math.PI); p.aL = mira(o, 0.33); p.aR = mira(o, 0.33); p.hL = p.hR = 'open'; p.hx = 0.02 * a; p.hd = 0.05 * a; p.tilt = -0.03 * a; return p; },
  // ---------- DEVORADOR: força sem esforço e gente com medo ----------
  sobe: (c) => { const p = vivo(c), a = Math.sin(c.t * TAU * 1.15), b = pos(a), d = pos(-a);   // escada: mão e perna opostas, o corpo balança de um lado para o outro
    p.aL = [2.35 + 0.45 * b, 0.35 - 0.25 * b, 0]; p.aR = [2.35 + 0.45 * d, 0.35 - 0.25 * d, 0]; p.hL = p.hR = 'fist'; p.lR = [0.09, 0, 0, 0.55 * b]; p.lL = [0.09, 0, 0, 0.55 * d]; p.hx = 0.03 * a; p.tilt = -0.05 * a; p.hd = 0.05 * a; p.y = 0.02 * Math.abs(a); p.blink = false; return p; },
  pisa: (c) => { const p = vivo(c); p.lR = [0.05, 0, 0, c.lf < 7 ? 0.5 : 0]; return p; },
  encara: (c) => { const p = vivo(c);   // queixo para cima, mão no quadril, nem pisca
    p.aL = HIP_HAND; p.aR = [0.14, 0.12, 0]; p.hd = 0.09; p.hy = 0.01; p.tsy *= 1.02; p.blink = false; return p; },
  braco: (c) => { const p = ACTS.cross({...c, lf: 99}), v = vivo(c), u = c.t / 2.6 + c.s; p.hx = v.hx; p.tilt = v.tilt + 0.02; p.lL = v.lL; p.lR = v.lR; p.hd = 0.05 + 0.05 * vn(c.t * 0.5, c.s) + (u % 1 > 0.8 ? 0.06 : 0); p.tsy = v.tsy; p.sh = v.sh; p.blink = v.blink; return p; },
  empurra: (c) => { const p = vivo(c), k = deg(c.lf / 30, [[0, 0], [0.26, 1], [1.3, 2]]);   // recolhe o braço, encosta a palma, acompanha com o peso e solta
    if (k === 0) { p.aR = [1.15, 1.55, 0]; p.hx = -0.045; p.tilt = -0.06; p.hd = -0.03; p.lR = [0.10, 0, 0, 0.06]; } else if (k === 1) { p.aR = [1.72, 0.03, 0]; p.hx = 0.06; p.tilt = 0.13; p.hd = 0.05; p.lR = [0.17, 0, 0, 0]; p.lL = [0.12, 0, 0, 0.1]; p.sh = 0.012; } else { p.aR = [0.3, 0.45, 0]; p.hd = 0.07; } p.hR = 'open'; p.aL = HIP_HAND; return p; },
  soco: (c) => { const p = vivo(c), k = deg(c.lf / 30, [[0, 0], [0.5, 1]]);   // arma o soco lá atrás; estica para cima
    if (k === 0) { p.aR = [0.75, 2.1, 0]; p.hx = -0.05; p.tilt = -0.10; p.sq = 0.95; p.hy = -0.012; p.lL = [0.14, 0, 0, 0.14]; p.lR = [0.14, 0, 0, 0.14]; } else { p.aR = [2.95, 0.03, 0]; p.hx = 0.03; p.tilt = 0.09; p.tsy = 1.05; } p.hR = 'fist'; p.aL = [0.55, 0.9, 0]; return p; },
  voa: (c) => { const p = vivo(c), v = vn(c.t * 2, c.s); p.aR = [2.98, 0.02, 0]; p.hR = 'fist'; p.aL = [0.35 + 0.08 * v, 0.25, 0]; p.tsy = 1.05; p.lL = [0.10 + 0.05 * v, 0, 0, 0.35]; p.lR = [0.05, 0, 0, 0.05]; p.tilt = 0.05; p.hd = 0.05; return p; },
  agarra: (c) => { const p = vivo(c), w = Math.sin(c.t * 5.2), e = Math.min(1, c.lf / 9);   // as duas mãos no rabo, peso para trás
    p.aR = [1.62 * e + 0.03 * w, 0.18, 0]; p.aL = [-0.55, 1.15, 0]; p.hL = p.hR = 'fist'; p.hx = -0.055; p.tilt = -0.11 + 0.015 * w; p.lR = [0.20, 0, 0, 0]; p.lL = [0.12, 0, 0, 0.05]; p.sh = 0.012; p.hd = 0.02; return p; },
  joga: (c) => { const p = vivo(c), a = c.t * TAU * 1.25, s = Math.sin(a); p.aR = [2.5 + 0.35 * s, 0.1, 0]; p.aL = [1.9 - 0.35 * s, 0.5, 0]; p.hL = p.hR = 'fist'; p.hx = 0.06 * s; p.tilt = 0.10 * s; p.hd = -0.06 * s; p.lL = [0.16, 0, 0, 0.2 * pos(s)]; p.lR = [0.16, 0, 0, 0.2 * pos(-s)]; return p; },
  estala: (c) => { const p = vivo(c), k = deg(c.lf / 30, [[0, 0], [0.30, 1]]);   // levanta a mão devagar, estala, o pulso solta
    p.aR = [1.02, 1.62, k ? 0.35 : 0]; p.hR = k ? 'open' : 'thumb'; p.aL = HIP_HAND; p.hd = 0.05 - (k ? 0.03 : 0); p.tilt = 0.02; return p; },
  pasma: (c) => { const p = vivo(c), tr = 0.010 * Math.sin(c.t * 39);   // encolhe, mãos na boca, joelho treme
    p.aL = mira(0.03, 0.47); p.aR = mira(0.03, 0.45); p.hL = p.hR = 'open'; p.sh = 0.03; p.sq = 0.97; p.hd = 0.07 + tr; p.tilt = 0.05 + tr * 0.6; p.hx = tr; p.lL = [0.04, 0, 0, 0.07 * pos(Math.sin(c.t * 23))]; p.brow = 0.018; return p; },
  torce: (c) => { const p = vivo(c), a = Math.sin(c.t * TAU * 1.5 + c.s), b = pos(a); p.aL = [2.5 + 0.22 * a, 0.3 + 0.2 * b, 0]; p.aR = [2.5 - 0.22 * a, 0.3 + 0.2 * pos(-a), 0]; p.hL = p.hR = 'open'; p.y = 0.03 * b; p.hx = 0.025 * a; p.tilt = -0.05 * a; p.hd = 0.07 * a; p.tsy = 1.03; p.lL = [0.08, 0, 0, 0.1 * b]; p.lR = [0.08, 0, 0, 0.1 * pos(-a)]; return p; },
  // ---------- LEI 49: celular, áudio, letra miúda, presente, bolso vazio ----------
  fone: (c) => { const p = vivo(c), g = deg((c.t * 0.9 + c.s) % 2.4, [[0, 0], [0.5, 1], [1.1, 2], [1.7, 0]]);   // viva-voz ao lado do queixo; a outra mão mente junto
    p.aR = mira(0.33, 0.29); p.hR = 'fist'; p.aL = mira([0.26, 0.34, 0.30][g], [0.13, 0.26, 0.2][g]); p.hL = 'open'; p.aL[2] = 0.2; p.own = 1; p.look = g === 2 ? -0.5 : 0.55; p.turn = 0.16; p.hd = [-0.05, 0.04, -0.02][g]; p.tilt -= 0.02; p.brow = 0.01; return p; },
  audio: (c) => { const p = vivo(c), g = deg((c.t * 0.8 + c.s) % 2.6, [[0, 0], [0.6, 1], [1.3, 2], [2.0, 0]]);   // fala bem pertinho do celular, com carinho
    p.aR = mira(0.30, 0.24); p.hR = 'fist'; p.aL = g === 1 ? mira(-0.02, 0.24) : mira([0.24, 0, 0.32][g], [0.12, 0, 0.24][g]); p.hL = 'open'; p.own = 1; p.look = 0.5; p.lookY = -0.012; p.turn = 0.2; p.hd = -0.08 + 0.03 * g; p.hy -= 0.008; p.hx = 0.015; return p; },
  confere: (c) => { const p = vivo(c), q = vn(c.t * 1.3, c.s);   // papel na esquerda, lupa na direita percorrendo a linha
    p.aL = mira(0.25, 0.15); p.hL = 'fist'; p.aR = mira(0.13 + 0.02 * q, 0.02); p.hR = 'fist'; p.own = 1; p.look = 0.1 + 0.25 * q; p.lookY = -0.028; p.hd = 0.03 * q; p.hy = -0.016; p.hx = 0.01; p.brow = -0.006; return p; },
  abraca: (c) => { const p = vivo(c), n = deg(c.lf / 30, [[0, 0], [0.35, 1], [0.7, 0]]); p.aL = mira(0.17, 0.10 + 0.03 * n); p.aR = mira(0.17, 0.10 + 0.03 * n); p.hL = p.hR = 'fist'; p.tsy = 1.02 + 0.015 * n; p.hd = 0.05 - 0.07 * n; p.brow = 0.01; return p; },
  colhe: (c) => { const p = vivo(c), a = Math.sin(c.t * TAU * 0.85 + c.s), b = pos(a), d = pos(-a);   // apara as notas que caem, um braço de cada vez, e ri com o corpo todo
    p.aL = [1.75 + 0.45 * b, 0.55 - 0.2 * b, 0.2]; p.aR = [1.75 + 0.45 * d, 0.55 - 0.2 * d, 0.2]; p.hL = p.hR = 'open'; p.hx = 0.025 * a; p.tilt = -0.045 * a; p.hd = 0.08 * a; p.y = 0.018 * Math.abs(a); p.tsy = 1.02; p.lL = [0.08, 0, 0, 0.1 * d]; p.lR = [0.08, 0, 0, 0.1 * b]; return p; },
  bolso: (c) => { const p = vivo(c), k = deg(c.lf / 30, [[0, 0], [0.45 + 0.1 * (c.s % 3), 1], [1.1 + 0.1 * (c.s % 3), 2]]);   // vira os bolsos do avesso, olha, encolhe os ombros
    p.aL = k === 2 ? [0.5, 0.75, 0.3] : mira(0.19 + 0.05 * k, 0.0); p.aR = k === 2 ? [0.5, 0.75, 0.3] : mira(0.19 + 0.05 * k, 0.0); p.hL = p.hR = k ? 'open' : 'fist'; p.own = 1; p.look = k === 1 ? 0.5 : 0; p.lookY = k === 2 ? 0 : -0.026; p.turn = k === 1 ? 0.22 : 0; p.hd = k === 2 ? 0.1 : -0.05; p.hy = k === 2 ? -0.01 : -0.015; p.sh = k === 2 ? 0.022 : -0.01; return p; },
  faliu: (c) => { const p = vivo(c), u = c.lf / 30, sob = Math.pow(pos(Math.sin(c.t * TAU * 1.5)), 2);   // as pernas bambeiam, os ombros despencam, soluça
    p.aL = [0.03, 0.05, 0]; p.aR = u > 0.9 ? mira(0.05, 0.3) : [0.03, 0.05, 0]; p.hR = 'open'; p.tsy = 0.95 + 0.02 * sob; p.sh = -0.02 + 0.022 * sob; p.hy = -0.028 + 0.006 * sob; p.hd = 0.08 + 0.02 * sob; p.sq = u < 0.2 ? 0.93 : 1; p.lookY = -0.02; p.lL = [0.03, 0, 0, 0.1]; p.lR = [0.05, 0, 0, 0.05]; p.hx = -0.01; return p; },
  monumento: () => { const p = base(); p.aL = HIP_HAND; p.aR = mira(0.3, 0.32); p.hR = 'fist'; p.tsy = 1.04; p.hd = 0.05; p.lL = [0.1, 0, 0, 0]; p.lR = [0.1, 0, 0, 0]; p.turn = 0.12; p.look = 0.2; return p; },
};
/** HUMANO: corpo vivo parado em pé: peso numa perna (quadril sai, ombro compensa), respiração do peito, olhar que passeia */
const h2 = (n: number) => { const x = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };
function vivo(c: Ctx): Pose {
  const p = base(), t = c.t, s = c.s, w = peso(t, s), br = Math.sin((TAU * t) / 3.7 + s), br2 = Math.sin((TAU * t) / 3.7 + s - 0.6);
  p.tsy = 1 + 0.012 * br; p.sh = 0.006 * br2; p.hy = 0.004 * br2;
  p.hx = 0.026 * w; p.tilt = 0.034 * w + 0.008 * vn(t * 0.6, s); p.x = -0.01 * w; p.hd = -0.035 * w + 0.035 * vn(t * 0.55, s + 5);
  p.lL = [0.035, 0, 0, w > 0 ? 0.09 : 0]; p.lR = [0.035, 0, 0, w > 0 ? 0 : 0.09];
  p.aL = [0.1 + 0.02 * br2 - 0.03 * w, 0.15 + 0.05 * vn(t * 0.7, s + 1), 0]; p.aR = [0.1 + 0.02 * br2 + 0.03 * w, 0.15 + 0.05 * vn(t * 0.7, s + 2), 0];
  const g = Math.floor(t / 1.9 + s); p.look = h2(g + s) > 0.6 ? (h2(g * 3 + s) - 0.5) * 1.2 : 0; p.blink = blinkAt(c.f, s);
  return p;
}
function blendArm(a: Arm, b: Arm, k: number): Arm { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }


/** both hands on the cart handle bar (world), solved per view by 2-bone IK; weight c.hold.k blends from the action's own arms */
function applyGrip(p: Pose, c: PersonP, view: View, dir: number, cam: THREE.Vector3, S: number) {
  const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]), h = c.hold!, sc = (h.sc ?? 1) * CART_K, k = h.k ?? 1; if (k <= 0) return;
  const side = view === 'side', sq = Math.sqrt(p.sq), sx = dir * S / sq, sy = S * p.sq;
  const drop = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH;
  const hipY = Math.max(drop(p.lL), drop(p.lR)) + p.y, tr = -p.lean + p.tilt;
  const right = [Math.cos(yaw), -Math.sin(yaw)], r = h.ry;
  const hx = h.p[0] - 0.3 * sc * Math.cos(r), hz = h.p[2] + 0.3 * sc * Math.sin(r), bz = [Math.sin(r), Math.cos(r)];
  const local = (t: number): [number, number] => {
    let wx = hx + bz[0] * t * sc, wz = hz + bz[1] * t * sc, wy = 1.0 * sc;
    // billboard parallax: slide the handle point along the camera ray onto the character's (vertical) plane -> hand and bar coincide on screen
    const nx = Math.sin(yaw), nz = Math.cos(yaw), den = (wx - cam.x) * nx + (wz - cam.z) * nz;
    if (Math.abs(den) > 1e-4) { const k2 = Math.min(3, Math.max(0.3, ((c.p[0] - cam.x) * nx + (c.p[2] - cam.z) * nz) / den)); wx = cam.x + (wx - cam.x) * k2; wz = cam.z + (wz - cam.z) * k2; wy = cam.y + (wy - cam.y) * k2; }
    wx -= c.p[0]; wz -= c.p[2];
    const x = (wx * right[0] + wz * right[1]) / sx - p.x, y = (wy + 0.03) / sy - hipY;
    return [x * Math.cos(-tr) - y * Math.sin(-tr), x * Math.sin(-tr) + y * Math.cos(-tr)];
  };
  let a = local(-0.12), b = local(0.12);
  if (a[0] > b[0]) [a, b] = [b, a];                       // a = left-most (screen), b = right-most
  if (side) { a = b = local(0); }
  const solve = (t: [number, number], s: number, shx: number, st: number): Arm => {
    const [u, e] = ik(s * t[0], t[1], s * shx, SK.SY * p.tsy + p.sh, SK.UA * st, SK.FA * st, side ? -1 : 1); return [u, e, 0];
  };
  const hL = solve(a, side ? 1 : -1, side ? -0.025 : -SK.SX, p.stL), hR = solve(b, 1, side ? 0.02 : SK.SX, p.stR);
  p.aL = blendArm(p.aL, hL, k); p.aR = blendArm(p.aR, hR, k); p.hL = p.hR = 'fist';
}

/** ENGINE v1.1 CARRY: a carried basket never goes into the floor. If the hanging hand would put the basket bottom (hand - 0.34,
 *  same point as camera.charPts basket) below 2 cm, the carrying arm bends (2-bone IK) to lift the hand just enough. */
function applyCarry(p: Pose, c: PersonP, view: View, S: number) {
  const side = view === 'side', sy = S * p.sq, tr = -p.lean + p.tilt;
  const drop = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH;
  const hipY = Math.max(drop(p.lL), drop(p.lR)) + p.y;
  const rot = (x: number, y: number, a: number): [number, number] => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  const shx = side ? 0.02 : SK.SX, shY = SK.SY * p.tsy + p.sh, a = p.aR, st = p.stR;
  // FK of the right hand (hip-relative, same as camera.charPts)
  const sh = rot(shx, shY, tr); let ang = tr + a[0];
  const el = rot(0, -SK.UA * st, ang); ang += a[1];
  const wr = rot(0, -SK.FA * st, ang); ang += a[2];
  const hd = rot(0, -0.035, ang);
  const hx = sh[0] + el[0] + wr[0] + hd[0], hy = hipY + sh[1] + el[1] + wr[1] + hd[1];
  const need = 0.34 + (0.02 - c.p[1]) / sy;
  if (hy >= need) return;
  // target wrist point in the torso frame, relative to the hips
  const ty = need + 0.035 - hipY, t = rot(hx, ty, -tr);
  const [u, e] = ik(t[0], t[1], shx, shY, SK.UA * st, SK.FA * st, side ? -1 : 1);
  p.aR = [u, e, 0];
}

function viseme(f: number, s: number): Vis {
  const k = Math.floor((f + s * 5) / 3), h = hash(k * 7.13 + s);
  if (Math.floor((f + s * 11) / 3) % 6 === 5) return 'M';
  return h < 0.12 ? 'M' : h < 0.55 ? 'A' : h < 0.8 ? 'E' : 'O';
}
let ELENCO: ((f: number) => PersonP[]) | null = null;
/** HUMANO: o vídeo entrega a encenação para o rig poder olhar os quadros vizinhos */
export const setElenco = (fn: (f: number) => PersonP[]) => { ELENCO = fn; };
const histC = new Map<string, PersonP[]>(), poseC = new Map<string, Pose>();
const elenco = (f: number) => { const k = f.toFixed(3); let v = histC.get(k); if (!v) { if (histC.size > 6000) histC.clear(); v = ELENCO!(f); histC.set(k, v); } return v; };
const memo = (k: string, fn: () => Pose) => { let v = poseC.get(k); if (!v) { if (poseC.size > 40000) poseC.clear(); v = fn(); poseC.set(k, v); } return v; };
const frente = (c: PersonP) => new THREE.Vector3(c.p[0], 1.5, c.p[2] + 5);
/** pose final: molas sobre os alvos dos quadros vizinhos (viva) ou congelada (pedra) */
export function computePose(c: PersonP, f: number, view: View, dir: number, cam?: THREE.Vector3, dist?: number): Pose {
  if (!HUM || !ELENCO) return poseAlvo(c, f, view, dir, cam, dist);
  if (c.stone) return memo(`st|${c.who}|${c.fz ?? 'x'}|${view}|${dir}`, () => { const q = c.fz !== undefined ? elenco(c.fz).find((o) => o.who === c.who && !o.stone) : undefined;
    const p = {...(q ? computePose(q, c.fz!, view, dir) : poseAlvo({...c, seed: c.seed ?? 7, lf: c.lf ?? 999}, 1000, view, dir, frente(c)))}; p.blink = false; p.vis = 'M'; if (c.expr) p.expr = DOPA ? UP[c.expr] ?? c.expr : c.expr; return p; });
  return memo(`${c.who}|${f.toFixed(3)}|${view}|${dir}`, () => { const nome = shotAt(f).name, L: Pose[] = []; let ult: Pose | null = null, ini: Pose | null = null;
    const agora = poseAlvo(c, f, view, dir, frente(c), dist);
    for (let j = LEAD; j >= 1; j--) { const g = f + j, o = shotAt(g).name === nome ? elenco(g).find((e) => e.who === c.who && !e.stone) : undefined; L.push(o ? poseAlvo(o, g, view, dir, frente(o)) : (null as any)); }
    ini = agora; for (let i = L.length - 1; i >= 0; i--) { if (!L[i]) L[i] = ini!; else ini = L[i]; }
    L.push(agora); ult = agora;
    for (let j = 1; j < HIST + LEAD; j++) { const g = f - j; if (g < 0 || shotAt(g).name !== nome) break; const o = elenco(g).find((e) => e.who === c.who); if (!o) break;
      ult = o.stone ? computePose(o, g, view, dir) : poseAlvo(o, g, view, dir, frente(o)); L.push(ult); if (o.stone) break; }
    return molas(L, agora); });
}
export function poseAlvo(c: PersonP, f: number, view: View, dir: number, cam?: THREE.Vector3, dist?: number): Pose {
  const L = LOOKS[c.who], s = c.seed ?? (c.who.length * 1.37 + c.p[0] * 3.1 + c.p[2] * 1.7);
  const ctx: Ctx = {f, t: f / 30, lf: c.lf ?? f, s, view, pace: c.pace ?? 1.45, dir, pointUp: !!c.pointUp, scale: L.scale ?? 1, dist};
  let p = ACTS[c.act ?? 'idle'](ctx); p.expr = c.expr ?? 'neutral';
  if (!HUM && c.from && (c.k ?? 1) < 1) {
    const q = ACTS[c.from.act]({...ctx, lf: 999}); q.expr = c.from.expr ?? p.expr;
    p = blend(q, p, ANIM2 ? backOut(c.k ?? 1) : sm(c.k ?? 1));
  }
  if (ANIM2 && !HUM) {
    // breathing + weight shift (nobody frozen), different phase per character
    const br = Math.sin(ctx.t * 2.2 + s), ws = Math.sin(ctx.t * 0.85 + s * 1.7);
    p.sq *= 1 + 0.014 * br; p.hy += 0.004 * br; p.x += 0.007 * ws; p.tilt += 0.014 * ws; p.hd += 0.018 * Math.sin(ctx.t * 0.6 + s * 2.3);
    // anticipation (crouch) -> overshoot (stretch) -> settle on every change of action or face
    if (c.from && (c.from.act !== c.act || c.from.expr !== c.expr)) {
      const u = (c.lf ?? 99) / 16;
      if (u < 1) {
        const ant = Math.sin(Math.PI * cl(u / 0.28)) * (u < 0.28 ? 1 : 0), ov = u >= 0.28 ? Math.sin(Math.PI * cl((u - 0.28) / 0.45)) * Math.exp(-2.2 * (u - 0.28)) : 0;
        const big = c.from.act !== c.act ? 1 : 0.6;
        p.sq *= 1 - 0.075 * ant * big + 0.06 * ov * big; p.y += (-0.025 * ant + 0.03 * ov) * big; p.hy += (-0.02 * ant + 0.03 * ov) * big;
        p.hd += (0.06 * ant - 0.05 * ov) * big; p.brow += 0.016 * ov; p.lean += 0.04 * ant * big;
        if (u > 0.05 && u < 0.2) p.blink = true;
      }
    }
  }
  if (HUM) {
    p.expr = DOPA ? UP[p.expr] ?? p.expr : p.expr; const t = ctx.t;
    if (p.expr === 'laugh') { const u = (t + s * 0.37) % 1.9, a = u < 1.35 ? Math.exp(-u * 0.9) : 0, h = Math.sin(u * TAU * 4.3);   // "ha ha ha", fôlego, de novo
      p.vis = a ? (h > -0.2 ? 'A' : 'E') : 'M'; p.sh += 0.022 * a * pos(h); p.hy += 0.02 * a * pos(h); p.hd += a ? 0.06 : -0.03; p.tsy *= a ? 1 : 1.03; p.lean += a ? -0.02 : 0.02; }
    else if (p.expr === 'cry') { const u = (t + s) % 1.6, a = u < 0.7 ? 1 : 0; p.sh += 0.014 * a * pos(Math.sin(u * TAU * 3.4)); p.hy -= 0.014; p.vis = a ? 'O' : 'M'; }
    else if (p.expr === 'shock') p.brow += 0.02; else if (p.expr === 'worried') p.sweat = 1;
  }
  if (DOPA && !HUM) {
    p.expr = UP[p.expr] ?? p.expr;
    const pk = c.from && c.from.expr !== c.expr ? Math.sin(Math.PI * cl(c.k ?? 1)) : 0;   // expression change = head pop
    p.hy += 0.035 * pk; p.brow += 0.012 * pk;
    if (p.expr === 'laugh') { const w = f * 0.95 + s; p.vis = Math.sin(w) > 0 ? 'A' : 'E'; p.hd += 0.09 * Math.sin(w * 0.5); p.hy += 0.018 * Math.abs(Math.sin(w)); p.y += 0.012 * Math.abs(Math.sin(w)); p.lean += 0.05 * Math.sin(w * 0.5); p.brow += 0.01; }
    else if (p.expr === 'cry') { p.hd += 0.05 * Math.sin(f * 0.6 + s); p.vis = Math.sin(f * 0.8 + s) > 0.3 ? 'O' : 'M'; }
    else if (p.expr === 'shock') { p.brow += 0.02 + 0.006 * Math.sin(f * 1.3); p.hy += 0.02; }
    else if (p.expr === 'rage') { p.hd += 0.025 * Math.sin(f * 2.7 + s); p.brow -= 0.008; }
    else if (p.expr === 'grin' || p.expr === 'smug' || p.expr === 'wink') { p.hd += 0.04 * Math.sin(f * 0.25 + s); p.brow += 0.006 * (1 + Math.sin(f * 0.4 + s)); }
    else if (p.expr === 'sad' || p.expr === 'worried') { p.hd += 0.03 * Math.sin(f * 0.3 + s); p.hy -= 0.01; p.sweat = p.expr === 'worried' ? 1 : p.sweat; }
  }
  if (c.talk) { p.vis = viseme(f, s); p.hd += 0.03 * Math.sin(f * 0.37 + s); p.hy += 0.005 * Math.abs(Math.sin(f * 0.5 + s)); p.brow += 0.012 * Math.pow(pos(Math.sin(f * 0.21 + s)), 3); }
  if (c.hold && cam) applyGrip(p, c, view, dir, cam, L.scale ?? 1);
  if (c.basket && !c.hold) applyCarry(p, c, view, L.scale ?? 1);
  if (c.sit) { if (view === 'side') { p.lL = [-1.45, 1.4, 0, 0]; p.lR = [-1.4, 1.35, 0, 0]; } else { p.lL = [0.16, 0, 0, 0.82]; p.lR = [0.16, 0, 0, 0.82]; }
    // FACES: hips stay on the chair seat (0.5 m) with the short legs dangling, independent of leg length
    const dr = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH; p.y += SEAT_HIP - Math.max(dr(p.lL), dr(p.lR)); }
  // FACES: gaze -> pupils + 3/4 turn + head roll (RC: 7/10 faces look off-lens toward the partner/object, heads tilt 5-15 deg)
  if (view !== 'side') {
    let g: number | null = null;
    if (c.gaze === 'cam') g = 0;
    else if (c.gaze && cam) { const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]), dx = (c.gaze[0] - c.p[0]) * Math.cos(yaw) - (c.gaze[2] - c.p[2]) * Math.sin(yaw);
      g = cl(dx / 0.9, -1, 1) * dir * (view === 'back' ? -1 : 1); }
    const a = !HUM && c.from && (c.k ?? 1) < 1 ? sm(c.k ?? 1) : 1;
    if (HUM && p.own > 0.5) { /* a ação já escolheu para onde olhar */ }
    else if (g !== null) { p.look = lerp(p.look, g, a); p.turn = lerp(p.turn, 0.55 * g, a); p.hd += -0.13 * g + (c.gaze === 'cam' ? 0.05 * (hash(s) - 0.5) : 0); }
    else { const d0 = hash(s * 1.9) > 0.5 ? 1 : -1; p.turn += 0.22 * d0; p.look += 0.35 * d0; p.hd += -0.05 * d0; }   // never dead-front symmetric
  }
  if (c.look !== undefined) p.look = c.look;
  if (c.turn !== undefined) p.turn = c.turn;
  if (c.sweat) p.sweat = 1;
  return p;
}

const SEAT_HIP = 0.5;   // chair seat (street.tsx: top at 0.47) + cushion of the body sack

// ---------- rendering ----------
const NOINK = 3;
const unit = new THREE.PlaneGeometry(1, 1);
const blobGeo = new THREE.CircleGeometry(1, 28);
const blobMat = new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.26, depthWrite: false});
const mats = new Map<string, THREE.MeshBasicMaterial>();
const TINT = new THREE.Color('#ffffff');
const FAR = 0.74;
/** FACES: heads + face layers take only FACE_LIT of the scene tint (RC faces stay white in every light) */
const FACE_LIT = 0.2, WHITE = new THREE.Color('#ffffff');
const isFace = (k: string) => /^(head|eyes|brows|mouth|acc)/.test(k);
const tintOf = (m: THREE.MeshBasicMaterial, k: string) => { const far = k.endsWith('#far'); if (isFace(k)) m.color.copy(WHITE).lerp(TINT, FACE_LIT).multiplyScalar(far ? 0.93 : 1); else m.color.copy(TINT).multiplyScalar(far ? FAR : 1); };
/** global light tint of all characters (mood: warm store -> blue night) */
export function setCharTint(c: THREE.Color) { TINT.copy(c); mats.forEach((m, k) => tintOf(m, k)); }
/** FACE-AGENT: head + hat cards get the per-frame face light (faceLight.ts): head-centred texture frame, head radii, hat brim */
const BRIM: Record<string, {y: number; R: number}> = {fedora: {y: 0.58, R: 1.42}, boater: {y: 0.58, R: 1.34}, cap: {y: 0.36, R: 1.28}, cloche: {y: 0.32, R: 1.15}};
function faceDims(p: PartTex): FaceDims | null {
  const m = /^(head|hat):([a-z0-9]+):(front|side|back)(\|inkM)?$/.exec(p.key); if (!m) return null;   // v17: mirrored rigs (|inkM) get the face light too
  const who = m[2] as Who, L = LOOKS[who], k = L.headK ?? 1, S = SHAPES[who];
  const brim = m[1] === 'head' && L.hat && m[3] !== 'back' ? BRIM[L.hat] : undefined;
  return {w: p.w, h: p.h, ax: p.ax, ay: p.ay, rx: SK.RX * k * S.w, ry: SK.RY * k * S.h, kind: m[1] as 'head' | 'hat', brim};
}
function mat(p: PartTex, far = false) {
  const k = p.key + (far ? '#far' : ''); let m = mats.get(k);
  if (!m) {
    const fd = faceDims(p);   // FACE-AGENT
    m = fd ? faceMaterial(p.tex, fd, !isFace(k)) as unknown as THREE.MeshBasicMaterial
      : /^(body|limb|hand|foot|basket)/.test(k) && !X('nobodylight') ? bodyMaterial(p.tex, !isFace(k)) as unknown as THREE.MeshBasicMaterial
      : new THREE.MeshBasicMaterial({map: p.tex, alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide, toneMapped: !isFace(k)});   // FACES: toneMapped off -> no tone-map grey on white faces
    tintOf(m, k); mats.set(k, m);
  }
  return m;
}
/** MECH/LIGHT v2: planar cast shadow. While SHADOW.on, every Part renders with a flat dark material (same alpha as the
 *  card) inside a group that projects it onto the ground along the sun: the 2D character throws its real silhouette. */
const SHADOW = {on: false};
const ShadowCtx = React.createContext(false);
const GlassCtx = React.createContext(0);
const StoneCtx = React.createContext(0);
const stMats = new Map<string, THREE.MeshBasicMaterial>();
const stoneMat = (p: PartTex) => { let m = stMats.get(p.key); if (!m) { m = new THREE.MeshBasicMaterial({map: p.tex, alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide, toneMapped: false});
  m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n float gy = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(vec3(0.16, 0.15, 0.17), vec3(0.80, 0.78, 0.74), smoothstep(0.02, 0.9, gy));' + (/^blush/.test(p.key) ? ' if (diffuseColor.a > 0.3) { diffuseColor.rgb = mix(vec3(0.80, 0.78, 0.74), diffuseColor.rgb, diffuseColor.a); diffuseColor.a = 1.0; }' : '')); };   // opaco: a bochecha translúcida deixava ver o cenário por trás
  m.customProgramCacheKey = () => 'stone' + /^blush/.test(p.key); stMats.set(p.key, m); } return m; };
const glMats = new Map<string, THREE.MeshBasicMaterial>();
const glassMat = (p: PartTex) => { let m = glMats.get(p.key); if (!m) { m = new THREE.MeshBasicMaterial({map: p.tex, color: '#cfeeff', transparent: true, opacity: 0.5, alphaTest: 0.05, depthWrite: false, side: THREE.DoubleSide, toneMapped: false}); glMats.set(p.key, m); } return m; };
const shMats = new Map<string, THREE.MeshBasicMaterial>();
const shadowMat = (p: PartTex) => { let m = shMats.get(p.key); if (!m) { m = new THREE.MeshBasicMaterial({map: p.tex, color: '#000000', alphaTest: 0.5, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp, stencilFail: THREE.KeepStencilOp, stencilZFail: THREE.KeepStencilOp}); shMats.set(p.key, m); } return m; };
export const SHADOW_LOOK = {opacity: XV('shop', 0.6), color: new THREE.Color(X('shred') ? '#ff0000' : '#3a3a66')};
const Part: React.FC<{p: PartTex; x?: number; y?: number; z?: number; sx?: number; sy?: number; far?: boolean}> = ({p, x = 0, y = 0, z = 0, sx = 1, sy = 1, far}) => { const sh = React.useContext(ShadowCtx), gl = React.useContext(GlassCtx), stn = React.useContext(StoneCtx); return (
  <mesh geometry={unit} material={sh ? shadowMat(p) : stn > 0 ? stoneMat(p) : gl > 0 && !/^(eyes|brows|mouth|blush|tears|vein|sweat)/.test(p.key) ? glassMat(p) : mat(p, far)} position={[(p.w / 2 - p.ax) * sx + x, (p.ay - p.h / 2) * sy + y, z]} scale={[p.w * sx, p.h * sy, 1]} layers={NOINK} />); };
const IF: React.FC<{t: InkFill; sy?: number; far?: boolean; z?: number}> = ({t, sy = 1, far, z = 0}) => <><Part p={t.ink} sy={sy} far={far} z={z} /><Part p={t.fill} sy={sy} far={far} z={z + 0.0015} /></>;

const ZT: Record<View, {lL: number; lR: number; body: number; aL: number; aR: number; head: number}> = {
  front: {lL: 0, lR: 0.0004, body: 0.012, aL: 0.02, aR: 0.026, head: 0.036},
  side: {lL: -0.009, lR: 0.004, body: 0.012, aL: -0.004, aR: 0.026, head: 0.036},
  back: {lL: 0, lR: 0.0004, body: 0.012, aL: 0.003, aR: 0.006, head: 0.036},
};

export const Character: React.FC<{c: PersonP; f: number; cam: THREE.Vector3; vel?: THREE.Vector3 | null; dist?: number}> = ({c, f: f0, cam, vel, dist}) => { const f = HUM && c.stone ? c.fz ?? 0 : f0;   // pedra: nem lágrima nem suor andam
  const L = LOOKS[c.who], S = L.scale ?? 1, hk = L.headK ?? 1, big = !!L.bigArms;
  const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]);
  // ---- view from motion relative to the camera: across = side view (facing the way it moves), toward = front, away = back
  let view: View = c.view && c.view !== 'auto' ? c.view : 'front', dir = c.dir ?? 1;
  const sp = vel ? Math.hypot(vel.x, vel.z) : 0;
  if (vel && sp > 0.0015) {
    const vx = (vel.x * Math.cos(yaw) - vel.z * Math.sin(yaw)) / sp, vz = (vel.x * Math.sin(yaw) + vel.z * Math.cos(yaw)) / sp;
    if (!c.view || c.view === 'auto') view = Math.abs(vx) > 0.6 ? 'side' : vz >= 0 ? 'front' : 'back';
    if (c.dir === undefined) dir = vx >= 0 ? 1 : -1;
  }
  if (view !== 'side' && c.dir === undefined) dir = 1;
  const p = computePose(c, f, view, dir, cam, dist);
  const side = view === 'side', back = view === 'back', sg = side ? 1 : -1, Z = ZT[view];
  setInkFlip(dir);   // LINE-AGENT: mirrored rigs (dir < 0) get textures whose heavy ink side stays at the screen lower-right
  // ---- textures (cached)
  const thigh = limbTex('leg', SK.T), shin = limbTex('shin', SK.S),   /* SHAPE: tapered lower segments */ foot = footTex(side ? 'side' : 'front', L.shoe ?? '#2a1d1a', L.outfit === 'dress');
  const ua = limbTex(big ? 'bigU' : 'arm', SK.UA, FACE), fa = limbTex(big ? 'bigF' : 'fore', SK.FA, FACE);
  const ex = EXPR[p.expr], eyeK = p.blink && ex.e !== 'closed' && ex.e !== 'happy' ? (ex.e === 'wink' ? 'wink' : 'blink') : ex.e;
  // ---- ground solve: the lower foot stays on the floor
  const drop = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH;
  const hipY = Math.max(drop(p.lL), drop(p.lR)) + p.y;
  const torsoRot = -p.lean + p.tilt;
  const plant = -Math.asin(cl(p.hx / (SK.T + SK.S), -0.6, 0.6));   // quadril desloca, pé fica
  const leg = (l: Leg, s: number, x: number, z: number, far: boolean) => (
    <group position={[x, 0, z]} rotation={[0, 0, s * l[0] + plant]}>
      <IF t={thigh} sy={1 - l[3]} far={far} />
      <group position={[0, -SK.T * (1 - l[3]), 0]} rotation={[0, 0, s * l[1]]}>
        <IF t={shin} far={far} />
        <group position={[0, -SK.S, 0]} rotation={[0, 0, -s * (l[0] + l[1]) + s * l[2] - plant]}><IF t={foot} far={far} z={0.0002} /></group>
      </group>
    </group>);
  const arm = (a: Arm, s: number, x: number, z: number, far: boolean, st: number, hand: HandK, basket: boolean) => {
    const ht = handTex(hand, big, FACE), comp = -(torsoRot + s * (a[0] + a[1] + a[2]));
    return (
      <group position={[x, SK.SY * p.tsy + p.sh, z]} rotation={[0, 0, s * a[0]]}>
        <IF t={ua} sy={st} far={far} />
        <group position={[0, -SK.UA * st, 0]} rotation={[0, 0, s * a[1]]}>
          <IF t={fa} sy={st} far={far} />
          <group position={[0, -SK.FA * st, 0]} rotation={[0, 0, s * a[2]]}>
            <IF t={ht} far={far} z={0.0004} />
            {basket && <group rotation={[0, 0, comp + p.swing]}><Part p={basketTex()} z={-0.0012} far={far} /></group>}
          </group>
        </group>
      </group>);
  };
  const shx = side ? [-0.025, 0.02] : [-SK.SX, SK.SX], hipx = side ? [-0.012, 0.012] : [-SK.HX, SK.HX];
  const turn = side ? 1.15 : p.turn, rx = SK.RX * hk, ry = SK.RY * hk;
  const hat = hatTex(c.who, view);
  const drip = (f * 0.004) % 0.09;
  const gy = groundAt(c.p[0], c.p[2]), P: [number, number, number] = [c.p[0], c.p[1] + gy, c.p[2]];
  const inner = (sh: boolean) => { SHADOW.on = sh; const r = (
      <group scale={[dir * S / Math.sqrt(p.sq), S * p.sq, S]}>
        <group position={[p.hx, hipY, 0]}>
          {leg(p.lL, sg, hipx[0], Z.lL, side)}
          {leg(p.lR, 1, hipx[1], Z.lR, false)}
          <group position={[p.x, 0, 0]} rotation={[0, 0, torsoRot]}>
            <Part p={bodyTex(c.who, view)} z={Z.body} sy={p.tsy} />
            {arm(p.aL, sg, shx[0], Z.aL, side, p.stL, p.hL, false)}
            {arm(p.aR, 1, shx[1], Z.aR, false, p.stR, p.hR, !!c.basket)}
            <group position={[0, SK.NECK * p.tsy + p.sh * 0.6 + p.hy, Z.head]} rotation={[0, 0, p.hd]}>
              <group position={[0, SK.HC * hk, 0]}>
                <Part p={headTex(c.who, view)} />
                {/* FACES: 3/4 turn - features slide up to ~0.16 m*turn toward the look side and compress; eyes sit low and close under the brows */}
                {!back && <group position={[(side ? 0.12 : 0.16) * turn * hk, p.lookY * hk, 0.002]} scale={[hk * (1 - 0.22 * Math.min(1, Math.abs(turn))), hk, 1]}>
                  <Part p={eyesTex(eyeK, p.look * 2.2)} x={p.look * 0.024} y={-0.004} z={0.001} sx={DOPA ? (ex.e === 'wide' ? 1.4 : 1.2) : 1} sy={DOPA ? (ex.e === 'wide' ? 1.4 : 1.2) : 1} />
                  <Part p={browsTex(ex.b)} x={p.look * 0.014} y={0.066 + p.brow * (DOPA ? 1.8 : 1) + (DOPA && ex.e === 'wide' ? 0.012 : 0)} z={0.0015} sy={DOPA ? 1.15 : 1} />
                  <Part p={mouthTex(ex.m, p.vis)} x={p.look * 0.016 + (side ? 0.012 : 0)} y={-0.112 - (DOPA && (ex.m === 'grin' || ex.m === 'teeth') ? 0.012 : 0)} z={0.001} sx={DOPA ? 1.35 : 1} sy={DOPA ? (ex.m === 'grin' || ex.m === 'teeth' || ex.m === 'o' ? 1.5 : 1.3) : 1} />
                  {DOPA && ['grin', 'laugh', 'smug', 'wink', 'closed'].includes(p.expr) && <Part p={blushTex()} y={-0.07} z={0.0012} />}
                  {DOPA && (p.expr === 'laugh' || p.expr === 'cry') && <Part p={tearsTex((f % 24) / 24)} y={-0.02} z={0.0018} />}
                  {DOPA && p.expr === 'rage' && <Part p={veinTex()} x={0.11} y={0.13} z={0.0018} sx={1 + 0.15 * Math.sin(f * 1.1)} sy={1 + 0.15 * Math.sin(f * 1.1)} />}
                  <Part p={accTex(c.who)} z={0.002} />
                </group>}
                {hat && <Part p={hat} y={p.hat} x={side ? 0.01 : 0} z={0.006} />}
                {p.sweat > 0.5 && !back && <Part p={sweatTex()} x={rx * 0.92} y={ry * 0.45 - drip} z={0.008} />}
              </group>
            </group>
          </group>
        </group>
      </group>); SHADOW.on = false; return r; };
  // sun shadow: planar projection onto the ground (y = gy + 0.004) along the sun; outdoor day only, softer indoors, off at night
  const sun = FACE_U.fSun.value, ly = Math.max(0.32, sun.y), shK = X('noshadow') ? 0 : XV('chsh', 1) * (FACE_U.fLamp.value.w > 0.5 ? 0.45 : 1) * (1 - 0.85 * ((FACE_U as any).mood ?? 0));
  const gp = gy + 0.004, shM = new THREE.Matrix4().set(1, -sun.x / ly, 0, sun.x / ly * gp, 0, 0, 0, gp, 0, -sun.z / ly, 1, sun.z / ly * gp, 0, 0, 0, 1);
  const el = (   // LINE-AGENT: built while setInkFlip(dir) is active, then reset
    <>
    <group position={P} rotation={[0, yaw, 0]}>
      {!(globalThis as any).__NOBLOB && <mesh geometry={blobGeo} material={blobMat} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]} scale={[0.27 * S, 0.15 * S, 1]} />}
      {c.stone ? <StoneCtx.Provider value={c.stone}>{inner(false)}</StoneCtx.Provider> : c.glass ? <GlassCtx.Provider value={c.glass}>{inner(false)}</GlassCtx.Provider> : inner(false)}
    </group>
    {shK > 0 && <group matrixAutoUpdate={false} matrix={shM}><group position={P} rotation={[0, Math.atan2(sun.x, sun.z), 0]}><ShadowCtx.Provider value={true}>{inner(true)}</ShadowCtx.Provider></group></group>}
    </>
  );
  setInkFlip(1);   // LINE-AGENT
  shMats.forEach((m) => { m.opacity = SHADOW_LOOK.opacity * shK; m.color.copy(SHADOW_LOOK.color); });
  return el;
};
