// teste pt-BR (sem voz): palavras distribuidas em 12 s
export const FPS = 30;
export const OLD_TOTAL = 360;
export const WORDS: [string, number, number][] = [["Nessa", 0.2, 0.54], ["cidade,", 0.57, 0.91], ["um", 0.94, 1.28], ["centavo", 1.31, 1.65], ["compra", 1.68, 2.02], ["um", 2.05, 2.4], ["carro.", 2.43, 2.77], ["Por", 2.8, 3.14], ["isso,", 3.17, 3.51], ["ninguém", 3.54, 3.88], ["usa", 3.91, 4.25], ["carteira:", 4.28, 4.62], ["usa", 4.65, 4.99], ["pinça.", 5.02, 5.36], ["O", 5.39, 5.73], ["homem", 5.76, 6.11], ["mais", 6.14, 6.48], ["rico", 6.51, 6.85], ["é", 6.88, 7.22], ["o", 7.25, 7.59], ["gari.", 7.62, 7.96], ["Até", 7.99, 8.33], ["que", 8.36, 8.7], ["o", 8.73, 9.07], ["Caio", 9.1, 9.44], ["achou", 9.47, 9.82], ["uma", 9.85, 10.19], ["moeda", 10.22, 10.56], ["de", 10.59, 10.93], ["um", 10.96, 11.3], ["real.", 11.33, 11.67]];
export const CAPS: [number, number][] = [[0, 1], [2, 3], [4, 4], [5, 6], [7, 8], [9, 9], [10, 11], [12, 13], [14, 15], [16, 17], [18, 19], [20, 20], [21, 22], [23, 24], [25, 26], [27, 28], [29, 30]];
export const SHOT_START: Record<string, number> = {intro: 0, centavo: 28, carro: 50, carteira: 84, pinca: 140, gari: 162, caio: 240, moeda: 296};
export const SHOT_REAL: Record<string, number> = {intro: 0, centavo: 0.94, carro: 1.68, carteira: 2.8, pinca: 4.65, gari: 5.39, caio: 7.99, moeda: 9.85};
export const WORDS_REAL = WORDS;
export const END_REAL = 12.0;
export const VOICE_END = 12.0;
export const WARP: [number, number][] = [[0, 0], [12, 12]];
export const warp = (t: number) => t;
