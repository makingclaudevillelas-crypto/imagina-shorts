// Story props "A cidade do centavo – Parte 3": everything the voice names is shown.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {mkCoin, rays, stars, beam, torch, tweezers, dog, page, cv, T, RND, sm, clamp01} from '../../engine/kits/props/common';
import {stage, DRAIN, GRATE} from './stage';

const w = (shot: string, word: string, n = 1) => wordT(shot, word, n);
const NOTE: [number, number, number] = [0.95, 1.05, 1.75];   // the debt notebook, held up in front of Caio
export const POS = {drain: DRAIN, grate: GRATE, note: NOTE, dog: [2.0, 0, 1.25] as [number, number, number], snorkel: [4.4, -0.28, -0.55] as [number, number, number],
  ball: [7.4, 0.86, 1.05] as [number, number, number], drawer: [2.25, 0, -2.62] as [number, number, number], jar: [2.05, 0, 7.95] as [number, number, number], pick: [1.05, 0, 7.95] as [number, number, number]};

function drainTex() { const [c, g] = cv(256, 128); g.fillStyle = '#2b2927'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#060606'; for (let x = 16; x < 240; x += 22) g.fillRect(x, 14, 12, 100);
  g.strokeStyle = '#55504a'; g.lineWidth = 6; g.strokeRect(3, 3, 250, 122); return T(c); }
const drawCastle = (g: CanvasRenderingContext2D, W: number, H: number) => { g.strokeStyle = '#1f3f8a'; g.lineWidth = 7; g.strokeRect(W * 0.25, H * 0.35, W * 0.5, H * 0.3); for (let i = 0; i < 4; i++) g.strokeRect(W * (0.25 + i * 0.13), H * 0.28, W * 0.07, H * 0.07);
  g.strokeRect(W * 0.18, H * 0.2, W * 0.12, H * 0.45); g.strokeRect(W * 0.7, H * 0.2, W * 0.12, H * 0.45); g.beginPath(); g.moveTo(W * 0.45, H * 0.65); g.arc(W * 0.5, H * 0.58, W * 0.05, Math.PI, 0); g.lineTo(W * 0.55, H * 0.65); g.stroke(); };
