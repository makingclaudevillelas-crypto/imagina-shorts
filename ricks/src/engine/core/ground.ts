// MECH v1 (22/12): ground height under a character / object, so feet follow sidewalks, curbs and the street (no sinking or
// floating at the curb). A set kit registers its height field while it renders (Town does); Video clears it every frame.
export type GroundFn = (x: number, z: number) => number;
const G = globalThis as any;
export const clearGround = () => { G.__ground = null; };
export const setGround = (fn: GroundFn | null) => { G.__ground = fn; };
export const groundAt = (x: number, z: number): number => (G.__ground ? G.__ground(x, z) : 0);
const ss = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** downtown: sidewalk top 0, curb lip +0.02, asphalt -0.03; a soft 0.25 m ramp at the curb so a walking foot steps up/down */
export const townGround = (curbN: number, curbF: number): GroundFn => (x, z) => {
  if (z < curbN - 0.25 || z > curbF + 0.25) return 0;
  if (z < curbN + 0.15) return 0.02 * ss(curbN - 0.25, curbN - 0.12, z) - 0.05 * ss(curbN + 0.05, curbN + 0.18, z);
  if (z > curbF - 0.15) return 0.02 * (1 - ss(curbF + 0.12, curbF + 0.25, z)) - 0.05 * (1 - ss(curbF - 0.18, curbF - 0.05, z));
  return -0.03;
};
