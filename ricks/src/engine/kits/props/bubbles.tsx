import {X as _BX} from '../../look/look';
// Speech / thought bubbles with drawn icons (canvas sprites, NOINK) - show WHAT a character says or thinks.
import * as THREE from 'three';
import {NOINK} from '../../look/ink';
import {cv, T} from './common';

export type Icon = 'shower' | 'sock' | 'clown' | 'exam' | 'lock' | 'x' | 'shh' | 'q' | 'heart' | 'phone' | 'gum' | 'bike' | 'secret' | 'wifi' | 'battery' | 'hug' | 'clock' | 'text' | 'vase' | 'knock' | 'teeth';
function drawIcon(g: CanvasRenderingContext2D, k: Icon, cx: number, cy: number, s: number, txt = '') {
  g.lineWidth = s * 0.06; g.strokeStyle = '#241726'; g.lineCap = 'round'; g.lineJoin = 'round';
  const circ = (x: number, y: number, r: number, fill: string) => { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); };
  switch (k) {
    case 'shower': { g.fillStyle = '#c9d0d8'; g.beginPath(); g.moveTo(cx - s * 0.3, cy - s * 0.2); g.quadraticCurveTo(cx - s * 0.3, cy - s * 0.42, cx, cy - s * 0.42); g.lineTo(cx, cy - s * 0.32); g.lineTo(cx - s * 0.12, cy - s * 0.2); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = '#4fa3e0'; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(cx - s * 0.3 + i * s * 0.05, cy - s * 0.12); g.lineTo(cx - s * 0.35 + i * s * 0.05, cy + s * 0.1); g.stroke(); }
      g.fillStyle = '#241726'; g.font = `bold ${s * 0.45}px Arial`; g.fillText('♪', cx + s * 0.05, cy + s * 0.05); g.font = `bold ${s * 0.3}px Arial`; g.fillText('♫', cx + s * 0.28, cy - s * 0.15); break; }
    case 'sock': g.fillStyle = '#d0532f'; g.beginPath(); g.moveTo(cx - s * 0.12, cy - s * 0.38); g.lineTo(cx + s * 0.1, cy - s * 0.38); g.lineTo(cx + s * 0.1, cy + s * 0.05); g.quadraticCurveTo(cx + s * 0.38, cy + s * 0.1, cx + s * 0.3, cy + s * 0.3);
      g.lineTo(cx - s * 0.05, cy + s * 0.3); g.quadraticCurveTo(cx - s * 0.15, cy + s * 0.25, cx - s * 0.12, cy + s * 0.1); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#f4ead6'; g.fillRect(cx - s * 0.12, cy - s * 0.38, s * 0.22, s * 0.08); break;
    case 'clown': circ(cx, cy, s * 0.3, '#fdf6ec'); circ(cx, cy + s * 0.02, s * 0.06, '#e03a2a'); g.fillStyle = '#e03a2a'; g.beginPath(); g.arc(cx, cy + s * 0.12, s * 0.12, 0, Math.PI); g.fill();
      for (const sx of [-1, 1]) { circ(cx + sx * s * 0.3, cy - s * 0.1, s * 0.12, '#f2992a'); g.fillStyle = '#241726'; g.beginPath(); g.arc(cx + sx * s * 0.1, cy - s * 0.09, s * 0.035, 0, 7); g.fill(); } break;
    case 'exam': g.fillStyle = '#fbf8ef'; g.fillRect(cx - s * 0.25, cy - s * 0.35, s * 0.5, s * 0.65); g.strokeRect(cx - s * 0.25, cy - s * 0.35, s * 0.5, s * 0.65);
      g.fillStyle = '#d02a2a'; g.font = `bold ${s * 0.3}px Arial`; g.textAlign = 'center'; g.fillText('10', cx + s * 0.05, cy - s * 0.05); g.fillStyle = '#9aa'; for (let i = 0; i < 3; i++) g.fillRect(cx - s * 0.18, cy + s * 0.05 + i * s * 0.07, s * 0.36, s * 0.025);
      g.fillStyle = '#f2e27a'; g.save(); g.translate(cx + s * 0.28, cy + s * 0.2); g.rotate(-0.3); g.fillRect(-s * 0.1, -s * 0.08, s * 0.2, s * 0.16); g.restore(); break;
    case 'lock': g.fillStyle = '#e9b949'; g.fillRect(cx - s * 0.22, cy - s * 0.05, s * 0.44, s * 0.36); g.strokeRect(cx - s * 0.22, cy - s * 0.05, s * 0.44, s * 0.36);
      g.beginPath(); g.arc(cx, cy - s * 0.05, s * 0.15, Math.PI, 0); g.stroke(); circ(cx, cy + s * 0.1, s * 0.04, '#241726'); break;
    case 'x': g.strokeStyle = '#d02a2a'; g.lineWidth = s * 0.12; g.beginPath(); g.moveTo(cx - s * 0.25, cy - s * 0.25); g.lineTo(cx + s * 0.25, cy + s * 0.25); g.moveTo(cx + s * 0.25, cy - s * 0.25); g.lineTo(cx - s * 0.25, cy + s * 0.25); g.stroke(); break;
    case 'shh': case 'text': case 'q': case 'secret': { g.fillStyle = k === 'q' ? '#3f7fd0' : k === 'secret' ? '#241726' : '#241726'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const t = k === 'shh' ? 'shhh…' : k === 'q' ? '?' : k === 'secret' ? '█▀█ ██▄' : txt; g.font = `bold ${s * (k === 'q' ? 0.7 : t.length > 6 ? 0.2 : 0.3)}px Arial`; g.fillText(t, cx, cy); break; }
    case 'heart': g.fillStyle = '#e0405a'; g.beginPath(); g.moveTo(cx, cy + s * 0.28); g.bezierCurveTo(cx - s * 0.45, cy - s * 0.05, cx - s * 0.2, cy - s * 0.4, cx, cy - s * 0.15); g.bezierCurveTo(cx + s * 0.2, cy - s * 0.4, cx + s * 0.45, cy - s * 0.05, cx, cy + s * 0.28); g.fill(); g.stroke(); break;
    case 'phone': g.fillStyle = '#1c1a22'; g.fillRect(cx - s * 0.16, cy - s * 0.3, s * 0.32, s * 0.6); g.strokeRect(cx - s * 0.16, cy - s * 0.3, s * 0.32, s * 0.6); g.fillStyle = '#6fb0d8'; g.fillRect(cx - s * 0.13, cy - s * 0.25, s * 0.26, s * 0.48); break;
    case 'wifi': g.strokeStyle = '#3f9a8c'; for (let i = 1; i <= 3; i++) { g.beginPath(); g.arc(cx, cy + s * 0.2, s * 0.13 * i, Math.PI * 1.25, Math.PI * 1.75); g.stroke(); } circ(cx, cy + s * 0.2, s * 0.04, '#3f9a8c'); break;
    case 'battery': g.strokeRect(cx - s * 0.28, cy - s * 0.13, s * 0.5, s * 0.26); g.fillStyle = '#241726'; g.fillRect(cx + s * 0.22, cy - s * 0.06, s * 0.06, s * 0.12); g.fillStyle = '#d02a2a'; g.fillRect(cx - s * 0.25, cy - s * 0.1, s * 0.05, s * 0.2); break;
    case 'hug': circ(cx - s * 0.12, cy - s * 0.12, s * 0.12, '#fdf6ec'); circ(cx + s * 0.12, cy - s * 0.12, s * 0.12, '#fdf6ec'); g.fillStyle = '#e0405a'; g.beginPath(); g.ellipse(cx, cy + s * 0.15, s * 0.3, s * 0.14, 0, 0, 7); g.fill(); g.stroke(); break;
    case 'clock': circ(cx, cy, s * 0.3, '#fbf6ea'); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy - s * 0.22); g.moveTo(cx, cy); g.lineTo(cx + s * 0.15, cy); g.stroke(); break;
    case 'gum': circ(cx, cy, s * 0.26, '#f48fb1'); break;
    case 'vase': { g.fillStyle = '#3f7fd0'; g.beginPath(); g.moveTo(cx - s * 0.1, cy - s * 0.32); g.lineTo(cx + s * 0.1, cy - s * 0.32); g.quadraticCurveTo(cx + s * 0.05, cy - s * 0.2, cx + s * 0.2, cy);
      g.quadraticCurveTo(cx + s * 0.22, cy + s * 0.25, cx, cy + s * 0.3); g.quadraticCurveTo(cx - s * 0.22, cy + s * 0.25, cx - s * 0.2, cy); g.quadraticCurveTo(cx - s * 0.05, cy - s * 0.2, cx - s * 0.1, cy - s * 0.32); g.fill(); g.stroke();
      g.strokeStyle = '#ffffff'; g.lineWidth = s * 0.03; g.beginPath(); g.moveTo(cx - s * 0.15, cy - s * 0.05); g.lineTo(cx - s * 0.02, cy + s * 0.05); g.lineTo(cx + s * 0.08, cy - s * 0.06); g.lineTo(cx + s * 0.17, cy + s * 0.08); g.stroke();
      if (txt) { g.fillStyle = '#d02a2a'; g.font = `bold ${s * 0.22}px Arial`; g.textAlign = 'center'; g.fillText(txt, cx + s * 0.32, cy - s * 0.2); } break; }
    case 'knock': g.fillStyle = '#241726'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `bold ${s * 0.24}px Arial`; g.fillText('TOC', cx, cy - s * 0.12); g.fillText('TOC!', cx, cy + s * 0.15); break;
    case 'teeth': g.fillStyle = '#f48fb1'; g.beginPath(); g.ellipse(cx, cy, s * 0.3, s * 0.18, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; for (let i = -3; i <= 3; i++) { g.fillRect(cx + i * s * 0.07 - s * 0.03, cy - s * 0.1, s * 0.06, s * 0.09); } break;
    case 'bike': g.beginPath(); g.arc(cx - s * 0.2, cy + s * 0.1, s * 0.14, 0, 7); g.arc(cx + s * 0.2, cy + s * 0.1, s * 0.14, 0, 7); g.stroke(); g.beginPath(); g.moveTo(cx - s * 0.2, cy + s * 0.1); g.lineTo(cx, cy - s * 0.1); g.lineTo(cx + s * 0.2, cy + s * 0.1); g.stroke(); break;
  }
}
const cache = new Map<string, THREE.Texture>();
/** bubble texture: white rounded cloud (thought: dots tail) or speech (pointed tail), icon inside */
export function bubbleTex(icon: Icon, thought = false, txt = '') {
  const key = icon + thought + txt; if (cache.has(key)) return cache.get(key)!;
  const [c, g] = cv(256, 256); g.lineWidth = 8; g.strokeStyle = '#241726'; g.fillStyle = '#ffffff';
  if (thought) { for (const [x, y, r] of [[128, 104, 84], [70, 110, 52], [186, 110, 52], [100, 60, 46], [160, 60, 46]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); }
    for (const [x, y, r] of [[128, 104, 84], [70, 110, 52], [186, 110, 52], [100, 60, 46], [160, 60, 46]]) { g.beginPath(); g.arc(x, y, r - 4, 0, 7); g.fill(); }
    for (const [x, y, r] of [[96, 200, 14], [80, 232, 8]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); } }
  else { g.beginPath(); g.roundRect(24, 24, 208, 160, 50); g.moveTo(90, 182); g.lineTo(70, 238); g.lineTo(130, 182); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(92, 176, 34, 12); }
  drawIcon(g, icon, 128, 104, 170, txt);
  const t = T(c); cache.set(key, t); return t;
}
/** a bubble sprite; place with .position, scale ~0.5 */
export function bubble() { const s = new THREE.Sprite(new THREE.SpriteMaterial({transparent: true, depthWrite: false, depthTest: false})); s.renderOrder = 10; s.layers.set(NOINK); if (_BX('dopa')) { s.layers.set(31); s.material.visible = false; s.visible = false; } return s; }   // DOPA: no speech bubbles (faces carry it)
export function setBubble(s: THREE.Sprite, icon: Icon, thought = false, txt = '') { const t = bubbleTex(icon, thought, txt); if (s.material.map !== t) { s.material.map = t; s.material.needsUpdate = true; } }