const drawPlane = (g: CanvasRenderingContext2D, W: number, H: number) => { g.strokeStyle = '#1f3f8a'; g.lineWidth = 7; g.beginPath(); g.ellipse(W * 0.5, H * 0.45, W * 0.33, H * 0.06, 0, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(W * 0.45, H * 0.45); g.lineTo(W * 0.3, H * 0.25); g.lineTo(W * 0.38, H * 0.25); g.lineTo(W * 0.58, H * 0.45); g.lineTo(W * 0.38, H * 0.65); g.lineTo(W * 0.3, H * 0.65); g.closePath(); g.stroke(); };
const drawZoo = (g: CanvasRenderingContext2D, W: number, H: number) => { g.strokeStyle = '#1f3f8a'; g.lineWidth = 7; for (let x = 0.2; x < 0.85; x += 0.08) { g.beginPath(); g.moveTo(W * x, H * 0.25); g.lineTo(W * x, H * 0.65); g.stroke(); }
  g.beginPath(); g.arc(W * 0.5, H * 0.4, W * 0.09, 0, 7); g.stroke(); g.beginPath(); g.arc(W * 0.43, H * 0.33, W * 0.035, 0, 7); g.arc(W * 0.57, H * 0.33, W * 0.035, 0, 7); g.stroke(); g.strokeRect(W * 0.18, H * 0.22, W * 0.66, H * 0.45); };

export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = f / 30, sh = shotAt(f).name;
  const R = useMemo(() => {
    const real = mkCoin('real'), choc = mkCoin('choc'), cent = mkCoin('cent');
    const drain = new THREE.Group(); { const gp = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.45), lookToon({color: '#ffffff', map: drainTex()})); gp.rotation.x = -Math.PI / 2; drain.add(gp);
      const fr = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.03, 0.53), lookToon({color: '#4a4642'})); fr.position.y = -0.012; drain.add(fr); }
    const rs = rays(), st = stars(5), tw = tweezers(), dg = dog();
    // the debt notebook: 4 pages (castle, plane, zoo, FIADO)
    const pg = [page([['CASTELO', 0.86]], {draw: drawCastle}), page([['AVIÃO', 0.86]], {draw: drawPlane}), page([['ZOOLÓGICO', 0.86]], {draw: drawZoo}),
      page([['DEVO:', 0.2], ['castelo', 0.36], ['avião', 0.5], ['zoológico', 0.64], ['FIADO', 0.86, '#c8322a']], {})];
    const note = new THREE.Group(), cover = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.02), lookToon({color: '#b3322a'})); cover.position.z = -0.012; note.add(cover);
    const pm = new THREE.MeshBasicMaterial({map: pg[0], color: '#d8d0c0'}); const pageM = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.38), pm); note.add(pageM);
    for (let i = 0; i < 7; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.004, 6, 12), lookToon({color: '#c9c9cf'}, 0.9)); r.position.set(-0.16 + i * 0.053, 0.2, 0); r.rotation.y = Math.PI / 2; note.add(r); }
    // torches + beams (5)
    const torches = Array.from({length: 5}, () => { const g = new THREE.Group(), tt = torch(), b = beam(3.2, 0.55); b.position.z = 0.16; tt.add(b); g.add(tt); return {g, tt}; });
    // snorkel + bubbles
    const snork = new THREE.Group(); { const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.45, 10), lookToon({color: '#f2c23a'})); tube.position.y = 0.2; snork.add(tube);
      const top = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.022, 8, 12, Math.PI), lookToon({color: '#f2c23a'})); top.position.y = 0.43; top.rotation.z = Math.PI / 2; snork.add(top);
      const mask = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 20), lookToon({color: '#2c7fd0'})); mask.position.set(0, 0.0, 0.06); mask.scale.y = 0.6; snork.add(mask); }
    const bub = Array.from({length: 10}, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshToonMaterial({color: '#d8f0ea', transparent: true, opacity: 0.6})); b.layers.set(NOINK); return b; });
    // fortune teller: crate table, cloth, crystal ball, candles
    const vid = new THREE.Group(); { const tb = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.66, 0.5), lookToon({color: '#7a5a3a'})); tb.position.y = 0.33; vid.add(tb);
      const cl = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.03, 0.56), lookToon({color: '#5a2a6a'})); cl.position.y = 0.67; vid.add(cl);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.13, 28, 20), new THREE.MeshToonMaterial({color: '#bfe6ff', emissive: '#6fb6ff', emissiveIntensity: 0.6, transparent: true, opacity: 0.9})); ball.position.y = 0.82; vid.add(ball);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.06, 16), lookToon({color: '#c9a23a'}, 0.8)); base.position.y = 0.71; vid.add(base);
      for (const x of [-0.26, 0.27]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 10), lookToon({color: '#f4ecd8'})); c.position.set(x, 0.75, 0.1); vid.add(c);
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshBasicMaterial({color: '#ffcf5a', toneMapped: false})); fl.scale.y = 1.8; fl.position.set(x, 0.85, 0.1); vid.add(fl); } }
    const ballGlow = new THREE.Sprite(new THREE.SpriteMaterial({map: (st[0].material as THREE.SpriteMaterial).map, color: '#9fd0ff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false})); ballGlow.layers.set(NOINK);
    // grandma's dresser with an open drawer of gold-foil chocolate coins
    const drs = new THREE.Group(); { const wd = lookToon({color: '#8a5a34'}), wd2 = lookToon({color: '#a8743f'});
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.85, 0.5), wd); body.position.y = 0.425; drs.add(body);
      for (const y of [0.22, 0.48]) { const d = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.22, 0.02), wd2); d.position.set(0, y, 0.26); drs.add(d); const k = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), lookToon({color: '#d9b24a'}, 0.8)); k.position.set(0, y, 0.285); drs.add(k); }
      const dr = new THREE.Group(); dr.position.set(0, 0.72, 0.36); drs.add(dr);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.16, 0.46), wd2); dr.add(box); const inner = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.02, 0.4), lookToon({color: '#e9d9c0'})); inner.position.y = 0.065; dr.add(inner);
      const r2 = RND(3); for (let i = 0; i < 16; i++) { const c = mkCoin(i === 7 ? 'choc' : 'real'); c.scale.setScalar(0.05); c.position.set(-0.38 + r2() * 0.76, 0.085 + r2() * 0.02, -0.15 + r2() * 0.3); c.rotation.set((r2() - 0.5) * 0.4, r2() * 6, (r2() - 0.5) * 0.4); dr.add(c); }
      const doily = new THREE.Mesh(new THREE.CircleGeometry(0.2, 18), lookToon({color: '#f6f1e6'})); doily.rotation.x = -Math.PI / 2; doily.position.set(-0.25, 0.852, 0); drs.add(doily);
      const ph = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.02), lookToon({color: '#c9a23a'}, 0.8)); ph.position.set(0.3, 0.95, -0.1); ph.rotation.x = -0.15; drs.add(ph); }
    // jar of collected cents + label
    const jar = new THREE.Group(); { const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.22, 20, 1, true), new THREE.MeshToonMaterial({color: '#dff2f4', transparent: true, opacity: 0.45, side: THREE.DoubleSide})); gl.position.y = 0.11; jar.add(gl);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.03, 20), lookToon({color: '#c9a23a'}, 0.8)); lid.position.y = 0.235; jar.add(lid);
      for (let i = 0; i < 3; i++) { const c = mkCoin('cent'); c.scale.setScalar(0.04); c.position.set(-0.03 + i * 0.03, 0.01 + i * 0.008, (i - 1) * 0.02); c.rotation.set(0.2 * i, 0, 0.15); jar.add(c); }
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.08), lookToon({color: '#ffffff', map: page([['3 ¢', 0.72]], {w: 128, h: 72, rule: false})})); lb.position.set(0, 0.13, 0.092); jar.add(lb); }
    // tumbleweed (silence)
    const tumble = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), new THREE.MeshToonMaterial({color: '#a88a52', wireframe: true})); tumble.layers.set(NOINK);
    // fire helmet for the firefighter
    const helm = new THREE.Group(); { const d = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), lookToon({color: '#d8322a'}, 0.6)); helm.add(d);
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.02, 20), lookToon({color: '#d8322a'}, 0.6)); b.scale.z = 1.25; b.position.z = -0.04; helm.add(b);
      const badge = new THREE.Mesh(new THREE.CircleGeometry(0.05, 12), lookToon({color: '#f2c23a'}, 0.8)); badge.position.set(0, 0.08, 0.14); helm.add(badge); }
    // mayor sash + priest bible are left to the characters' own outfits
    const drips = Array.from({length: 6}, () => new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), lookToon({color: '#5a321c'}, 0.6)));
    return {real, choc, cent, drain, rs, st, tw, dg, note, pageM, pm, pg, torches, snork, bub, vid, ballGlow, drs, jar, tumble, helm, drips};
  }, []);
  const out: React.ReactNode[] = [];
  const P = (o: THREE.Object3D, k: string) => out.push(<primitive key={k} object={o} dispose={null} />);
  const st = stage(f), who = (n: string) => st.people.find((p) => p.who === n);
  const glowAt = (p: THREE.Vector3, k: number, sc: number) => { R.rs.position.copy(p); R.rs.lookAt(cam); R.rs.rotateZ(t * 0.6); R.rs.scale.setScalar(Math.max(0.001, sc * k)); (R.rs.material as THREE.MeshBasicMaterial).opacity = 0.85 * k; P(R.rs, 'rays');
    R.st.slice(0, 3).forEach((s, i) => { const a = t * 3 + i * 2.1; s.position.set(p.x + Math.cos(a) * sc * 0.25, p.y + 0.12 * sc * Math.sin(a * 1.3), p.z + Math.sin(a) * sc * 0.1); s.scale.setScalar(0.18 * sc * k * (0.6 + 0.4 * Math.sin(t * 9 + i))); s.material.rotation = a; P(s, 'rst' + i); }); };
  const C = 0.1;
  // ---- street drain (always on the street) + the coin falling in ----
  if (st.loc === 'rua') { R.drain.position.set(DRAIN[0], 0.012, DRAIN[2]); P(R.drain, 'drain'); }
  if (sh === 'bueiro') { const u = clamp01((t - 0.25) / 1.7), x = 1.3 + (DRAIN[0] - 1.3) * u, z = 8.0 + (DRAIN[2] - 8.0) * u, bounce = Math.abs(Math.sin(u * Math.PI * 2.5)) * 0.25 * (1 - u);
    const fall = clamp01((t - 1.95) / 0.35), y = 0.1 + bounce - fall * 0.5;
    R.real.position.set(x, y, z); R.real.rotation.set(Math.PI / 2 - fall * 1.4, u * 10, 0, 'YXZ'); R.real.scale.setScalar(C); if (fall < 1) P(R.real, 'coinFall');
    if (t > 1.9 && t < 2.6) glowAt(new THREE.Vector3(DRAIN[0], 0.05, DRAIN[2]), Math.sin(Math.PI * clamp01((t - 1.9) / 0.7)), 0.6); }
  // ---- firefighter helmet on the cop in the street crowd shots ----
  if (sh === 'gente' || sh === 'parou') { const c = who('cop'); if (c) { const q = charPts(c, f, cam); R.helm.position.copy(q.top).add(new THREE.Vector3(0, -0.03, 0)); R.helm.lookAt(cam.x, R.helm.position.y, cam.z); P(R.helm, 'helm'); } }
  // ---- torches in the sewer search shots ----
  if (sh === 'esgoto' || sh === 'busca' || sh === 'achei') { st.people.forEach((c, i) => { if (i >= 5 || c.who === 'kid') return; const q = charPts(c, f, cam), o = R.torches[i];
    o.g.position.set(q.chin.x + 0.18, q.chin.y - 0.25, q.chin.z + 0.12); o.tt.rotation.set(0.35 + 0.1 * Math.sin(t * 2 + i), (sh === 'esgoto' ? 1.2 : -0.6 + i * 0.3) + 0.25 * Math.sin(t * 1.3 + i * 2), 0); P(o.g, 'tor' + i); }); }
  // ---- debt notebook: page per word ----
  if (sh === 'divida') { const k = t < w('divida', 'castelo') ? 0 : t < w('divida', 'avião') ? 0 : t < w('divida', 'zoológico') ? 1 : t < w('divida', 'tudo') ? 2 : 3;
    R.pm.map = R.pg[k]; R.pm.needsUpdate = true; const rise = sm((t - w('divida', 'castelo') + 0.4) / 0.4);
    R.note.position.set(NOTE[0], NOTE[1] - 0.6 * (1 - rise), NOTE[2]); R.note.lookAt(cam); R.note.rotateZ(0.06 * Math.sin(t * 2)); if (rise > 0) P(R.note, 'note'); }
  if (sh === 'tres') { R.jar.position.set(...POS.jar); R.jar.rotation.y = -0.4; P(R.jar, 'jar');
    if (t > w('tres', 'falta') - 0.1) { R.pm.map = R.pg[0]; R.note.position.set(2.3, 1.0, 8.1); R.note.lookAt(cam); P(R.note, 'note'); } }
  // ---- dog ----
  if (sh === 'cachorro') { const k = clamp01((t - 19.3) / 1.2); R.dg.g.position.set(POS.dog[0] + 0.6 * k, 0, POS.dog[2]); R.dg.pose(t, 0.6 + 0.4 * Math.sin(t * 5)); P(R.dg.g, 'dog'); }
  // ---- snorkel diver ----
  if (sh === 'mergulho') { const k = clamp01((t - 20.6) / 1.1); R.snork.position.set(POS.snorkel[0] + 0.45 * k, POS.snorkel[1] + 0.02 * Math.sin(t * 6), POS.snorkel[2]); P(R.snork, 'snork');
    R.bub.forEach((b, i) => { const ph = (t * 1.5 + i / R.bub.length) % 1; b.position.set(R.snork.position.x - 0.1 + 0.05 * Math.sin(i * 7), -0.27 + ph * 0.35, POS.snorkel[2] + 0.06 * Math.cos(i * 3)); b.scale.setScalar(0.015 + 0.02 * ph); P(b, 'bub' + i); }); }
  // ---- fortune teller ----
  if (sh === 'vidente') { R.vid.position.set(POS.ball[0], 0, POS.ball[2]); P(R.vid, 'vid'); R.ballGlow.position.set(POS.ball[0], 0.82, POS.ball[2] + 0.05); R.ballGlow.scale.setScalar(0.45 + 0.1 * Math.sin(t * 7)); P(R.ballGlow, 'bglow'); }
  // ---- the coin stuck in the sewer grate ----
  if (sh === 'achei' || sh === 'grade') { R.real.position.set(GRATE[0], GRATE[1], GRATE[2]); R.real.rotation.set(Math.PI / 2, 0, 0.25, 'YXZ'); R.real.scale.setScalar(C); P(R.real, 'gcoin');
    const k = sh === 'grade' ? 0.5 + 0.5 * sm((t - 26.2) / 0.6) + 0.25 * (t > w('grade', 'dourada') ? 1 : 0) : 0.35 + 0.15 * Math.sin(t * 6);
    glowAt(new THREE.Vector3(GRATE[0], GRATE[1], GRATE[2] + 0.04), Math.min(1, k), 0.75); }
  // ---- the kiss: coin at Caio's mouth, then it melts (chocolate) ----
  if (sh === 'beijo') { const c = who('youngman'); if (c) { const q = charPts(c, f, cam), toCam = cam.clone().sub(q.mouth).setY(0).normalize();
      const kiss = w('beijo', 'beijo'), melt = w('beijo', 'derreteu'), mk = clamp01((t - melt) / 0.9);
      const lift = sm((t - 31.9) / 0.5), near = sm((t - kiss + 0.3) / 0.35);
      const p = q.mouth.clone().add(toCam.clone().multiplyScalar(0.12 + 0.2 * (1 - near))).add(new THREE.Vector3(0.12 * (1 - near), -0.35 * (1 - lift) - 0.05 * (1 - near), 0));
      const coin = t < melt ? R.real : R.choc; coin.position.copy(p); coin.lookAt(p.clone().add(toCam)); coin.rotateX(Math.PI / 2); coin.scale.set(C * (1 + 0.2 * mk), C * (1 - 0.6 * mk), C * (1 - 0.75 * mk)); P(coin, 'kcoin');
      if (t < kiss + 0.2) glowAt(p.clone().add(toCam.clone().multiplyScalar(0.02)), 0.6 * lift, 0.45);
      if (mk > 0) R.drips.forEach((d, i) => { const ph = clamp01(mk * 1.6 - i * 0.12); d.position.set(p.x - 0.06 + i * 0.025, p.y - 0.06 - ph * (0.15 + 0.1 * (i % 3)), p.z + 0.01); d.scale.set(0.014, 0.014 + 0.03 * ph, 0.014); if (ph > 0) P(d, 'drip' + i); }); } }
  // ---- grandma's drawer ----
  if (st.loc === 'sala') { R.drs.position.set(...POS.drawer); P(R.drs, 'drs'); }
  if (sh === 'gaveta') glowAt(new THREE.Vector3(POS.drawer[0], 0.86, POS.drawer[2] + 0.4), 0.45, 0.6);
  if (sh === 'avo' || sh === 'bordao') { const g = who('grandma'); if (g) { const q = charPts(g, f, cam), toCam = cam.clone().sub(q.chin).setY(0).normalize();
      for (const s of [-1, 1]) { const c = s < 0 ? R.real : R.choc, p = q.chin.clone().add(new THREE.Vector3(0, -0.42, 0)).add(toCam.clone().multiplyScalar(0.25)).add(new THREE.Vector3(s * 0.11, 0, 0));
        c.position.copy(p); c.lookAt(p.clone().add(toCam)); c.rotateX(Math.PI / 2); c.scale.setScalar(C * 0.85); if (s > 0) { R.choc.scale.set(C * 0.85, C * 0.85, C * 0.85); } P(c, 'gc' + s); }
      if (sh === 'avo') glowAt(q.chin.clone().add(new THREE.Vector3(0, -0.42, 0)).add(toCam.clone().multiplyScalar(0.27)), 0.5 * sm((t - 53.6) / 0.4), 0.5); } }
  // ---- silence: tumbleweed rolls across the street ----
  if (sh === 'silencio') { const k = clamp01((t - 42.7) / 2.2); R.tumble.position.set(-3 + 8 * k, 0.28 + 0.08 * Math.abs(Math.sin(k * 14)), 9.2); R.tumble.rotation.z = -k * 18; P(R.tumble, 'tumble'); }
  // ---- today: tweezers pick a cent off the sidewalk ----
  if (sh === 'hoje') { const a = 47.4, down = sm((t - a) / 0.45), close = sm((t - a - 0.55) / 0.12), lift = sm((t - a - 0.75) / 0.4), [x, , z] = POS.pick, tip = 0.012 + 0.5 * (1 - down) + 0.3 * lift;
    R.tw.g.position.set(x, tip + 0.3, z); R.tw.g.rotation.set(0, -0.35, 0); R.tw.open(0.1 * (1 - close) + 0.03); P(R.tw.g, 'tw');
    R.cent.scale.setScalar(0.022); R.cent.rotation.set(close > 0.5 ? Math.PI / 2 : 0, -0.35, 0); R.cent.position.set(x, close > 0.5 ? tip + 0.012 : 0.003, z); P(R.cent, 'pc'); }
  return <>{out}</>;
};
