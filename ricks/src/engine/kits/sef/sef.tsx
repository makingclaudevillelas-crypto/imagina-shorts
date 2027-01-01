// SEFOSSÓPOLIS kit: o carimbo da LEI (overlay 2D, igual em todo vídeo), cartões de notificação, vinheta/luz, e props 3D da cidade
// (pombo fiscal, ônibus 047, ponto, painel de senha, cadeira de praia, carrinho de bebê, pedestal de estátua, papéis, bolsa da Cida,
// carimbo 3D, celular, nota de dinheiro, palanque, churrasqueira, lupa, gaiola com pano de prato + papagaio, notas musicais, texto flutuante).
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {NOINK} from '../../look/ink';
import {cv, T, sm, clamp01} from '../props/common';

export const SEF = {teal: '#1FB5A8', orange: '#FF7A3D', yellow: '#FFD23F', red: '#E63946', ink: '#1D2240', cream: '#F4EBD9'};
const FONT = '"Archivo Black", Impact, sans-serif';
const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const back = (x: number) => { x = clamp01(x); const c = 2.2; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

/* ---------------- 2D: o CARIMBO da lei ---------------- */
/** ti = instante do impacto (s). O carimbo cai (0.3 s), bate, a marca "LEI Nº X" cresce 1.3 -> 1, fica 2 s com a lei curta embaixo,
 *  depois voa e vira um selo no canto superior esquerdo até o fim (some no sépia se `hideAfter`). */
export const LeiStamp: React.FC<{t: number; ti: number; num: string; lei: string; width: number; height: number; hideAfter?: number; stay?: number}> = ({t, ti, num, lei, width, height, hideAfter = 1e9, stay = 2.1}) => {
  if (t < ti - 0.32 || t > hideAfter) return null;
  const W = width, H = height, u = W / 1080;
  const cx = W * 0.5, cy = H * 0.235, BIG = 1.22;
  // handle drop + lift
  const drop = t < ti ? ease((t - (ti - 0.32)) / 0.32) : 1, lift = t > ti + 0.06 ? ease((t - ti - 0.06) / 0.3) : 0;
  const hy = cy - (1 - drop) * H * 0.45 - lift * H * 0.55, stretch = t < ti ? 1 + 0.35 * (1 - drop) : 1 + 0.25 * lift, hOp = t < ti + 0.4 ? 1 : 0;
  // mark
  const showMark = t >= ti, g = sm((t - ti) / 0.13), sc0 = 1.3 - 0.3 * back((t - ti) / 0.16);
  const fly = ease((t - ti - stay) / 0.35), sc = (sc0 * BIG * (1 - fly) + 0.3 * fly), mx = cx * (1 - fly) + W * 0.16 * fly, my = cy * (1 - fly) + H * 0.075 * fly, rot = -7;
  const shakeK = t >= ti && t < ti + 0.2 ? (1 - (t - ti) / 0.2) : 0, sx = Math.sin(t * 90) * 14 * u * shakeK, sy = Math.cos(t * 77) * 10 * u * shakeK;
  const leiOp = fly > 0 ? 1 - fly : sm((t - ti - 0.12) / 0.2);
  return <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', transform: `translate(${sx}px, ${sy}px)`}}>
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <defs>
        <filter id="tinta" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.35" result="m" /><feComposite in="SourceGraphic" in2="m" operator="in" /></filter>
      </defs>
      {showMark && <g transform={`translate(${mx},${my}) rotate(${rot}) scale(${sc * g + 0.0001})`} opacity={g}>
        {/* respingos no impacto */}
        {fly <= 0 && t < ti + 0.6 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * 0.8 + 0.3, r = (230 + (i % 3) * 40) * u * ease((t - ti) / 0.18); return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * 0.5} r={(10 + (i % 3) * 6) * u} fill={SEF.red} opacity={0.8 * (1 - (t - ti) / 0.6)} />; })}
        <g>
          <rect x={-360 * u} y={-118 * u} width={720 * u} height={236 * u} rx={26 * u} fill="rgba(255,255,255,.18)" stroke={SEF.red} strokeWidth={16 * u} />
          <rect x={-330 * u} y={-90 * u} width={660 * u} height={180 * u} rx={14 * u} fill="none" stroke={SEF.red} strokeWidth={6 * u} />
          <text x={0} y={40 * u} textAnchor="middle" fontFamily={FONT} fontSize={(num.length > 2 ? 92 : 104) * u} fill={SEF.red} letterSpacing={2 * u}>LEI Nº {num}</text>
          <text x={0} y={-62 * u} textAnchor="middle" fontFamily={FONT} fontSize={30 * u} fill={SEF.red} letterSpacing={10 * u}>SEFOSSÓPOLIS</text>
          <text x={0} y={92 * u} textAnchor="middle" fontFamily={FONT} fontSize={30 * u} fill={SEF.red} letterSpacing={10 * u}>✔ APROVADO</text>
        </g>
      </g>}
      {/* o cabo do carimbo */}
      {hOp > 0 && t < ti + 0.4 && <g transform={`translate(${cx},${hy}) scale(1,${stretch})`}>
        <ellipse cx={0} cy={-300 * u} rx={110 * u} ry={95 * u} fill="#b8743a" stroke={SEF.ink} strokeWidth={10 * u} />
        <rect x={-48 * u} y={-250 * u} width={96 * u} height={150 * u} fill="#c98a4a" stroke={SEF.ink} strokeWidth={10 * u} />
        <rect x={-360 * u} y={-110 * u} width={720 * u} height={90 * u} rx={18 * u} fill="#7a4a2a" stroke={SEF.ink} strokeWidth={10 * u} />
        <rect x={-350 * u} y={-24 * u} width={700 * u} height={40 * u} rx={10 * u} fill={SEF.red} stroke={SEF.ink} strokeWidth={8 * u} />
        <ellipse cx={-30 * u} cy={-325 * u} rx={36 * u} ry={20 * u} fill="rgba(255,255,255,.35)" />
      </g>}
    </svg>
    {showMark && leiOp > 0.01 && <div style={{position: 'absolute', left: 0, right: 0, top: cy + 150 * u, textAlign: 'center', opacity: leiOp, transform: `scale(${0.9 + 0.1 * leiOp}) rotate(-3deg)`,
      fontFamily: FONT, fontSize: 70 * u, color: SEF.cream, WebkitTextStroke: `${10 * u}px ${SEF.ink}`, paintOrder: 'stroke fill', letterSpacing: 2 * u, textShadow: `0 ${8 * u}px 0 ${SEF.ink}`}}>{lei}</div>}
  </div>;
};

