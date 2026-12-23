// Shared story-prop factories (kit style: toon + ink, additive glows on NOINK). Pure THREE builders, cached by the caller (useMemo).
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {NOINK} from '../../look/ink';

export const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
export const T = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export const RND = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const sm = (x: number) => { x = clamp01(x); return x * x * (3 - 2 * x); };

/** original cartoon coin faces. kind: cent | real | choc (chocolate showing through torn gold foil) */
export function coinFace(kind: 'cent' | 'real' | 'choc') {
  const [c, g] = cv(256, 256);
  if (kind === 'choc') { g.fillStyle = '#e9b949'; g.beginPath(); g.arc(128, 128, 127, 0, 7); g.fill();
    g.fillStyle = '#5a321c'; g.beginPath(); g.moveTo(40, 60); for (let i = 0; i <= 12; i++) { const a = i / 12; g.lineTo(40 + a * 180, 60 + Math.sin(a * 20) * 14 + a * 120); } g.lineTo(230, 230); g.lineTo(30, 230); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(70, 150, 60, 10); return T(c); }
  const real = kind === 'real';
  const outer = real ? '#d9dde2' : '#c77b45', inner = real ? '#e9b949' : '#d98a52', ink = real ? '#7a5a12' : '#6e3a1c';
  g.fillStyle = outer; g.beginPath(); g.arc(128, 128, 127, 0, 7); g.fill();
  for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2; g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118); g.lineTo(128 + Math.cos(a) * 126, 128 + Math.sin(a) * 126); g.stroke(); }
  g.fillStyle = inner; g.beginPath(); g.arc(128, 128, real ? 82 : 108, 0, 7); g.fill();
  const sh = g.createRadialGradient(90, 80, 10, 128, 128, 128); sh.addColorStop(0, 'rgba(255,255,255,.55)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = sh; g.beginPath(); g.arc(128, 128, 127, 0, 7); g.fill();
  g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 110px Arial'; g.fillText('1', 128, real ? 118 : 112);
  g.font = `bold ${real ? 26 : 24}px Arial`; g.fillText(real ? 'REAL' : 'CENTAVO', 128, real ? 178 : 186);
  return T(c);
}
/** coin group of radius 1 (scale it), axis +y; both faces readable */
export function mkCoin(kind: 'cent' | 'real' | 'choc', back?: 'cent' | 'real' | 'choc') {
  const face = lookToon({color: '#ffffff', map: coinFace(kind)}, 0.7), bface = back ? lookToon({color: '#ffffff', map: coinFace(back)}, 0.7) : face;
  const g = new THREE.Group(), side = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.12, 48), lookToon({color: kind === 'cent' ? '#b86a3a' : '#c9a23a'}, 0.5)); side.castShadow = true; g.add(side);
  for (const s of [1, -1]) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.995, 48), s > 0 ? face : bface); f.rotation.x = -s * Math.PI / 2; f.position.y = s * 0.061; if (s < 0) f.scale.x = -1; g.add(f); }
  return g;
}
export function raysTex(col = '255,236,160') { const [c, g] = cv(512, 512); g.translate(256, 256);
  for (let i = 0; i < 18; i++) { g.rotate(Math.PI * 2 / 18); const gr = g.createLinearGradient(0, 0, 250, 0); gr.addColorStop(0, `rgba(${col},.9)`); gr.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(250, -14 - (i % 3) * 8); g.lineTo(250, 14 + (i % 3) * 8); g.closePath(); g.fill(); }
  const gl = g.createRadialGradient(0, 0, 0, 0, 0, 120); gl.addColorStop(0, `rgba(255,248,210,1)`); gl.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gl; g.fillRect(-256, -256, 512, 512); return T(c); }
export function starTex() { const [c, g] = cv(128, 128); g.translate(64, 64); g.fillStyle = '#fffbe8';
  g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 9 : 62, a = i * Math.PI / 4; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill();
  const gl = g.createRadialGradient(0, 0, 0, 0, 0, 30); gl.addColorStop(0, 'rgba(255,255,255,1)'); gl.addColorStop(1, 'rgba(255,240,180,0)'); g.fillStyle = gl; g.fillRect(-64, -64, 128, 128); return T(c); }
