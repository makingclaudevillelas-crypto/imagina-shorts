// "The shopping cart nobody would touch" - Ricks-Clips-style short (formula C). v1: no voice, estimated word timings.
import '@fontsource/archivo-black/400.css';
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, Audio, staticFile, delayRender, continueRender, getInputProps} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {clearGround} from '../core/ground';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {EffectComposer} from '@react-three/postprocessing';
import {BlendFunction, BloomEffect, NoiseEffect, ToneMappingEffect, ToneMappingMode} from 'postprocessing';
import * as THREE from 'three';
import {InkPass, GradeEffect, GradeParams, LensBlur} from '../look/ink';
import {LOOK_LIGHT, LOOK_FOG, LOOK_CHAR_TINT, LOOK_HALO, LOOK_GRADE, LOOK_BLACK, LOOK_BLOOM, LOOK_NOISE, LOOK_DOF, LOOK_BG, LOOK_PREM, LOOK_COLOUR, todAt, X, XV} from '../look/look';
import {AOPass, PREM, ColourEffect} from '../look/premium';
import {TOTAL, shotAt, type V3, warp} from '../core/clock';
import {stage, velocities, walked, carPitch} from '../core/staging';
import {camAt, applyCam, flashAt, Cam} from '../camera/camera';
import {Character, setCharTint} from '../chars/rig';
import {TEC, TecPass} from '../kits/sef/real/tec';
import * as RIG from '../chars/rig';
import {setFaceLight, sunOffset} from '../chars/faceLight';   // engine v2: face light (no-op in the lite tier)
import {WORDS, CAPS} from '@story/timeline';
import {INTERIOR} from '@story/look';
import * as STORY_LOOK from '@story/look';
/** engine v3: stories outside the grocery store set STORE_FX = false in their look.ts (no store lamp glows / light shafts / store lamp) */
const STORE_FX = (STORY_LOOK as any).STORE_FX !== false;
const HALO = (STORY_LOOK as any).HALO !== false;
/** LUZ v3 (25/12): story look.ts pode exportar SUN(t) => {off: [x,y,z] (direção do sol/lua, sem flags), col?, i? (multiplica o sol), moon? 0..1} */
const SUNH = (STORY_LOOK as any).SUN as undefined | ((t: number) => {off: V3; col?: string; i?: number; moon?: number});   // story look.ts: export const HALO = false (grass sets: the additive rim plane shows through blades)
if (!HALO) (globalThis as any).__NOBLOB = true;
import {AUDIO, SetBefore, SetAfter, useSetData} from '@story/set';
import * as SETMOD from '@story/set';   // optional story Overlay({f, width, height}): badges / end cards drawn over the picture
import {moodAt} from '../kits/grocery/store';
import {LuzReal, type Ceu} from '../kits/sef/real/luz';
import {selectAll, VSTAT} from '../kits/sef/real/vgeo';
import {SfxTrack} from '../audio/SfxTrack';   // SFX v1: story cues from @story/sfx at 0.20-0.30 under the voice
export {TOTAL};
const plane = new THREE.PlaneGeometry(1, 1);

// <CAM>  camera v3 lives in ./camera.ts (subject-driven framing solver, real-time clock, shot list in SHOTLIST.md)
const Rig: React.FC<{c: Cam}> = ({c}) => {
  const {camera} = useThree(); applyCam(camera as THREE.PerspectiveCamera, c); { const n = (c as any).near ?? 0.05, F = n > 0.06 ? 900 : 450; if (camera.near !== n) { camera.near = n; camera.far = F; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); } }
  return null;
};
// </CAM>

// ---------- mood: 0 = warm store, 1 = blue night (day 3 + dust) ----------