/** cartão de notificação estilo celular (Pix etc.) que desce do topo; stack = posição na pilha */
export const Notif: React.FC<{t: number; t0: number; dur?: number; title: string; sub: string; col?: string; icon?: string; width: number; height: number; stack?: number; esc?: number}> = ({t, t0, dur = 1.6, title, sub, col = '#2BB673', icon = 'R$', width, height, stack = 0, esc = 1}) => {
  if (t < t0 || t > t0 + dur + 0.3) return null; const u = width / 1080 * esc, k = t < t0 + dur ? back((t - t0) / 0.25) : 1 - ease((t - t0 - dur) / 0.3);
  const y = height * 0.045 + stack * 170 * u - (1 - k) * 220 * u;
  return <div style={{position: 'absolute', left: 60 * width / 1080, right: 60 * width / 1080, top: y, height: 150 * u, borderRadius: 40 * u, background: 'rgba(250,250,252,.96)', boxShadow: `0 ${10 * u}px ${30 * u}px rgba(0,0,0,.35)`,
    display: 'flex', alignItems: 'center', gap: 28 * u, padding: `0 ${34 * u}px`, opacity: clamp01(k * 1.5), border: `${5 * u}px solid ${SEF.ink}`}}>
    <div style={{width: 92 * u, height: 92 * u, borderRadius: 24 * u, background: typeof icon === 'string' ? col : '#0e1014', color: '#fff', fontFamily: FONT, fontSize: 40 * u, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `${4 * u}px solid ${SEF.ink}`}}>{icon}</div>
    <div style={{fontFamily: FONT, color: SEF.ink}}><div style={{fontSize: 40 * u}}>{title}</div><div style={{fontSize: 44 * u, color: col === SEF.red ? SEF.red : '#1a8a4a'}}>{sub}</div></div>
  </div>;
};