export const addMat = (map: THREE.Texture, color = '#ffffff', opacity = 1) => new THREE.MeshBasicMaterial({map, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide});
export function rays() { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), addMat(raysTex())); m.layers.set(NOINK); return m; }
export function stars(n: number) { const t = starTex(); return Array.from({length: n}, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false})); s.layers.set(NOINK); return s; }); }
/** flashlight beam: additive cone, apex at origin pointing -z (aim with lookAt from the hand) */
export function beam(len = 3, r = 0.6) { const [c, g] = cv(64, 256); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,246,214,.55)'); gr.addColorStop(1, 'rgba(255,246,214,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  const geo = new THREE.ConeGeometry(r, len, 24, 1, true); geo.translate(0, -len / 2, 0); geo.rotateX(Math.PI / 2);   // apex at 0, opening toward +z
  const m = new THREE.Mesh(geo, addMat(T(c), '#ffffff', 0.5)); m.layers.set(NOINK); return m; }
export function torch() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 12), lookToon({color: '#2b2b30'}, 0.5)); b.rotation.x = Math.PI / 2; g.add(b);
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 0.07, 14), lookToon({color: '#c9c9cf'}, 0.9)); h.rotation.x = Math.PI / 2; h.position.z = 0.12; g.add(h);
  const l = new THREE.Mesh(new THREE.CircleGeometry(0.045, 14), new THREE.MeshBasicMaterial({color: '#fff7de', toneMapped: false})); l.position.z = 0.156; g.add(l); return g; }
/** tweezers: joint at origin, tips down at y = -0.3 */
export function tweezers() { const steel = lookToon({color: '#8f9aa6'}, 1.0), tw = new THREE.Group(); const arm = new THREE.BoxGeometry(0.018, 0.3, 0.006).translate(0, -0.15, 0);
  const a = new THREE.Mesh(arm, steel), b = new THREE.Mesh(arm, steel); tw.add(a, b); tw.add(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.01), steel));
  for (const x of [a, b]) x.add(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.07, 0.009).translate(0, -0.1, 0.001), lookToon({color: '#5e6873'})));
  return {g: tw, open: (k: number) => { a.rotation.z = k; b.rotation.z = -k; }}; }
/** cartoon dog (toon shapes), facing +x, ~0.5 m tall; sniff(k) bobs the head */
export function dog(col = '#b9874f') { const m = lookToon({color: col}), d = lookToon({color: '#5a3a22'}), g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.34, 6, 14), m); body.rotation.z = Math.PI / 2; body.position.y = 0.32; g.add(body);
  const head = new THREE.Group(); head.position.set(0.3, 0.45, 0); g.add(head);
  head.add(new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), m)); const sn = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.08, 4, 10), m); sn.rotation.z = Math.PI / 2; sn.position.set(0.12, -0.03, 0); head.add(sn);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), lookToon({color: '#1c1a1a'}, 0.8)); nose.position.set(0.21, -0.02, 0); head.add(nose);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), d); e.scale.set(0.6, 1.3, 0.4); e.position.set(-0.02, 0.02, s * 0.11); e.rotation.x = s * 0.4; head.add(e);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), lookToon({color: '#1c1a1a'})); eye.position.set(0.09, 0.04, s * 0.06); head.add(eye); }
  for (const [x, z] of [[0.17, 0.08], [0.17, -0.08], [-0.17, 0.08], [-0.17, -0.08]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.26, 8), m); l.position.set(x, 0.13, z); g.add(l); }
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.03, 0.22, 8), m); tail.position.set(-0.3, 0.42, 0); tail.rotation.z = 0.8; g.add(tail);
  g.traverse((o: any) => { if (o.isMesh) o.castShadow = true; });
  return {g, pose: (t: number, sniff: number) => { head.position.y = 0.45 - 0.14 * sniff + 0.02 * Math.sin(t * 18) * sniff; head.rotation.z = -0.5 * sniff; tail.rotation.x = 0.5 * Math.sin(t * 14); }}; }