// ---------- lights ----------
const col = (h: string) => new THREE.Color(h);
const mix = (a: string, b: string, k: number) => col(a).lerp(col(b), k);
const glowTex = (() => { if (typeof document === 'undefined') return null as any; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.45)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const shaftTex = (() => { if (typeof document === 'undefined') return null as any; const c = document.createElement('canvas'); c.width = 64; c.height = 256; const g = c.getContext('2d')!;
  const v = g.createLinearGradient(0, 0, 0, 256); v.addColorStop(0, 'rgba(255,255,255,0.9)'); v.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 64, 256);
  g.globalCompositeOperation = 'destination-in'; const h = g.createLinearGradient(0, 0, 64, 0); h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(0.5, 'rgba(0,0,0,1)'); h.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = h; g.fillRect(0, 0, 64, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const LAMPS: V3[] = [[0, 2.95, -10], [0, 2.95, -6], [0, 2.95, -2], [0, 2.95, 1.5]];

const VG = X('vgeo');
/** VGEO: a cada câmera nova, escolhe os clusters certos de cada malha virtualizada antes de desenhar */
const VSelect: React.FC<{f: number}> = ({f}) => { const {scene, camera, gl} = useThree(); useMemo(() => { if (X('vprof')) { const R: any = gl, r0 = R.render.bind(R), px = new Uint8Array(4), G = R.getContext(); let T: string[] = [], n = 0, end = performance.now(); R.render = (sc: any, cm: any) => { const a = performance.now(); r0(sc, cm); const b = performance.now(); G.readPixels(0, 0, 1, 1, G.RGBA, G.UNSIGNED_BYTE, px); const c = performance.now(); if (c - a > 60 || a - end > 60) T.push(`${sc === scene ? 'CENA' : (sc.children[0] as any)?.material?.name || 'fs'} gap${(a - end) | 0} js${(b - a) | 0} gpu${(c - b) | 0}`); end = c; if (sc === scene && ++n % 2 === 0) { console.log('VGEOPROF ' + T.join(' | ')); T = []; } }; }
  let last = ''; scene.onBeforeRender = (r: any, _s: any, c: any) => { if (c !== camera) return; const k = [...c.matrixWorld.elements, c.fov].map((x: number) => x.toFixed(5)).join() + (scene.userData.vf ?? 0); if (k === last) return; last = k;
  VSTAT.tris = VSTAT.src = VSTAT.clusters = 0; const z = new THREE.Vector2(); r.getDrawingBufferSize(z); selectAll(scene, c, z.y, XV('vthr', 1)); if (X('vcnt')) { const L: any[] = []; scene.traverseVisible((o: any) => { if (o.isMesh) { const g = o.geometry, n = (g.index ? Math.min(g.index.count, g.drawRange.count) : Math.min(g.attributes.position?.count ?? 0, g.drawRange.count)) / 3 * (o.isInstancedMesh ? o.count : 1); L.push([Math.round(n / 1000), o.constructor.name, o.castShadow ? 'S' : '-', o.material.type?.slice(4, 12), (o.parent?.position.z ?? 0).toFixed(1)].join(' ')); } }); L.sort((a, b) => parseInt(b) - parseInt(a)); console.log('VGEOCNT total ' + L.reduce((a, q) => a + parseInt(q), 0) + 'k n=' + L.length + ' | ' + L.slice(0, 40).join(' | ')); }
  if (X('vstat')) console.log(`VGEO tris ${Math.round(VSTAT.tris)} de ${VSTAT.src} clusters ${VSTAT.clusters}`); }; }, [scene, camera, gl]); scene.userData.vf = f; return null; };
const Lights: React.FC<{f: number; extra: string[]; at: THREE.Vector3}> = ({f, extra, at}) => {
  const k = moodAt(f), spotT = useMemo(() => new THREE.Object3D(), []), keyT = useMemo(() => new THREE.Object3D(), []), poolT = useMemo(() => new THREE.Object3D(), []);
  const sh = shotAt(f), wk = !!INTERIOR && INTERIOR.shots.includes(sh.name), ox = wk ? INTERIOR.centre[0] : Math.max(-40, Math.min(40, at.x)), oz = wk ? INTERIOR.centre[1] : Math.max(2, Math.min(16, at.z));
  const sw = extra.includes('sunsweep') ? (sh.t - 0.5) * 2 : 0;   // time-lapse: the sun swings across the street
  const P = LOOK_PREM, IN = wk ? P.interior : null;   // PREMIUM: the workshop is an interior lit by its practical lamp
  keyT.position.set(ox, 0, oz); poolT.position.set(...(IN ? INTERIOR.pool : [2.6, 0, 2.7]) as V3);
  if (VG) { const c = (STORY_LOOK as any).CEU(f / 30) as Ceu; PREM.premSunDir.value.copy(c.dir); return <LuzReal c={c} at={wk ? new THREE.Vector3(ox, 0, oz) : new THREE.Vector3(at.x, 0, at.z).lerp(new THREE.Vector3(-30, 0, -20), ((STORY_LOOK as any).ALT?.(f / 30).k ?? 0))} ext={(c as any).ext ?? 15} casa={wk} />; }
  const L0 = LOOK_LIGHT[todAt(f)];   // LOOK rig
  const L = {...L0, hemiI: L0.hemiI * XV('fill', 1), ambI: L0.ambI * XV('fill', 1), sunI: L0.sunI * XV('sun', 1)};   // XV: A/B overrides only
  { const ev = XV('ev', 1); L.sunI *= ev; L.hemiI *= ev; L.ambI *= ev; L.rimI *= ev; L.bounceI *= ev; }
  if (IN) { L.sunI *= IN.sun; L.hemiI *= IN.sky; L.ambI *= IN.amb; L.rimI *= IN.rim; }
  // PREMIUM shadows: the light sits P.shadow.dist m away along the sun direction and its shadow camera covers +-extent m, so
  // off-screen buildings / awnings / cars throw their shadows into the frame (v4: dist 0 = 13 m, +-11 m)
  const SH = P.shadow.extent, SM = P.shadow.mapSize;
  const SN = SUNH ? SUNH(f / 30) : null; if (SN) L.sunI *= SN.i ?? 1;
  const sunD = SN ? new THREE.Vector3(...SN.off) : sunOffset(L.sunOff, sw); PREM.premSunDir.value.copy(sunD).normalize();
  const sd = PREM.premSunDir.value, sunP: V3 = P.shadow.dist > 0 ? [ox + sd.x * P.shadow.dist, sd.y * P.shadow.dist, oz + sd.z * P.shadow.dist] : [ox + sunD.x, sunD.y, oz + sunD.z];
  const sun = SN?.col ? col(SN.col) : mix(L.sun, '#6d86e8', k), amb = mix(L.amb, '#4a62c8', k);
  const spot = extra.includes('spot') || extra.includes('spot2');
  spotT.position.set(...(extra.includes('spot2') ? [1.2, 0, 1.2] as V3 : [0, 0, 1.2] as V3));
  return (<>
    <primitive object={spotT} /><primitive object={keyT} /><primitive object={poolT} />
    <ambientLight intensity={L.ambI + 0.3 * k} color={amb} />
    {/* sky = warm, floor bounce = teal tile / blue at night */}
    <hemisphereLight args={[mix(L.skyFill, '#4a62c0', k), mix(L.groundFill, '#141c40', k), L.hemiI + 0.1 * k]} />
    {/* key: high warm sun (open roof, so the facade only shades the front strip) */}
    <directionalLight position={sunP} target={keyT} intensity={SN ? L.sunI : L.sunI - 1.8 * k} color={sun} castShadow shadow-mapSize={[SM, SM]}
      shadow-camera-left={-SH} shadow-camera-right={SH} shadow-camera-top={SH} shadow-camera-bottom={-SH} shadow-camera-near={1} shadow-camera-far={P.shadow.far} shadow-bias={-0.0004} shadow-normalBias={0.03} shadow-radius={L.shadowRadius} />
    {/* rim / back light: cool in the day, ice-blue at night */}
    <directionalLight position={[ox - 4, 4, oz - 9]} intensity={L.rimI + 0.35 * k} color={mix(L.rim, '#7fa0ff', k)} />
    {/* warm bounce from the floor side facing the camera */}
    <directionalLight position={[0, -2, 6]} intensity={L.bounceI * (1 - k)} color={L.bounce} />
    {spot && <spotLight position={[0.3, 3.4, 1.6]} target={spotT} angle={0.38} penumbra={0.9} intensity={70} color={'#fff0d4'} castShadow shadow-bias={-0.0004} />}
    {/* practical lamp pool for the blue evening */}
    {k > 0.02 && <spotLight position={[2.6, 3.0, 2.3]} target={poolT} angle={0.62} penumbra={1} decay={1.6} distance={9} intensity={22 * k} color={'#ffb35e'} />}
    {k > 0.02 && <pointLight position={[2.6, 2.6, 4.6]} intensity={4 * k} distance={7} color={'#7f9cff'} />}
    {STORE_FX && k < 0.98 && <pointLight position={[0, 2.8, 1.5]} intensity={5 * (1 - k)} distance={9} color={'#ffcf8a'} />}
    {wk && !IN && <pointLight position={INTERIOR.warm} intensity={14} distance={9} decay={1.4} color={'#ffd9a0'} />}
    {IN && <spotLight position={INTERIOR.lamp} target={poolT} angle={0.95} penumbra={0.85} intensity={IN.lamp} distance={8} decay={1.5} color={'#ffcf8a'} castShadow shadow-bias={-0.0004} shadow-radius={4} />}
    {IN && <pointLight position={INTERIOR.lampPt} intensity={4} distance={5} decay={1.6} color={'#ffcf8a'} />}
    {/* COLOUR v2: cool daylight from the street side of the workshop (complementary to the warm lamp pool) */}
    {IN && IN.cool > 0 && <pointLight position={INTERIOR.cool} intensity={IN.cool} distance={8} decay={1.4} color={'#8eaaf0'} />}
  </>);
};

// ---------- fx: contact shadows, character halos, lamp glows, light shafts ----------
const addMat = (c: string, o: number, map: THREE.Texture) => new THREE.MeshBasicMaterial({color: c, map, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: false});
const FX: React.FC<{f: number; people: {p: V3}[]; carts: {p: V3}[]; cam: THREE.Vector3}> = ({f, people, carts, cam}) => {
  const k = moodAt(f);
  const mats = useMemo(() => ({
    contact: new THREE.MeshBasicMaterial({color: '#0a0818', map: glowTex, transparent: true, opacity: 0.6, depthWrite: false, fog: false}),
    halo: addMat('#ffffff', 0.2, glowTex), lamp: addMat('#ffffff', 0.8, glowTex), shaft: addMat('#ffffff', 0.1, shaftTex),
  }), []);
  const H = LOOK_HALO[todAt(f)]; mats.halo.color.set(mix(H.color, '#7f9cff', k)); mats.halo.opacity = H.opacity + 0.1 * k;   // LOOK
  mats.lamp.color.set(mix('#ffd490', '#ffb060', k)); mats.lamp.opacity = 0.5 + 0.2 * k;
  mats.shaft.color.set(mix('#ffe0a8', '#6f8cff', k)); mats.shaft.opacity = 0.11 * (1 - k);
  mats.contact.opacity = 0.55 + 0.1 * k;
  const ry = (p: V3) => Math.atan2(cam.x - p[0], cam.z - p[2]);
  return (<>
    {carts.map((c, i) => <mesh key={'c' + i} geometry={plane} material={mats.contact} rotation={[-Math.PI / 2, 0, 0]} position={[c.p[0], 0.008, c.p[2]]} scale={[1.0, 0.7, 1]} renderOrder={1} />)}
    {people.map((p, i) => <group key={'p' + i}>
      {HALO && <mesh geometry={plane} material={mats.contact} rotation={[-Math.PI / 2, 0, 0]} position={[p.p[0], 0.009, p.p[2]]} scale={[0.95, 0.55, 1]} renderOrder={1} />}
      {HALO && !VG && <mesh geometry={plane} material={mats.halo} rotation={[0, ry(p.p), 0]} position={[p.p[0] - Math.sin(ry(p.p)) * 0.12, 0.95, p.p[2] - Math.cos(ry(p.p)) * 0.12]} scale={[1.7, 2.3, 1]} renderOrder={-1} />}
    </group>)}
    {STORE_FX && LAMPS.map((l, i) => <mesh key={'l' + i} geometry={plane} material={mats.lamp} position={[l[0], l[1] - 0.12, l[2] + 0.2]} rotation={[0, ry(l), 0]} scale={1.3} />)}
    {STORE_FX && [[-0.9, -3], [0.7, -7], [0.2, 0]].map(([x, z], i) => <mesh key={'s' + i} geometry={plane} material={mats.shaft} position={[x, 1.8, z]} rotation={[0, 0.5, 0.28]} scale={[0.9, 4, 1]} />)}
  </>);
};

// ---------- post ----------
const GRADE_DAY: GradeParams = {ky: [0.02, 0.11, 0.25, 0.52, 0.8, 0.94, 1], sat: [1.05, 1.16, 1.0], tintS: [0.022, -0.012], tintM: [0.0, 0.006], tintH: [-0.012, 0.014], vig: [0.3, 0.42]};
const GRADE_NIGHT: GradeParams = {ky: [0.02, 0.1, 0.25, 0.5, 0.78, 0.93, 1], sat: [1.1, 1.0, 0.85], tintS: [0.05, -0.02], tintM: [0.045, -0.02], tintH: [0.015, 0.0], vig: [0.42, 0.36]};
const GRADE = GRADE_DAY;
/** VGEO: curva de filme suave, sem tinta nas sombras */
const GRADE_REAL: GradeParams = {ky: [0.0, 0.105, 0.265, 0.53, 0.785, 0.915, 0.985], sat: [0.95, 1.04, 0.95], tintS: [0.006, -0.002], tintM: [0, 0], tintH: [-0.004, 0.004], vig: [0.16, 0.5]};
// DOF (v3): LensBlur from src/v3 after the ink pass; focus = view distance to the current camera subject, blur at
// infinity by shot size (CU 28 px .. WS 7 px @1080), so subjects are sharp and background signs go soft.
const _sv = new THREE.Vector3();
const Post: React.FC<{k: number; focus: number; cInf: number; tod: ReturnType<typeof todAt>; anchor: THREE.Vector3}> = ({k, focus, cInf, tod, anchor}) => {
  const {camera, scene, gl} = useThree();
  useMemo(() => { if (X('real') && !VG && !scene.environment) { const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; (scene as any).environmentIntensity = XV('envi', 1); } }, [scene, gl]);
  const fx = useMemo(() => {
    const b = new BloomEffect({blendFunction: BlendFunction.ADD, intensity: LOOK_BLOOM.intensity, luminanceThreshold: LOOK_BLOOM.threshold, luminanceSmoothing: LOOK_BLOOM.smoothing, mipmapBlur: true, levels: 6, radius: LOOK_BLOOM.radius});   // LOOK
    const g = new GradeEffect(LOOK_GRADE.day, 1); g.black = LOOK_BLACK;
    const n = new NoiseEffect({blendFunction: BlendFunction.OVERLAY, premultiply: true}); n.blendMode.opacity.value = LOOK_NOISE;
    const tm = X('agx') ? ToneMappingMode.AGX : X('aces') ? ToneMappingMode.ACES_FILMIC : X('reinhard') ? ToneMappingMode.REINHARD2 : ToneMappingMode.NEUTRAL;
    const A = LOOK_PREM.ao, ao = new AOPass(camera as THREE.PerspectiveCamera, {radius: XV('aor', A.radius), strength: XV('ao', A.strength), bias: 0.004, color: A.color, scale: A.scale, gain: XV('aog', A.gain), gi: VG, alfa: TEC});
    const cv = LOOK_COLOUR ? new ColourEffect(LOOK_COLOUR.day) : null;   // COLOUR v2 hue-aware vibrance (null = v5)
    return {tec: VG && TEC ? new TecPass(camera as THREE.PerspectiveCamera) : null, ao, ink: new InkPass(scene, camera as THREE.PerspectiveCamera), bloom: b, tone: new ToneMappingEffect({mode: tm}), grade: g, noise: n, lens: new LensBlur({maxCoC: 18, nearScale: 1.1}), cv};
  }, [camera, scene]);
  fx.lens.focus = Math.max(0.3, focus); fx.lens.cInf = cInf * LOOK_DOF.cInfScale; fx.lens.farDim = 0.08;
  { const G = VG ? GRADE_REAL : LOOK_GRADE[tod]; fx.grade.set({...G, sat: [G.sat[0], G.sat[1], XV('hsat', G.sat[2])]}, VG ? GRADE_REAL : GRADE_NIGHT, k); if (VG) fx.grade.black = [6 / 255, 6 / 255, 9 / 255]; } fx.bloom.intensity = LOOK_BLOOM.intensity + 0.25 * k;   // LOOK
  // PREMIUM experiments (values move to look.ts once chosen)
  const P = LOOK_PREM;
  PREM.premCookie.value.x = XV('cookie', P.cookie.strength); PREM.premCookie.value.y = XV('ck', P.cookie.tile); PREM.premMacro.value.x = XV('macro', P.macro); PREM.premMacro.value.w = XV('macroh', P.macroGround); PREM.premGround.value.x = XV('ground', P.ground);
  fx.ao.enabledAO = XV('ao', P.ao.strength) > 0; fx.ao.debug = XV('aodbg', 0);
  { camera.updateMatrixWorld(); _sv.copy(anchor).project(camera); }   // subject light pool follows the camera subject on screen
  fx.ao.set({subj: new THREE.Vector2(_sv.x * 0.5 + 0.5, _sv.y * 0.5 + 0.5), pool: [XV('pool', P.pool.gain), XV('edge', P.pool.edge), XV('poolr', P.pool.radius)], fg: [XV('fg', 0), 0.35, 0.85], focus});
  fx.bloom.luminanceMaterial.threshold = XV('bt', LOOK_BLOOM.threshold); fx.bloom.intensity *= XV('bi', 1);
  fx.ink.set(P.ink);
  if (fx.cv && LOOK_COLOUR) fx.cv.set(VG ? {...LOOK_COLOUR.day, vib: [0.10, 0.08, 0.3, 0.5], hue: [0.1, 0.05, 0, -0.1]} as any : LOOK_COLOUR[tod]);
  if (X('nograde')) fx.grade.amount = 0; if (X('nolens')) fx.lens.cInf = 0; if (X('nonoise')) fx.noise.blendMode.opacity.value = 0; if (X('nobloom')) fx.bloom.intensity = 0;
  useEffect(() => () => { fx.tec?.dispose(); fx.ink.dispose(); fx.lens.dispose(); fx.ao.dispose(); }, [fx]);
  return useMemo(() => (
    <EffectComposer multisampling={4} stencilBuffer>
      <primitive object={fx.ao} dispose={null} />{fx.tec && <primitive object={fx.tec} dispose={null} />}<primitive object={fx.bloom} dispose={null} />{!X('noink') && <primitive object={fx.ink} dispose={null} />}
      <primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} />
      {!X('notone') && <primitive object={fx.tone} dispose={null} />}{fx.cv && !X('nocolour') && <primitive object={fx.cv} dispose={null} />}<primitive object={fx.grade} dispose={null} /><primitive object={fx.noise} dispose={null} />
    </EffectComposer>), [fx]);
};

// ---------- captions (matched to Ricks Clips: 1-3 words, lowercase, white heavy + black outline, ~74px@1080 ascender 54px, centre 70 % height, hard swap) ----------
const Caption: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (X('nocaps')) return null;
  const t = f / 30; let ci = -1;
  for (let i = 0; i < CAPS.length; i++) if (WORDS[CAPS[i][0]][1] <= t) ci = i;
  if (ci < 0) return null;
  let [a, b] = CAPS[ci], end = WORDS[b][2] + 0.6, next = CAPS[ci + 1] ? WORDS[CAPS[ci + 1][0]][1] : 1e9;
  if (!X('caps3')) {   // 23/12: ONE word at a time (Ricks Clips), from the word timings
    let wi = -1; for (let i = a; i <= b; i++) if (WORDS[i][1] <= t) wi = i;
    if (wi < 0) wi = a; a = b = wi; end = WORDS[wi][2] + 0.35; next = WORDS[wi + 1] ? Math.min(next, WORDS[wi + 1][1]) : next;
  }
  if (t > Math.min(end, next)) return null;
  const txt = WORDS.slice(a, b + 1).map((w) => w[0]).join(' ').replace(/["\u201d\u201c]/g, '').toLowerCase();
  const k = width / 1080;
  if (X('dopa')) {   // DOPA captions: big uppercase word that pops in, strong words yellow, numbers/negatives red, slight tilt
    const raw = WORDS[a][0], clean = raw.replace(/["\u201d\u201c.,!?]/g, ''), L = clean.replace(/[^\p{L}0-9]/gu, '').length;
    const red = /^(nada|nunca|n\u00e3o|nenhum|ningu\u00e9m|zero)$/i.test(clean) || /[0-9]/.test(clean);
    const strong = red || L >= 6 || /[.!?]$/.test(raw);
    const col = red ? '#ff3b3b' : strong ? '#ffe032' : '#ffffff';
    const d = (t - WORDS[a][1]) * 30, sc = d < 0 ? 0.6 : 1 + 0.35 * Math.exp(-d / 1.6) * Math.cos(d * 0.9) - 0.35 * Math.exp(-d / 0.6);
    const rot = (a % 3 - 1) * 3;
    return (
      <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.64, transform: `translateY(-50%) scale(${Math.max(0.5, sc)}) rotate(${rot}deg)`, textAlign: 'center',
        fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: (strong ? (L > 10 && X('saida=3') ? 100 : 118) : 100) * k, lineHeight: 1.05, color: col, letterSpacing: 1 * k,
        WebkitTextStroke: `${16 * k}px #000`, paintOrder: 'stroke fill', textShadow: `0 ${9 * k}px 0 #000, 0 0 ${26 * k}px rgba(0,0,0,.45)`, padding: `0 ${40 * k}px`}}>{clean.toUpperCase()}</div>);
  }
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: height * (X('caps3') ? 0.703 : 0.66), transform: 'translateY(-50%)', textAlign: 'center',
      fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 74 * k, lineHeight: 1.1, color: '#fff', letterSpacing: 0.5 * k,
      WebkitTextStroke: `${11 * k}px #000`, paintOrder: 'stroke fill', textShadow: `0 ${4 * k}px 0 rgba(0,0,0,.5)`, padding: `0 ${50 * k}px`}}>{txt}</div>
  );
};

