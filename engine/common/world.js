// Shared world for the "imagina se fosse verdade" shorts: four sets in one scene.
//  CINEMA  (x 0, z 0)      lobby with snack counter          -> pipoca
//  BAKERY  (x 120, z 0)    street, padaria, oven, clothesline -> pao
//  WELL    (x -120, z 0)   field with a cut-away well         -> caracol
//  ROOM    (x 0, z 140)    small bedroom at night             -> meias
export const SETS = { cinema: [0, 0, 0], bakery: [120, 0, 0], well: [-120, 0, 0], room: [0, 0, 140] };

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
  for (let i = 0; i < 18; i++) { const a = rt() * Math.PI * 2, d = 260 + rt() * 160; const h = add(new THREE.SphereGeometry(50 + rt() * 40, 20, 10), i % 2 ? C('#7aa64c') : C('#86ad60'), Math.cos(a) * d, -14, Math.sin(a) * d, world, { cast: false }); h.scale.y = 0.45 + rt() * 0.3; }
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

  const v3 = new THREE.Vector3();
  const state = (W, f) => {
    if (ovenGlow) { ovenGlow.material.color.set(W.ovenGlow ?? '#ff8a2a'); ovenGlow.visible = W.ovenGlow !== 'off'; ovenDoor.visible = W.ovenGlow === 'off'; }
    if (torch) { torch.intensity = W.torch ? W.torch.i : 0; if (W.torch) { torch.position.set(...W.torch.pos); torch.target.position.set(...W.torch.at); } }
    if (taxiLight) { taxiLight.visible = !!W.taxi; taxiLight.material.color.set(W.taxi && (f % 20 < 10) ? '#fff3a0' : '#c9a040'); }
    if (lampOn) lampOn.material.color.set(W.lamp ? '#fff2b8' : '#6a6458');
  };
  return { state, clouds, SETS, WELL };
}
