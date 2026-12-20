// Shared world for the "imagina se fosse verdade" shorts: four sets in one scene.
//  CINEMA  (x 0, z 0)      lobby with snack counter          -> pipoca
//  BAKERY  (x 120, z 0)    street, padaria, oven, clothesline -> pao
//  WELL    (x -120, z 0)   field with a cut-away well         -> caracol
//  ROOM    (x 0, z 140)    small bedroom at night             -> meias
//  CAMPUS  (x 260, z 220)  faculdade: patio+chafariz, banheiro (+40), sala de aula (+80), bandejao (-45) -> serie-joaozinho
//    + cantina (+120) -> serie-joaozinho-4; sala 12 (+160) + corredor (+200) -> serie-joaozinho-5
//  NATAL   (x 250, z -180) sala da vó Cida, rua com loja de música + relógio (+50), shopping (+100) -> serie-natal
export const SETS = { cinema: [0, 0, 0], bakery: [120, 0, 0], well: [-120, 0, 0], room: [0, 0, 140], train: [0, 0, -240], school: [260, 0, 0], tower: [-260, 0, 0], river: [-260, 0, -420], campus: [260, 0, 220], natal: [250, 0, -180] };

export function buildWorld({ THREE, scene, P, T, toon, add, box, tbox }) {
  const world = new THREE.Group(); scene.add(world);
  const C = (c) => toon({ color: c });
  const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = P.tex(c); return t; };
  const signMat = (w, h, draw) => toon({ map: canvasTex(w, h, draw) });
  const font = (g, px, weight = 900) => { g.font = `${weight} ${px}px Arial Black, Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; };
  const inkText = (g, s, x, y, px, fill = '#fff', stroke = '#241726', lw = 0.16) => { font(g, px); g.lineJoin = 'round'; g.lineWidth = px * lw; g.strokeStyle = stroke; g.strokeText(s, x, y); g.fillStyle = fill; g.fillText(s, x, y); };
  const M = {
    grass: toon({ map: P.tex(P.grass(6), 30, 30) }), dirt: toon({ map: P.tex(P.dirt(7), 4, 4) }), stone: toon({ map: P.tex(P.stone(4), 1, 1) }),
    plaster: toon({ map: P.tex(P.plaster(8), 1, 1) }), plaster2: toon({ map: P.tex(P.plaster(18, 28), 1, 1) }), roof: toon({ map: P.tex(P.roof(9), 2, 2) }),
    plank: toon({ map: P.tex(P.planks(1), 1, 1) }), wood: C('#8a5a34'), woodDark: C('#5a3a24'), trunk: C('#6a4a32'), leaf: C('#5c9a3c'), leaf2: C('#4f8a36'),
    window: C('#2b3346'), road: C('#5d5a5e'), walk: C('#c9c0b0'), white: C('#f4efe6'), red: C('#c8302c'), yellow: C('#f2c23a'), blue: C('#3f6fb0'),
    metal: C('#9aa3ad'), black: C('#2a2430'), brick: toon({ map: P.tex(P.stone(21, 12, 55, 48, 96, 48), 1, 1) }), cream: C('#efe2c4'), carpet: C('#7a3a4a'),
  };
  const cyl = (rt, rb, h, n = 20) => new THREE.CylinderGeometry(rt, rb, h, n);
  const tree = (x, z, h = 5, y = 0, par = world) => { const g = new THREE.Group(); g.position.set(x, y, z); par.add(g); add(cyl(0.18, 0.26, h * 0.6, 8), M.trunk, 0, h * 0.3, 0, g); const c = add(new THREE.SphereGeometry(1, 12, 10), (x + z) % 2 ? M.leaf : M.leaf2, 0, h * 0.75, 0, g); c.scale.set(h * 0.38, h * 0.36, h * 0.38); return g; };
  const house = (x, z, w, d, h, rot, mat = M.plaster, roofCol, par = world) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; par.add(g);
    add(tbox(w, h, d, 2), mat, 0, h / 2, 0, g);
    const rf = add(new THREE.ConeGeometry(Math.hypot(w, d) / 2 + 0.5, 1.8, 4), roofCol ? C(roofCol) : M.roof, 0, h + 0.9, 0, g); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.hypot(w, d) * 1.414, 1, d / Math.hypot(w, d) * 1.414);
    add(box(0.9, 1.8, 0.1), M.woodDark, 0, 0.9, d / 2 + 0.03, g, { cast: false });
    for (const s of [-1, 1]) add(box(0.7, 0.8, 0.1), M.window, s * w * 0.3, h * 0.62, d / 2 + 0.03, g, { cast: false });
    return g;
  };
  // ground everywhere (the well set builds its own cut-away ground)
  const gnd = (x, z, w, d, mat = M.grass, y = 0) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, world, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  gnd(60, 60, 200, 200); gnd(60, -140, 200, 200); gnd(-60, 140, 200, 200); gnd(260, 0, 200, 600); gnd(-260, 60, 200, 600);
  gnd(-120, -60, 120, 100); gnd(-120, 80, 120, 140); gnd(-160 - 30, 0, 60, 30);
  // far hills + clouds
  const rt = P.rng(44);
  for (let i = 0; i < 18; i++) { const a = rt() * Math.PI * 2, d = 520 + rt() * 160; const h = add(new THREE.SphereGeometry(50 + rt() * 40, 20, 10), i % 2 ? C('#7aa64c') : C('#86ad60'), Math.cos(a) * d, -14, Math.sin(a) * d, world, { cast: false }); h.scale.y = 0.45 + rt() * 0.3; }
  const clouds = [];
  { const r = P.rng(90); for (let i = 0; i < 16; i++) {
    const c = document.createElement('canvas'); c.width = 600; c.height = 400; const pen = new T.Pen(c.getContext('2d')); pen.ol = 0;
    pen.g.translate(300, 200); pen.g.scale(1.4, 1.2); pen.g.translate(-300, -200); T.fxCloud(pen, i + 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.667), new THREE.MeshBasicMaterial({ map: P.tex(c), transparent: true, fog: false, depthWrite: false }));
    const a = r() * Math.PI * 2, d = 650 + r() * 250; m.position.set(Math.cos(a) * d, 120 + r() * 160, Math.sin(a) * d); m.scale.setScalar(160 + r() * 140);
    m.userData.ndSkip = true; m.renderOrder = -1; scene.add(m); clouds.push(m);
  } }

  // ================= CINEMA lobby =================
  {
    const g = new THREE.Group(); g.position.set(...SETS.cinema); world.add(g);
    const tiles = canvasTex(256, 256, (x) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#2c2a44' : '#c8b48a'; x.fillRect(i * 64, j * 64, 64, 64); } });
    tiles.repeat.set(6, 4); const fl = add(new THREE.PlaneGeometry(16, 12), toon({ map: tiles }), 0, 0.01, 0, g, { cast: false }); fl.rotation.x = -Math.PI / 2;
    const wallM = toon({ map: canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#7a2434'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#86283a' : '#6e1f2e'; x.fillRect(i * 32, 0, 32, h); } }) });
    wallM.map.repeat.set(2, 1);
    add(box(16, 6, 0.3), wallM, 0, 3, -6, g); for (const s of [-1, 1]) add(box(0.3, 6, 12), wallM, s * 8, 3, 0, g);
    // big menu board
    add(box(7.2, 2.2, 0.12), signMat(1024, 312, (x, w, h) => { x.fillStyle = '#1d1b2c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2c23a'; x.lineWidth = 14; x.strokeRect(10, 10, w - 20, h - 20);
      inkText(x, 'PIPOCA  +  REFRI', w / 2, 95, 92, '#f2c23a'); inkText(x, 'COMBO  R$ 11', w / 2, 220, 96, '#ffffff'); }), 0, 4.25, -5.8, g);
    // posters
    for (const [px, col, t] of [[-5.6, '#2f6fb0', 'EM BREVE'], [5.6, '#3a8a4a', 'HOJE']]) add(box(1.8, 2.6, 0.08), signMat(256, 370, (x, w, h) => { x.fillStyle = col; x.fillRect(0, 0, w, h); x.fillStyle = '#f2c23a'; x.beginPath(); x.arc(w / 2, 150, 70, 0, 7); x.fill(); inkText(x, t, w / 2, 300, 44); }), px, 2.8, -5.8, g);
    // counter
    add(tbox(8, 1.1, 1.1, 1), toon({ map: canvasTex(256, 64, (x, w, h) => { x.fillStyle = '#d23a32'; x.fillRect(0, 0, w, h); x.fillStyle = '#f4efe6'; for (let i = 0; i < 8; i++) x.fillRect(i * 32, 0, 14, h); }) }), 0, 0.55, -2.6, g);
    add(box(8.2, 0.12, 1.3), M.cream, 0, 1.16, -2.6, g);
    // popcorn machine
    const pm = new THREE.Group(); pm.position.set(-2.8, 1.22, -2.8); g.add(pm);
    add(box(1.0, 0.25, 0.8), M.red, 0, 0.12, 0, pm); add(box(1.0, 1.0, 0.8), new THREE.MeshToonMaterial({ gradientMap: undefined, color: '#fff6d8', transparent: true, opacity: 0.55 }), 0, 0.75, 0, pm, { cast: false });
    add(box(1.05, 0.2, 0.85), M.red, 0, 1.35, 0, pm); for (let i = 0; i < 26; i++) add(new THREE.SphereGeometry(0.07, 6, 5), M.white, (P.rng(i + 3)() - 0.5) * 0.85, 0.32 + P.rng(i + 9)() * 0.25, (P.rng(i + 5)() - 0.5) * 0.6, pm, { cast: false });
    // register
    add(box(0.6, 0.35, 0.5), M.black, 3.0, 1.4, -2.7, g); add(box(0.5, 0.25, 0.05), C('#7fd0a0'), 3.0, 1.62, -2.48, g);
    // combo props on counter (popcorn bucket + soda) at x 0.2
    const bucketTex = canvasTex(256, 128, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f4efe6' : '#d23a32'; x.fillRect(i * 32, 0, 32, h); } });
    const combo = new THREE.Group(); combo.position.set(-0.2, 1.22, -2.55); g.add(combo);
    add(cyl(0.2, 0.14, 0.4, 20), toon({ map: bucketTex }), -0.22, 0.2, 0, combo);
    for (let i = 0; i < 16; i++) { const r = P.rng(70 + i); add(new THREE.SphereGeometry(0.055, 7, 6), C('#fff1c4'), -0.22 + (r() - 0.5) * 0.28, 0.42 + r() * 0.07, (r() - 0.5) * 0.28, combo, { cast: false }); }
    add(cyl(0.12, 0.095, 0.36, 18), C('#3f6fb0'), 0.2, 0.18, 0, combo); add(cyl(0.125, 0.125, 0.04, 18), M.white, 0.2, 0.38, 0, combo);
    const straw = add(cyl(0.015, 0.015, 0.3, 6), C('#f2c23a'), 0.23, 0.5, 0, combo); straw.rotation.z = -0.25;
    // staff platform behind the counter
    add(box(8, 0.3, 2.4), M.woodDark, 0, 0.15, -4.4, g);
    // ropes / stanchions for the queue
    for (let i = 0; i < 5; i++) { add(cyl(0.05, 0.05, 1.0, 8), C('#d9b04a'), -3 + i * 1.5, 0.5, 1.8, g); add(cyl(0.18, 0.2, 0.06, 12), C('#d9b04a'), -3 + i * 1.5, 0.03, 1.8, g); }
    for (let i = 0; i < 4; i++) { const r = add(cyl(0.04, 0.04, 1.5, 6), C('#a0202a'), -2.25 + i * 1.5, 0.9, 1.8, g); r.rotation.z = Math.PI / 2; }
    // ceiling lights strip (visual only)
    for (let i = -2; i <= 2; i++) add(box(1.2, 0.08, 0.4), C('#fff2c8'), i * 3, 5.9, -2, g, { cast: false });
  }

  // ================= BAKERY street =================
  const bak = new THREE.Group(); bak.position.set(...SETS.bakery); world.add(bak);
  let ovenGlow, ovenDoor, ovenSmoke = [], clothes, rainGroup;
  {
    const g = bak;
    const rd = add(new THREE.PlaneGeometry(80, 7), M.road, 0, 0.012, 4, g, { cast: false }); rd.rotation.x = -Math.PI / 2;
    const sw = add(new THREE.PlaneGeometry(80, 3), M.walk, 0, 0.02, -0.5, g, { cast: false }); sw.rotation.x = -Math.PI / 2;
    // bakery facade
    const fac = toon({ map: canvasTex(512, 384, (x, w, h) => { x.fillStyle = '#f0d6a8'; x.fillRect(0, 0, w, h); x.fillStyle = '#e4c592'; for (let i = 0; i < 12; i++) x.fillRect(0, i * 32, w, 3); }) });
    add(tbox(10, 6, 6, 2), fac, 0, 3, -5, g);
    add(box(10.6, 0.5, 6.6), M.woodDark, 0, 6.2, -5, g);
    add(box(6.8, 1.3, 0.15), signMat(1024, 196, (x, w, h) => { x.fillStyle = '#7a3a22'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2c23a'; x.lineWidth = 12; x.strokeRect(8, 8, w - 16, h - 16); inkText(x, 'PADARIA DO JUVENAL', w / 2, 70, 74, '#f8e6b8'); inkText(x, 'PÃO DE AMANHÃ', w / 2, 152, 58, '#f2c23a'); }), 0, 5.2, -1.93, g);
    // awning (striped), window with breads, door
    const aw = add(box(8.4, 0.12, 1.8), toon({ map: canvasTex(256, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f4efe6' : '#c8302c'; x.fillRect(i * 32, 0, 32, h); } }) }), 0, 3.85, -1.2, g); aw.rotation.x = 0.28;
    add(box(4.2, 2.2, 0.1), C('#ffe9b8'), -1.9, 1.9, -1.96, g, { cast: false });
    for (let i = 0; i < 6; i++) { const b = add(new THREE.CapsuleGeometry(0.16, 0.42, 4, 8), C('#c98a3e'), -3.3 + i * 0.55, 1.15, -1.9, g); b.rotation.z = Math.PI / 2; }
    for (let i = 0; i < 5; i++) { const b = add(new THREE.SphereGeometry(0.2, 10, 8), C('#d89a4a'), -3.1 + i * 0.62, 1.95, -1.9, g); b.scale.y = 0.7; }
    add(box(1.3, 2.5, 0.12), M.woodDark, 2.6, 1.25, -1.95, g); add(box(0.9, 1.2, 0.05), C('#ffe9b8'), 2.6, 1.7, -1.88, g, { cast: false });
    // neighbouring houses + trees
    const rh = P.rng(12);
    [[-13, -6], [-22, -7], [13, -6], [22, -7], [-30, -8], [31, -8]].forEach(([x, z], i) => house(x, z, 6 + rh() * 2, 5, 4.5 + rh() * 2.5, 0, i % 2 ? M.plaster : M.plaster2, ['#c86a4a', '#5a7ab0', '#b85a6a', '#6a9a5a'][i % 4], g));
    [[-17, 9], [-6, 11], [8, 10], [19, 9], [-26, 12], [28, 12]].forEach(([x, z], i) => house(x, z, 6, 5, 4 + (i % 3), Math.PI, i % 2 ? M.plaster2 : M.plaster, ['#5a7ab0', '#c86a4a', '#6a9a5a'][i % 3], g));
    for (const [x, z] of [[-8, 1.5], [8, 1.5], [-18, 1.5], [18, 1.5]]) tree(x, z, 4.5, 0, g);
    // brick oven (cut-away kitchen) at the bakery side yard
    const ov = new THREE.Group(); ov.position.set(14, 0, -18); g.add(ov);
    const kfl = add(new THREE.PlaneGeometry(14, 10), M.plank, 0, 0.02, 0, ov, { cast: false }); kfl.rotation.x = -Math.PI / 2;
    add(box(14, 5, 0.3), M.plaster, 0, 2.5, -5, ov); add(box(0.3, 5, 10), M.plaster2, -7, 2.5, 0, ov);
    add(tbox(4.4, 1.2, 3.4, 1), M.brick, 0, 0.6, -3, ov);
    const dome = add(new THREE.SphereGeometry(2.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.brick, 0, 1.2, -3.1, ov); dome.scale.set(1, 0.85, 0.8);
    add(cyl(0.3, 0.35, 2.2, 10), M.brick, 0.9, 3.4, -3.9, ov);
    ovenGlow = add(new THREE.CircleGeometry(0.75, 20, 0, Math.PI), new THREE.MeshBasicMaterial({ color: '#ff8a2a', fog: false }), 0, 1.22, -1.36, ov, { cast: false });
    ovenDoor = add(new THREE.CircleGeometry(0.8, 20, 0, Math.PI), M.black, 0, 1.22, -1.34, ov, { cast: false });
    // workbench + shelf with books (fix-it night)
    add(box(3.2, 1.0, 1.2), M.wood, -4.2, 0.5, -3.5, ov); add(box(3.4, 0.1, 1.3), M.woodDark, -4.2, 1.05, -3.5, ov);
    for (let i = 0; i < 7; i++) { const b = add(box(0.5, 0.12 + (i % 3) * 0.03, 0.7), C(['#c8302c', '#3f6fb0', '#3a8a4a', '#f2c23a'][i % 4]), -4.9 + (i % 3) * 0.65, 1.16 + Math.floor(i / 3) * 0.14, -3.5, ov); b.rotation.y = i * 0.4; }
    add(box(0.12, 0.6, 0.12), M.metal, -3.0, 1.4, -3.3, ov);
    // clothesline in a back yard (Dona Lurdes)
    clothes = new THREE.Group(); clothes.position.set(-16, 0, -18); g.add(clothes);
    const yard = add(new THREE.PlaneGeometry(14, 10), M.grass, 0, 0.02, 0, clothes, { cast: false }); yard.rotation.x = -Math.PI / 2;
    for (const s of [-1, 1]) add(cyl(0.08, 0.08, 2.6, 8), M.wood, s * 3.2, 1.3, -1, clothes);
    const line = add(cyl(0.02, 0.02, 6.4, 6), M.white, 0, 2.45, -1, clothes); line.rotation.z = Math.PI / 2;
    house(-16, -23.5, 8, 4, 4, 0, M.plaster2, '#b85a6a', g); // backdrop house behind the line
  }

  // ================= WELL (cut-away) =================
  const wellG = new THREE.Group(); wellG.position.set(...SETS.well); world.add(wellG);
  const WELL = { r: 1.35, depth: 10 };
  {
    const g = wellG, R = WELL.r, D = WELL.depth;
    const soilTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#7a5434'; x.fillRect(0, 0, w, h); const r = P.rng(5); for (let i = 0; i < 220; i++) { x.fillStyle = r() > 0.5 ? '#6a4628' : '#8a6040'; x.beginPath(); x.ellipse(r() * w, r() * h, 3 + r() * 9, 2 + r() * 5, r() * 3, 0, 7); x.fill(); } for (let i = 0; i < 18; i++) { x.fillStyle = '#9a8a7a'; x.beginPath(); x.ellipse(r() * w, r() * h, 6 + r() * 10, 4 + r() * 6, 0, 0, 7); x.fill(); } });
    const soil = (w, h, d) => { const t = soilTex.clone(); t.needsUpdate = true; t.repeat.set(w / 4, h / 4); return toon({ map: t }); };
    const L = 30, Dp = 12;
    add(box(L, D + 1, Dp), soil(L, D + 1, Dp), -(L / 2 + R), -(D + 1) / 2, -Dp / 2, g);
    add(box(L, D + 1, Dp), soil(L, D + 1, Dp), (L / 2 + R), -(D + 1) / 2, -Dp / 2, g);
    add(box(2 * R, 1, Dp), soil(2 * R, 1, Dp), 0, -D - 0.5, -Dp / 2, g);
    add(box(2 * R, D, Dp - R), soil(2 * R, D, Dp - R), 0, -D / 2, -R - (Dp - R) / 2, g);
    // grass caps on top
    for (const [x, w] of [[-(L / 2 + R), L], [(L / 2 + R), L]]) { const t = add(new THREE.PlaneGeometry(w, Dp), M.grass, x, 0.01, -Dp / 2, g, { cast: false }); t.rotation.x = -Math.PI / 2; }
    { const t = add(new THREE.PlaneGeometry(2 * R, Dp - R), M.grass, 0, 0.01, -R - (Dp - R) / 2, g, { cast: false }); t.rotation.x = -Math.PI / 2; }
    // grass strip lip on the cut face
    add(box(2 * L + 2 * R, 0.25, 0.1), C('#5c9a3c'), 0, -0.12, 0.02, g, { cast: false });
    // shaft: stone half cylinder (inner face)
    const shaftTex = P.tex(P.stone(4), 3, 5);
    const shaft = add(new THREE.CylinderGeometry(R, R, D, 32, 1, true, Math.PI / 2, Math.PI), toon({ map: shaftTex, side: THREE.BackSide }), 0, -D / 2, 0, g);
    // water at the bottom
    const wt = add(new THREE.CircleGeometry(R, 24, 0, Math.PI), C('#3a7a9a'), 0, -D + 0.05, 0, g, { cast: false }); wt.rotation.x = -Math.PI / 2; wt.rotation.z = Math.PI;
    // rim above ground (stone ring) + roof posts + crank
    add(new THREE.CylinderGeometry(R + 0.3, R + 0.3, 0.9, 32, 1, true, Math.PI / 2, Math.PI), toon({ map: P.tex(P.stone(4), 3, 1), side: THREE.DoubleSide }), 0, 0.45, 0, g);
    add(new THREE.TorusGeometry(R + 0.15, 0.17, 8, 32, Math.PI), M.stone, 0, 0.9, 0, g).rotation.x = -Math.PI / 2;
    for (const s of [-1, 1]) add(box(0.22, 3.2, 0.22), M.wood, s * (R + 0.2), 1.6, -0.6, g);
    const rf = add(new THREE.ConeGeometry(2.6, 1.2, 4), M.roof, 0, 3.75, -0.6, g); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, 0.6);
    const crank = add(cyl(0.08, 0.08, 2 * R + 0.6, 8), M.woodDark, 0, 2.7, -0.6, g); crank.rotation.z = Math.PI / 2;
    // ruler on the shaft wall (0..10 m)
    const rulerTex = canvasTex(64, 1024, (x, w, h) => { x.fillStyle = '#f2d28a'; x.fillRect(0, 0, w, h); x.fillStyle = '#241726'; for (let i = 0; i <= 10; i++) { const y = h - i * h / 10.4 - 10; x.fillRect(0, y, 40, 6); font(x, 26); x.fillText(String(i), 50, y - 2 + (i === 0 ? -10 : 14)); } });
    add(box(0.28, D, 0.06), toon({ map: rulerTex }), R - 0.38, -D / 2, -0.85, g, { cast: false }).rotation.y = -0.65;
    // buckets on the grass with numbers
    const bk = (x, n, col) => { const b = new THREE.Group(); b.position.set(x, 0, -1.2); g.add(b); add(cyl(0.42, 0.32, 0.7, 18), C(col), 0, 0.35, 0, b); add(new THREE.TorusGeometry(0.38, 0.03, 6, 20, Math.PI), M.metal, 0, 0.72, 0, b);
      add(box(0.55, 0.42, 0.04), signMat(128, 96, (x2, w, h) => { x2.fillStyle = '#f4efe6'; x2.fillRect(0, 0, w, h); inkText(x2, n, w / 2, h / 2 + 4, 70, '#241726', '#241726', 0); }), 0, 0.38, 0.4, b, { cast: false }); return b; };
    bk(3.6, '7', '#3f6fb0'); bk(4.5, '8', '#3a8a4a'); bk(5.4, '10', '#c8302c');
    // field trees + fence
    for (const [x, z] of [[-9, -6], [-14, -9], [10, -8], [16, -5], [-22, -12], [22, -11], [-6, -14], [7, -15]]) tree(x, z, 5 + (x % 3), 0, g);
    for (let i = 0; i < 14; i++) add(box(0.12, 1, 0.12), M.wood, -14 + i * 2.2, 0.5, -10, g);
    add(box(30, 0.1, 0.08), M.wood, 0.3, 0.8, -10, g);
  }

  // ================= ROOM (night) =================
  const room = new THREE.Group(); room.position.set(...SETS.room); world.add(room);
  let torch, taxiLight, lampOn;
  {
    const g = room;
    const fl = add(new THREE.PlaneGeometry(8, 7), M.plank, 0, 0.01, 0, g, { cast: false }); fl.rotation.x = -Math.PI / 2;
    const wallM = toon({ map: canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#6f8fb8'; x.fillRect(0, 0, w, h); x.fillStyle = '#7d9cc4'; for (let i = 0; i < 8; i++) x.fillRect(i * 32, 0, 12, h); }) });
    add(box(8, 4, 0.2), wallM, 0, 2, -3.5, g); add(box(0.2, 4, 7), wallM, -4, 2, 0, g); add(box(0.2, 4, 7), wallM, 4, 2, 0, g);
    // window on back wall with night sky
    add(box(1.8, 1.4, 0.06), new THREE.MeshBasicMaterial({ color: '#1a2450' }), 2.2, 2.4, -3.38, g, { cast: false });
    add(box(1.95, 0.12, 0.12), M.white, 2.2, 3.12, -3.36, g); add(box(1.95, 0.12, 0.12), M.white, 2.2, 1.68, -3.36, g); add(box(0.1, 1.5, 0.12), M.white, 2.2, 2.4, -3.36, g);
    taxiLight = add(new THREE.CircleGeometry(0.22, 16), new THREE.MeshBasicMaterial({ color: '#fff3a0' }), 1.9, 1.95, -3.34, g, { cast: false });
    // bed
    add(box(2.2, 0.5, 3.2), M.wood, -2.5, 0.25, -1.6, g); add(box(2.1, 0.3, 3.0), C('#e9e2f2'), -2.5, 0.62, -1.6, g); add(box(2.1, 0.2, 2.0), C('#c85a6a'), -2.5, 0.82, -1.1, g); add(box(1.2, 0.25, 0.6), M.white, -2.5, 0.88, -2.8, g); add(box(2.2, 1.2, 0.15), M.wood, -2.5, 0.8, -3.2, g);
    // dresser with an open drawer
    add(box(1.8, 1.5, 0.8), M.wood, 1.6, 0.75, -2.9, g);
    for (let i = 0; i < 3; i++) add(box(1.6, 0.36, 0.05), M.woodDark, 1.6, 0.35 + i * 0.45, -2.48, g);
    const dr = new THREE.Group(); dr.position.set(1.6, 1.25, -2.1); g.add(dr);
    add(box(1.6, 0.06, 0.7), M.wood, 0, -0.17, 0, dr); add(box(1.6, 0.38, 0.05), M.woodDark, 0, 0, 0.36, dr); for (const s of [-1, 1]) add(box(0.05, 0.36, 0.7), M.wood, s * 0.78, 0, 0, dr);
    add(box(1.5, 0.02, 0.6), C('#3a3040'), 0, -0.13, 0, dr, { cast: false });
    // lamp (off) + rug + door
    add(cyl(0.05, 0.05, 1.2, 8), M.metal, 0.4, 0.6, -3.0, g); lampOn = add(cyl(0.2, 0.32, 0.35, 12), C('#f2e6c4'), 0.4, 1.3, -3.0, g);
    const rug = add(new THREE.CircleGeometry(1.4, 24), M.carpet, 0.2, 0.02, -0.4, g, { cast: false }); rug.rotation.x = -Math.PI / 2;
    add(box(1.0, 2.2, 0.1), M.woodDark, -3.94, 1.1, 1.2, g).rotation.y = Math.PI / 2;
    // phone torch
    torch = new THREE.SpotLight('#fff4d8', 0, 9, 0.45, 0.6, 1.2); torch.castShadow = false; scene.add(torch); scene.add(torch.target);
  }


  // ================= TRAIN (exterior on rails, car interior, beach, church) =================
  const trainG = new THREE.Group(); trainG.position.set(...SETS.train); world.add(trainG);
  const trainMove = new THREE.Group(); trainG.add(trainMove);
  {
    const g = trainG;
    // rails along x
    for (const z of [-0.75, 0.75]) add(box(400, 0.12, 0.12), M.metal, 0, 0.12, z, g);
    for (let i = -100; i < 100; i++) add(box(0.3, 0.08, 2.2), M.woodDark, i * 2, 0.04, 0, g, { cast: false });
    // the train (moves along x by state)
    const carTex = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#2f6a5a'; x.fillRect(0, 0, w, h); x.fillStyle = '#f2c23a'; x.fillRect(0, 180, w, 14);
      for (let i = 0; i < 6; i++) { x.fillStyle = '#ffe9a0'; x.fillRect(20 + i * 82, 50, 60, 70); x.strokeStyle = '#1d2b28'; x.lineWidth = 6; x.strokeRect(20 + i * 82, 50, 60, 70); } });
    for (let c = 0; c < 3; c++) { add(tbox(11, 3.2, 3, 2), toon({ map: carTex }), -6 - c * 11.6, 2.0, 0, trainMove); add(box(11.2, 0.3, 3.2), M.black, -6 - c * 11.6, 3.7, 0, trainMove);
      for (const wx of [-4, 4]) for (const wz of [-1.1, 1.1]) { const wh = add(cyl(0.45, 0.45, 0.25, 14), M.black, -6 - c * 11.6 + wx, 0.5, wz, trainMove); wh.rotation.x = Math.PI / 2; } }
    // locomotive
    add(box(6, 2.6, 2.8), C('#c8302c'), 5.5, 1.9, 0, trainMove); add(box(3, 3.6, 3.0), C('#a82a26'), 3.2, 2.4, 0, trainMove);
    add(box(1.6, 1.2, 0.05), C('#ffe9a0'), 3.2, 3.0, 1.52, trainMove, { cast: false });
    add(cyl(0.4, 0.5, 1.4, 12), M.black, 7.4, 3.6, 0, trainMove); add(new THREE.SphereGeometry(0.35, 12, 8), C('#fff3a0'), 8.55, 2.2, 0, trainMove);
    for (const wx of [4, 7]) for (const wz of [-1.1, 1.1]) { const wh = add(cyl(0.55, 0.55, 0.25, 14), M.black, wx, 0.6, wz, trainMove); wh.rotation.x = Math.PI / 2; }
    for (const [x, z] of [[-30, -12], [-12, -16], [8, -14], [26, -11], [-44, 12], [40, 14]]) tree(x, z, 5, 0, g);
    // car interior (cut-away, open towards +z) at z -30
    const ci = new THREE.Group(); ci.position.set(0, 0, -30); g.add(ci);
    const fl = add(new THREE.PlaneGeometry(14, 4), M.plank, 0, 0.02, 0, ci, { cast: false }); fl.rotation.x = -Math.PI / 2;
    const wallT = canvasTex(1024, 256, (x, w, h) => { x.fillStyle = '#7a4a3a'; x.fillRect(0, 0, w, h); x.fillStyle = '#6a3c2e'; x.fillRect(0, 170, w, 86);
      for (let i = 0; i < 6; i++) { x.fillStyle = '#16204a'; x.fillRect(40 + i * 165, 40, 120, 100); x.fillStyle = '#f4f0d8'; x.beginPath(); x.arc(60 + i * 165 + (i * 37 % 80), 60 + (i * 13 % 50), 3, 0, 7); x.fill(); x.strokeStyle = '#d9b04a'; x.lineWidth = 8; x.strokeRect(40 + i * 165, 40, 120, 100); } });
    add(box(14, 3.2, 0.2), toon({ map: wallT }), 0, 1.6, -2.0, ci); add(box(14, 0.2, 4.2), C('#5a3a2a'), 0, 3.25, 0, ci, { cast: false });
    for (const sx of [-7, 7]) add(box(0.2, 3.2, 4), C('#6a3c2e'), sx, 1.6, 0, ci);
    for (let i = 0; i < 5; i++) { const x = -5.6 + i * 2.8; add(box(1.6, 0.45, 0.9), C('#8a2a3a'), x, 0.45, -1.3, ci); add(box(1.6, 1.0, 0.18), C('#8a2a3a'), x, 1.1, -1.72, ci); add(box(0.08, 0.5, 0.08), M.metal, x - 0.7, 0.2, -1.0, ci); add(box(0.08, 0.5, 0.08), M.metal, x + 0.7, 0.2, -1.0, ci); }
    for (let i = 0; i < 4; i++) add(new THREE.SphereGeometry(0.14, 10, 8), C('#fff2c8'), -4.5 + i * 3, 3.05, -0.5, ci, { cast: false });
    // beach at x +60
    const be = new THREE.Group(); be.position.set(60, 0, -30); g.add(be);
    const sand = add(new THREE.PlaneGeometry(40, 30), C('#f0d8a0'), 0, 0.03, 0, be, { cast: false }); sand.rotation.x = -Math.PI / 2;
    const sea = add(new THREE.PlaneGeometry(80, 40), C('#3fa0c8'), 0, 0.05, -24, be, { cast: false }); sea.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 6; i++) { const f = add(box(8, 0.06, 0.4), M.white, -18 + i * 7, 0.07, -4.2 - (i % 2) * 0.5, be, { cast: false }); }
    for (const [x, z] of [[-6, -1], [7, 1]]) { const p = new THREE.Group(); p.position.set(x, 0, z); be.add(p); const tr = add(cyl(0.15, 0.22, 4.5, 8), M.trunk, 0, 2.25, 0, p); tr.rotation.z = 0.15;
      for (let k = 0; k < 6; k++) { const l = add(new THREE.SphereGeometry(1, 8, 6), M.leaf, Math.cos(k) * 1.1 + 0.6, 4.5, Math.sin(k) * 1.1, p); l.scale.set(1.3, 0.25, 0.5); l.rotation.y = k; } }
    add(new THREE.CylinderGeometry(1.4, 0.02, 0.4, 16), C('#e0302c'), 2.5, 2.2, -1, be); add(cyl(0.04, 0.04, 2.2, 6), M.white, 2.5, 1.1, -1, be);
    // church at x -60
    const ch = new THREE.Group(); ch.position.set(-60, 0, -30); g.add(ch);
    const cf = add(new THREE.PlaneGeometry(14, 14), C('#c8b48a'), 0, 0.02, 0, ch, { cast: false }); cf.rotation.x = -Math.PI / 2;
    add(box(14, 7, 0.3), M.plaster, 0, 3.5, -5, ch); for (const sx of [-7, 7]) add(box(0.3, 7, 14), M.plaster2, sx, 3.5, 0, ch);
    add(box(2.4, 3.6, 0.1), canvasTex ? toon({ map: canvasTex(128, 192, (x, w, h) => { const c = ['#c8302c', '#3f6fb0', '#f2c23a', '#3a8a4a']; for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { x.fillStyle = c[(i + j) % 4]; x.fillRect(i * 32, j * 32, 32, 32); } }) }) : M.blue, 0, 4.2, -4.82, ch, { cast: false });
    add(box(3, 1.0, 1.0), M.white, 0, 0.5, -3.4, ch); add(box(3.2, 0.1, 1.1), C('#d9b04a'), 0, 1.02, -3.4, ch);
    for (const sx of [-1.2, 1.2]) { add(cyl(0.2, 0.15, 0.5, 10), C('#d9b04a'), sx, 1.3, -3.4, ch); add(new THREE.SphereGeometry(0.3, 10, 8), C('#f4a0b8'), sx, 1.7, -3.4, ch); }
    const rug = add(new THREE.PlaneGeometry(1.6, 12), M.red, 0, 0.03, 1.5, ch, { cast: false }); rug.rotation.x = -Math.PI / 2;
    for (let r = 0; r < 4; r++) for (const sx of [-3.2, 3.2]) { add(box(3.4, 0.5, 0.6), M.wood, sx, 0.5, -0.6 + r * 1.8, ch); add(box(3.4, 0.9, 0.12), M.woodDark, sx, 0.9, -0.3 + r * 1.8, ch); }
    // locomotive cab interior at z -60
    const cb = new THREE.Group(); cb.position.set(0, 0, -60); g.add(cb);
    const cbf = add(new THREE.PlaneGeometry(5, 4), M.metal, 0, 0.02, 0, cb, { cast: false }); cbf.rotation.x = -Math.PI / 2;
    add(box(5, 3.2, 0.2), C('#a82a26'), 0, 1.6, -2, cb); add(box(3.0, 1.2, 0.05), new THREE.MeshBasicMaterial({ color: '#16204a' }), 0, 2.3, -1.88, cb, { cast: false });
    for (const sx of [-2.5, 2.5]) add(box(0.2, 3.2, 4), C('#8a2420'), sx, 1.6, 0, cb);
    add(box(3.2, 1.0, 0.7), M.black, 0, 0.9, -1.5, cb); for (let i = 0; i < 4; i++) add(cyl(0.14, 0.14, 0.05, 14), C('#fff2c8'), -1.1 + i * 0.7, 1.25, -1.13, cb).rotation.x = Math.PI / 2;
    const lev = add(cyl(0.05, 0.05, 0.8, 8), M.metal, 1.2, 1.6, -1.3, cb); lev.rotation.z = 0.4;
  }

  // ================= SCHOOL (classroom, courtyard, canteen, white void) =================
  const schoolG = new THREE.Group(); schoolG.position.set(...SETS.school); world.add(schoolG);
  const schoolParts = {};
  {
    const g = schoolG;
    // classroom at origin, open to +z
    const cr = new THREE.Group(); g.add(cr); schoolParts.classroom = cr;
    const fl = add(new THREE.PlaneGeometry(12, 10), M.plank, 0, 0.02, 0, cr, { cast: false }); fl.rotation.x = -Math.PI / 2;
    const wT = toon({ map: canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#e8d8a8'; x.fillRect(0, 0, w, h); x.fillStyle = '#7ab0a0'; x.fillRect(0, 170, w, 86); }) });
    add(box(12, 4, 0.2), wT, 0, 2, -5, cr); for (const sx of [-6, 6]) add(box(0.2, 4, 10), wT, sx, 2, 0, cr);
    add(box(5, 2, 0.1), C('#2f4a3a'), 0, 2.2, -4.85, cr); add(box(5.2, 0.12, 0.2), M.wood, 0, 1.15, -4.8, cr);
    add(box(1.6, 0.8, 0.8), M.wood, -3.5, 0.4, -3.6, cr);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = -3 + c * 3, z = -1.6 + r * 2.0; add(box(1.2, 0.08, 0.7), C('#d9b07a'), x, 0.75, z, cr); add(box(0.08, 0.75, 0.08), M.metal, x - 0.5, 0.37, z, cr); add(box(0.08, 0.75, 0.08), M.metal, x + 0.5, 0.37, z, cr);
      add(box(0.5, 0.04, 0.4), M.white, x + 0.1, 0.8, z, cr, { cast: false }); }
    add(cyl(0.3, 0.3, 0.1, 16), C('#d9b04a'), 4.5, 3.4, -4.85, cr).rotation.x = Math.PI / 2;
    // courtyard (quadra) at +40
    const pt = new THREE.Group(); pt.position.set(40, 0, 0); g.add(pt); schoolParts.courtyard = pt;
    const qd = add(new THREE.PlaneGeometry(20, 12), toon({ map: canvasTex(512, 320, (x, w, h) => { x.fillStyle = '#3f8a6a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#ffffff'; x.lineWidth = 6; x.strokeRect(20, 20, w - 40, h - 40); x.beginPath(); x.moveTo(w / 2, 20); x.lineTo(w / 2, h - 20); x.stroke(); x.beginPath(); x.arc(w / 2, h / 2, 50, 0, 7); x.stroke(); }) }), 0, 0.03, -2, pt, { cast: false }); qd.rotation.x = -Math.PI / 2;
    for (const sx of [-9.5, 9.5]) { add(box(0.12, 1.6, 0.12), M.white, sx, 0.8, -3, pt); add(box(0.12, 1.6, 0.12), M.white, sx, 0.8, -1, pt); add(box(0.12, 0.12, 2.1), M.white, sx, 1.6, -2, pt); }
    house(0, -14, 22, 6, 6, 0, M.plaster, '#c86a4a', pt);
    add(box(6, 1.2, 0.15), signMat(768, 152, (x, w, h) => { x.fillStyle = '#3f6fb0'; x.fillRect(0, 0, w, h); inkText(x, 'ESCOLA', w / 2, h / 2, 100, '#f2c23a'); }), 0, 5.3, -10.9, pt);
    // canteen at +80
    const cn = new THREE.Group(); cn.position.set(80, 0, 0); g.add(cn); schoolParts.canteen = cn;
    const cfl = add(new THREE.PlaneGeometry(12, 10), M.walk, 0, 0.02, 0, cn, { cast: false }); cfl.rotation.x = -Math.PI / 2;
    add(box(12, 4, 0.2), M.plaster2, 0, 2, -5, cn); add(box(8, 1.1, 1), C('#d9b04a'), 0, 0.55, -3.2, cn);
    add(box(5, 1.0, 0.12), signMat(640, 128, (x, w, h) => { x.fillStyle = '#c8302c'; x.fillRect(0, 0, w, h); inkText(x, 'CANTINA', w / 2, h / 2, 90, '#ffffff'); }), 0, 3.2, -4.85, cn);
    for (let i = 0; i < 5; i++) add(new THREE.SphereGeometry(0.2, 10, 8), C(['#f2c23a', '#e0302c', '#3a8a4a'][i % 3]), -2 + i, 1.25, -3.2, cn);
    // white void at -80 (big white disk)
    const vd = new THREE.Group(); vd.position.set(-80, 0, 0); g.add(vd); schoolParts.void = vd;
    const vf = add(new THREE.CircleGeometry(40, 32), new THREE.MeshBasicMaterial({ color: '#fbfbf6' }), 0, 0.05, 0, vd, { cast: false }); vf.rotation.x = -Math.PI / 2;
  }


  // ================= TOWER (age building: cut-away stairwell, 12 floors + 2 garage levels) =================
  const towerG = new THREE.Group(); towerG.position.set(...SETS.tower); world.add(towerG);
  {
    const g = towerG, FH = 3.2, NF = 12;
    // exterior tower (behind, for the hook) at z -30
    const ext = new THREE.Group(); ext.position.set(60, 0, -20); g.add(ext);
    const facT = canvasTex(256, 1024, (x, w, h) => { x.fillStyle = '#c9b8a0'; x.fillRect(0, 0, w, h); for (let j = 0; j < 24; j++) for (let i = 0; i < 4; i++) { x.fillStyle = (i + j) % 3 ? '#ffe9a0' : '#2b3346'; x.fillRect(16 + i * 60, 10 + j * 42, 40, 26); } });
    add(tbox(14, 80, 12, 2), toon({ map: facT }), 0, 40, 0, ext);
    add(box(5, 3, 0.3), M.woodDark, 0, 1.5, 6.1, ext);
    add(box(9, 1.6, 0.2), signMat(768, 136, (x, w, h) => { x.fillStyle = '#3a2a5a'; x.fillRect(0, 0, w, h); inkText(x, 'EDIFÍCIO DA IDADE', w / 2, h / 2, 76, '#f2c23a'); }), 0, 4.2, 6.15, ext);
    for (const [x, z] of [[-12, 4], [12, 4], [-16, -6], [16, -6]]) tree(x, z, 5, 0, ext);
    // cut-away stairwell column, open to +z, floors from garage -2 to NF
    const wallT = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#e8d8c0'; x.fillRect(0, 0, w, h); x.fillStyle = '#c8b8a0'; x.fillRect(0, 200, w, 56); });
    const garT = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#8a8a90'; x.fillRect(0, 0, w, h); x.fillStyle = '#f2c23a'; for (let i = 0; i < 6; i++) x.fillRect(i * 48, 220, 24, 36); });
    const gnd = add(new THREE.PlaneGeometry(40, 20), M.walk, 0, 0.01, 6, g, { cast: false }); gnd.rotation.x = -Math.PI / 2;
    for (let fl = -3; fl <= NF; fl++) {
      const y = fl * FH, garage = fl < 0;
      add(box(10, 0.3, 6), garage ? C('#6a6a70') : M.plank, 0, y - 0.15, -3, g);
      add(box(10, FH, 0.3), toon({ map: garage ? garT : wallT }), 0, y + FH / 2, -6, g);
      for (const sx of [-5, 5]) add(box(0.3, FH, 6), toon({ map: garage ? garT : wallT }), sx, y + FH / 2, -3, g);
      // zig-zag stairs along x
      const dir = (fl % 2) ? 1 : -1;
      for (let k = 0; k < 10; k++) add(box(0.8, 0.32, 1.6), garage ? C('#7a7a80') : C('#b0806a'), dir * (-3.6 + k * 0.8), y + 0.16 + k * 0.32, -4.6, g);
      add(box(1.6, 0.6, 0.06), signMat(256, 96, (x, w, h) => { x.fillStyle = garage ? '#f2c23a' : '#3f6fb0'; x.fillRect(0, 0, w, h); inkText(x, garage ? 'G' + (-fl) : String(fl), w / 2, h / 2 + 2, 70, '#ffffff'); }), -3.6 * -dir, y + 2.4, -5.8, g);
      if (fl >= 0 && fl < 3) add(box(1.0, 2.2, 0.08), M.woodDark, 2.8 * dir, y + 1.1, -5.82, g);
      if (garage) { add(box(2.4, 1.0, 1.2), C(['#c8302c', '#3f6fb0', '#3a8a4a'][(-fl) % 3]), 2.2, y + 0.6, -3.6, g); add(box(1.6, 0.6, 1.1), C('#2b3346'), 2.0, y + 1.3, -3.6, g); }
    }
  }

  // ================= RIVER (letters river, bridge, rock, banks, town) =================
  const riverG = new THREE.Group(); riverG.position.set(...SETS.river); world.add(riverG);
  {
    const g = riverG;
    { const bg = add(new THREE.PlaneGeometry(400, 400), M.grass, 0, -0.62, 0, g, { cast: false }); bg.rotation.x = -Math.PI / 2; }
    const water = add(new THREE.PlaneGeometry(10, 160), toon({ map: canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#3f8ab8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8ac8e8'; x.lineWidth = 6; for (let i = 0; i < 14; i++) { x.beginPath(); x.moveTo((i * 47) % w, (i * 83) % h); x.quadraticCurveTo((i * 47) % w + 20, (i * 83) % h - 8, (i * 47) % w + 40, (i * 83) % h); x.stroke(); } }) }), 0, -0.25, 0, g, { cast: false });
    water.rotation.x = -Math.PI / 2; water.material.map.repeat.set(2, 30);
    for (const sx of [-1, 1]) { const b = add(box(20, 0.6, 160), M.grass, sx * 15, -0.3, 0, g, { cast: false }); add(box(0.6, 0.7, 160), M.dirt, sx * 5.2, -0.3, 0, g, { cast: false }); }
    // bridge at z -20
    add(box(13, 0.5, 2.6), M.stone, 0, 0.9, -20, g); for (const sx of [-6.2, 6.2]) add(box(0.3, 0.8, 2.6), M.stone, sx, 1.45, -20, g);
    const arch = add(new THREE.TorusGeometry(3.4, 0.5, 8, 20, Math.PI), M.stone, 0, 0.6, -20, g); 
    // rock at z -6
    const rock = add(new THREE.SphereGeometry(0.9, 10, 8), M.stone, -1.2, -0.1, -6, g); rock.scale.set(1.2, 0.7, 1);
    // town houses on both banks
    const rh = P.rng(77);
    for (let i = 0; i < 8; i++) { house(-14 - (i % 2) * 2, -10 - i * 9, 5, 5, 3.5 + rh() * 2, Math.PI / 2, i % 2 ? M.plaster : M.plaster2, ['#c86a4a', '#5a7ab0', '#b85a6a'][i % 3], g); house(14 + (i % 2) * 2, -14 - i * 9, 5, 5, 3.5 + rh() * 2, -Math.PI / 2, i % 2 ? M.plaster2 : M.plaster, ['#6a9a5a', '#c86a4a'][i % 2], g); }
    for (const [x, z] of [[-8, 6], [9, 2], [-9, -30], [8, -40]]) tree(x, z, 4.5, 0, g);
    // little dock (fisherman) at z -40
    add(box(3, 0.2, 1.6), M.plank, 4.6, 0.3, -40, g); for (const sx of [3.4, 5.8]) add(cyl(0.1, 0.1, 1.2, 6), M.wood, sx, -0.2, -40.6, g);
  }


  // ================= CAMPUS (serie-joaozinho: patio com chafariz, banheiro, sala de aula) =================
  const campusG = new THREE.Group(); campusG.position.set(...SETS.campus); world.add(campusG);
  const campusParts = {};
  {
    const g = campusG;
    // --- patio at origin: faculty building at z -16, fountain at center, trees, benches
    const pa = new THREE.Group(); g.add(pa); campusParts.patio = pa;
    const pv = add(new THREE.PlaneGeometry(30, 26), toon({ map: canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#d8cdb8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#a89c86'; x.lineWidth = 4; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 32); x.lineTo(w, i * 32); x.stroke(); } }) }), 0, 0.02, -2, pa, { cast: false });
    pv.rotation.x = -Math.PI / 2; pv.material.map.repeat.set(4, 3.5);
    const fac = new THREE.Group(); fac.position.set(0, 0, -16); pa.add(fac);
    add(tbox(26, 9, 6, 2), M.brick, 0, 4.5, 0, fac);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) { if (r === 0 && c === 3) continue; add(box(1.6, 1.6, 0.1), M.window, -9 + c * 3, 2.4 + r * 3.4, 3.03, fac, { cast: false }); add(box(1.8, 0.15, 0.25), M.cream, -9 + c * 3, 1.55 + r * 3.4, 3.1, fac, { cast: false }); }
    add(box(2.4, 2.8, 0.12), M.woodDark, 0, 1.4, 3.05, fac, { cast: false });
    for (const sx of [-2, 2]) add(cyl(0.3, 0.34, 9.2, 14), M.cream, sx, 4.6, 3.6, fac);
    add(box(6, 0.6, 1.4), M.cream, 0, 9.2, 3.4, fac);
    add(box(9, 1.4, 0.15), signMat(1024, 160, (x, w, h) => { x.fillStyle = '#2f4a7a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2c23a'; x.lineWidth = 10; x.strokeRect(8, 8, w - 16, h - 16); inkText(x, 'FACULDADE', w / 2, h / 2 + 4, 104, '#f2c23a'); }), 0, 7.6, 3.1, fac, { cast: false });
    // fountain (chafariz)
    const ch = new THREE.Group(); ch.position.set(0, 0, -3); pa.add(ch); campusParts.fountain = ch;
    add(cyl(2.6, 2.8, 0.7, 28), M.stone, 0, 0.35, 0, ch);
    const fw = add(cyl(2.3, 2.3, 0.08, 28), toon({ color: '#5aa6d6' }), 0, 0.62, 0, ch, { cast: false });
    add(cyl(0.35, 0.5, 1.6, 14), M.stone, 0, 1.2, 0, ch); add(cyl(1.0, 0.6, 0.35, 20), M.stone, 0, 2.0, 0, ch);
    const jet = add(new THREE.SphereGeometry(0.35, 12, 10), toon({ color: '#bfe6ff' }), 0, 2.4, 0, ch, { cast: false }); jet.scale.set(1, 1.6, 1); campusParts.jet = jet;
    for (const [x, z] of [[-11, -9], [11, -9], [-12, 4], [12, 5]]) tree(x, z, 5, 0, pa);
    for (const sx of [-6.5, 6.5]) { add(box(2.4, 0.12, 0.6), M.wood, sx, 0.5, -7.5, pa); for (const dx of [-1, 1]) add(box(0.1, 0.5, 0.5), M.metal, sx + dx, 0.25, -7.5, pa); }
    for (const sx of [-14, 14]) house(sx, -14, 6, 6, 5, 0, M.plaster2, '#c86a4a', pa);
    // serie-joaozinho-6: graduation stage in front of the faculty (shown with W.grad)
    const gr = new THREE.Group(); pa.add(gr); campusParts.grad = gr; gr.visible = false;
    add(box(9, 0.5, 3.2), C('#2f4a7a'), 0, 0.25, -11.4, gr); add(box(9.2, 0.08, 3.4), C('#f2c23a'), 0, 0.52, -11.4, gr);
    add(box(8, 1.3, 0.12), signMat(1024, 190, (x, w, h) => { x.fillStyle = '#c8302c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2c23a'; x.lineWidth = 10; x.strokeRect(8, 8, w - 16, h - 16); inkText(x, 'FORMATURA 2026', w / 2, h / 2 + 6, 104, '#ffffff'); }), 0, 3.6, -12.9, gr, { cast: false });
    for (const sx of [-4, 4]) add(cyl(0.06, 0.06, 3.6, 8), M.metal, sx, 1.8, -12.9, gr);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { const x = -3.75 + c * 1.5, z = 1.2 + r * 1.6; add(box(0.6, 0.08, 0.55), C('#f4efe6'), x, 0.5, z, gr); add(box(0.6, 0.6, 0.08), C('#f4efe6'), x, 0.8, z + 0.26, gr); for (const dx of [-0.25, 0.25]) add(box(0.05, 0.5, 0.05), M.metal, x + dx, 0.25, z, gr); }
    // --- bathroom at +40: tiled back wall with a mirror window; the "reflection" room sits behind it
    const ba = new THREE.Group(); ba.position.set(40, 0, 0); g.add(ba); campusParts.bathroom = ba;
    const tile = toon({ map: canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#d6ecee'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8fb8bc'; x.lineWidth = 5; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } }) });
    tile.map.repeat.set(3, 2);
    const bfl = add(new THREE.PlaneGeometry(8, 8), toon({ map: canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#9ab0b8'; x.fillRect(0, 0, w, h); x.fillStyle = '#c8d8dc'; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); }) }), 0, 0.02, 0, ba, { cast: false }); bfl.rotation.x = -Math.PI / 2; bfl.material.map.repeat.set(8, 8);
    // back wall in pieces around a mirror opening (x -1.1..1.1, y 1.0..2.9) at z -2
    add(box(2.9, 4, 0.2), tile, -2.55, 2, -2, ba); add(box(2.9, 4, 0.2), tile, 2.55, 2, -2, ba);
    add(box(2.2, 1.0, 0.2), tile, 0, 0.5, -2, ba); add(box(2.2, 1.1, 0.2), tile, 0, 3.45, -2, ba);
    for (const sx of [-4, 4]) add(box(0.2, 4, 6), tile, sx, 2, 1, ba);
    // mirror frame
    add(box(2.4, 0.12, 0.16), M.metal, 0, 2.95, -1.9, ba); add(box(2.4, 0.12, 0.16), M.metal, 0, 0.98, -1.9, ba);
    for (const sx of [-1.16, 1.16]) add(box(0.12, 2.05, 0.16), M.metal, sx, 1.96, -1.9, ba);
    // reflection room behind the mirror (pale blue, mirrored tiles)
    const rb = toon({ color: '#cfe6f0' });
    add(box(4, 4, 0.2), tile, 0, 2, -6.2, ba); for (const sx of [-2, 2]) add(box(0.2, 4, 4.2), rb, sx, 2, -4.1, ba);
    const rfl = add(new THREE.PlaneGeometry(4, 4.2), toon({ color: '#b8d4dc' }), 0, 0.03, -4.1, ba, { cast: false }); rfl.rotation.x = -Math.PI / 2;
    // sink
    add(box(1.6, 0.18, 0.7), M.white, 0, 0.92, -1.55, ba); add(cyl(0.12, 0.08, 0.9, 10), M.white, 0, 0.45, -1.6, ba); add(box(0.08, 0.3, 0.08), M.metal, 0, 1.15, -1.8, ba);
    add(box(0.5, 0.05, 0.3), M.metal, 0, 0.96, -1.5, ba, { cast: false });
    // --- classroom at +80 (open to +z): chalkboard, desks, teacher table
    const sa = new THREE.Group(); sa.position.set(80, 0, 0); g.add(sa); campusParts.classroom = sa;
    const sfl = add(new THREE.PlaneGeometry(14, 12), M.plank, 0, 0.02, 0, sa, { cast: false }); sfl.rotation.x = -Math.PI / 2;
    const sw = toon({ map: canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#e8e0cc'; x.fillRect(0, 0, w, h); x.fillStyle = '#5a7ab0'; x.fillRect(0, 180, w, 76); x.fillStyle = '#3f5a8a'; x.fillRect(0, 176, w, 6); }) });
    add(box(14, 4.2, 0.2), sw, 0, 2.1, -6, sa); for (const sx of [-7, 7]) add(box(0.2, 4.2, 12), sw, sx, 2.1, 0, sa);
    add(box(6, 2.1, 0.1), signMat(768, 270, (x, w, h) => { x.fillStyle = '#2f4a3a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#ffffffcc'; x.lineWidth = 5; x.font = '700 54px Arial'; x.fillStyle = '#ffffffdd'; x.textAlign = 'left'; x.fillText('TCC - ENTREGA', 40, 80); x.fillText('SEXTA-FEIRA', 40, 150); x.beginPath(); x.moveTo(40, 190); x.lineTo(500, 190); x.stroke(); }), 0, 2.3, -5.85, sa, { cast: false });
    add(box(6.2, 0.12, 0.22), M.wood, 0, 1.2, -5.8, sa);
    add(box(2, 0.85, 0.9), M.woodDark, -4.2, 0.43, -4.2, sa);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = -4.2 + c * 2.8, z = -2.0 + r * 2.1; add(box(1.3, 0.08, 0.7), C('#d9b07a'), x, 0.75, z, sa); for (const dx of [-0.55, 0.55]) add(box(0.08, 0.75, 0.08), M.metal, x + dx, 0.37, z, sa); }
    for (const sx of [-6.85, 6.85]) for (const z of [-3, 1.5]) add(box(0.1, 1.6, 2.0), M.window, sx, 2.3, z, sa, { cast: false });
    add(cyl(0.32, 0.32, 0.1, 16), M.white, 5, 3.5, -5.85, sa).rotation.x = Math.PI / 2;
    // --- bandejao (refeitorio) at -45: serving counter with pots, long table in the middle, open to +z
    const bj = new THREE.Group(); bj.position.set(-45, 0, 0); g.add(bj); campusParts.bandejao = bj;
    const bfl2 = add(new THREE.PlaneGeometry(18, 14), toon({ map: canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#c8b89a'; x.fillRect(0, 0, w, h); x.fillStyle = '#b0a080'; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); }) }), 0, 0.02, 0, bj, { cast: false }); bfl2.rotation.x = -Math.PI / 2; bfl2.material.map.repeat.set(9, 7);
    const bw = toon({ map: canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#f0e6c8'; x.fillRect(0, 0, w, h); x.fillStyle = '#e07a3a'; x.fillRect(0, 170, w, 86); x.fillStyle = '#b85a2a'; x.fillRect(0, 166, w, 6); }) });
    add(box(18, 4.6, 0.2), bw, 0, 2.3, -6.5, bj); for (const sx of [-9, 9]) add(box(0.2, 4.6, 13), bw, sx, 2.3, 0, bj);
    add(box(7, 1.3, 0.12), signMat(1024, 190, (x, w, h) => { x.fillStyle = '#c8302c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2c23a'; x.lineWidth = 10; x.strokeRect(8, 8, w - 16, h - 16); inkText(x, 'BANDEJÃO', w / 2, h / 2 + 6, 120, '#ffffff'); }), 0, 3.7, -6.35, bj, { cast: false });
    add(box(4.2, 1.1, 0.1), signMat(768, 200, (x, w, h) => { x.fillStyle = '#2a2430'; x.fillRect(0, 0, w, h); x.font = '700 52px Arial'; x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.fillText('HOJE: ARROZ, FEIJÃO', w / 2, 80); x.fillStyle = '#f2c23a'; x.fillText('E OVO  ·  R$ 3', w / 2, 150); }), -5.6, 3.3, -6.35, bj, { cast: false });
    // serving counter (steel) with pots
    add(box(12, 1.0, 1.2), M.metal, 0, 0.5, -4.6, bj); add(box(12.2, 0.1, 1.4), C('#c8d0d8'), 0, 1.05, -4.6, bj);
    add(box(12, 0.08, 0.5), C('#d8dee4'), 0, 1.6, -4.2, bj, { cast: false });
    for (const sx of [-5.9, 5.9]) add(cyl(0.04, 0.04, 0.6, 6), M.metal, sx, 1.33, -4.2, bj);
    const pot = (x, col) => { add(cyl(0.42, 0.38, 0.4, 18), M.metal, x, 1.28, -4.75, bj); add(cyl(0.38, 0.38, 0.05, 18), C(col), x, 1.47, -4.75, bj, { cast: false }); };
    pot(-3.6, '#5a3420'); pot(-2.4, '#f6f2e6'); pot(-1.2, '#f2c23a'); pot(0.0, '#7aa64c'); pot(1.2, '#c8302c');
    // tray stack + juice machine
    for (let i = 0; i < 6; i++) add(box(0.9, 0.04, 0.6), C(i % 2 ? '#e07a3a' : '#d06a2a'), 4.6, 1.12 + i * 0.05, -4.6, bj, { cast: false });
    add(box(0.8, 1.1, 0.6), C('#f4efe6'), 3.2, 1.6, -4.7, bj); add(box(0.6, 0.5, 0.05), C('#f2a23a'), 3.2, 1.75, -4.38, bj, { cast: false });
    // long table + benches in the middle (top at y 0.8) where he dances
    add(box(6, 0.12, 1.3), C('#d9b07a'), 0, 0.8, 0, bj); for (const sx of [-2.6, 2.6]) for (const dz of [-0.5, 0.5]) add(box(0.1, 0.8, 0.1), M.metal, sx, 0.4, dz, bj);
    for (const dz of [-1.1, 1.1]) { add(box(6, 0.08, 0.4), C('#c89a60'), 0, 0.45, dz, bj); for (const sx of [-2.6, 2.6]) add(box(0.08, 0.45, 0.3), M.metal, sx, 0.22, dz, bj); }
    for (const [sx, sz] of [[-6.5, 2.5], [6.5, 2.5]]) { add(box(3, 0.1, 1.1), C('#d9b07a'), sx, 0.75, sz, bj); add(box(0.1, 0.75, 0.9), M.metal, sx, 0.37, sz, bj); }
    // trays on the table
    for (const tx of [-2, -0.6, 1.9]) add(box(0.7, 0.04, 0.5), C('#e07a3a'), tx, 0.88, 0.2, bj, { cast: false });
    // windows on side walls
    for (const sx of [-8.85, 8.85]) for (const z of [-2.5, 2]) add(box(0.1, 1.6, 2.2), M.window, sx, 2.4, z, bj, { cast: false });
    // --- cantina da Dona Neide at +120 (serie-joaozinho-4): back wall + menu, glass counter with coxinhas, stools, little tables; open to +z
    const ct = new THREE.Group(); ct.position.set(120, 0, 0); g.add(ct); campusParts.cantina = ct;
    const cfl = add(new THREE.PlaneGeometry(14, 12), toon({ map: canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#e8d6b0'; x.fillRect(0, 0, w, h); x.fillStyle = '#c0583a'; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); }) }), 0, 0.02, 0, ct, { cast: false }); cfl.rotation.x = -Math.PI / 2; cfl.material.map.repeat.set(7, 6);
    const cw = toon({ map: canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#f6e8c4'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a8a6a'; x.fillRect(0, 176, w, 80); x.fillStyle = '#2a6a50'; x.fillRect(0, 172, w, 6); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f2c23a' : '#e07a3a'; x.fillRect(i * 32, 0, 32, 14); } }) });
    add(box(14, 4.4, 0.2), cw, 0, 2.2, -5.5, ct); for (const sx of [-7, 7]) add(box(0.2, 4.4, 11), cw, sx, 2.2, 0, ct);
    add(box(6.4, 1.2, 0.12), signMat(1024, 192, (x, w, h) => { x.fillStyle = '#c8302c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2c23a'; x.lineWidth = 10; x.strokeRect(8, 8, w - 16, h - 16); inkText(x, 'CANTINA DA NEIDE', w / 2, h / 2 + 6, 96, '#ffffff'); }), 0, 3.75, -5.35, ct, { cast: false });
    add(box(2.6, 1.6, 0.1), signMat(512, 316, (x, w, h) => { x.fillStyle = '#2a2430'; x.fillRect(0, 0, w, h); x.font = '700 50px Arial'; x.textAlign = 'left'; const it = [['COXINHA', '5'], ['PASTEL', '6'], ['PÃO DE QUEIJO', '3'], ['CAFÉ', '2']]; it.forEach(([a, b], i) => { x.fillStyle = '#ffffff'; x.fillText(a, 24, 70 + i * 70); x.fillStyle = '#f2c23a'; x.textAlign = 'right'; x.fillText('R$ ' + b, w - 24, 70 + i * 70); x.textAlign = 'left'; }); }), -4.2, 2.6, -5.35, ct, { cast: false });
    // shelves with bottles and jars (right side of back wall)
    for (const sy of [1.9, 2.7]) { add(box(3, 0.08, 0.4), M.wood, 3.8, sy, -5.15, ct); for (let i = 0; i < 6; i++) add(cyl(0.11, 0.11, 0.42, 10), C(['#3cc060', '#e0302c', '#f2a23a', '#3f6fb0'][(i + (sy > 2 ? 1 : 0)) % 4]), 2.6 + i * 0.48, sy + 0.25, -5.1, ct); }
    // old radio + coffee urn on the back bench (she never had a phone)
    add(box(8, 0.9, 0.7), M.woodDark, 0, 0.45, -4.9, ct); add(box(8.2, 0.08, 0.8), C('#d9b07a'), 0, 0.92, -4.9, ct);
    add(box(0.7, 0.45, 0.3), C('#8a5a34'), -1.8, 1.18, -4.9, ct); add(cyl(0.12, 0.12, 0.04, 12), M.metal, -1.62, 1.2, -4.74, ct, { cast: false }).rotation.x = Math.PI / 2;
    add(cyl(0.28, 0.28, 0.75, 14), M.metal, 1.4, 1.33, -4.9, ct);
    // glass counter: wooden base, glass case on top with coxinhas
    add(box(6, 1.0, 1.0), C('#c0583a'), 0, 0.5, -2.4, ct); add(box(6.2, 0.08, 1.15), C('#e8d6b0'), 0, 1.04, -2.4, ct);
    add(box(3.2, 0.06, 0.8), M.metal, -1.2, 1.1, -2.45, ct, { cast: false });
    const cox = (x, y, z) => { const m = add(new THREE.ConeGeometry(0.11, 0.22, 10), C('#e0a040'), x, y, z, ct); add(new THREE.SphereGeometry(0.11, 10, 8), C('#e0a040'), x, y - 0.1, z, ct); return m; };
    for (let i = 0; i < 6; i++) for (let r = 0; r < 2; r++) cox(-2.4 + i * 0.45, 1.28, -2.6 + r * 0.28);
    // napkin holder + cash box on the free side of the counter
    add(box(0.3, 0.25, 0.15), M.metal, 1.4, 1.2, -2.4, ct); add(box(0.6, 0.3, 0.45), C('#3f6fb0'), 2.4, 1.23, -2.45, ct);
    // stools in front of the counter
    for (const sx of [-1.8, 0.4, 2.4]) { add(cyl(0.28, 0.28, 0.08, 14), C('#e0302c'), sx, 0.78, -1.3, ct); add(cyl(0.05, 0.05, 0.75, 8), M.metal, sx, 0.38, -1.3, ct); }
    // little round tables
    for (const [tx, tz] of [[-4.5, 1.8], [4.5, 1.8], [-4.8, -0.6]]) { add(cyl(0.6, 0.6, 0.06, 18), C('#f4efe6'), tx, 0.78, tz, ct); add(cyl(0.06, 0.06, 0.78, 8), M.metal, tx, 0.39, tz, ct); }
    // windows + hanging lamps
    for (const sx of [-6.85, 6.85]) add(box(0.1, 1.6, 2.4), M.window, sx, 2.4, -0.5, ct, { cast: false });
    for (const lx of [-2, 2]) { add(cyl(0.01, 0.01, 1.0, 4), M.black, lx, 3.9, -1.5, ct, { cast: false }); add(new THREE.ConeGeometry(0.35, 0.3, 14, 1, true), C('#3a8a6a'), lx, 3.3, -1.5, ct, { cast: false }); }
    // serie-joaozinho-6: WI-FI password board on the cantina wall (left of the shelves)
    add(box(2.0, 1.1, 0.1), signMat(640, 352, (x, w, h) => { x.fillStyle = '#fff6d8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#241726'; x.lineWidth = 14; x.strokeRect(7, 7, w - 14, h - 14); inkText(x, 'WI-FI', w / 2, 100, 96, '#3f6fb0'); inkText(x, 'coxinha123', w / 2, 240, 92, '#c8302c'); }), 1.3, 2.75, -5.35, ct, { cast: false });
    // --- sala 12 at +160 (serie-joaozinho-5): small dim office/classroom, door plate "SALA 12", desk, window with dawn, open to +z
    const s12 = new THREE.Group(); s12.position.set(160, 0, 0); g.add(s12); campusParts.sala12 = s12;
    const s12f = add(new THREE.PlaneGeometry(12, 12), M.plank, 0, 0.02, 0, s12, { cast: false }); s12f.rotation.x = -Math.PI / 2;
    const s12w = toon({ map: canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#b8b0c8'; x.fillRect(0, 0, w, h); x.fillStyle = '#5a4a7a'; x.fillRect(0, 180, w, 76); x.fillStyle = '#3f3260'; x.fillRect(0, 176, w, 6); }) });
    add(box(12, 4.2, 0.2), s12w, 0, 2.1, -5, s12); for (const sx of [-6, 6]) add(box(0.2, 4.2, 10), s12w, sx, 2.1, 0, s12);
    add(box(1.4, 2.6, 0.1), M.woodDark, -3.6, 1.3, -4.88, s12, { cast: false });
    add(box(1.3, 0.5, 0.08), signMat(512, 200, (x, w, h) => { x.fillStyle = '#f2c23a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#241726'; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12); inkText(x, 'SALA 12', w / 2, h / 2 + 4, 110, '#241726', '#241726', 0); }), -3.6, 2.95, -4.84, s12, { cast: false });
    add(box(2.6, 1.8, 0.1), toon({ color: '#f4b880' }), 2.6, 2.4, -4.88, s12, { cast: false });
    add(box(0.08, 1.8, 0.14), M.woodDark, 2.6, 2.4, -4.82, s12, { cast: false }); add(box(2.6, 0.08, 0.14), M.woodDark, 2.6, 2.4, -4.82, s12, { cast: false });
    add(box(2.4, 0.1, 1.1), M.woodDark, 0.4, 0.8, -3.2, s12); for (const dx of [-1.1, 1.1]) add(box(0.1, 0.8, 1.0), M.woodDark, 0.4 + dx, 0.4, -3.2, s12);
    add(box(0.5, 0.06, 0.35), M.cream, -0.3, 0.88, -3.2, s12, { cast: false }); add(cyl(0.08, 0.08, 0.18, 10), M.red, 1.2, 0.94, -3.3, s12);
    for (let i = 0; i < 4; i++) add(box(0.3, 0.06 + (i % 2) * 0.03, 0.4), C(['#c8302c', '#3f6fb0', '#3a8a4a', '#f2c23a'][i]), 1.0, 0.88 + i * 0.07, -3.0, s12, { cast: false });
    add(box(3, 0.08, 0.35), M.wood, -3.5, 2.0, -4.75, s12); for (let i = 0; i < 7; i++) add(box(0.2, 0.5, 0.3), C(['#c8302c', '#3f6fb0', '#3a8a4a', '#f2c23a', '#8a4ab0'][i % 5]), -4.7 + i * 0.4, 2.29, -4.75, s12, { cast: false });
    // --- corredor at +200 (serie-joaozinho-5): long hallway toward -z, doors on both walls, ceiling lamps (can go dark), COORDENACAO door
    const co = new THREE.Group(); co.position.set(200, 0, 0); g.add(co); campusParts.corredor = co;
    const cof = add(new THREE.PlaneGeometry(4.4, 34), toon({ map: canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#c8c0b0'; x.fillRect(0, 0, w, h); x.fillStyle = '#a89e8c'; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); }) }), 0, 0.02, -13, co, { cast: false }); cof.rotation.x = -Math.PI / 2; cof.material.map.repeat.set(2, 16);
    const cow = toon({ map: canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#ece4cc'; x.fillRect(0, 0, w, h); x.fillStyle = '#3f6fb0'; x.fillRect(0, 186, w, 70); x.fillStyle = '#2f5590'; x.fillRect(0, 182, w, 6); }) });
    for (const sx of [-2.2, 2.2]) add(box(0.2, 3.4, 34), cow, sx, 1.7, -13, co);
    add(box(4.4, 3.4, 0.2), cow, 0, 1.7, -30, co); add(box(4.4, 0.1, 34), C('#f4efe6'), 0, 3.4, -13, co, { cast: false });
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const z = -4 - i * 4.4 + (s > 0 ? 1.6 : 0); add(box(0.1, 2.3, 1.1), C(i % 2 ? '#8a5a34' : '#5a3a24'), s * 2.08, 1.15, z, co, { cast: false }); add(box(0.08, 0.35, 0.6), M.white, s * 2.06, 2.6, z, co, { cast: false }); }
    add(box(0.08, 0.5, 1.9), signMat(760, 200, (x, w, h) => { x.fillStyle = '#c8302c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2c23a'; x.lineWidth = 10; x.strokeRect(6, 6, w - 12, h - 12); inkText(x, 'COORDENAÇÃO', w / 2, h / 2 + 4, 92, '#ffffff'); }), -2.04, 2.65, -1.4, co, { cast: false }).rotation.y = 0;
    add(box(0.1, 2.3, 1.2), M.woodDark, -2.08, 1.15, -1.4, co, { cast: false });
    const lamps = []; for (let i = 0; i < 7; i++) lamps.push(add(box(0.5, 0.06, 1.2), toon({ color: '#fff6c8', emissive: '#fff2b0', emissiveIntensity: 0.6 }), 0, 3.33, -1 - i * 4.2, co, { cast: false }));
    campusParts.lamps = lamps;
    // network rack + router at the far end (the cable)
    add(box(0.8, 1.6, 0.5), M.black, 1.4, 0.8, -29.6, co); add(box(0.6, 0.12, 0.3), C('#3f6fb0'), 1.4, 1.75, -29.6, co, { cast: false });
  }

  // ================= NATAL: sala da vó Cida (0), rua + loja de música + relógio (+50), shopping (+100) =================
  const natalG = new THREE.Group(); natalG.position.set(...SETS.natal); world.add(natalG);
  const natal = { bulbs: [], flames: [] };
  {
    const g = natalG, B = (c) => new THREE.MeshBasicMaterial({ color: c });
    const snowM = C('#eef3fb'), GC = ['#e0302c', '#f2c23a', '#3f8fe0', '#3cc060', '#e080b0'];
    const bulb = (x, y, z, i, par, r = 0.06) => { const m = add(new THREE.SphereGeometry(r, 8, 6), B(GC[i % 5]), x, y, z, par, { cast: false }); m.userData.ndSkip = true; natal.bulbs.push({ m, i }); return m; };
    const gift = (x, z, w, h, c1, c2, par, rot = 0) => { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = rot; par.add(b); add(box(w, h, w), C(c1), 0, h / 2, 0, b); add(box(w + 0.02, h + 0.02, w * 0.18), C(c2), 0, h / 2, 0, b, { cast: false }); add(box(w * 0.18, h + 0.02, w + 0.02), C(c2), 0, h / 2, 0, b, { cast: false });
      for (const s of [-1, 1]) { const t = add(new THREE.TorusGeometry(w * 0.14, w * 0.045, 6, 12), C(c2), s * w * 0.13, h + w * 0.1, 0, b); t.rotation.z = s * 0.5; } };
    const xmas = (x, z, h, par) => { const t = new THREE.Group(); t.position.set(x, 0, z); par.add(t); add(cyl(0.12, 0.14, 0.4, 8), M.trunk, 0, 0.2, 0, t);
      for (let i = 0; i < 4; i++) { const k = i / 4; add(new THREE.ConeGeometry(h * 0.33 * (1 - k * 0.68), h * 0.4, 16), C(i % 2 ? '#2f7a44' : '#38884c'), 0, 0.35 + h * (0.18 + k * 0.72), 0, t); }
      for (let i = 0; i < 26; i++) { const k = i / 26, a = i * 2.4, r = h * 0.34 * (1 - k * 0.86), y = 0.35 + h * (0.06 + k * 0.82); bulb(Math.cos(a) * r, y, Math.sin(a) * r, i, t, 0.032 * h * (1 - k * 0.3)); }
      const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.1 : 0.24; st[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
      add(new THREE.ExtrudeGeometry(st, { depth: 0.06, bevelEnabled: false }), B('#ffd84a'), 0, 0.35 + h * 1.12, 0, t, { cast: false }); return t; };
    // --- sala
    const sa = new THREE.Group(); g.add(sa);
    const fl = add(new THREE.PlaneGeometry(12, 10), M.plank, 0, 0.02, 0.5, sa, { cast: false }); fl.rotation.x = -Math.PI / 2;
    const wp = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#d99a6a'; x.fillRect(0, 0, w, h); x.fillStyle = '#e2a878'; for (let i = 0; i < 4; i++) x.fillRect(i * 64, 0, 30, h); x.fillStyle = '#8a4a34'; x.fillRect(0, 209, w, 47); x.fillStyle = '#f2dcb0'; x.fillRect(0, 204, w, 6); }); wp.repeat.set(3, 1);
    const wl = toon({ map: wp }); add(box(12, 6, 0.2), wl, 0, 3, -4.1, sa); for (const s of [-1, 1]) add(box(0.2, 6, 10), wl, s * 6, 3, 0.5, sa);
    const rug = add(new THREE.CircleGeometry(1.9, 32), C('#a83038'), 0, 0.035, 0.3, sa, { cast: false }); rug.rotation.x = -Math.PI / 2; const rug2 = add(new THREE.CircleGeometry(1.5, 32), C('#f0dcb0'), 0, 0.045, 0.3, sa, { cast: false }); rug2.rotation.x = -Math.PI / 2; const rug3 = add(new THREE.CircleGeometry(1.3, 32), C('#3a7a50'), 0, 0.055, 0.3, sa, { cast: false }); rug3.rotation.x = -Math.PI / 2;
    // window with live snow
    const wc = document.createElement('canvas'); wc.width = 192; wc.height = 224; const wt = P.tex(wc); natal.win = { c: wc, g: wc.getContext('2d'), t: wt };
    add(box(1.3, 1.5, 0.04), new THREE.MeshBasicMaterial({ map: wt }), 0.05, 2.15, -3.98, sa, { cast: false });
    for (const s of [-1, 1]) add(box(0.1, 1.7, 0.14), M.white, 0.05 + s * 0.68, 2.15, -3.94, sa); for (const y of [1.36, 2.15, 2.94]) add(box(1.46, y === 2.15 ? 0.06 : 0.1, 0.14), M.white, 0.05, y, -3.94, sa); add(box(0.06, 1.5, 0.12), M.white, 0.05, 2.15, -3.94, sa);
    for (const s of [-1, 1]) add(box(0.34, 1.95, 0.1), C('#b8282b'), 0.05 + s * 0.92, 2.12, -3.86, sa);
    // fireplace
    const fp = new THREE.Group(); fp.position.set(-2.1, 0, -3.6); sa.add(fp);
    for (const s of [-1, 1]) add(tbox(0.45, 1.4, 0.8, 1), M.brick, s * 0.78, 0.7, 0, fp); add(tbox(2.0, 0.4, 0.8, 1), M.brick, 0, 1.4, 0, fp); add(tbox(1.3, 4.4, 0.6, 1), M.brick, 0, 3.8, -0.1, fp); add(box(2.3, 0.14, 1.0), M.wood, 0, 1.67, 0.04, fp); add(box(1.2, 1.2, 0.05), M.black, 0, 0.6, -0.3, fp);
    for (const [i, x] of [-0.28, 0, 0.28].entries()) { const m = add(new THREE.ConeGeometry(0.2, 0.7, 10), B(i === 1 ? '#ffd24a' : '#ff8a2a'), x, 0.48, 0.0, fp, { cast: false }); m.userData.ndSkip = true; natal.flames.push(m); }
    for (const r of [-0.3, 0.3]) { const l = add(cyl(0.08, 0.08, 0.9, 8), M.woodDark, 0, 0.13, 0.1 + r * 0.3, fp); l.rotation.z = Math.PI / 2; l.rotation.y = r; }
    for (const [x, c] of [[-0.6, '#d22c2c'], [0, '#2f7a44'], [0.6, '#d22c2c']]) { add(box(0.2, 0.42, 0.1), C(c), x, 1.36, 0.56, fp); add(box(0.32, 0.16, 0.12), C(c), x + 0.06, 1.16, 0.56, fp); add(box(0.25, 0.12, 0.13), M.white, x, 1.56, 0.56, fp); }
    for (let i = 0; i < 9; i++) bulb(-1.0 + i * 0.25, 1.82 + 0.06 * Math.cos(i * 1.57), 0.48, i, fp, 0.05);
    xmas(1.75, -2.5, 2.6, sa); gift(1.2, -1.5, 0.5, 0.4, '#3f6fb0', '#f2c23a', sa, 0.3); gift(1.95, -1.35, 0.42, 0.55, '#d22c2c', '#ffffff', sa, -0.2); gift(2.5, -1.7, 0.4, 0.34, '#8a4ab0', '#f2c23a', sa, 0.5);
    // sofa + lamp + framed photo (right side)
    const so = new THREE.Group(); so.position.set(4.1, 0, -2.6); sa.add(so); add(box(2.6, 0.5, 1.1), C('#3a7a8a'), 0, 0.35, 0, so); add(box(2.6, 1.0, 0.3), C('#336c7a'), 0, 0.9, -0.5, so); for (const s of [-1, 1]) { add(box(0.3, 0.8, 1.15), C('#336c7a'), s * 1.3, 0.5, 0, so); const cu = add(box(0.5, 0.45, 0.16), C(s > 0 ? '#f2c23a' : '#d22c2c'), s * 0.85, 0.8, -0.22, so); cu.rotation.z = s * 0.2; }
    add(box(1.3, 1.0, 0.06), signMat(260, 200, (x, w, h) => { x.fillStyle = '#8a5a34'; x.fillRect(0, 0, w, h); x.fillStyle = '#f6ecd0'; x.fillRect(16, 16, w - 32, h - 32); x.fillStyle = '#f3cfae'; x.beginPath(); x.arc(100, 88, 28, 0, 7); x.arc(165, 108, 20, 0, 7); x.fill(); x.fillStyle = '#4a6a9a'; x.fillRect(70, 118, 60, 60); x.fillStyle = '#3f7fd0'; x.fillRect(146, 130, 40, 50); x.fillStyle = '#eeeae2'; x.beginPath(); x.arc(100, 66, 22, 3.1, 6.3); x.fill(); x.fillStyle = '#3b2a20'; x.beginPath(); x.arc(165, 96, 18, 3.1, 6.3); x.fill(); }), 4.1, 2.55, -3.95, sa);
    // --- rua
    const ru = new THREE.Group(); ru.position.set(50, 0, 0); g.add(ru);
    const sn = add(new THREE.PlaneGeometry(70, 60), snowM, 0, 0.012, 4, ru, { cast: false }); sn.rotation.x = -Math.PI / 2; const rd = add(new THREE.PlaneGeometry(70, 4.2), C('#8f98aa'), 0, 0.02, 5.2, ru, { cast: false }); rd.rotation.x = -Math.PI / 2;
    const cal = add(new THREE.PlaneGeometry(70, 3), C('#cfd6e2'), 0, 0.025, 0.4, ru, { cast: false }); cal.rotation.x = -Math.PI / 2;
    add(tbox(7.4, 4.8, 4, 2), C('#8a3a3a'), 0, 2.4, -5, ru); add(box(8, 0.35, 4.6), snowM, 0, 4.95, -5, ru);
    add(box(6.4, 0.95, 0.16), signMat(1024, 152, (x, w, h) => { x.fillStyle = '#1f4a38'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2c23a'; x.lineWidth = 10; x.strokeRect(8, 8, w - 16, h - 16); inkText(x, 'CASA DA MÚSICA', w / 2, h / 2 + 6, 92, '#ffe6a0'); }), 0, 4.1, -2.9, ru);
    // bay window with the accordion
    const bay = new THREE.Group(); bay.position.set(-0.9, 0, -2.9); ru.add(bay); natal.bay = bay;
    add(box(3.2, 2.1, 0.05), B('#ffdf9a'), 0, 1.95, 0, bay, { cast: false }); add(box(3.4, 0.9, 0.9), C('#1f4a38'), 0, 0.45, 0.4, bay); add(box(3.5, 0.14, 1.0), M.wood, 0, 0.95, 0.4, bay); add(box(3.5, 0.2, 1.0), C('#1f4a38'), 0, 3.05, 0.4, bay); add(box(3.6, 0.12, 1.1), snowM, 0, 3.2, 0.42, bay);
    for (const s of [-1, 1]) add(box(0.12, 2.1, 0.12), C('#1f4a38'), s * 1.68, 1.98, 0.82, bay); for (let i = 0; i < 13; i++) bulb(-1.6 + i * 0.267, 2.86 - 0.08 * Math.sin(i * 1.2) ** 2, 0.86, i, bay, 0.05);
    add(cyl(0.5, 0.56, 0.3, 20), C('#f4efe6'), 0, 1.17, 0.35, bay);
    const sf = new THREE.Group(); sf.position.set(0, 1.78, 0.38); bay.add(sf); natal.sanf = sf;
    for (const s of [-1, 1]) { add(box(0.3, 0.86, 0.4), C('#e02a2c'), s * 0.46, 0, 0, sf); add(box(0.31, 0.06, 0.41), M.yellow, s * 0.46, 0.34, 0, sf, { cast: false }); add(box(0.31, 0.06, 0.41), M.yellow, s * 0.46, -0.34, 0, sf, { cast: false }); }
    for (let i = 0; i < 7; i++) add(box(0.075, i % 2 ? 0.66 : 0.76, i % 2 ? 0.3 : 0.36), i % 2 ? C('#7a1a22') : M.black, -0.27 + i * 0.09, 0, 0, sf); add(box(0.17, 0.6, 0.06), M.white, 0.5, 0, 0.21, sf, { cast: false }); for (let i = 0; i < 6; i++) add(box(0.09, 0.045, 0.04), M.black, 0.46, -0.24 + i * 0.095, 0.25, sf, { cast: false }); for (let i = 0; i < 10; i++) add(new THREE.SphereGeometry(0.025, 6, 5), M.white, -0.52 + (i % 2) * 0.1, -0.24 + Math.floor(i / 2) * 0.12, 0.21, sf, { cast: false });
    add(box(0.9, 0.36, 0.04), signMat(320, 128, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.strokeStyle = '#241726'; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); inkText(x, 'R$ 500', w / 2, h / 2 + 4, 78, '#e0302c', '#241726', 0); }), 0, 1.2, 0.93, bay, { cast: false });
    // a guitar + drum beside it
    add(cyl(0.3, 0.3, 0.4, 18), C('#3f6fb0'), 1.2, 1.22, 0.35, bay); add(cyl(0.31, 0.31, 0.05, 18), M.white, 1.2, 1.43, 0.35, bay); const gt = new THREE.Group(); gt.position.set(-1.2, 1.3, 0.2); gt.rotation.z = 0.12; bay.add(gt); for (const [y, r] of [[0, 0.24], [0.32, 0.18]]) add(cyl(r, r, 0.1, 18), C('#d98a3a'), 0, y, 0, gt).rotation.x = Math.PI / 2; add(box(0.07, 0.8, 0.06), M.woodDark, 0, 0.8, 0, gt);
    // door
    add(box(1.3, 2.5, 0.12), M.woodDark, 2.2, 1.25, -2.95, ru); add(box(0.9, 1.3, 0.05), B('#ffe6b0'), 2.2, 1.65, -2.87, ru, { cast: false }); const wr = add(new THREE.TorusGeometry(0.28, 0.09, 8, 20), C('#2f7a44'), 2.2, 1.75, -2.8, ru); for (let i = 0; i < 6; i++) bulb(2.2 + Math.cos(i * 1.05) * 0.28, 1.75 + Math.sin(i * 1.05) * 0.28, -2.7, i, ru, 0.04);
    // neighbours, snow roofs
    for (const [x, z, h, c, r] of [[-8, -6, 4.2, '#d8b888', '#6a7a9a'], [8, -6, 5, '#a8b8a0', '#8a5a5a'], [-15, -6, 5.2, '#c89a8a', '#5a7a6a'], [15, -7, 4.4, '#b8b0c8', '#7a5a4a'], [-4.5, -14, 7, '#b0a0b8', '#5a5a7a'], [5.5, -14, 8, '#c8a888', '#6a5a5a']]) { house(x, z, 6, 4.5, h, 0, C(c), '#e8eef8', ru); for (const s of [-1, 1]) add(box(0.72, 0.82, 0.06), B('#ffd88a'), x + s * 1.8, h * 0.62, z + 2.32, ru, { cast: false }); }
    xmas(-4.6, -1.6, 3.2, ru); xmas(5.2, -1.8, 2.6, ru);
    // street lamp + street clock
    for (const x of [-3.2]) { add(cyl(0.06, 0.1, 3.4, 8), M.black, x, 1.7, 1.6, ru); add(new THREE.SphereGeometry(0.26, 14, 10), B('#fff0b0'), x, 3.55, 1.6, ru, { cast: false }); add(new THREE.ConeGeometry(0.34, 0.25, 12), snowM, x, 3.85, 1.6, ru); }
    const ck = new THREE.Group(); ck.position.set(4.0, 0, 1.0); ru.add(ck); add(cyl(0.11, 0.18, 2.9, 10), C('#1f4a38'), 0, 1.45, 0, ck); add(cyl(0.34, 0.4, 0.3, 14), C('#1f4a38'), 0, 0.15, 0, ck);
    const cf = add(cyl(0.78, 0.78, 0.3, 32), C('#1f4a38'), 0, 3.5, 0, ck); cf.rotation.x = Math.PI / 2; const dial = add(new THREE.CircleGeometry(0.66, 32), toon({ emissive: '#6a6040', map: canvasTex(512, 512, (x, w) => { x.fillStyle = '#fff6d8'; x.fillRect(0, 0, w, w); x.translate(w / 2, w / 2); for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; font(x, 64); x.fillStyle = '#241726'; x.fillText(String(i), Math.sin(a) * 195, -Math.cos(a) * 195 + 4); } }) }), 0, 3.5, 0.17, ck, { cast: false });
    const hand = (w, l, z, c) => { const h = new THREE.Group(); h.position.set(0, 3.5, z); ck.add(h); add(box(w, l, 0.02), C(c), 0, l / 2 - 0.05, 0, h, { cast: false }); return h; }; natal.hh = hand(0.08, 0.36, 0.2, '#241726'); natal.mh = hand(0.05, 0.54, 0.23, '#c8302c'); add(new THREE.SphereGeometry(0.05, 8, 6), M.yellow, 0, 3.5, 0.24, ck, { cast: false });
    const cap = add(new THREE.SphereGeometry(0.8, 20, 8, 0, Math.PI * 2, 0, Math.PI / 3), snowM, 0, 3.92, 0, ck); cap.scale.set(0.95, 0.5, 0.4);
    // falling snow (street only)
    natal.snow = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 6, 5), B('#ffffff'), 420); natal.snow.frustumCulled = false; natal.snow.userData.ndSkip = true; natal.snow.castShadow = false; ru.add(natal.snow);
    // --- shopping
    const sh = new THREE.Group(); sh.position.set(100, 0, 0); g.add(sh);
    const st = canvasTex(128, 128, (x) => { x.fillStyle = '#f0ece4'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#d8ccd8'; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); }); st.repeat.set(7, 6); const sfl = add(new THREE.PlaneGeometry(14, 12), toon({ map: st }), 0, 0.02, 0, sh, { cast: false }); sfl.rotation.x = -Math.PI / 2;
    const sw = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#b8d4e8'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; const r = P.rng(5); for (let i = 0; i < 26; i++) { x.beginPath(); x.arc(r() * w, r() * h, 2 + r() * 4, 0, 7); x.fill(); } }); sw.repeat.set(3, 1); add(box(14, 5, 0.2), toon({ map: sw }), 0, 2.5, -4.5, sh); for (const s of [-1, 1]) add(box(0.2, 5, 11), toon({ map: sw }), s * 7, 2.5, 0.5, sh);
    add(box(4.4, 1.0, 0.14), signMat(880, 200, (x, w, h) => { x.fillStyle = '#c8262a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#ffe08a'; x.lineWidth = 12; x.strokeRect(8, 8, w - 16, h - 16); inkText(x, 'SHOPPING', w / 2, h / 2 + 6, 120, '#ffffff'); }), 0, 3.7, -4.3, sh);
    const pl = add(cyl(1.7, 1.85, 0.3, 28), C('#c8262a'), 0, 0.15, -1.9, sh); add(box(1.3, 0.2, 0.9), C('#e8b83a'), 0, 0.9, -2.2, sh); add(box(1.5, 2.0, 0.2), C('#a81e24'), 0, 1.5, -2.65, sh); for (const s of [-1, 1]) { add(box(0.16, 0.9, 0.9), C('#e8b83a'), s * 0.72, 0.8, -2.2, sh); add(new THREE.SphereGeometry(0.14, 12, 8), C('#e8b83a'), s * 0.72, 2.6, -2.65, sh);
      for (let i = 0; i < 7; i++) add(cyl(0.1, 0.1, 0.3, 12), i % 2 ? M.white : M.red, s * 2.0, 0.15 + i * 0.3, -2.0, sh); const tr = add(new THREE.TorusGeometry(0.26, 0.1, 8, 14, Math.PI), M.red, s * 1.74, 2.1, -2.0, sh); }
    xmas(-2.9, -3.0, 2.4, sh); xmas(2.9, -3.0, 2.4, sh); gift(-1.4, -0.9, 0.5, 0.42, '#3cc060', '#ffffff', sh, 0.3); gift(1.45, -0.95, 0.46, 0.5, '#3f6fb0', '#f2c23a', sh, -0.3);
  }
  const natalM = new THREE.Matrix4(), natalCol = new THREE.Color();
  const natalState = (W, f) => {
    natalG.visible = !!W.natal; if (!W.natal) return;
    for (const { m, i } of natal.bulbs) { const on = (Math.floor(f / 9) + i) % 3 !== 0; natalCol.set(['#ff3a34', '#ffd23a', '#4aa0ff', '#4ae070', '#ff90c8'][i % 5]); m.material.color.copy(natalCol); if (!on) m.material.color.multiplyScalar(0.3); }
    natal.flames.forEach((m, i) => m.scale.set(1, 1 + 0.22 * Math.sin(f * 0.55 + i * 2.1), 1));
    { const { g: x, t, c } = natal.win; x.fillStyle = '#24376e'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#e4ecf8'; x.beginPath(); x.ellipse(60, 224, 130, 40, 0, 0, 7); x.fill(); x.fillStyle = '#ffffff'; for (let i = 0; i < 34; i++) { x.beginPath(); x.arc((i * 53 + Math.sin(f * 0.04 + i) * 8 + 200) % 192, (i * 71 + f * (0.9 + (i % 4) * 0.25)) % 224, 2 + i % 3, 0, 7); x.fill(); } t.needsUpdate = true; }
    const h = W.clock ?? 18.5; natal.hh.rotation.z = -(h % 12) / 12 * Math.PI * 2; natal.mh.rotation.z = -(h % 1) * Math.PI * 2;
    natal.sanf.rotation.y = 0.35 * Math.sin(f * 0.04); natal.sanf.visible = !W.noSanf;
    const cam = W.cam || [0, 0, 0], ox = SETS.natal[0] + 50, oz = SETS.natal[2];
    for (let i = 0; i < 420; i++) { const r = (k) => (Math.abs(Math.sin(i * 12.9898 + k * 78.233)) * 43758.5453) % 1; const x = (r(1) - 0.5) * 14 + Math.sin(f * 0.03 + i) * 0.25, y = 7 - ((r(2) * 7 + f * (0.016 + r(3) * 0.014)) % 7), z = -2 + r(4) * 11; const d = Math.hypot(x + ox - cam[0], y - cam[1], z + oz - cam[2]); const s = d < 2 ? 0 : 0.6 + r(5) * 0.7; natalM.makeScale(s, s, s); natalM.setPosition(x, y, z); natal.snow.setMatrixAt(i, natalM); } natal.snow.instanceMatrix.needsUpdate = true;
  };

  const v3 = new THREE.Vector3();
  const state = (W, f) => {
    natalState(W, f);
    if (ovenGlow) { ovenGlow.material.color.set(W.ovenGlow ?? '#ff8a2a'); ovenGlow.visible = W.ovenGlow !== 'off'; ovenDoor.visible = W.ovenGlow === 'off'; }
    if (torch) { torch.intensity = W.torch ? W.torch.i : 0; if (W.torch) { torch.position.set(...W.torch.pos); torch.target.position.set(...W.torch.at); } }
    if (taxiLight) { taxiLight.visible = !!W.taxi; taxiLight.material.color.set(W.taxi && (f % 20 < 10) ? '#fff3a0' : '#c9a040'); }
    if (lampOn) lampOn.material.color.set(W.lamp ? '#fff2b8' : '#6a6458');
    trainMove.position.x = W.trainX ?? 0;
    for (const k in schoolParts) if (W.hide && k in W.hide) schoolParts[k].visible = !W.hide[k];
    if (campusParts.lamps) for (const l of campusParts.lamps) { l.material.color.set(W.lampsOff ? '#4a4650' : '#fff6c8'); l.material.emissiveIntensity = W.lampsOff ? 0 : 0.6; }
    if (campusParts.grad) campusParts.grad.visible = !!W.grad;
    if (campusParts.jet) { const j = 1 + 0.12 * Math.sin(f * 0.5); campusParts.jet.scale.set(1 / j, 1.6 * j, 1 / j); }
  };
  return { state, clouds, SETS, WELL };
}
