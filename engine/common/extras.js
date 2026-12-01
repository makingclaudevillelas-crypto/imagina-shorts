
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
/** text label on a rounded plate (price tags, signs, numbers). lines: array of [text, px, color] */
export const fxLabel = (p, lines, bg = "#fff6d8", w = 520, h = 0) => {
  const H = h || lines.reduce((a, l) => a + l[1] * 1.25, 0) + 60, y0 = 500 - H / 2;
  if (bg) p.poly(rrect(300 - w / 2, y0, 300 + w / 2, y0 + H, 36), bg, 12);
  let y = y0 + 30; for (const [s, px, col] of lines) { txt(p, s, 300, y + px * 0.62, px, col || INK, col && col !== INK ? 0.14 : 0); y += px * 1.25; }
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