// ---------- main ----------
const fontsReady = typeof document !== 'undefined' ? document.fonts.load('400 80px "Archivo Black"').then(() => document.fonts.ready).then(() => (VG ? (SETMOD as any).ready?.() : undefined)) : Promise.resolve();
/** the composition every video renders (story = @story) */
/** quadro do vídeo final (história em 1,08x, pausa de 0,8 s e bordão normal) -> quadro da história. 'saida=2': sem bordão, só 1,08x (Lei 48); 'saida=3': 1,08x direto (a história decide onde acaba) */
const saida = (i: number) => (XV('saida', 1) === 3 ? i * 1.08 : XV('saida', 1) === 2 ? (i <= 1063 ? i * 1.08 : Math.min(1162, 1148.04 + (i - 1063) * 0.55)) : i < 1060 ? Math.min(1143, Math.round(i * 1.08)) : i < 1084 ? 1143 : Math.min(1264, Math.round(1144.5 + (i - 1083.72))));
(RIG as any).setElenco?.((f: number) => stage(f).people);   // HUMANO: o rig lê os quadros vizinhos
export const Video: React.FC = () => {
  const f0 = useCurrentFrame(), {width, height} = useVideoConfig(), f = X('saida') || XV('saida', 0) ? saida(f0 * XV('passo', 1)) : f0;
  const [ready, setReady] = useState(false);
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => { fontsReady.then(() => { setReady(true); continueRender(h); }); }, [h]);
  if (!ready) return null;
  return <Inner f={warp(f / 30) * 30} rt={f / 30} width={width} height={height} />;
};
/** ALT ZOOM: sobe reto (h) e só depois recua (g); o near cresce junto */
const altCam = (c: Cam, t: number): Cam => { const A = VG ? (STORY_LOOK as any).ALT?.(t) : null; if (!A || A.k <= 0) return c; const p = c.p.clone(); p.y += (A.p[1] - p.y) * A.h * (0.35 + 0.65 * A.k); p.x += (A.p[0] - p.x) * A.g; p.z += (A.p[2] - p.z) * A.g; const l = c.l.clone().lerp(new THREE.Vector3(...A.l), A.k), d = p.distanceTo(c.anchor);
  return {...c, p, l, fov: c.fov + (A.fov - c.fov) * A.k, roll: c.roll * (1 - A.k), yaw: c.yaw * (1 - A.k), pitch: c.pitch * (1 - A.k), focus: c.focus + (d - c.focus) * A.k, cInf: c.cInf * Math.pow(1 - A.k, 2), near: 0.05 + 7 * A.k * A.k} as Cam; };
