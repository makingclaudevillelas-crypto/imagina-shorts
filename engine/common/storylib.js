// Shared helpers for the story files.
import { M, clamp, lerp, lerp3, ramp, camFromKeys, idle, blinkAt, walk, q } from './motion.js';
export { M, clamp, lerp, lerp3, ramp, camFromKeys, idle, blinkAt, walk, q };
export const sec = (s) => Math.round(s * 30);
/** character card (romanFront) with idle life applied */
export const C = (T, f, who, o, pos, extra = {}) => {
  const seed = o.seed ?? 3, id = idle(f, seed);
  const opts = { blink: blinkAt(f, seed), bob: q(id.bob, 3), tilt: q(id.tilt, 1), headTilt: q(id.headTilt + (o.headTilt || 0), 1), ...o, headTilt: q(id.headTilt + (o.headTilt || 0), 1) };
  return { key: who + JSON.stringify(opts), draw: (p) => T.romanFront(p, who, opts), x: pos[0], y: pos[1], z: pos[2], ground: pos[1], ...extra };
};
/** 2D effect / prop card */
export const FX = (key, draw, pos, s = 1, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 6, ...extra });
/** pop-in scale: 0 before f0, overshoot to 1, optional pop-out at f1 */
export const pop = (f, f0, f1 = 1e9, dur = 8) => f < f0 ? 0 : f >= f1 + dur ? 0 : f >= f1 ? q(1 - M.easeIn((f - f1) / dur), 2) : q(M.back((f - f0) / dur, 2.2), 2);
/** wiggle for emphasis */
export const wig = (f, f0, amp = 0.12, len = 14) => (f >= f0 && f < f0 + len) ? amp * Math.sin((f - f0) / len * Math.PI * 3) * (1 - (f - f0) / len) : 0;
export const shotFinder = (SHOTS) => (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

/** screen-anchored placement for UI-like cards: sx,sy in -1..1 of the frame, wfrac = card width as a fraction of frame width */
export const scr = (c, sx, sy, dist = 1.4, wfrac = 0.5) => {
  const [px, py, pz] = c.pos, [lx, ly, lz] = c.look; let fx = lx - px, fy = ly - py, fz = lz - pz; const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
  let rx = -fz, rz = fx; const rl = Math.hypot(rx, rz); rx /= rl; rz /= rl; // right = forward x up
  const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;               // up2 = right x forward
  const hh = dist * Math.tan(c.fov * Math.PI / 360), hw = hh * 1080 / 1920, s = wfrac * 2 * hw / 1.35;
  return { p: [px + fx * dist + rx * sx * hw + ux * sy * hh, py + fy * dist + uy * sy * hh - 1.069 * s, pz + fz * dist + rz * sx * hw + uz * sy * hh], s };
};
