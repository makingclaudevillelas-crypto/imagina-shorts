
// ---------------- extra cast + props for the "imagina se fosse verdade" shorts ----------------
FACE.smug = { eye: ["lid", "lid"], brow: [-2, 3], mouth: "smile" };
FACE.sleep = { eye: ["dash", "dash"], brow: [0, 0], mouth: "dash" };
Object.assign(OUTFITS, {
  cida: { tunic: "#c25a7a", skin: "#c99067", hair: "#2b1d18", dress: "#c25a7a", apron: "#f4efe6" },
  fila1: { tunic: "#4f7fb8", skin: "#f5c9a0", hair: "#5a3b2a" },
  fila2: { tunic: "#d9a441", skin: "#8a5a3c", hair: "#1e1714", dress: "#3a8a6a" },
  fila3: { tunic: "#5d8a3a", skin: "#f3d6bb", cap: "#c8302c" },
  fila4: { tunic: "#8a4ab0", skin: "#c99067", hair: "#3b2a20", stout: true },
  juvenal: { tunic: "#f4efe6", skin: "#f3d6bb", hair: "#5a3b2a", apron: "#e8c88a", moustache: "#5a3b2a", stout: true },
  lurdes: { tunic: "#6a9ad0", skin: "#8a5a3c", hair: "#d8d0c8", dress: "#6a9ad0" },
  toninho: { tunic: "#f2c23a", skin: "#f5c9a0", hair: "#3b2a20" },
  viz1: { tunic: "#c8302c", skin: "#c99067", hair: "#1e1714" },
  viz2: { tunic: "#3a8a6a", skin: "#f5c9a0", hair: "#a0522d", dress: "#3a8a6a" },
});
const txt = (p, s, x, y, px, fill = "#ffffff", lw = 0.16, stroke = INK) => {
  const g = p.g; g.save(); g.font = `900 ${px}px Arial Black, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (lw) { g.lineWidth = px * lw; g.strokeStyle = stroke; g.strokeText(s, x, y); } g.fillStyle = fill; g.fillText(s, x, y); g.restore();
};
const lines0 = (p, s, y, px, col) => txt(p, s, 300, y + px * 0.62, px, col || INK, col && col !== INK ? 0.14 : 0);
/** text label on a rounded plate (price tags, signs, numbers). lines: array of [text, px, color] */
export const fxLabel = (p, lines, bg = "#fff6d8", w = 520, h = 0) => {
  const H = h || lines.reduce((a, l) => a + l[1] * 1.25, 0) + 60, y0 = 500 - H / 2;
  if (bg) p.poly(rrect(300 - w / 2, y0, 300 + w / 2, y0 + H, 36), bg, 12);
  let y = y0 + 30; for (let [s, px, col] of lines) { p.g.font = `900 ${px}px Arial Black, Arial, sans-serif`; const mw = p.g.measureText(s).width; if (mw > w - 56) { y += px * 0.6 * (1 - (w - 56) / mw); lines0(p, s, y, px * (w - 56) / mw, col); y += px * 1.25 - px * 0.6 * (1 - (w - 56) / mw); continue; } txt(p, s, 300, y + px * 0.62, px, col || INK, col && col !== INK ? 0.14 : 0); y += px * 1.25; }
};
/** big floating number / word with ink outline (no plate) */
export const fxBig = (p, s, px = 300, fill = "#ffffff") => txt(p, s, 300, 500, px, fill, 0.14);
export const fxSpeech = (p, s, px = 110) => {
  p.ell(300, 430, 270, 190, "#ffffff", 12); p.poly([[200, 580], [160, 720], [280, 600]], "#ffffff", 0); p.stroke([[200, 588], [160, 720], [272, 606]], 12);
  txt(p, s, 300, 430, px, INK, 0);
};
export const fxX = (p) => { p.stroke([[120, 320], [480, 680]], 70, INK); p.stroke([[480, 320], [120, 680]], 70, INK); p.stroke([[120, 320], [480, 680]], 48, "#e0302c"); p.stroke([[480, 320], [120, 680]], 48, "#e0302c"); };
export const fxCheck = (p) => { p.stroke([[110, 520], [250, 660], [500, 340]], 80, INK); p.stroke([[110, 520], [250, 660], [500, 340]], 56, "#3cc060"); };
export const fxTimer = (p, n, k) => { // countdown dial
  p.ell(300, 500, 230, 230, "#ffffff", 14); const g = p.g; g.save(); g.beginPath(); g.moveTo(300, 500); g.arc(300, 500, 200, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.closePath(); g.fillStyle = "#f2c23a"; g.fill(); g.restore();
  p.ell(300, 500, 230, 230, null, 14); txt(p, String(n), 300, 510, 230, "#ffffff", 0.14);
};
export const fxCalc = (p, s, alarm = 0) => {
  p.poly(rrect(110, 150, 490, 880, 40), "#3a3646", 12); p.poly(rrect(150, 200, 450, 360, 18), alarm ? "#ff6a5a" : "#9fe0b0", 8);
  txt(p, s, 300, 282, s.length > 7 ? 70 : 96, INK, 0);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) p.poly(rrect(158 + i * 76, 400 + j * 112, 220 + i * 76, 490 + j * 112, 14), i === 3 ? "#f2a23a" : "#e8e2d4", 6);
};
export const fxSnail = (p, k = 0, h = 0) => { // side view snail facing up the wall (k = stretch 0..1); h = crawling on flat ground
  const g = p.g; g.save(); if (h) { g.translate(300, 880); g.scale(0.8, 0.8); } else { g.translate(300, 560); g.rotate(-Math.PI / 2); }
  const st = 1 + 0.15 * k;
  p.poly([[-260 * st, 60], [-200 * st, -10], [180, -20], [240, 20], [230, 80], [-240 * st, 90]], "#b9d48a", 12); // body
  p.stroke([[150, -10], [175, -120]], 14); p.stroke([[190, -10], [235, -110]], 14); p.dot(175, -128, 22); p.dot(237, -118, 22); p.dot(181, -133, 7, "#fff"); p.dot(243, -123, 7, "#fff");
  p.ell(-40, -70, 150, 140, "#d98a3a", 12); for (let i = 0; i < 3; i++) p.ell(-40 + i * 6, -70 - i * 4, 110 - i * 35, 100 - i * 32, null, 9);
  p.stroke([[200, 50], [220, 56]], 8); // smile
  g.restore();
};
export const fxFrog = (p, expr = "smug", talk = 0) => {
  p.ell(300, 760, 210, 170, "#5cae4a", 12); p.ell(300, 800, 130, 90, "#c8e6a0", 0);
  for (const s of [-1, 1]) { p.ell(300 + s * 210, 900, 90, 45, "#5cae4a", 12); p.ell(300 + s * 110, 560, 80, 80, "#5cae4a", 12); p.ell(300 + s * 110, 560, 50, 50, "#ffffff", 8);
    if (expr === "shock") p.dot(300 + s * 110, 560, 18); else p.ell(300 + s * 110, 572, 44, 26, "#5cae4a", 0); if (expr !== "shock") p.dot(300 + s * 110, 548, 14); }
  if (talk > 0.5) p.ell(300, 700, 70, 40, "#5a1e28", 10); else p.stroke([[200, 690], [300, 720], [400, 690]], 12);
};
export const fxHand = (p, pinch = 0, skin = "#f5c9a0") => { // POV hand from the bottom of the frame, reaching up
  p.poly([[180, 1000], [210, 640], [400, 620], [430, 1000]], skin, 12);
  const f = (x0, y0, x1, y1) => { p.stroke([[x0, y0], [x1, y1]], 74, INK); p.stroke([[x0, y0], [x1, y1]], 54, skin); };
  f(230, 660, 210 + pinch * 40, 470 + pinch * 60); f(290, 640, 290, 420 + pinch * 70); f(350, 645, 365 - pinch * 20, 440 + pinch * 60); f(400, 670, 430 - pinch * 30, 520 + pinch * 40); f(200, 760, 120 + pinch * 70, 640);
};
export const fxSock = (p, col = "#2a2430", glow = 0) => {
  if (glow) { const g = p.g; g.save(); g.globalAlpha = 0.45 * glow; p.ell(300, 500, 300, 300, "#fff3a0", 0); g.restore(); }
  const c2 = col === "#f4f1ea" ? "#c9c2b6" : "#5a5466";
  p.poly([[230, 180], [370, 180], [380, 620], [470, 700], [470, 800], [320, 800], [230, 640]], col, 14);
  p.poly([[230, 180], [370, 180], [370, 250], [230, 250]], c2, 10); p.ell(410, 780, 60, 30, c2, 0);
};
export const fxSneakers = (p) => { // two feet, different colour sneakers, seen from above-front
  const shoe = (x, c, lace) => { p.poly([[x - 90, 900], [x - 100, 620], [x - 40, 520], [x + 40, 520], [x + 100, 620], [x + 90, 900]], c, 14); p.poly([[x - 95, 860], [x + 95, 860], [x + 90, 920], [x - 90, 920]], "#f4efe6", 10);
    for (let i = 0; i < 4; i++) p.stroke([[x - 40, 600 + i * 50], [x + 40, 600 + i * 50]], 10, lace); };
  p.poly([[150, 0], [270, 0], [260, 540], [160, 540]], "#2a2430", 12); p.poly([[330, 0], [450, 0], [440, 540], [340, 540]], "#f4f1ea", 12);
  shoe(205, "#e0302c", "#ffffff"); shoe(395, "#3cc060", "#ffffff");
};
export const fxBread = (p, tag = "") => {
  p.ell(300, 560, 230, 120, "#c98a3e", 12); for (let i = -1; i <= 1; i++) p.stroke([[300 + i * 90 - 40, 500], [300 + i * 90 + 40, 600]], 14, "#8a5a26");
  p.ell(240, 510, 60, 20, "#e6b46a", 0);
  if (tag) { p.poly(rrect(180, 660, 420, 780, 18), "#fff6d8", 10); txt(p, tag, 300, 722, 60, INK, 0); p.stroke([[300, 660], [300, 620]], 6); }
};
export const fxClock = (p, h = 6, m = 0) => {
  p.ell(300, 500, 240, 240, "#fff6d8", 14); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; p.stroke([[300 + Math.sin(a) * 200, 500 - Math.cos(a) * 200], [300 + Math.sin(a) * 222, 500 - Math.cos(a) * 222]], 12); }
  const ah = (h % 12 + m / 60) / 12 * Math.PI * 2, am = m / 60 * Math.PI * 2;
  p.stroke([[300, 500], [300 + Math.sin(ah) * 120, 500 - Math.cos(ah) * 120]], 22); p.stroke([[300, 500], [300 + Math.sin(am) * 180, 500 - Math.cos(am) * 180]], 14); p.dot(300, 500, 20);
};
export const fxCal = (p, top, big, col = "#c8302c") => {
  p.poly(rrect(130, 220, 470, 760, 26), "#ffffff", 12); p.poly([[130, 250], [470, 250], [470, 380], [130, 380]], col, 0); p.poly(rrect(130, 220, 470, 760, 26), null, 12);
  txt(p, top, 300, 316, 66, "#ffffff", 0.1); txt(p, big, 300, 570, 200, INK, 0);
  for (const s of [-1, 1]) p.stroke([[300 + s * 100, 190], [300 + s * 100, 260]], 18);
};
export const fxPaper = (p, grade = "10") => {
  p.poly([[150, 180], [450, 160], [470, 820], [140, 840]], "#ffffff", 12); for (let i = 0; i < 8; i++) p.stroke([[190, 400 + i * 50], [420, 395 + i * 50]], 6, "#9ab0d0");
  txt(p, "PROVA", 300, 250, 64, INK, 0); p.ell(370, 330, 80, 70, null, 0); txt(p, grade, 365, 335, 110, "#e0302c", 0);
  const g = p.g; g.save(); g.strokeStyle = "#e0302c"; g.lineWidth = 12; g.beginPath(); g.ellipse(365, 335, 95, 80, 0, 0, 7); g.stroke(); g.restore();
};
export const fxRainCloud = (p, t) => {
  p.ell(300, 300, 240, 120, "#7a8494", 12); p.ell(200, 270, 120, 100, "#7a8494", 0); p.ell(380, 250, 130, 110, "#7a8494", 0);
  for (let i = 0; i < 7; i++) { const y = 420 + ((t * 600 + i * 97) % 450); p.stroke([[130 + i * 55, y], [118 + i * 55, y + 50]], 12, "#6ab4e8"); }
};
export const fxShirt = (p, col) => { p.poly([[160, 300], [250, 260], [350, 260], [440, 300], [480, 420], [410, 440], [400, 760], [200, 760], [190, 440], [120, 420]], col, 12); p.stroke([[262, 262], [300, 320], [338, 262]], 10); };
export const fxBooks = (p) => { const c = ["#c8302c", "#3f6fb0", "#3a8a4a", "#f2c23a", "#8a4ab0"]; for (let i = 0; i < 5; i++) p.poly(rrect(150 + i * 12, 880 - (i + 1) * 110, 450 - i * 10, 880 - i * 110, 10), c[i], 10); p.poly(rrect(40, 110, 560, 220, 24), "#fff6d8", 10); txt(p, "COMO CONSERTAR", 300, 140, 44, INK, 0); txt(p, "UM FORNO", 300, 190, 44, "#e0302c", 0); };
export const fxWrench = (p) => { p.stroke([[200, 800], [400, 300]], 60, INK); p.stroke([[200, 800], [400, 300]], 40, "#b8c0c8"); p.ell(410, 270, 80, 80, "#b8c0c8", 12); p.ell(430, 230, 34, 34, "#f6ecd8", 0); };
export const fxThought = (p, inner) => { p.ell(300, 420, 280, 230, "#ffffff", 12); p.ell(160, 700, 50, 40, "#ffffff", 10); p.ell(110, 800, 30, 25, "#ffffff", 8); p.g.save(); p.g.translate(300, 420); p.g.scale(0.5, 0.5); p.g.translate(-300, -500); inner(p); p.g.restore(); };
export const fxSun = (p, moon = 0) => { if (moon) { p.ell(300, 500, 200, 200, "#f4f0d8", 12); p.ell(370, 450, 170, 170, "#1d2448", 0); } else { for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; p.stroke([[300 + Math.cos(a) * 230, 500 + Math.sin(a) * 230], [300 + Math.cos(a) * 300, 500 + Math.sin(a) * 300]], 24, "#f2c23a"); } p.ell(300, 500, 190, 190, "#f2c23a", 12); } };
export const fxArrow = (p, up = 1) => { const s = up ? 1 : -1, y0 = 500 + s * 260, y1 = 500 - s * 260; p.stroke([[300, y0], [300, y1 + s * 60]], 90, INK); p.stroke([[300, y0], [300, y1 + s * 60]], 64, up ? "#3cc060" : "#e0302c"); p.poly([[150, y1 + s * 120], [450, y1 + s * 120], [300, y1 - s * 30]], up ? "#3cc060" : "#e0302c", 12); };
export const fxSmoke = (p, k) => { const g = p.g; g.save(); g.globalAlpha = Math.max(0, 1 - k); for (let i = 0; i < 5; i++) p.ell(300 + Math.sin(i * 2 + k * 6) * 60, 800 - i * 140 - k * 200, 80 + i * 20 + k * 60, 70 + i * 18 + k * 50, "#8a8690", 10); g.restore(); };
export const fxTaxi = (p) => { p.poly(rrect(60, 520, 540, 760, 50), "#f2c23a", 12); p.poly([[150, 520], [200, 400], [400, 400], [450, 520]], "#f2c23a", 12); p.poly([[190, 510], [225, 425], [295, 425], [295, 510]], "#2b3346", 8); p.poly([[310, 510], [310, 425], [375, 425], [410, 510]], "#2b3346", 8);
  p.poly(rrect(250, 350, 350, 400, 10), "#ffffff", 8); txt(p, "TÁXI", 300, 376, 34, INK, 0); for (const x of [170, 430]) p.ell(x, 770, 70, 70, "#2a2430", 12); p.ell(520, 620, 30, 22, "#fff3a0", 8); };

Object.assign(OUTFITS, {
  rose: { tunic: "#d86a9a", skin: "#c99067", hair: "#2b1d18", dress: "#d86a9a" },
  maquinista: { tunic: "#2f4a7a", skin: "#f3d6bb", cap: "#2f4a7a", moustache: "#5a3b2a", stout: true },
  noiva: { tunic: "#ffffff", skin: "#f5c9a0", hair: "#a0522d", dress: "#ffffff" },
  padre: { tunic: "#2a2430", skin: "#c99067", hair: "#d8d0c8" },
  vendedor: { tunic: "#c8302c", skin: "#8a5a3c", cap: "#f2c23a", apron: "#f4efe6" },
  sonolento: { tunic: "#6a9a5a", skin: "#f5c9a0", hair: "#3b2a20" },
  praia: { tunic: "#f2c23a", skin: "#f3d6bb", hair: "#5a3b2a" },
  lucas: { tunic: "#3f6fb0", skin: "#f5c9a0", hair: "#3b2a20" },
  aluna: { tunic: "#e0302c", skin: "#8a5a3c", hair: "#1e1714", dress: "#e0302c" },
  aluno2: { tunic: "#3a8a4a", skin: "#c99067", hair: "#1e1714" },
  domador: { tunic: "#c8302c", skin: "#f3d6bb", cap: "#2a2430", moustache: "#2a2430" },
});
export const fxCoffee = (p) => { p.poly([[150, 380], [450, 380], [420, 880], [180, 880]], "#f4efe6", 14); p.ell(300, 380, 150, 40, "#5a3420", 12); p.stroke([[160, 400], [100, 300], [160, 240], [440, 240], [500, 300], [440, 400]], 14);
  txt(p, "CAFÉ", 300, 640, 96, "#5a3420", 0); for (let i = 0; i < 3; i++) p.stroke([[240 + i * 60, 330], [220 + i * 60, 260], [260 + i * 60, 200], [240 + i * 60, 140]], 10, "#c8c0b8"); };
export const fxSticks = (p) => { for (const x of [240, 360]) { p.stroke([[x, 300], [x + 4, 460]], 18, INK); p.stroke([[x, 300], [x + 4, 460]], 10, "#e8c890"); } };
export const fxNotes = (p, t) => { for (let i = 0; i < 3; i++) { const y = 700 - ((t * 400 + i * 220) % 600), x = 200 + i * 110 + Math.sin(t * 6 + i) * 30; p.ell(x, y, 40, 30, INK, 0); p.stroke([[x + 36, y], [x + 36, y - 150]], 12); p.poly([[x + 36, y - 150], [x + 90, y - 110], [x + 36, y - 100]], INK, 0); } };
export const fxGhostNo = (p) => { p.poly([[180, 760], [180, 400], [300, 280], [420, 400], [420, 760], [380, 720], [340, 760], [300, 720], [260, 760], [220, 720]], "#ffffff", 12); p.ell(260, 450, 22, 30, INK, 0); p.ell(340, 450, 22, 30, INK, 0); p.ell(300, 560, 30, 36, INK, 0);
  const g = p.g; g.save(); g.strokeStyle = "#e0302c"; g.lineWidth = 46; g.beginPath(); g.arc(300, 520, 270, 0, 7); g.moveTo(110, 330); g.lineTo(490, 710); g.stroke(); g.restore(); };
export const fxRings = (p) => { const g = p.g; g.save(); g.lineWidth = 40; g.strokeStyle = INK; for (const x of [240, 360]) { g.beginPath(); g.arc(x, 520, 120, 0, 7); g.stroke(); } g.lineWidth = 26; g.strokeStyle = "#f2c23a"; for (const x of [240, 360]) { g.beginPath(); g.arc(x, 520, 120, 0, 7); g.stroke(); } g.restore(); p.poly([[360, 400], [400, 340], [440, 400], [400, 440]], "#bfe8ff", 8); };
export const fxBed = (p) => { p.poly(rrect(60, 520, 540, 760, 30), "#8a5a34", 12); p.poly(rrect(80, 460, 520, 600, 30), "#e9e2f2", 10); p.poly(rrect(300, 470, 520, 640, 30), "#c85a6a", 10); p.ell(160, 470, 80, 50, "#ffffff", 10); };
export const fxBell = (p, t) => { const g = p.g; g.save(); g.translate(300, 300); g.rotate(Math.sin(t * 40) * 0.3); g.translate(-300, -300); p.poly([[180, 640], [210, 380], [300, 300], [390, 380], [420, 640]], "#f2c23a", 14); p.ell(300, 680, 50, 40, "#d9a020", 10); g.restore();
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) p.stroke([[300 + s * (230 + i * 50), 380], [300 + s * (280 + i * 50), 340]], 12); };
export const fxNotebook = (p, drawFn) => { p.poly([[80, 220], [520, 200], [540, 820], [70, 840]], "#ffffff", 12); for (let i = 0; i < 10; i++) p.stroke([[100, 300 + i * 52], [515, 292 + i * 52]], 5, "#9ab0d0"); p.stroke([[150, 210], [150, 835]], 6, "#e08080"); if (drawFn) { p.g.save(); p.g.translate(310, 520); p.g.scale(0.62, 0.62); p.g.translate(-300, -500); drawFn(p); p.g.restore(); } };
export const fxDog6 = (p, t) => { const s = (i) => Math.sin(t * 12 + i * 1.3) * 30; p.ell(300, 520, 200, 110, "#c98a3e", 12); for (let i = 0; i < 6; i++) { const x = 150 + i * 60; p.stroke([[x, 600], [x + s(i), 760]], 34, INK); p.stroke([[x, 600], [x + s(i), 760]], 20, "#c98a3e"); }
  p.ell(500, 420, 90, 80, "#c98a3e", 12); p.ell(540, 400, 14, 18, INK, 0); p.ell(585, 440, 18, 14, INK, 0); p.poly([[450, 360], [430, 280], [490, 340]], "#8a5a26", 10); p.stroke([[100, 500], [40, 420]], 20); };
export const fxWorm = (p, t) => { const g = p.g; for (let i = 7; i >= 0; i--) p.ell(140 + i * 50, 560 + Math.sin(t * 8 + i * 0.8) * 30, 52, 52, i % 2 ? "#e080b0" : "#f0a0c8", 10);
  for (const s of [-1, 1]) { g.save(); g.translate(330, 480); g.rotate(s * (0.5 + 0.35 * Math.sin(t * 20))); p.poly([[0, 0], [s * 160, -170], [s * 220, -40]], "#bfe8ff", 10); g.restore(); }
  p.ell(500, 540, 70, 66, "#f0a0c8", 12); p.dot(520, 520, 12); p.dot(480, 520, 12); p.ell(545, 575, 18, 14, "#5a1e28", 6); };
export const fxConfetti = (p, t) => { const c = ["#f2c23a", "#e0302c", "#3f6fb0", "#3cc060", "#e080b0"]; for (let i = 0; i < 26; i++) { const a = i * 2.4, r = ((t * 500 + i * 37) % 420); const x = 300 + Math.cos(a) * r, y = 500 + Math.sin(a) * r * 0.8; p.g.save(); p.g.translate(x, y); p.g.rotate(a + t * 5); p.poly([[-16, -10], [16, -10], [16, 10], [-16, 10]], c[i % 5], 4); p.g.restore(); } };
export const fxEraser = (p) => { const g = p.g; g.save(); g.translate(300, 520); g.rotate(-0.35); p.poly(rrect(-250, -130, 250, 130, 30), "#f49ab0", 14); p.poly(rrect(-250, -130, -40, 130, 30), "#4a7ad0", 12); txt(p, "BORRACHA", 0, 0, 64, INK, 0); g.restore(); };
export const fxWipe = (p, k) => { const g = p.g; g.save(); g.globalAlpha = 1; g.fillStyle = "#fbfbf6"; g.fillRect(0, 0, 600 * k, 1000); g.restore(); if (k > 0.02 && k < 0.98) { p.stroke([[600 * k, 0], [600 * k, 1000]], 16, "#f49ab0"); } };
export const fxCrookedSchool = (p) => { p.poly([[90, 860], [120, 420], [300, 300], [470, 400], [500, 860]], "#e8d8a8", 14); p.poly([[90, 430], [300, 200], [520, 410], [300, 300]], "#c86a4a", 12);
  for (const [x, y] of [[170, 500], [360, 480], [180, 680]]) p.poly([[x, y], [x + 90, y - 10], [x + 95, y + 80], [x + 5, y + 90]], "#7ab0d8", 10); p.poly([[340, 860], [345, 680], [430, 675], [440, 860]], "#8a5a34", 10);
  p.stroke([[500, 860], [560, 860], [500, 560], [470, 560]], 16, INK); p.stroke([[500, 860], [560, 860], [500, 560]], 10, "#e0302c"); };

Object.assign(OUTFITS, {
  pedro9: { tunic: "#f2c23a", skin: "#f5c9a0", hair: "#3b2a20" },
  pedro18: { tunic: "#3f6fb0", skin: "#f5c9a0", hair: "#3b2a20" },
  pedro60: { tunic: "#7a7a8a", skin: "#f3d6bb", hair: "#e8e4dc", moustache: "#e8e4dc", stout: true },
  bebe: { tunic: "#a8d8f0", skin: "#f5c9a0" },
  mae: { tunic: "#3a8a6a", skin: "#f5c9a0", hair: "#5a3b2a", dress: "#3a8a6a" },
  pizzaiolo: { tunic: "#c8302c", skin: "#f3d6bb", hair: "#e8e4dc", cap: "#c8302c", moustache: "#e8e4dc" },
  nando: { tunic: "#5a7ab0", skin: "#c99067", hair: "#1e1714" },
  bia: { tunic: "#f2a0c0", skin: "#8a5a3c", hair: "#1e1714", dress: "#f2a0c0" },
  pescador: { tunic: "#6a8a4a", skin: "#c99067", cap: "#f2c23a", moustache: "#3b2a20", stout: true },
  pescador2: { tunic: "#3a6a8a", skin: "#f3d6bb", cap: "#2a2430", moustache: "#a0522d" },
  carteiro: { tunic: "#f2c23a", skin: "#f5c9a0", cap: "#3f6fb0" },
});
export const fxPizza = (p) => { p.poly([[100, 600], [500, 600], [520, 700], [80, 700]], "#d8b080", 12); p.poly([[100, 600], [300, 520], [500, 600]], "#c89a60", 10); txt(p, "PIZZA", 300, 650, 60, "#c8302c", 0); };
export const fxCane = (p) => { p.stroke([[300, 950], [300, 420], [330, 360], [400, 360], [420, 420]], 36, INK); p.stroke([[300, 950], [300, 420], [330, 360], [400, 360], [420, 420]], 22, "#8a5a34"); };
export const fxCandles = (p) => { for (let i = 0; i < 5; i++) { const x = 140 + i * 80; p.poly([[x - 14, 820], [x + 14, 820], [x + 14, 600], [x - 14, 600]], ["#e0302c", "#3f6fb0", "#f2c23a", "#3a8a4a", "#e080b0"][i], 8); p.ell(x, 570, 16, 30, "#ffb030", 6); } };
export const fxCandy = (p) => { p.poly([[180, 420], [420, 420], [460, 840], [140, 840]], "#e0302c", 14); p.poly([[180, 420], [230, 340], [370, 340], [420, 420]], "#f4a0b8", 10); txt(p, "DOCES", 300, 640, 70, "#ffffff", 0.12);
  for (let i = 0; i < 4; i++) p.ell(220 + i * 55, 360, 22, 22, ["#f2c23a", "#3cc060", "#3f6fb0", "#ffffff"][i], 6); };
export const fxTeeth = (p) => { p.ell(300, 520, 220, 130, "#f49ab0", 14); p.ell(300, 520, 170, 80, "#5a1e28", 0); for (let i = 0; i < 6; i++) { p.poly(rrect(150 + i * 50, 440, 192 + i * 50, 500, 10), "#ffffff", 6); p.poly(rrect(150 + i * 50, 545, 192 + i * 50, 600, 10), "#ffffff", 6); } };
export const fxBowl = (p) => { p.poly([[120, 520], [480, 520], [420, 760], [180, 760]], "#a8d8f0", 14); p.ell(300, 520, 180, 40, "#f2d27a", 12); p.stroke([[380, 500], [470, 330]], 22, INK); p.stroke([[380, 500], [470, 330]], 12, "#c8c0b8"); p.ell(470, 320, 40, 26, "#c8c0b8", 10); txt(p, "PAPINHA", 300, 650, 52, INK, 0); };
export const fxLetters = (p, s, col = "#ffffff", px = 140) => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(-0.06); g.translate(-300, -500); txt(p, s, 300, 500, px, col, 0.16); g.restore(); };
export const fxNet = (p, inner) => { p.ell(300, 520, 240, 200, "#f6ecd8", 0); const g = p.g; g.save(); g.strokeStyle = INK; g.lineWidth = 5; for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(300 + i * 40 - 200, 320); g.lineTo(300 + i * 40 + 200, 720); g.stroke(); g.beginPath(); g.moveTo(300 + i * 40 + 200, 320); g.lineTo(300 + i * 40 - 200, 720); g.stroke(); } g.restore(); g.save(); g.globalCompositeOperation = "destination-in"; p.ell(300, 520, 240, 200, "#000", 0); g.restore(); p.ell(300, 520, 240, 200, null, 12); if (inner) inner(p); p.stroke([[300, 320], [300, 100]], 16); };
export const fxMail = (p) => { p.poly(rrect(120, 380, 480, 640, 18), "#f4efe6", 12); p.stroke([[120, 390], [300, 530], [480, 390]], 12); txt(p, "FALIU", 300, 760, 90, "#e0302c", 0.14); };

// ---------------- serie-joaozinho (Joãozinho e as curtidas) ----------------
Object.assign(OUTFITS, {
  joaozinho: { tunic: "#3f7fd0", skin: "#f5c9a0", hair: "#3b2a20" },
  kleber: { tunic: "#e0b030", skin: "#c99067", hair: "#1e1714", shades: "#1e1a24" },
  livia: { tunic: "#3a9a5a", skin: "#8a5a3c", hair: "#1e1714", dress: "#3a9a5a" },
  otavio: { tunic: "#7a7f8a", skin: "#f3d6bb", tufts: "#d8d0c8", moustache: "#5a4a3a", stout: true },
  neide: { tunic: "#c25a7a", skin: "#c99067", hair: "#e8e4dc", dress: "#c25a7a", apron: "#f4efe6" },
  colega1: { tunic: "#c8302c", skin: "#f3d6bb", hair: "#a0522d" },
  colega2: { tunic: "#8a4ab0", skin: "#c99067", hair: "#1e1714", dress: "#8a4ab0" },
  colega3: { tunic: "#5d8a3a", skin: "#8a5a3c", cap: "#2a2430" },
});
/** heart (curtida) */
export const fxHeart = (p, col = "#e0304c") => { const g = p.g; g.save(); g.beginPath(); g.moveTo(300, 820); g.bezierCurveTo(40, 620, 60, 280, 300, 400); g.bezierCurveTo(540, 280, 560, 620, 300, 820); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); g.restore(); p.ell(200, 450, 40, 24, "#ffffff88", 0); };
/** coin with value */
export const fxCoin = (p, s = "R$1") => { p.ell(300, 500, 250, 250, "#f2c23a", 14); p.ell(300, 500, 200, 200, null, 8); txt(p, s, 300, 510, s.length > 3 ? 110 : 140, "#ffffff", 0.14); };
/** top HUD: META R$ 4.000 · TEM R$ X (green / red when frozen) */
export const fxCounter = (p, tem, col = "#3cc060") => {
  p.poly(rrect(20, 330, 580, 670, 40), "#241726", 0); p.poly(rrect(30, 340, 570, 660, 34), "#fff6d8", 10);
  txt(p, "META R$ 4.000", 300, 420, 74, INK, 0); p.poly(rrect(60, 480, 540, 630, 26), col, 8); txt(p, "TEM R$ " + tem, 300, 557, 86, "#ffffff", 0.14);
};
/** corner badge PARTE N */
export const fxBadge = (p, s) => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(-0.06); g.translate(-300, -500); p.poly(rrect(40, 380, 560, 620, 36), "#f2c23a", 14); txt(p, s, 300, 506, 120, INK, 0); g.restore(); };
/** smartphone; inner(p) draws on the screen (screen box 150..450 x 190..790) */
export const fxPhone = (p, inner, shake = 0) => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(shake * 0.08); g.translate(-300, -500);
  p.poly(rrect(120, 120, 480, 880, 54), "#2a2430", 14); p.poly(rrect(150, 190, 450, 790, 20), "#f4f1ea", 0); p.poly(rrect(250, 145, 350, 165, 10), "#55505e", 0);
  if (inner) { g.save(); g.beginPath(); g.rect(150, 190, 300, 600); g.clip(); inner(p); g.restore(); }
  if (shake) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.stroke([[300 + s * (210 + i * 30), 380 + i * 90], [300 + s * (250 + i * 30), 360 + i * 90]], 12);
  g.restore(); };
/** phone screen: post with N likes */
export const scrPost = (p, likes, img) => { p.poly([[150, 190], [450, 190], [450, 250], [150, 250]], "#ffffff", 0); p.ell(185, 220, 20, 20, "#3f7fd0", 4); txt(p, "joaozinho", 290, 222, 30, INK, 0);
  p.poly([[150, 255], [450, 255], [450, 600], [150, 600]], "#a8d8f0", 0); if (img) img(p);
  const g = p.g; g.save(); g.translate(200, 655); g.scale(0.16, 0.16); g.translate(-300, -560); fxHeart(p); g.restore(); txt(p, likes, 330, 655, 40, INK, 0); };
/** DM card: avatar + name + message lines */
export const fxDM = (p, name, lines, k = 1) => {
  p.poly(rrect(20, 260, 580, 760, 40), "#ffffff", 12); p.ell(110, 350, 56, 56, "#b8b4be", 8); p.ell(110, 335, 20, 20, "#8a8690", 0); p.ell(110, 380, 34, 18, "#8a8690", 0);
  txt(p, name, 300, 352, 56, INK, 0); p.stroke([[50, 425], [550, 425]], 5, "#d8d4dc");
  let y = 500; for (const [s, px, col] of lines) { txt(p, s, 300, y, px, col || INK, col && col !== INK ? 0.12 : 0); y += px * 1.3; }
};
/** bills paper: rows [label, value] shown up to n */
export const fxBills = (p, rows, n) => {
  p.poly([[60, 120], [540, 110], [550, 900], [50, 910]], "#ffffff", 12); txt(p, "CONTAS", 300, 190, 70, "#e0302c", 0); p.stroke([[90, 245], [510, 240]], 6, "#e0302c");
  rows.slice(0, n).forEach(([a, b], i) => { const y = 320 + i * 120; txt(p, a, 300, y, 46, INK, 0); txt(p, "R$ " + b, 300, y + 50, 50, "#e0302c", 0); });
};
export const fxDuck = (p, look = 0) => { p.ell(300, 640, 200, 130, "#f6f0dc", 12); p.ell(400 + look * 20, 470, 100, 100, "#f6f0dc", 12); p.poly([[480, 470], [570, 490], [480, 510]], "#f2a23a", 8); p.dot(420 + look * 20, 450, 14); p.stroke([[190, 620], [280, 660], [340, 620]], 10); };
// serie-joaozinho-2: party banner + rubber stamp + tiny filming phone
export const fxBanner = (p, l1, l2) => { const c = ["#e0302c", "#3f6fb0", "#f2c23a", "#3cc060", "#e080b0"]; p.stroke([[20, 330], [300, 380], [580, 330]], 8);
  for (let i = 0; i < 7; i++) { const x = 60 + i * 80, y = 340 + Math.sin(i / 6 * Math.PI) * 45; p.poly([[x - 32, y], [x + 32, y], [x, y + 70]], c[i % 5], 6); }
  p.poly(rrect(30, 460, 570, 720, 30), "#fff6d8", 12); txt(p, l1, 300, 540, 60, INK, 0); txt(p, l2, 300, 640, 50, "#3f6fb0", 0); };
export const fxStamp = (p, s, px = 110) => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(-0.22); g.translate(-300, -500);
  g.lineWidth = 22; g.strokeStyle = "#e0302c"; g.strokeRect(50, 400, 500, 200); txt(p, s, 300, 506, px, "#e0302c", 0); g.restore(); };
export const fxRec = (p) => { fxPhone(p, (pp) => { pp.poly([[150, 190], [450, 190], [450, 790], [150, 790]], "#3a3a48", 0); pp.ell(210, 250, 26, 26, "#e0302c", 0); txt(pp, "REC", 320, 252, 52, "#ffffff", 0); }); };
// serie-joaozinho-4: coxinha, tears, post with any account name, phone crossed out, ice
export const fxCoxinha = (p, x = 300, y = 520, k = 1) => { const g = p.g; g.save(); g.translate(x, y); g.scale(k, k); g.translate(-300, -520);
  p.poly([[300, 250], [360, 330], [440, 520], [430, 640], [370, 720], [230, 720], [170, 640], [160, 520], [240, 330]], "#e0a040", 14);
  for (let i = 0; i < 14; i++) p.ell(200 + (i * 73) % 220, 420 + (i * 131) % 260, 9, 7, "#b87424", 0); p.ell(250, 420, 30, 60, "#f4c870", 0); g.restore(); };
export const fxTears = (p, t = 0) => { for (let i = 0; i < 4; i++) { const k = ((t * 0.06 + i * 0.25) % 1), x = i % 2 ? 420 + k * 60 : 180 - k * 60, y = 300 + k * 500;
  p.poly([[x, y - 50], [x + 28, y + 10], [x, y + 36], [x - 28, y + 10]], "#8fd0ff", 8); } };
export const scrPostN = (p, name, likes, img, av = "#3f7fd0") => { p.poly([[150, 190], [450, 190], [450, 250], [150, 250]], "#ffffff", 0); p.ell(185, 220, 20, 20, av, 4); txt(p, name, 300, 222, 28, INK, 0);
  p.poly([[150, 255], [450, 255], [450, 600], [150, 600]], "#a8d8f0", 0); if (img) img(p);
  const g = p.g; g.save(); g.translate(200, 655); g.scale(0.16, 0.16); g.translate(-300, -560); fxHeart(p, likes === "0" ? "#c8c4cc" : "#e0304c"); g.restore(); txt(p, likes, 340, 655, 40, INK, 0); };
export const scrProfile = (p, name, segs) => { p.poly([[150, 190], [450, 190], [450, 790], [150, 790]], "#ffffff", 0); p.ell(300, 300, 60, 60, "#c8c4cc", 8); txt(p, name, 300, 400, 30, INK, 0);
  txt(p, segs, 300, 470, 74, "#e0302c", 0.1); txt(p, "seguidores", 300, 530, 30, INK, 0); for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) p.poly([[160 + c * 96, 580 + r * 96], [250 + c * 96, 580 + r * 96], [250 + c * 96, 670 + r * 96], [160 + c * 96, 670 + r * 96]], "#ece8f0", 0); };
export const fxNoPhone = (p) => { fxPhone(p, null); p.stroke([[110, 180], [490, 820]], 70, INK); p.stroke([[110, 180], [490, 820]], 46, "#e0302c"); };
export const fxIce = (p) => { p.poly([[80, 260], [520, 230], [550, 780], [60, 800]], "#bfe8ffcc", 14); p.stroke([[140, 330], [220, 300]], 18, "#ffffff"); p.stroke([[130, 400], [170, 385]], 14, "#ffffff"); };
// serie-joaozinho-5: swivel chair (back -> turn -> front with Otavio seated), live screen, wifi down, silhouette holding a cable
const chairBack = (p) => { p.poly(rrect(150, 300, 450, 760, 60), "#2a2430", 14); p.poly(rrect(185, 335, 415, 725, 44), "#3a3242", 0); };
const chairBase = (p) => { p.stroke([[300, 840], [300, 930]], 30, INK); p.stroke([[300, 840], [300, 930]], 18, "#8a8690");
  for (const [x, y] of [[130, 965], [470, 965], [210, 950], [390, 950]]) { p.stroke([[300, 935], [x, y]], 26, INK); p.stroke([[300, 935], [x, y]], 14, "#8a8690"); p.ell(x, y, 18, 14, INK, 0); } };
export const fxChair = (p, k, who = "otavio", opts = {}) => { // k: 0 back view, 0..1 turning (squash), 1 front with sitter
  const g = p.g, front = k >= 0.5, sx = Math.max(0.04, Math.abs(Math.cos(k * Math.PI)));
  chairBase(p); g.save(); g.translate(300, 0); g.scale(sx, 1); g.translate(-300, 0);
  if (!front) { chairBack(p); p.poly(rrect(130, 740, 470, 850, 30), "#2a2430", 14); }
  else { chairBack(p); g.save(); g.beginPath(); g.rect(0, 0, 600, 800); g.clip(); g.translate(24, 208); g.scale(0.92, 0.92); romanFront(p, who, opts); g.restore();
    p.poly(rrect(120, 740, 480, 850, 30), "#3a3242", 14); for (const x of [110, 490]) p.poly(rrect(x - 30, 640, x + 30, 780, 20), "#2a2430", 10); }
  g.restore(); };
export const scrLive = (p, viewers, likes, dark = 0) => { p.poly([[150, 190], [450, 190], [450, 790], [150, 790]], dark ? "#08060c" : "#3a5a8a", 0);
  if (dark) { txt(p, "SEM", 300, 440, 64, "#ffffff", 0); txt(p, "CONEXÃO", 300, 520, 56, "#ffffff", 0); return; }
  p.poly(rrect(170, 340, 430, 560, 14), "#2f4a3a", 6); txt(p, "TCC", 300, 420, 70, "#ffffff", 0); p.stroke([[200, 480], [400, 480]], 6, "#ffffffaa"); p.stroke([[200, 515], [360, 515]], 6, "#ffffffaa");
  p.poly(rrect(165, 205, 285, 255, 12), "#e0302c", 0); txt(p, "AO VIVO", 225, 231, 28, "#ffffff", 0);
  p.poly(rrect(295, 205, 440, 255, 12), "#00000088", 0); txt(p, "👁 " + viewers, 368, 231, 30, "#ffffff", 0);
  const gg = p.g; gg.save(); gg.translate(215, 720); gg.scale(0.18, 0.18); gg.translate(-300, -560); fxHeart(p); gg.restore(); txt(p, likes, 330, 720, 46, "#ffffff", 0.1); };
export const fxWifiX = (p) => { const g = p.g; g.save(); g.lineCap = "round";
  for (const [r, w] of [[260, 46], [180, 46], [100, 46]]) { g.beginPath(); g.arc(300, 640, r, -Math.PI * 0.78, -Math.PI * 0.22); g.lineWidth = w + 24; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = "#b8b4be"; g.stroke(); }
  g.restore(); p.ell(300, 640, 40, 40, "#b8b4be", 12); p.stroke([[150, 300], [450, 700]], 70, INK); p.stroke([[450, 300], [150, 700]], 70, INK); p.stroke([[150, 300], [450, 700]], 46, "#e0302c"); p.stroke([[450, 300], [150, 700]], 46, "#e0302c"); };
export const fxShadowGuy = (p, who = "kleber", opts = {}) => { const g = p.g; g.save(); romanFront(p, who, opts); g.globalCompositeOperation = "source-atop"; g.fillStyle = "#120c18"; g.fillRect(0, 0, 600, 1000); g.restore();
  g.save(); g.globalAlpha = 0.9; p.ell(250, 470, 10, 7, "#f6f0dc", 0); p.ell(300, 470, 10, 7, "#f6f0dc", 0); g.restore(); };
export const fxCable = (p, t = 0) => { const g = p.g; g.save(); g.lineCap = "round"; g.beginPath(); g.moveTo(410, 560); g.bezierCurveTo(470, 700 + Math.sin(t) * 20, 600, 900, 520, 960); g.lineWidth = 34; g.strokeStyle = INK; g.stroke(); g.lineWidth = 18; g.strokeStyle = "#3f6fb0"; g.stroke(); g.restore();
  p.poly(rrect(380, 520, 450, 590, 10), "#f2c23a", 10); };

// serie-joaozinho-6: graduation gowns + mortarboard drawn on top of the head
Object.assign(OUTFITS, {
  joaoBeca: { tunic: "#241f2e", skin: "#f5c9a0", hair: "#3b2a20" },
  kleberBeca: { tunic: "#241f2e", skin: "#c99067", hair: "#1e1714", shades: "#1e1a24" },
});
export const romanGrad = (p, who, opts = {}) => { romanFront(p, who, opts);
  const O = OUTFITS[who], H = headBlob(opts.seed ?? 3, 118, opts.facing || 0), HH = 2 * H.b, u = 2 * H.a / 100;
  const torsoBot = 975 - 1.38 * HH - (opts.bob || 0) * HH, chin = torsoBot - (O.stout ? 1.12 : 1.08) * HH, hc = chin - H.b, top = hc - 0.78 * H.b, cx = 300;
  p.poly([[cx - 0.62 * H.a, top + 22 * u], [cx + 0.62 * H.a, top + 22 * u], [cx + 0.58 * H.a, top - 2 * u], [cx - 0.58 * H.a, top - 2 * u]], "#241f2e", 3 * u);
  p.poly([[cx - 1.25 * H.a, top - 6 * u], [cx, top - 30 * u], [cx + 1.25 * H.a, top - 6 * u], [cx, top + 16 * u]], "#2e2838", 3.5 * u);
  p.stroke([[cx, top - 8 * u], [cx + 0.95 * H.a, top + 2 * u], [cx + 1.0 * H.a, top + 34 * u]], 2.6 * u, "#f2c23a"); p.ell(cx + 1.0 * H.a, top + 38 * u, 4 * u, 6 * u, "#f2c23a", 1.5 * u);
  // diploma
  if (opts.diploma) { const hx = cx + 0.95 * H.a * (opts.diploma > 0 ? 1 : -1); p.poly(rrect(hx - 50 * u, chin + 0.5 * HH, hx + 50 * u, chin + 0.5 * HH + 22 * u, 10 * u), "#f6f0dc", 3 * u); p.stroke([[hx - 6 * u, chin + 0.5 * HH], [hx - 6 * u, chin + 0.5 * HH + 22 * u]], 6 * u, "#c8302c"); }
};
export const fxWifiOk = (p) => { const g = p.g; g.save(); g.lineCap = "round";
  for (const [r, w] of [[260, 46], [180, 46], [100, 46]]) { g.beginPath(); g.arc(300, 640, r, -Math.PI * 0.78, -Math.PI * 0.22); g.lineWidth = w + 24; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = "#3cc060"; g.stroke(); }
  g.restore(); p.ell(300, 640, 40, 40, "#3cc060", 12); };

// ---------------- serie-natal (Especial de Natal do Joãozinho) ----------------
Object.assign(OUTFITS, {
  voCida: { tunic: "#4a6a9a", skin: "#f3cfae", hair: "#eeeae2", dress: "#4a6a9a" },
  donoLoja: { tunic: "#2f6a4a", skin: "#f3d6bb", hair: "#5a3b2a", moustache: "#5a3b2a", apron: "#e8c88a", stout: true },
  joaoNoel: { tunic: "#d22c2c", skin: "#f5c9a0", hair: "#3b2a20", stout: true },
  joaoKid: { tunic: "#3f7fd0", skin: "#f5c9a0", hair: "#3b2a20" },
});
/** geometry of romanFront's head/torso, with the same tilt applied to p.rot (head) */
const natalHead = (p, who, opts) => { const O = OUTFITS[who], H = headBlob(opts.seed ?? 3, 118, opts.facing || 0), HH = 2 * H.b, u = 2 * H.a / 100, cx = 300;
  const torsoBot = 975 - 1.38 * HH - (opts.bob || 0) * HH, chin = torsoBot - (O.stout ? 1.12 : 1.08) * HH, hc = chin - H.b, hipY = torsoBot - 0.12 * HH;
  const tilt = opts.tilt || 0, Ah = tilt + (opts.headTilt || 0), [cpx, cpy] = rotAbout([cx, chin], rad(tilt), [cx, hipY]);
  return { H, HH, u, cx, torsoBot, chin, hc, hipY, body: tilt ? [rad(tilt), cx, hipY] : null, head: Ah ? [rad(Ah), cx, chin, cpx - cx, cpy - chin] : null }; };
const santaHat = (p, h) => { const { H, u, cx, hc } = h, y = hc - 0.5 * H.b; p.rot = h.head;
  p.poly([[cx - 0.95 * H.a, y], [cx - 0.6 * H.a, y - 0.75 * H.b], [cx + 0.1 * H.a, y - 1.15 * H.b], [cx + 0.95 * H.a, y - 0.75 * H.b], [cx + 1.3 * H.a, y - 0.15 * H.b], [cx + 1.05 * H.a, y - 0.2 * H.b], [cx + 0.9 * H.a, y]], "#d22c2c", 5 * u);
  p.poly(rrect(cx - 1.12 * H.a, y - 0.16 * H.b, cx + 1.12 * H.a, y + 0.2 * H.b, 12 * u), "#ffffff", 4.5 * u); p.ell(cx + 1.24 * H.a, y - 0.08 * H.b, 13 * u, 13 * u, "#ffffff", 4 * u); p.rot = null; };
/** any character with a Santa hat; opts.beard adds a cotton beard */
export const romanNoel = (p, who, opts = {}) => { romanFront(p, who, opts); const h = natalHead(p, who, opts), { H, u, cx, hc } = h;
  if (opts.cotton) { p.rot = h.head; const y = hc + 0.62 * H.b; for (const [dx, dy, r] of [[-0.75, -0.1, 0.3], [0.75, -0.1, 0.3], [-0.45, 0.28, 0.34], [0.45, 0.28, 0.34], [0, 0.5, 0.42]]) p.ell(cx + dx * H.a, y + dy * H.b, r * H.a, r * H.a, "#ffffff", 4 * u);
    for (const [dx, dy, r] of [[-0.4, 0.2, 0.28], [0.4, 0.2, 0.28], [0, 0.4, 0.34], [-0.72, -0.1, 0.2], [0.72, -0.1, 0.2]]) p.ell(cx + dx * H.a, y + dy * H.b, r * H.a, r * H.a, "#ffffff", 0); p.rot = null; }
  santaHat(p, h); };
/** vó Cida: white bun, round glasses, red shawl */
export const romanVo = (p, opts = {}) => { const who = opts.who || "voCida", h = natalHead(p, who, opts), { H, HH, u, cx, hc, chin } = h;
  p.rot = h.head; p.ell(cx, hc - 1.12 * H.b, 0.42 * H.a, 0.36 * H.b, "#eeeae2", 5 * u); p.rot = null;
  romanFront(p, who, opts);
  p.rot = h.body; p.poly([[cx - 0.3 * H.a, chin + 0.02 * HH], [cx + 0.3 * H.a, chin + 0.02 * HH], [cx + 0.98 * H.a, chin + 0.3 * HH], [cx + 0.9 * H.a, chin + 0.46 * HH], [cx + 0.08 * H.a, chin + 0.3 * HH], [cx, chin + 0.62 * HH], [cx - 0.08 * H.a, chin + 0.3 * HH], [cx - 0.9 * H.a, chin + 0.46 * HH], [cx - 0.98 * H.a, chin + 0.3 * HH]], opts.shawl || "#c8302c", 4.5 * u);
  p.rot = h.head; for (const s of [-1, 1]) p.ell(cx + s * 0.36 * H.a, hc + 0.02 * H.b, 0.3 * H.a, 0.3 * H.a, null, 3.4 * u); p.stroke([[cx - 0.06 * H.a, hc], [cx + 0.06 * H.a, hc]], 3.4 * u); p.rot = null; };
/** top HUD of the Christmas series: badge + R$ x / R$ 500 bar + FALTAM n DIAS */
export const fxNatalHud = (p, parte, val, meta, dias) => {
  p.poly(rrect(14, 376, 586, 478, 30), "#c8262a", 0); p.poly(rrect(14, 376, 586, 478, 30), null, 12); p.poly(rrect(24, 386, 576, 468, 22), null, 5, "#f2c23a");
  txt(p, "ESPECIAL DE NATAL · " + parte, 300, 430, 31, "#ffe08a", 0.16);
  p.poly(rrect(14, 492, 366, 624, 28), "#fff6d8", 10); txt(p, "R$ " + val + " / R$ " + meta, 190, 530, 38, INK, 0);
  p.poly(rrect(40, 562, 340, 604, 18), "#d8cfb8", 7); const k = Math.min(1, val / meta); if (k > 0.03) p.poly(rrect(43, 565, 43 + 294 * k, 601, Math.min(16, 140 * k)), "#3cc060", 0);
  p.poly(rrect(380, 492, 586, 624, 28), "#24406a", 10); txt(p, "FALTAM", 483, 526, 32, "#ffffff", 0); txt(p, dias, 483, 580, 46, "#f2c23a", 0.12); };
/** hypothetical-result panel: title, amount, animated bar */
export const fxSeDer = (p, title, amount, k, col = "#3cc060") => { p.poly(rrect(20, 330, 580, 670, 40), "#fff6d8", 12); txt(p, title, 300, 400, 43, "#e0302c", 0); txt(p, amount, 300, 500, 100, col, 0.14);
  p.poly(rrect(60, 580, 540, 634, 24), "#d8cfb8", 9); if (k > 0.02) p.poly(rrect(64, 584, 64 + 472 * k, 630, Math.min(20, 200 * k)), col, 0); };
export const fxPig = (p, sad = 0, sq = 0) => { const g = p.g; g.save(); g.translate(300, 760); g.scale(1 + sq * 0.12, 1 - sq * 0.12); g.translate(-300, -760);
  for (const x of [190, 250, 360, 420]) p.poly(rrect(x - 26, 690, x + 26, 790, 12), "#e080a0", 10); p.stroke([[82, 520], [50, 490], [74, 462], [100, 486]], 16);
  p.ell(300, 560, 220, 170, "#f4a0b8", 13); p.poly([[370, 430], [430, 340], [470, 450]], "#e080a0", 11); p.ell(500, 570, 52, 62, "#f4b8c8", 11); p.dot(486, 570, 9); p.dot(516, 570, 9);
  p.dot(418, 520, 14); if (sad) { p.stroke([[390, 655], [420, 635], [450, 655]], 10); p.stroke([[392, 482], [432, 492]], 9); } else p.stroke([[390, 635], [420, 655], [450, 635]], 10);
  p.poly(rrect(230, 396, 350, 418, 10), INK, 0); g.restore(); };
/** red accordion, k = bellows opening 0..1 */
export const fxSanfona = (p, k = 0.4, a = 0) => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(a); const w = 80 + 110 * k, n = 9;
  for (let i = 0; i < n; i++) { const x0 = -w + 2 * w * i / n, x1 = -w + 2 * w * (i + 1) / n, o = i % 2 ? 14 : 0; p.poly([[x0, -120 + o], [x1, -134 + (14 - o)], [x1, 134 - (14 - o)], [x0, 120 - o]], i % 2 ? "#7a1a22" : "#2a2430", 6); }
  for (const s of [-1, 1]) { const x = s * (w + 42); p.poly(rrect(x - 48, -160, x + 48, 160, 22), "#d82a2c", 12); p.poly(rrect(x - 34, -146, x + 34, -126, 8), "#f2c23a", 0); p.poly(rrect(x - 34, 126, x + 34, 146, 8), "#f2c23a", 0); }
  const kx = w + 42; p.poly(rrect(kx - 2, -112, kx + 40, 112, 6), "#ffffff", 7); for (let i = 0; i < 8; i++) { p.stroke([[kx, -84 + i * 28], [kx + 38, -84 + i * 28]], 4); if (i % 7 !== 2 && i % 7 !== 6) p.poly([[kx, -78 + i * 28], [kx + 20, -78 + i * 28], [kx + 20, -62 + i * 28], [kx, -62 + i * 28]], INK, 0); }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) p.ell(-w - 64 + i * 22, -90 + j * 36, 7, 7, "#fff6d8", 3); g.restore(); };
export const fxRifa = (p) => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(-0.08); p.poly(rrect(-250, -130, 250, 130, 18), "#f2c23a", 12); p.stroke([[110, -120], [110, 120]], 8); txt(p, "RIFA", -70, -24, 110, "#e0302c", 0.12); txt(p, "R$ 2", -70, 76, 54, INK, 0); txt(p, "07", 180, 4, 76, INK, 0); g.restore(); };
export const fxKnit = (p, t = 0) => { p.poly([[190, 480], [410, 480], [430, 720], [170, 720]], "#3a8a4a", 12); for (let i = 0; i < 5; i++) p.stroke([[200, 520 + i * 42], [405, 520 + i * 42]], 7, i % 2 ? "#ffffff" : "#e0302c"); const d = Math.sin(t) * 22;
  p.stroke([[150, 380 + d], [330, 500]], 16); p.stroke([[450, 380 - d], [270, 500]], 16); p.stroke([[150, 380 + d], [330, 500]], 7, "#f2c23a"); p.stroke([[450, 380 - d], [270, 500]], 7, "#f2c23a"); };

// ---------------- serie-centavo (A cidade do centavo) ----------------
Object.assign(OUTFITS, {
  caio: { tunic: "#f7cf2e", skin: "#c99067", hair: "#2b1d18" },
  voCaio: { tunic: "#7a5aa8", skin: "#c99067", hair: "#eeeae2", dress: "#7a5aa8" },
  gari: { tunic: "#f07a1e", skin: "#8a5a3c", cap: "#f07a1e", moustache: "#2a2430", stout: true },
  pasteleiro: { tunic: "#f4efe6", skin: "#f3d6bb", cap: "#ffffff", apron: "#e0302c", moustache: "#5a3b2a", stout: true },
  menino: { tunic: "#3cb0a0", skin: "#f5c9a0", cap: "#3f6fb0" },
  guarda: { tunic: "#2a3a5a", skin: "#c99067", cap: "#2a3a5a", shades: "#1e1a24", stout: true },
  madame: { tunic: "#d0447a", skin: "#f5c9a0", hair: "#a0522d", dress: "#d0447a" },
  vendCarro: { tunic: "#2a3a8a", skin: "#f5c9a0", hair: "#5a3b2a", moustache: "#5a3b2a" },
});
/** 2D coin drawn at (x,y) radius r: kind "real" (gold) or "cent" (copper) */
export const drawCoin = (p, x, y, r, kind = "real") => { const G = kind === "real"; p.ell(x, y, r, r, G ? "#f8cc3a" : "#dc8a4a", Math.max(5, r * 0.09)); p.ell(x, y, r * 0.82, r * 0.82, null, Math.max(2, r * 0.04)); txt(p, G ? "1" : "1¢", x, y + (G ? -r * 0.12 : r * 0.05), r * (G ? 0.95 : 0.85), "#fff8dc", 0.12, "#5a3410"); if (G) txt(p, "REAL", x, y + r * 0.5, r * 0.36, "#fff8dc", 0.14, "#5a3410"); p.ell(x - r * 0.5, y - r * 0.55, r * 0.14, r * 0.08, "#ffffffbb", 0); };
const drawTweezers = (p, x, y, s, u, coin = true) => { const X = (a) => x + s * a * u, Y = (b) => y - b * u; for (const [w, c] of [[8.5, INK], [5, "#d4dce4"]]) { p.stroke([[X(-2), Y(-14)], [X(-9), Y(16)], [X(-1.5), Y(48)]], w * u, c); p.stroke([[X(-2), Y(-14)], [X(8), Y(16)], [X(1.5), Y(48)]], w * u, c); } if (coin) drawCoin(p, X(0), Y(60), 15 * u, "cent"); };
/** character holding props. opts.prop: [{k:'pinca'|'pincaV'|'coin'|'coinHead'|'broom'|'wallet', side:1|-1}]; opts.chain = gold chain */
export const romanCent = (p, who, opts = {}) => {
  const h = natalHead(p, who, opts), { H, HH, u, cx, chin, hc, torsoBot } = h, O = OUTFITS[who], Ta = 0.3774 * 2 * H.a * (O.stout ? 1.12 : 1);
  const hand = (side) => { const pose = side < 0 ? opts.L : opts.R, X = (k) => cx + side * (Ta * 1.1 + k * u), s1 = chin + 0.12 * HH; switch (pose) { case "up": return [X(22), s1 - 0.75 * HH]; case "thumb": return [X(44), s1 - 0.12 * HH]; case "point": return [X(62), s1 - 0.1 * HH]; case "lift": return [X(4), s1 - 0.82 * HH]; case "reach": return [X(82), s1 - 0.5 * HH - (opts.lift || 0) * 0.62 * HH]; default: return [X(3), chin + 1.04 * HH]; } };
  const pr = opts.prop || []; p.rot = h.body;
  for (const { k, side = 1 } of pr) if (k === "broom") { const [x, y] = hand(side); for (const [w, c] of [[8, INK], [4.6, "#b07a44"]]) p.stroke([[x, y - 60 * u], [x, 900]], w * u, c); p.poly([[x - 14 * u, 890], [x + 14 * u, 890], [x + 22 * u, 972], [x - 22 * u, 972]], "#e8c050", 3 * u); for (let i = -2; i <= 2; i++) p.stroke([[x + i * 6 * u, 905], [x + i * 8 * u, 965]], 1.5 * u, "#a07820"); }
  p.rot = null; romanFront(p, who, opts); p.rot = h.body;
  if (opts.chain) { const n = 15; for (let i = 0; i <= n; i++) { const t = i / n * Math.PI; p.ell(cx - Math.cos(t) * 0.62 * Ta, chin + 0.06 * HH + Math.sin(t) * 0.42 * HH, 5 * u, 4.4 * u, "#ffd23a", 2 * u); } drawCoin(p, cx, chin + 0.62 * HH, 14 * u, "cent"); }
  for (const { k, side = 1 } of pr) { const [x, y] = hand(side); if (k === "pinca") drawTweezers(p, x, y, side, u); if (k === "pincaV") drawTweezers(p, x, y, side, u, false); if (k === "coin") drawCoin(p, x, y - 26 * u, 34 * u); if (k === "coinHead") drawCoin(p, cx, hc - H.b - 38 * u, 46 * u); if (k === "wallet") { p.poly(rrect(x - 26 * u, y - 34 * u, x + 26 * u, y + 6 * u, 5 * u), "#8a5a34", 3.5 * u); p.stroke([[x - 20 * u, y - 24 * u], [x + 20 * u, y - 24 * u]], 1.6 * u, "#e8c890"); } }
  p.rot = null; };
/** small top HUD: PARTE N badge, plus the debt counter when div is set */
export const fxCentHud = (p, parte, div) => { const w = div == null ? 0 : 1; const x0 = w ? 40 : 212; p.poly(rrect(x0, 466, x0 + 176, 534, 24), "#ffd24a", 8); txt(p, parte, x0 + 88, 502, 34, INK, 0);
  if (w) { p.poly(rrect(228, 466, 560, 534, 24), "#fff6d8", 8); if (div.length > 8) { p.poly(rrect(228, 466, 560, 572, 24), "#fff6d8", 8); txt(p, "DÍVIDA DO CAIO", 394, 492, 24, INK, 0); div.split("|").forEach((l, i, a) => txt(p, l, 394, (a.length > 1 ? 521 : 534) + i * 30, a.length > 1 ? 25 : 32, "#e0302c", 0)); } else txt(p, "DÍVIDA DO CAIO: " + div, 394, 502, 27, INK, 0); } };
/** golden statue of a character */
export const romanStatue = (p, who, opts = {}) => { const g = p.g; g.save(); romanFront(p, who, opts); drawCoin(p, 300 + (opts.cx || 0), opts.cy || 150, 80); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(236,180,48,0.72)"; g.fillRect(0, 0, 600, 1000); g.restore(); };
/** fiado notebook: rows = array of written lines, last one writing in with k 0..1 */
export const fxCaderno = (p, rows, k = 1) => { p.poly(rrect(60, 200, 540, 840, 26), "#c8302c", 14); p.poly(rrect(100, 220, 525, 822, 14), "#fffbe8", 8); for (let i = 0; i < 7; i++) p.ell(82, 270 + i * 84, 15, 15, "#ffffff", 7); txt(p, "FIADO", 312, 278, 76, "#e0302c", 0.1); p.stroke([[130, 326], [495, 326]], 7);
  rows.forEach((r, i) => { const y = 385 + i * 78; p.stroke([[125, y + 36], [500, y + 36]], 4, "#9ab0d0"); const g = p.g; g.save(); g.beginPath(); g.rect(110, y - 40, i === rows.length - 1 ? 400 * k : 400, 78); g.clip(); txt(p, r, 312, y, Math.min(50, 640 / r.length), INK, 0); g.restore(); }); };
export const fxRadio = (p, t = 0) => { p.stroke([[420, 380], [500, 200]], 12); p.poly(rrect(70, 370, 530, 720, 40), "#e0302c", 14); p.ell(200, 550, 100 + 6 * Math.sin(t), 100 + 6 * Math.sin(t), "#2a2430", 10); p.ell(200, 550, 50, 50, "#8a8592", 8); p.poly(rrect(330, 420, 495, 500, 12), "#ffe68a", 9); txt(p, "CAIO", 412, 462, 44, INK, 0); for (const x of [365, 455]) p.ell(x, 600, 34, 34, "#fff6d8", 9); };
export const fxRays = (p, a = 0, col = "#ffe27a") => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(a); g.globalAlpha = 0.75; for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(t - 0.13) * 295, Math.sin(t - 0.13) * 295); g.lineTo(Math.cos(t + 0.13) * 295, Math.sin(t + 0.13) * 295); g.closePath(); g.fillStyle = col; g.fill(); } g.restore(); };
export const fxWallet = (p) => { p.poly(rrect(70, 330, 530, 680, 44), "#8a5a34", 16); p.poly(rrect(100, 360, 500, 650, 30), "#a06a40", 8); p.stroke([[80, 450], [520, 450]], 10); p.poly(rrect(400, 470, 550, 570, 24), "#6a4226", 12); p.dot(450, 520, 16, "#f2c23a"); };
export const fxTweezers = (p) => { const u = 5.2; for (const [w, c] of [[11, INK], [7, "#d4dce4"]]) { p.stroke([[300, 900], [225, 640], [288, 360]], w * u, c); p.stroke([[300, 900], [375, 640], [312, 360]], w * u, c); } drawCoin(p, 300, 270, 120, "cent"); };
export const fxLupa = (p) => { p.stroke([[380, 600], [500, 800]], 60, INK); p.stroke([[380, 600], [500, 800]], 38, "#8a5a34"); p.ell(280, 440, 190, 190, "#bfe6f688", 26); p.ell(280, 440, 190, 190, null, 10, "#e8c050"); };
/** speed lines */
export const fxSparkle = (p, k) => { for (let i = 0; i < 5; i++) { const a = i * 1.257 + 0.3, r = 90 + 170 * k, s = 46 * (1 - Math.abs(k - 0.5) * 1.6), x = 300 + Math.cos(a) * r, y = 500 + Math.sin(a) * r; if (s > 4) p.poly([[x, y - s], [x + s * 0.25, y - s * 0.25], [x + s, y], [x + s * 0.25, y + s * 0.25], [x, y + s], [x - s * 0.25, y + s * 0.25], [x - s, y], [x - s * 0.25, y - s * 0.25]], "#fff3a0", 5); } };

/** SÉRIE DE NATAL parte 2: a sombra do Joãozinho (silhueta viva com olhos) e o vendedor de coco */
Object.assign(OUTFITS, { cocoZe: { tunic: "#ff8a3a", skin: "#8a5a3c", cap: "#f4e2a8", moustache: "#2a2430", stout: true } });
export const romanSombra = (p, who = "joaozinho", opts = {}) => { const g = p.g, h = natalHead(p, who, opts), { H, u, cx, hc } = h; g.save(); romanFront(p, who, { ...opts, blink: 0 }); g.globalCompositeOperation = "source-atop"; g.fillStyle = opts.col || "#241a3a"; g.fillRect(0, 0, 600, 1000); g.restore();
  p.rot = h.head; const m = opts.mood || "sly"; for (const s of [-1, 1]) { const x = cx + s * 0.36 * H.a, y = hc - 0.05 * H.b; if (m === "sleep") p.stroke([[x - 13 * u, y], [x, y + 6 * u], [x + 13 * u, y]], 4 * u, "#ffffff"); else { p.ell(x, y, 12 * u, 14 * u, "#ffffff", 0); p.ell(x + (opts.look || 0) * 6 * u, y + 2 * u, 5 * u, 7 * u, "#241a3a", 0); } }
  if (m === "sly") p.stroke([[cx - 20 * u, hc + 0.42 * H.b], [cx, hc + 0.58 * H.b], [cx + 22 * u, hc + 0.4 * H.b]], 4.5 * u, "#ffffff"); else if (m === "sleep") p.ell(cx, hc + 0.48 * H.b, 7 * u, 6 * u, "#ffffff", 0); else p.ell(cx, hc + 0.5 * H.b, 10 * u, 9 * u, "#ffffff", 0); p.rot = null; };
export const fxZzz = (p, t = 0) => { for (let i = 0; i < 3; i++) { const k = (t + i / 3) % 1; txt(p, "Z", 200 + k * 230 + Math.sin(k * 6) * 20, 800 - k * 560, 90 + k * 130, "#ffffff", 0.16); } };
export const fxSweat = (p, t = 0) => { for (let i = 0; i < 5; i++) { const k = (t + i * 0.2) % 1, x = 130 + i * 85, y = 300 + k * 420; p.poly([[x, y - 40], [x + 20, y], [x, y + 20], [x - 20, y]], "#8fdcff", 7); } };
export const fxSunHot = (p, a = 0) => { for (let i = 0; i < 14; i++) { const t = a + i * Math.PI / 7; p.poly([[300 + Math.cos(t - 0.13) * 190, 500 + Math.sin(t - 0.13) * 190], [300 + Math.cos(t) * 285, 500 + Math.sin(t) * 285], [300 + Math.cos(t + 0.13) * 190, 500 + Math.sin(t + 0.13) * 190]], "#ff9a2a", 8); } p.ell(300, 500, 175, 175, "#ffd23a", 12); };
export const fxNota = (p, s = "R$ 200") => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(-0.08); for (const o of [24, 12, 0]) { p.poly(rrect(-250 + o, -120 - o, 250 + o, 120 - o, 16), "#8fd08a", 10); } p.ell(0, 0, 90, 80, "#c8efc0", 7); txt(p, s, 0, 4, 104, "#ffffff", 0.14); g.restore(); };