/** paper page / sign texture with text lines + optional doodle */
export function page(lines: [string, number, string?][], o: {w?: number; h?: number; bg?: string; rule?: boolean; draw?: (g: CanvasRenderingContext2D, w: number, h: number) => void} = {}) {
  const w = o.w ?? 256, h = o.h ?? 320, [c, g] = cv(w, h); g.fillStyle = o.bg ?? '#f6f0dc'; g.fillRect(0, 0, w, h);
  if (o.rule !== false) { g.strokeStyle = 'rgba(80,120,200,.35)'; g.lineWidth = 2; for (let y = 40; y < h; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.strokeStyle = 'rgba(220,80,80,.5)'; g.beginPath(); g.moveTo(30, 0); g.lineTo(30, h); g.stroke(); }
  o.draw?.(g, w, h);
  g.textAlign = 'center'; for (const [t, y, col] of lines) { g.fillStyle = col ?? '#241726'; g.font = `bold ${Math.round(w / 9)}px Arial`; g.fillText(t, w / 2, y * h); }
  return T(c);
}

/** cartoon cat (toon shapes), facing +x, ~0.3 m tall; run(t) animates legs/tail */
export function cat(col = '#6a6a72') { const m = lookToon({color: col}), g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.2, 6, 12), m); body.rotation.z = Math.PI / 2; body.position.y = 0.2; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 10), m); head.position.set(0.2, 0.28, 0); g.add(head);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.06, 6), m); e.position.set(0.2, 0.36, s * 0.04); g.add(e);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), lookToon({color: '#f2e23a'})); eye.position.set(0.27, 0.3, s * 0.03); g.add(eye); }
  const legs = [[0.1, 0.05], [0.1, -0.05], [-0.1, 0.05], [-0.1, -0.05]].map(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.14, 6), m); l.position.set(x, 0.08, z); g.add(l); return l; });
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.24, 6), m); tail.position.set(-0.2, 0.3, 0); tail.rotation.z = 0.6; g.add(tail);
  g.traverse((o: any) => { if (o.isMesh) o.castShadow = true; });
  return {g, run: (t: number) => { legs.forEach((l, i) => { l.rotation.z = 0.6 * Math.sin(t * 20 + (i % 2) * Math.PI); }); tail.rotation.z = 0.6 + 0.3 * Math.sin(t * 10); }}; }
/** open laptop; screen texture replaceable via .screen material map */
export function laptop() { const g = new THREE.Group(), body = lookToon({color: '#9aa0aa'}, 0.8);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.02, 0.24), body); g.add(base);
  const lid = new THREE.Group(); lid.position.set(0, 0.01, -0.12); g.add(lid); const lb = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.012), body); lb.position.y = 0.12; lid.add(lb);
  const screen = new THREE.MeshBasicMaterial({color: '#ffffff', toneMapped: false}); const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.2), screen); sc.position.set(0, 0.12, 0.007); lid.add(sc); lid.rotation.x = -0.25;
  const kb = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.14), lookToon({color: '#2b2b30'})); kb.rotation.x = -Math.PI / 2; kb.position.set(0, 0.011, 0.02); g.add(kb);
  return {g, screen}; }
/** screen texture: title + progress bar 0..1 + optional big text */
export function screenTex(title: string, prog: number | null, big = '', bg = '#2b5fa8') { const [c, g] = cv(320, 200); g.fillStyle = bg; g.fillRect(0, 0, 320, 200);
  g.fillStyle = '#ffffff'; g.font = 'bold 26px Arial'; g.textAlign = 'center'; g.fillText(title, 160, 44);
  if (prog !== null) { g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(30, 110, 260, 26); g.fillStyle = '#7ae07a'; g.fillRect(30, 110, 260 * clamp01(prog), 26); g.fillStyle = '#fff'; g.font = 'bold 24px Arial'; g.fillText(Math.round(prog * 100) + '%', 160, 170); }
  if (big) { g.font = 'bold 54px Arial'; g.fillText(big, 160, 120); } return T(c); }

/** MECH: a dropped / thrown ball with real bounces (gravity 9.8, restitution e), then it rests. t = seconds since release.
 *  returns height above the floor of the ball centre (r = radius) and the bounce index. */
export function ballDrop(t: number, h0: number, vy0 = 0, r = 0.11, e = 0.55, g = 9.8): {y: number; n: number; rest: boolean} {
  let y = h0 - r, v = vy0, tt = Math.max(0, t), n = 0;
  for (let i = 0; i < 12; i++) {
    const disc = v * v + 2 * g * y, tHit = (v + Math.sqrt(Math.max(0, disc))) / g;
    if (tt < tHit) return {y: r + y + v * tt - 0.5 * g * tt * tt, n, rest: false};
    tt -= tHit; v = Math.sqrt(Math.max(0, disc)) * e; y = 0; n++;
    if (v < 0.25) return {y: r, n, rest: true};
  }
  return {y: r, n, rest: true};
}
/** MECH: distance -> rolling angle (rad) for a wheel / ball of radius r */
export const rollAngle = (dist: number, r: number) => dist / r;
