// demo timeline (no voice): one shot, 8 s
export const FPS = 30;
export const OLD_TOTAL = 240;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {"demo": 0};
export const SHOT_REAL: Record<string, number> = {"demo": 0};
export const WORDS_REAL: [string, number, number][] = [];
export const END_REAL = 8.0;
export const VOICE_END = 8.0;
export const WARP: [number, number][] = [[0, 0], [8, 8]];
export const warp = (t: number) => t;
