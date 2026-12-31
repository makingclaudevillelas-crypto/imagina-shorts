// HUMANO: atuação mais humana. As ações só dão ALVOS (como poses-chave); quem faz o caminho é um filtro de molas por parte do corpo:
// olhos primeiro, depois quadril/tronco, cabeça, braço, antebraço, mão e chapéu (sobreposição e acomodação). Tudo função pura do quadro.
import type {Pose} from './rig';
export const HF = 1 / 30;
/** ruído suave -1..1 */
const h1 = (n: number) => { const x = Math.sin(n * 91.7 + 47.3) * 43758.5453; return x - Math.floor(x); };
export const vn = (t: number, s: number) => { const i = Math.floor(t), u = t - i, k = u * u * u * (u * (6 * u - 15) + 10); return (h1(i + s * 17.3) * (1 - k) + h1(i + 1 + s * 17.3) * k) * 2 - 1; };
/** perna que segura o peso: troca de lado a cada 2,2-4 s, nunca em ritmo de relógio */
export const peso = (t: number, s: number) => { const q = t / 3.1 + h1(s) * 5 + 0.22 * Math.sin(t * 0.9 + s); return Math.floor(q) % 2 ? 1 : -1; };
/** degraus: [segundo, valor] -> valor atual (a mola suaviza) */
export const deg = <T,>(u: number, ks: [number, T][]): T => { let v = ks[0][1]; for (const [a, b] of ks) if (u >= a) v = b; return v; };
/** resposta de mola: freq (Hz), amortecimento, adianto (quadros) */
const N = 27;
const kern = (hz: number, z: number, lead: number) => { const w = 2 * Math.PI * hz, wd = w * Math.sqrt(Math.max(1e-4, 1 - z * z)), k: number[] = []; let sum = 0;
  for (let j = 0; j < N; j++) { const t = (j + 0.5) * HF, v = Math.exp(-z * w * t) * Math.sin(wd * t); k.push(v); sum += v; } return {k: k.map((v) => v / sum), lead}; };
export const MOLA = {olho: kern(5.5, 0.9, 3), corpo: kern(1.9, 0.82, 4), cabeca: kern(2.1, 0.68, 3), ombro: kern(2.0, 0.78, 4), cotovelo: kern(1.9, 0.68, 3), pulso: kern(1.7, 0.55, 2), chapeu: kern(2.6, 0.4, 1), impacto: kern(5, 0.6, 1)};
export const LEAD = 4, HIST = N;
const CH: [keyof Pose, keyof typeof MOLA][] = [['x', 'corpo'], ['hx', 'corpo'], ['y', 'corpo'], ['lean', 'corpo'], ['tilt', 'corpo'], ['tsy', 'corpo'], ['sh', 'ombro'], ['sq', 'impacto'], ['hd', 'cabeca'], ['hy', 'cabeca'],
  ['turn', 'cabeca'], ['look', 'olho'], ['lookY', 'olho'], ['brow', 'olho'], ['hat', 'chapeu'], ['stL', 'ombro'], ['stR', 'ombro'], ['swing', 'pulso']];
/** poses[i] = alvo no quadro f + LEAD - i */
export function molas(poses: Pose[], now: Pose): Pose {
  const o = {...now} as any, at = (i: number) => poses[Math.min(poses.length - 1, Math.max(0, i))];
  const run = (m: keyof typeof MOLA, get: (p: Pose) => number) => { const {k, lead} = MOLA[m]; let v = 0; for (let j = 0; j < N; j++) v += k[j] * get(at(LEAD - lead + j)); return v; };
  for (const [c, m] of CH) o[c] = run(m, (p) => p[c] as number);
  for (const a of ['aL', 'aR'] as const) o[a] = [run('ombro', (p) => p[a][0]), run('cotovelo', (p) => p[a][1]), run('pulso', (p) => p[a][2])];
  for (const l of ['lL', 'lR'] as const) o[l] = [0, 1, 2, 3].map((i) => run('corpo', (p) => p[l][i]));
  // o chapéu e a mão "ficam para trás" da cabeça e do braço
  o.hat += -0.10 * (o.hy - run('chapeu', (p) => p.hy));
  return o;
}