/** luz e cor por cima do 3D: vinheta sempre; light-leak quente que varre na virada; tinta vermelha no impacto do carimbo */
export const Grade: React.FC<{t: number; width: number; height: number; leak?: number[]; dark?: number; redHit?: number[]; tint?: string}> = ({t, width, height, leak = [], dark = 0, redHit = [], tint}) => {
  const lk = leak.map((t0) => (t >= t0 && t < t0 + 0.9 ? Math.sin(Math.PI * (t - t0) / 0.9) : 0)).reduce((a, b) => Math.max(a, b), 0);
  const lx = leak.length ? ((t - (leak.find((t0) => t >= t0 && t < t0 + 0.9) ?? 0)) / 0.9) : 0;
  const rh = redHit.map((t0) => (t >= t0 && t < t0 + 0.25 ? 1 - (t - t0) / 0.25 : 0)).reduce((a, b) => Math.max(a, b), 0);
  return <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    {tint && <div style={{position: 'absolute', inset: 0, background: tint, mixBlendMode: 'soft-light'}} />}
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 75% 62% at 50% 46%, rgba(0,0,0,0) 55%, rgba(16,14,40,${0.42 + 0.4 * dark}) 100%)`}} />
    {dark > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(14,12,34,${0.38 * dark})`}} />}
    {lk > 0 && <div style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', opacity: lk, background: `linear-gradient(115deg, rgba(0,0,0,0) ${lx * 100 - 40}%, rgba(255,170,70,.75) ${lx * 100 - 10}%, rgba(255,230,150,.9) ${lx * 100}%, rgba(255,120,90,.6) ${lx * 100 + 12}%, rgba(0,0,0,0) ${lx * 100 + 40}%)`}} />}
    {rh > 0 && <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 24%, rgba(230,57,70,${0.45 * rh}) 0%, rgba(230,57,70,0) 60%)`}} />}
  </div>;
};

/* ---------------- 3D ---------------- */
const M = (c: string, g = 0) => lookToon({color: c}, g);
const box = (w: number, h: number, d: number, c: string | THREE.Material) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? M(c) : c);
const cyl = (r0: number, r1: number, h: number, c: string, n = 16) => new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n), M(c));
const sph = (r: number, c: string) => new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), M(c));
const shadowy = (g: THREE.Object3D) => { g.traverse((o: any) => { if (o.isMesh) o.castShadow = true; }); return g; };
export function textTex(lines: [string, number, string?][], o: {w?: number; h?: number; bg?: string; border?: string; align?: CanvasTextAlign} = {}) {
  const W = o.w ?? 512, H = o.h ?? 256, [c, g] = cv(W, H); if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, W, H); } else g.clearRect(0, 0, W, H);
  if (o.border) { g.strokeStyle = o.border; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10); }
  g.textAlign = o.align ?? 'center'; let y = 0; const tot = lines.reduce((a, l) => a + l[1] * 1.1, 0); y = (H - tot) / 2;
  for (const [s, px, col] of lines) { y += px; g.font = `900 ${px}px ${FONT}`; g.fillStyle = col ?? SEF.ink; const x = g.textAlign === 'center' ? W / 2 : 24; let sz = px; while (g.measureText(s).width > W - 30 && sz > 10) { sz -= 2; g.font = `900 ${sz}px ${FONT}`; } g.fillText(s, x, y); y += px * 0.1; }
  return T(c);
}
export const plane = (w: number, h: number, map: THREE.Texture, lit = true) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lit ? lookToon({color: '#ffffff', map, side: THREE.DoubleSide} as any) : new THREE.MeshBasicMaterial({map, transparent: true, side: THREE.DoubleSide, toneMapped: false})); if (!lit) m.layers.set(NOINK); return m; };
/** sprite de texto flutuante ("-1 MIN", "+R$ 2") */
export function floatText(s: string, col = SEF.yellow, stroke = SEF.ink) { const [c, g] = cv(512, 192); g.font = `900 120px ${FONT}`; g.textAlign = 'center'; g.lineWidth = 22; g.strokeStyle = stroke; g.lineJoin = 'round'; g.strokeText(s, 256, 140); g.fillStyle = col; g.fillText(s, 256, 140);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: T(c), transparent: true, depthTest: false, toneMapped: false})); sp.layers.set(NOINK); sp.renderOrder = 20; sp.scale.set(1.0, 0.375, 1); return sp; }

/** POMBO FISCAL: pombo cinza-azulado de quepe azul (easter egg em todo vídeo) */
export function pombo() { const g = new THREE.Group(), b = sph(0.13, '#8a94a8'); b.scale.set(1.3, 0.9, 0.9); b.position.y = 0.15; g.add(b);
  const neck = sph(0.07, '#6a8a8a'); neck.position.set(0.12, 0.24, 0); g.add(neck); const h = sph(0.075, '#8a94a8'); h.position.set(0.16, 0.32, 0); g.add(h);
  const bk = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.07, 8), M('#f2a234')); bk.rotation.z = -Math.PI / 2; bk.position.set(0.25, 0.31, 0); g.add(bk);
  for (const s of [-1, 1]) { const e = sph(0.016, '#1a1a1a'); e.position.set(0.21, 0.34, s * 0.045); g.add(e); }
  const cap = cyl(0.07, 0.075, 0.05, '#1F3A8A'); cap.position.set(0.15, 0.39, 0); g.add(cap); const vis = box(0.08, 0.012, 0.09, '#111'); vis.position.set(0.22, 0.37, 0); g.add(vis);
  const tail = box(0.16, 0.02, 0.1, '#6a7488'); tail.position.set(-0.2, 0.14, 0); tail.rotation.z = 0.3; g.add(tail);
  for (const s of [-1, 1]) { const l = cyl(0.008, 0.008, 0.08, '#e86a5a', 6); l.position.set(0.02, 0.04, s * 0.04); g.add(l); }
  return shadowy(g); }

/** ônibus amarelo/verde-água, linha 047 */
export function onibus(dest = '047 PRAIA') { const g = new THREE.Group();
  const [c, x] = cv(1024, 256); x.fillStyle = SEF.yellow; x.fillRect(0, 0, 1024, 256); x.fillStyle = SEF.teal; x.fillRect(0, 170, 1024, 86);
  for (let i = 0; i < 7; i++) { x.fillStyle = '#9fd4ee'; x.fillRect(40 + i * 140, 30, 110, 110); x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(50 + i * 140, 40, 26, 90); x.strokeStyle = SEF.ink; x.lineWidth = 8; x.strokeRect(40 + i * 140, 30, 110, 110); }
  const side = T(c); const body = new THREE.Mesh(new THREE.BoxGeometry(6, 2.5, 2.3), [M(SEF.yellow), M(SEF.yellow), M('#f6f0e0'), M('#444'), lookToon({color: '#fff', map: side} as any), lookToon({color: '#fff', map: side} as any)]);
  body.position.y = 1.55; g.add(body);
  const front = plane(2.2, 1.0, textTex([[dest, 70, SEF.yellow]], {bg: SEF.ink, w: 512, h: 160})); front.position.set(3.02, 2.45, 0); front.rotation.y = Math.PI / 2; g.add(front);
  const ws = box(0.05, 1.1, 2.0, '#9fd4ee'); ws.position.set(3.0, 1.75, 0); g.add(ws);
  for (const xx of [-2, 2]) for (const s of [-1, 1]) { const w = cyl(0.42, 0.42, 0.3, '#222', 20); w.rotation.x = Math.PI / 2; w.position.set(xx, 0.42, s * 1.1); g.add(w); const hb = cyl(0.18, 0.18, 0.32, '#cfcfcf', 12); hb.rotation.x = Math.PI / 2; hb.position.copy(w.position); g.add(hb); }
  for (const s of [-1, 1]) { const l = sph(0.13, '#fff6c0'); l.position.set(3.02, 0.75, s * 0.8); g.add(l); }
  return shadowy(g); }
/** placa de ponto de ônibus */
export function ponto(label = 'PONTO') { const g = new THREE.Group(), p = cyl(0.04, 0.04, 2.6, '#5a6070'); p.position.y = 1.3; g.add(p);
  const s = plane(0.7, 0.5, textTex([['🚌', 90], [label, 60, '#fff']], {bg: SEF.teal, w: 256, h: 192, border: SEF.ink})); s.position.set(0, 2.45, 0.05); g.add(s);
  const s2 = s.clone(); s2.rotation.y = Math.PI; s2.position.z = -0.05; g.add(s2); return shadowy(g); }

/** painel de senha (atualizável) */
export function painel() { const g = new THREE.Group(), b = box(1.5, 0.9, 0.12, SEF.ink); g.add(b); const scr = plane(1.36, 0.76, textTex([['SENHA', 50, '#fff'], ['--', 120, SEF.red]], {bg: '#101020'}), false); scr.position.z = 0.07; g.add(scr);
  const cache = new Map<string, THREE.Texture>(); const set = (n: string) => { let tx = cache.get(n); if (!tx) { tx = textTex([['SENHA', 50, '#ffffff'], [n, 130, '#ff4a4a']], {bg: '#101020'}); cache.set(n, tx); } const m = scr.material as THREE.MeshBasicMaterial; if (m.map !== tx) { m.map = tx; m.needsUpdate = true; } };
  return {g: shadowy(g), set}; }
/** papel genérico (senha, boleto, conta) */
export const papel = (w: number, h: number, lines: [string, number, string?][], bg = '#fbf8ee') => plane(w, h, textTex(lines, {bg, w: 512, h: Math.round(512 * h / w), border: SEF.ink}));

export function cadeiraPraia() { const g = new THREE.Group(), fr = '#c9c9d0'; const [c, x] = cv(256, 256); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#fff' : SEF.orange; x.fillRect(i * 32, 0, 32, 256); }
  const seat = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.9), lookToon({color: '#fff', map: T(c), side: THREE.DoubleSide} as any)); seat.rotation.x = -0.9; seat.position.set(0, 0.55, -0.1); g.add(seat);
  for (const s of [-1, 1]) { const l = cyl(0.015, 0.015, 1.0, fr, 6); l.rotation.x = -0.9; l.position.set(s * 0.28, 0.55, -0.1); g.add(l); const l2 = cyl(0.015, 0.015, 0.7, fr, 6); l2.rotation.x = 0.7; l2.position.set(s * 0.28, 0.3, 0.05); g.add(l2); }
  return shadowy(g); }
export function carrinho() { const g = new THREE.Group(); const bsk = new THREE.Mesh(new THREE.SphereGeometry(0.4, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), lookToon({color: SEF.teal, side: THREE.DoubleSide} as any)); bsk.rotation.x = Math.PI; bsk.position.y = 0.75; bsk.scale.set(1.2, 0.8, 0.9); g.add(bsk);
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 10, 0, Math.PI, 0, Math.PI / 2), lookToon({color: SEF.yellow, side: THREE.DoubleSide} as any)); hood.position.set(-0.3, 0.75, 0); hood.rotation.set(0, Math.PI / 2, -0.9); hood.scale.set(0.85, 0.85, 0.7); g.add(hood);
  for (const xx of [-0.35, 0.35]) for (const s of [-1, 1]) { const w = cyl(0.11, 0.11, 0.04, SEF.ink, 16); w.rotation.x = Math.PI / 2; w.position.set(xx, 0.11, s * 0.3); g.add(w); }
  const h = cyl(0.02, 0.02, 0.7, '#aaa', 6); h.position.set(0.6, 0.95, 0); h.rotation.z = 0.6; g.add(h); return shadowy(g); }
export function placaPreferencial() { const g = new THREE.Group(), p = cyl(0.03, 0.03, 1.9, '#888'); p.position.y = 0.95; g.add(p);
  const s = plane(0.8, 0.55, textTex([['👴 🤰 ♿', 70], ['PREFERENCIAL', 52, '#fff']], {bg: '#2a5fd0', w: 384, h: 256, border: SEF.ink})); s.position.set(0, 1.9, 0.04); g.add(s); return shadowy(g); }

/** pedestal da estátua (a pessoa de pedra fica em cima, y = 1.1) */
export function pedestal(nome = 'PREFEITO AMÂNCIO') { const g = new THREE.Group(), st = '#bdb6aa'; const b = box(1.3, 1.1, 1.0, st); b.position.y = 0.55; g.add(b); const t = box(1.45, 0.12, 1.15, '#a8a196'); t.position.y = 1.12; g.add(t);
  const bt = box(1.5, 0.15, 1.2, '#a8a196'); bt.position.y = 0.07; g.add(bt); const pl = plane(0.9, 0.3, textTex([[nome, 40, '#3a2a10']], {bg: '#d9b45a', w: 512, h: 170, border: '#7a5a20'})); pl.position.set(0, 0.62, 0.51); g.add(pl); return shadowy(g); }

export function bolsa() { const g = new THREE.Group(), b = box(0.36, 0.26, 0.14, '#A3242B'); b.position.y = 0.13; g.add(b); const fl = box(0.37, 0.1, 0.15, '#8a1a22'); fl.position.y = 0.22; g.add(fl);
  const ha = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.015, 6, 16, Math.PI), M('#5a1a1a')); ha.position.y = 0.26; g.add(ha); const cl = sph(0.02, '#e8c060'); cl.position.set(0, 0.18, 0.08); g.add(cl); return shadowy(g); }
/** carimbo 3D (cabo de madeira + base vermelha) */
export function carimbo3D(s = 1) { const g = new THREE.Group(); const k = sph(0.09, '#b8743a'); k.position.y = 0.33; g.add(k); const n = cyl(0.04, 0.05, 0.18, '#c98a4a'); n.position.y = 0.2; g.add(n);
  const b = box(0.36, 0.08, 0.22, '#7a4a2a'); b.position.y = 0.08; g.add(b); const r = box(0.34, 0.03, 0.2, SEF.red); r.position.y = 0.025; g.add(r); g.scale.setScalar(s); return shadowy(g); }

/** celular com tela trocável */
export function celular() { const g = new THREE.Group(), b = box(0.16, 0.3, 0.02, '#1a1a22'); g.add(b); const scr = plane(0.14, 0.27, textTex([['', 10]], {bg: '#2BB673', w: 128, h: 256}), false); scr.position.z = 0.012; g.add(scr);
  const cache = new Map<string, THREE.Texture>(); const set = (key: string, lines: [string, number, string?][], bg: string) => { let tx = cache.get(key); if (!tx) { tx = textTex(lines, {bg, w: 256, h: 480}); cache.set(key, tx); } const m = scr.material as THREE.MeshBasicMaterial; if (m.map !== tx) { m.map = tx; m.needsUpdate = true; } };
  return {g: shadowy(g), set}; }
export function nota(v = 'R$ 2') { const [c, x] = cv(256, 128); x.fillStyle = '#7ec98a'; x.fillRect(0, 0, 256, 128); x.strokeStyle = '#2a6a3a'; x.lineWidth = 8; x.strokeRect(6, 6, 244, 116); x.fillStyle = '#2a6a3a'; x.beginPath(); x.arc(70, 64, 34, 0, 7); x.fill();
  x.font = `900 46px ${FONT}`; x.fillText(v, 116, 80); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.17), new THREE.MeshBasicMaterial({map: T(c), side: THREE.DoubleSide, toneMapped: false})); return m; }

export function palanque(nome = 'AMÂNCIO') { const g = new THREE.Group(); const b = box(1.0, 1.1, 0.6, SEF.ink); b.position.y = 0.55; g.add(b);
  const f = plane(0.9, 0.5, textTex([['VOTE', 50, SEF.yellow], [nome, 70, '#fff']], {bg: SEF.red, w: 384, h: 220})); f.position.set(0, 0.62, 0.31); g.add(f);
  const mic = cyl(0.012, 0.012, 0.35, '#333', 6); mic.position.set(0, 1.25, 0.15); mic.rotation.x = -0.4; g.add(mic); const mh = sph(0.04, '#222'); mh.position.set(0, 1.42, 0.22); g.add(mh); return shadowy(g); }
export function churrasqueira() { const g = new THREE.Group(); const b = box(1.0, 0.7, 0.5, '#b8503a'); b.position.y = 0.35; g.add(b); const top = box(1.02, 0.04, 0.52, '#333'); top.position.y = 0.72; g.add(top);
  for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.22, 4, 8), M('#8a2a1a')); s.rotation.z = Math.PI / 2; s.position.set(-0.3 + (i % 3) * 0.3, 0.77, -0.12 + Math.floor(i / 3) * 0.22); g.add(s); }
  const ch = box(0.2, 0.9, 0.2, '#b8503a'); ch.position.set(-0.4, 1.1, -0.15); g.add(ch); return shadowy(g); }
export function lupa() { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.018, 8, 24), M('#d8b040', 0.6)); g.add(r);
  const gl = new THREE.Mesh(new THREE.CircleGeometry(0.12, 24), new THREE.MeshBasicMaterial({color: '#cfeeff', transparent: true, opacity: 0.35, side: THREE.DoubleSide})); g.add(gl); const h = cyl(0.02, 0.025, 0.22, '#7a4a2a'); h.position.y = -0.22; g.add(h); return g; }
/** gaiola com pano de prato (cover 0..1) e papagaio dentro */
export function gaiola() { const g = new THREE.Group(); const base = cyl(0.3, 0.3, 0.05, '#d8b040'); g.add(base); base.position.y = 0.025;
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, b = cyl(0.008, 0.008, 0.6, '#d8b040', 4); b.position.set(Math.cos(a) * 0.28, 0.33, Math.sin(a) * 0.28); g.add(b); }
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.29, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({color: '#d8b040', wireframe: true})); dome.position.y = 0.62; g.add(dome);
  const par = new THREE.Group(); const pb = sph(0.1, '#2BB673'); pb.scale.set(0.9, 1.3, 0.9); pb.position.y = 0.3; par.add(pb); const ph = sph(0.075, '#E63946'); ph.position.y = 0.45; par.add(ph);
  const bk = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.08, 8), M(SEF.yellow)); bk.rotation.x = Math.PI / 2; bk.position.set(0, 0.43, 0.08); par.add(bk);
  for (const s of [-1, 1]) { const e = sph(0.015, '#111'); e.position.set(s * 0.04, 0.47, 0.06); par.add(e); const w = sph(0.06, '#1f8a5a'); w.scale.set(0.4, 1.2, 0.8); w.position.set(s * 0.09, 0.3, 0); par.add(w); }
  const tl = box(0.06, 0.25, 0.02, '#3a6aD0'); tl.position.set(0, 0.12, -0.08); tl.rotation.x = 0.4; par.add(tl); g.add(par);
  const [c, x] = cv(256, 256); x.fillStyle = '#f6f6f0'; x.fillRect(0, 0, 256, 256); x.fillStyle = 'rgba(214,40,50,.85)'; for (let i = 0; i < 8; i++) { x.fillRect(i * 32, 0, 14, 256); x.fillRect(0, i * 32, 256, 14); }
  const cloth = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.75, 18, 1, true), lookToon({color: '#fff', map: T(c), side: THREE.DoubleSide} as any)); cloth.position.y = 0.4; g.add(cloth);
  const ctop = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), lookToon({color: '#fff', map: T(c)} as any)); ctop.position.y = 0.76; g.add(ctop);
  const setCover = (k: number, t: number) => { cloth.visible = ctop.visible = k > 0.02; cloth.position.y = 0.4 + (1 - k) * 0.9; ctop.position.y = 0.76 + (1 - k) * 0.9; cloth.rotation.z = (1 - k) * 0.8; ctop.rotation.z = (1 - k) * 0.8; cloth.position.x = ctop.position.x = (1 - k) * 0.5;
    par.rotation.y = Math.sin(t * 3) * 0.4; ph.position.y = 0.45 + Math.abs(Math.sin(t * 9)) * 0.03; };
  return {g: shadowy(g), setCover}; }
export function notaMusical(i = 0) { const [c, x] = cv(128, 128); x.fillStyle = [SEF.yellow, SEF.orange, SEF.teal][i % 3]; x.strokeStyle = SEF.ink; x.lineWidth = 8; x.font = `900 110px ${FONT}`; x.textAlign = 'center'; const s = i % 2 ? '♪' : '♫'; x.strokeText(s, 64, 105); x.fillText(s, 64, 105);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: T(c), transparent: true, toneMapped: false})); sp.layers.set(NOINK); sp.scale.setScalar(0.3); return sp; }
/** nuvem de fumaça simples (churrasco) */
export function fumaca() { const [c, x] = cv(128, 128); const gr = x.createRadialGradient(64, 64, 4, 64, 64, 60); gr.addColorStop(0, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: T(c), transparent: true, depthWrite: false})); sp.layers.set(NOINK); return sp; }
export {sm, clamp01, ease, back};

/* ---------------- festa (especial 300) ---------------- */
/** placa de entrada "BEM-VINDO A SEFOSSÓPOLIS — POP. X" (número trocável) */
export function placaPop() { const g = new THREE.Group(); for (const x of [-0.85, 0.85]) { const p = cyl(0.05, 0.05, 2.2, '#5a3a20'); p.position.set(x, 1.1, 0); g.add(p); }
  const brd = box(2.1, 1.15, 0.08, '#1D2240'); brd.position.y = 1.75; g.add(brd);
  const face = plane(2.0, 1.05, textTex([['BEM-VINDO A', 40, '#fff'], ['SEFOSSÓPOLIS', 60, SEF.yellow], ['POP. 1', 90, '#fff']], {bg: SEF.teal, w: 512, h: 270}), false); face.position.set(0, 1.75, 0.045); g.add(face);
  const cache = new Map<string, THREE.Texture>(); const set = (n: string, sub = '') => { const k = n + sub; let tx = cache.get(k); if (!tx) { tx = textTex([['BEM-VINDO A', 40, '#fff'], ['SEFOSSÓPOLIS', 60, SEF.yellow], ['POP. ' + n, 96, '#fff'], ...(sub ? [[sub, 34, SEF.yellow] as [string, number, string]] : [])], {bg: SEF.teal, w: 512, h: 300}); cache.set(k, tx); }
    const m = face.material as THREE.MeshBasicMaterial; if (m.map !== tx) { m.map = tx; m.needsUpdate = true; } };
  return {g: shadowy(g), set}; }
const CONF = ['#E63946', '#FFD23F', '#1FB5A8', '#FF7A3D', '#8E5BA8', '#2BB673', '#ff5fa2', '#3a8af0'];
/** confete 3D caindo (n peças) — chame update(t, k) por quadro */
export function confete(n = 90) { const g = new THREE.Group(); const geo = new THREE.PlaneGeometry(0.07, 0.11); const r = (i: number) => (Math.sin(i * 127.1) * 43758.5453) % 1;
  const ps = Array.from({length: n}, (_, i) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({color: CONF[i % CONF.length], side: THREE.DoubleSide, toneMapped: false})); m.layers.set(NOINK); g.add(m); return {m, x: (Math.abs(r(i)) - 0.5) * 6, z: (Math.abs(r(i + 9)) - 0.5) * 3, sp: 0.5 + Math.abs(r(i + 3)) * 0.7, ph: Math.abs(r(i + 5))}; });
  const update = (t: number, k: number, cx = 0, cz = 6) => { ps.forEach((p, i) => { const y = 4.2 - ((t * p.sp + p.ph * 4) % 4.4); p.m.position.set(cx + p.x + Math.sin(t * 2 + i) * 0.2, y, cz + p.z); p.m.rotation.set(t * 4 + i, t * 3 + i * 0.5, t * 2); p.m.visible = k > 0.5; }); };
  return {g, update}; }
/** balões coloridos com cordinha */
export function baloes(n = 7) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const b = sph(0.22, CONF[i % CONF.length]); b.scale.set(1, 1.2, 1); b.position.set((i - n / 2) * 0.3, 2.3 + (i % 3) * 0.25, (i % 2) * 0.15); g.add(b);
    const s = cyl(0.004, 0.004, 1.2, '#eee', 4); s.position.set(b.position.x, b.position.y - 0.8, b.position.z); g.add(s); } return g; }

/** botão "Inscrever-se" + sino, com mão tocando (2D), aparece em t0 */
export const SubButton: React.FC<{t: number; t0: number; t1: number; width: number; height: number; y?: number}> = ({t, t0, t1, width, height, y = 0.64}) => {
  if (t < t0 || t > t1) return null; const u = width / 1080, k = back((t - t0) / 0.3), out = 1 - ease((t - t1 + 0.3) / 0.3), tap = (t - t0 - 0.9) % 1.4, pressed = tap > 0 && tap < 0.18, done = t > t0 + 1.1;
  const pulse = 1 + 0.05 * Math.sin(t * 9);
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * y, display: 'flex', justifyContent: 'center', opacity: Math.min(1, k) * out, transform: `scale(${k * (pressed ? 0.94 : pulse)})`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 26 * u, background: done ? '#e8e8ec' : '#ffffff', color: '#0f0f0f', borderRadius: 999, padding: `${26 * u}px ${54 * u}px`, fontFamily: FONT, fontSize: 64 * u, border: `${7 * u}px solid ${SEF.ink}`, boxShadow: `0 ${12 * u}px 0 ${SEF.ink}`}}>
      <span>{done ? 'INSCRITO' : 'INSCREVER-SE'}</span><span style={{fontSize: 70 * u, transform: `rotate(${done ? Math.sin(t * 30) * 18 : 0}deg)`}}>🔔</span></div>
    <div style={{position: 'absolute', left: width * 0.58, top: 70 * u + (pressed ? 0 : 30 * u), fontSize: 150 * u, transform: 'rotate(-20deg)'}}>👆</div>
  </div>; };
/** cartão de META com barra de progresso enchendo */
export const MetaCard: React.FC<{t: number; t0: number; t1: number; icon: string; goal: string; reward: string; col: string; width: number; height: number; y?: number}> = ({t, t0, t1, icon, goal, reward, col, width, height, y = 0.12}) => {
  if (t < t0 || t > t1) return null; const u = width / 1080, k = back((t - t0) / 0.3), out = 1 - ease((t - t1 + 0.3) / 0.3), fill = 0.12 + 0.6 * ease((t - t0 - 0.3) / 1.6);
  return <div style={{position: 'absolute', left: 70 * u, right: 70 * u, top: height * y, opacity: Math.min(1, k) * out, transform: `scale(${Math.min(1.05, k)}) rotate(-2deg)`, background: '#fff', borderRadius: 44 * u, border: `${8 * u}px solid ${SEF.ink}`, boxShadow: `0 ${14 * u}px 0 ${SEF.ink}`, padding: `${30 * u}px ${40 * u}px`, fontFamily: FONT, color: SEF.ink}}>
    <div style={{fontSize: 62 * u}}>{icon} META: {goal}</div>
    <div style={{height: 46 * u, borderRadius: 999, background: '#e6e6ea', border: `${5 * u}px solid ${SEF.ink}`, margin: `${20 * u}px 0`, overflow: 'hidden'}}><div style={{width: `${fill * 100}%`, height: '100%', background: `repeating-linear-gradient(45deg, ${col}, ${col} ${22 * u}px, ${SEF.yellow} ${22 * u}px, ${SEF.yellow} ${44 * u}px)`, transform: `translateX(${(t * 60) % (44 * u)}px)`}} /></div>
    <div style={{fontSize: 46 * u, color: col}}>→ {reward}</div></div>; };
/** fogos de artifício 2D (rajadas coloridas) nos instantes ts */
export const Fogos: React.FC<{t: number; ts: number[]; width: number; height: number}> = ({t, ts, width, height}) => {
  const u = width / 1080; const live = ts.map((t0, i) => ({t0, i})).filter(({t0}) => t >= t0 && t < t0 + 1.2); if (!live.length) return null;
  return <svg width={width} height={height} style={{position: 'absolute', inset: 0, mixBlendMode: 'screen'}}>{live.map(({t0, i}) => { const k = (t - t0) / 1.2, cx = width * (0.2 + ((i * 0.37) % 0.6)), cy = height * (0.12 + ((i * 0.23) % 0.3)), R = 260 * u * ease(k / 0.7), col = CONF[(i * 3) % CONF.length];
    return <g key={i} opacity={1 - k}>{Array.from({length: 16}, (_, j) => { const a = j / 16 * Math.PI * 2; return <line key={j} x1={cx + Math.cos(a) * R * 0.35} y1={cy + Math.sin(a) * R * 0.35 + k * 40 * u} x2={cx + Math.cos(a) * R} y2={cy + Math.sin(a) * R + k * 80 * u} stroke={j % 2 ? col : '#fff'} strokeWidth={10 * u} strokeLinecap="round" />; })}<circle cx={cx} cy={cy} r={30 * u * (1 - k)} fill="#fff" /></g>; })}</svg>; };
/** confete 2D de explosão (rajada da tela) */
export const ConfeteBurst: React.FC<{t: number; ts: number[]; width: number; height: number}> = ({t, ts, width, height}) => {
  const u = width / 1080; const t0 = ts.filter((x) => t >= x && t < x + 2.0).pop(); if (t0 === undefined) return null; const k = (t - t0);
  return <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>{Array.from({length: 70}, (_, i) => { const a = -Math.PI / 2 + (((i * 0.6180339) % 1) - 0.5) * 2.4, v = (900 + (i * 137) % 700) * u, x = width / 2 + Math.cos(a) * v * k, y = height * 0.6 + Math.sin(a) * v * k + 900 * u * k * k;
    return <rect key={i} x={x} y={y} width={22 * u} height={34 * u} fill={CONF[i % CONF.length]} transform={`rotate(${(i * 47 + k * 600) % 360} ${x} ${y})`} opacity={k > 1.6 ? (2 - k) / 0.4 : 1} />; })}</svg>; };

/* ---------------- Lei 67: ovos, ninho e bichos ---------------- */
const EGG_GEO = (() => { const pts: THREE.Vector2[] = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI, y = -Math.cos(a); pts.push(new THREE.Vector2(Math.sin(a) * (0.78 + 0.22 * (1 - y) / 2) * 0.5, y * 0.62)); } return new THREE.LatheGeometry(pts, 28); })();
const eggTexC = new Map<string, THREE.Texture>();
function eggTex2(base: string, dots: string) { const k = base + dots; let tx = eggTexC.get(k); if (tx) return tx; const [c, g] = cv(256, 128); g.fillStyle = base; g.fillRect(0, 0, 256, 128); g.fillStyle = dots; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((i * 73) % 256, (i * 41) % 128, 6 + (i % 3) * 3, 0, 7); g.fill(); } tx = T(c); eggTexC.set(k, tx); return tx; }
export function ovo(base = '#f4ebd9', dots = '#e3a8c8', s = 0.25) { const m = new THREE.Mesh(EGG_GEO, lookToon({color: '#ffffff', map: eggTex2(base, dots)} as any)); m.scale.setScalar(s); m.castShadow = true; return m; }
/** duas metades de casca (abre com k 0..1) */
export function cascas(base = '#f4ebd9', dots = '#e3a8c8', s = 0.25) { const g = new THREE.Group(); const top = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2.2), lookToon({color: '#ffffff', map: eggTex2(base, dots), side: THREE.DoubleSide} as any));
  const bot = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 10, 0, Math.PI * 2, Math.PI / 2.2, Math.PI - Math.PI / 2.2), lookToon({color: '#ffffff', map: eggTex2(base, dots), side: THREE.DoubleSide} as any)); top.scale.set(0.9, 1.25, 0.9); bot.scale.set(0.9, 1.25, 0.9); g.add(top, bot);
  const open = (k: number) => { top.position.set(0.3 * k, 0.2 + 0.7 * k, 0); top.rotation.z = -1.6 * k; bot.position.y = 0; }; g.scale.setScalar(s * 1.0); return {g: shadowy(g), open}; }
export function ninho() { const [c, x] = cv(256, 64); x.fillStyle = '#c9963a'; x.fillRect(0, 0, 256, 64); x.strokeStyle = '#7a5418'; x.lineWidth = 3; for (let i = 0; i < 60; i++) { x.beginPath(); x.moveTo((i * 37) % 256, (i * 13) % 64); x.lineTo((i * 37 + 40) % 256, (i * 29) % 64); x.stroke(); }
  const m = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.35, 12, 40), lookToon({color: '#ffffff', map: T(c)} as any)); m.rotation.x = -Math.PI / 2; m.scale.z = 0.6; m.position.y = 0.2; const g = new THREE.Group(); g.add(m);
  const base = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), lookToon({color: '#b07e2a'})); base.rotation.x = -Math.PI / 2; base.position.y = 0.03; g.add(base); return shadowy(g); }
const eye = (r: number) => { const g = new THREE.Group(); const w = sph(r, '#ffffff'); g.add(w); const p = sph(r * 0.55, '#111'); p.position.z = r * 0.6; g.add(p); return g; };
export function coruja() { const g = new THREE.Group(); const b = sph(0.16, '#8a5a32'); b.scale.set(1, 1.2, 0.9); b.position.y = 0.18; g.add(b); const bel = sph(0.11, '#e8cfa0'); bel.position.set(0, 0.15, 0.07); bel.scale.set(1, 1.2, 0.6); g.add(bel);
  for (const s of [-1, 1]) { const e = eye(0.055); e.position.set(s * 0.06, 0.3, 0.12); g.add(e); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 16), M('#222')); rim.position.set(s * 0.06, 0.3, 0.17); g.add(rim); const ear = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.08, 6), M('#6a4022')); ear.position.set(s * 0.09, 0.42, 0); g.add(ear); }
  const bk = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.05, 6), M(SEF.yellow)); bk.rotation.x = Math.PI; bk.position.set(0, 0.24, 0.16); g.add(bk); return shadowy(g); }
export function tartaruga() { const g = new THREE.Group(); const [c, x] = cv(256, 128); x.fillStyle = '#3a8a4a'; x.fillRect(0, 0, 256, 128); x.strokeStyle = '#1f5a2a'; x.lineWidth = 6; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { x.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; x.lineTo(20 + i * 44 + Math.cos(a) * 20, 22 + j * 42 + Math.sin(a) * 20); } x.closePath(); x.stroke(); }
  const sh = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), lookToon({color: '#ffffff', map: T(c)} as any)); sh.scale.set(1, 0.7, 1.2); sh.position.y = 0.06; g.add(sh);
  const hd = sph(0.07, '#8cc070'); hd.position.set(0, 0.1, 0.3); g.add(hd); for (const s of [-1, 1]) { const e = eye(0.022); e.position.set(s * 0.03, 0.14, 0.35); g.add(e); for (const zz of [-1, 1]) { const l = sph(0.04, '#8cc070'); l.position.set(s * 0.17, 0.04, zz * 0.18); g.add(l); } } return shadowy(g); }
/** FAÍSCA: dragãozinho laranja (mascote recorrente) */
export function dragao() { const g = new THREE.Group(); const b = sph(0.2, '#FF7A3D'); b.scale.set(1, 1.1, 1); b.position.y = 0.24; g.add(b); const bel = sph(0.13, SEF.yellow); bel.position.set(0, 0.2, 0.1); bel.scale.set(1, 1.2, 0.6); g.add(bel);
  const hd = sph(0.15, '#FF7A3D'); hd.position.set(0, 0.52, 0.04); g.add(hd); const sn = sph(0.08, '#ff9a5a'); sn.position.set(0, 0.48, 0.16); sn.scale.set(1.2, 0.8, 1); g.add(sn);
  for (const s of [-1, 1]) { const e = eye(0.045); e.position.set(s * 0.065, 0.58, 0.13); g.add(e); const h = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.1, 6), M('#fff3c4')); h.position.set(s * 0.08, 0.7, -0.02); h.rotation.z = -s * 0.3; g.add(h);
    const wg = new THREE.Mesh(new THREE.CircleGeometry(0.16, 3), lookToon({color: '#E63946', side: THREE.DoubleSide} as any)); wg.position.set(s * 0.2, 0.36, -0.08); wg.rotation.set(0, s * 0.8, s * 0.4); wg.name = 'wing' + s; g.add(wg);
    const f = sph(0.05, '#FF7A3D'); f.position.set(s * 0.1, 0.03, 0.05); g.add(f); }
  const tl = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.35, 8), M('#FF7A3D')); tl.rotation.x = -1.3; tl.position.set(0, 0.12, -0.25); g.add(tl);
  const fire = new THREE.Sprite(new THREE.SpriteMaterial({map: (() => { const [c, x] = cv(128, 128); const gr = x.createRadialGradient(64, 64, 4, 64, 64, 60); gr.addColorStop(0, 'rgba(255,255,200,1)'); gr.addColorStop(0.4, 'rgba(255,170,40,.9)'); gr.addColorStop(1, 'rgba(230,57,70,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); return T(c); })(), transparent: true, depthWrite: false, toneMapped: false}));
  fire.layers.set(NOINK); fire.position.set(0, 0.48, 0.45); fire.scale.setScalar(0.001); g.add(fire);
  const anim = (t: number, flame = 0) => { g.children.forEach((o) => { if (o.name.startsWith('wing')) o.rotation.z = (o.name.endsWith('-1') ? 1 : -1) * (0.4 + 0.5 * Math.sin(t * 14)); }); fire.scale.setScalar(0.001 + flame * (0.5 + 0.15 * Math.sin(t * 30))); fire.position.z = 0.3 + flame * 0.3; };
  return {g: shadowy(g), anim}; }
export function chapeuMago() { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.75, 20), lookToon({color: '#5b2a8a'})); c.position.y = 0.3; c.rotation.z = 0.12; g.add(c); const br = cyl(0.27, 0.27, 0.03, '#4a1a7a', 24); g.add(br);
  for (let i = 0; i < 5; i++) { const st = sph(0.025, SEF.yellow); const a = i * 1.3; st.position.set(Math.cos(a) * 0.12, 0.12 + i * 0.08, Math.sin(a) * 0.12 + 0.1); g.add(st); } return shadowy(g); }
export function barba() { const m = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.42, 16), new THREE.MeshBasicMaterial({color: '#f4f4f8'})); m.rotation.x = Math.PI; return m; }
/** meme do "67": letreiro gigante tremendo com contraste estourado */
export const Meme67: React.FC<{t: number; t0: number; t1: number; width: number; height: number}> = ({t, t0, t1, width, height}) => {
  if (t < t0 || t > t1) return null; const u = width / 1080, k = (t - t0), s = 1.3 + 0.25 * Math.sin(k * 40) + 0.6 * Math.max(0, 1 - k * 4), r = Math.sin(k * 33) * 8;
  return <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none'}}>
    <div style={{fontFamily: FONT, fontSize: 420 * u, color: '#fff', WebkitTextStroke: `${22 * u}px #000`, paintOrder: 'stroke fill', transform: `scale(${s}) rotate(${r}deg) translate(${Math.sin(k * 70) * 12 * u}px, ${Math.cos(k * 61) * 12 * u}px)`, textShadow: `${14 * u}px ${14 * u}px 0 #E63946, ${-14 * u}px ${-10 * u}px 0 #1FB5A8`}}>67</div></div>; };