const Inner: React.FC<{f: number; rt: number; width: number; height: number}> = ({f, rt, width, height}) => {
  const d = useSetData(), st = stage(f), cc = ((SETMOD as any).CAMERA ? (SETMOD as any).CAMERA(rt) : (STORY_LOOK as any).CAMERA ? (STORY_LOOK as any).CAMERA(rt) : altCam(camAt(rt), rt)) as Cam, cam = cc.p, k = moodAt(f), fl = flashAt(rt), vel = velocities(f, st), wd = walked(f, st);
  { const pt = carPitch(f, st); st.cars.forEach((c, i) => { (c as any).pitch = pt[i]; }); }
  const tod = todAt(f), FG = LOOK_FOG[tod];   // LOOK
  setCharTint(new THREE.Color(LOOK_CHAR_TINT[tod]).lerp(new THREE.Color('#a3aedb'), k));
  { const sh = shotAt(f), sw = st.extra.includes('sunsweep') ? (sh.t - 0.5) * 2 : 0; setFaceLight(tod, k, SUNH ? new THREE.Vector3(...SUNH(f / 30).off) : sunOffset(LOOK_LIGHT[tod].sunOff, sw)); }   // engine v2
  const bg = new THREE.Color(LOOK_BG[tod]).lerp(new THREE.Color('#1a2350'), k), fogC = new THREE.Color(FG.color).lerp(new THREE.Color('#1a2350'), k);
  const voice = (getInputProps() as any).voice !== false;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {voice && AUDIO.voice && <Audio src={staticFile(AUDIO.voice)} />}
      {AUDIO.bed && <Audio src={staticFile(AUDIO.bed)} />}
      <SfxTrack />
      <div style={{position: 'absolute', inset: 0, filter: [cc.blur > 0.5 ? `blur(${cc.blur}px)` : '', st.extra.includes('sepia') ? 'sepia(0.45) saturate(0.85) contrast(1.04)' : '', X('dopa') && !VG && !st.extra.includes('sepia') ? 'saturate(1.16) contrast(1.07) brightness(1.03)' : '', (STORY_LOOK as any).FILTER ? (STORY_LOOK as any).FILTER(rt) : ''].join(' ').trim() || undefined, transform: cc.blur > 0.5 ? `scale(${1 + cc.blur * 0.004})` : undefined}}>
      <ThreeCanvas width={width} height={height} shadows="percentage" gl={{antialias: false}} camera={{fov: 38, near: 0.05, far: 450}}>
        <color attach="background" args={[bg]} />
        {!X('nofog') && !VG && <fog attach="fog" args={[fogC, FG.near, FG.far]} />}
        <Rig c={cc} />{VG && <VSelect f={f} />}
        <Lights f={f} extra={st.extra} at={cc.anchor} />
        {(clearGround(), null)}
        <SetBefore {...({cc} as any)} d={d} f={f} st={st} cam={cam} vel={vel} tod={tod} />
        {st.people.map((p, i) => (!p.bg || Math.abs(p.p[0] - cam.x) < 32) && <Character key={i} c={p} f={f} cam={cam} vel={vel[i]} dist={wd[i]} />)}
        <SetAfter d={d} f={f} st={st} cam={cam} vel={vel} tod={tod} />
        <FX f={f} people={st.people} carts={st.carts} cam={cam} />
        <Post k={k} focus={cc.focus} cInf={cc.cInf} tod={tod} anchor={cc.anchor} />
      </ThreeCanvas>
      </div>
      {fl > 0 && <AbsoluteFill style={{backgroundColor: '#fff', opacity: fl}} />}
      {(SETMOD as any).Under ? React.createElement((SETMOD as any).Under, {f, width, height}) : null}
      <Caption f={f} width={width} height={height} />
      {(SETMOD as any).Overlay ? React.createElement((SETMOD as any).Overlay, {f, width, height}) : null}
    </AbsoluteFill>
  );
};

