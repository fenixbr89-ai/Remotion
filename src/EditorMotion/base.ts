// Funções de tempo e desenho compartilhadas pelas cenas.
// Todas as cenas trabalham num palco de 540x960 (escalado 2x para 1080x1920)
// e no tempo GLOBAL do vídeo, em segundos, sincronizado com a narração.

export const AZUL = "#0064E0";
export const AZUL2 = "#0040DC";
export const OFF = "#F4F2ED";

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
export const inOut = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
export const inCubic = (x: number) => x * x * x;
export const outCubic = (x: number) => 1 - Math.pow(1 - x, 3);
export const outBack = (x: number) => {
  const c = 1.4;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
export const spring = (t: number, z = 0.8, w = 9) => {
  if (t <= 0) return 0;
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t));
};

// câmera: escala em volta de um ponto (px, py) do palco
export const camT = (s: number, px = 270, py = 490) =>
  `translate(${px}px,${py}px) scale(${s}) translate(${-px}px,${-py}px)`;

// gradiente vivo (manchas que se movem) — o roxo da referência virou azul
export type Modo = "vivo" | "escuro" | "claro";
export const gradiente = (t: number, modo: Modo) => {
  const P = {
    vivo: ["#0040DC", "#0064E0", "#0A0F2E", "#7FB3FF", "#0B2A8C"],
    escuro: ["#06123F", "#0040DC", "#03050F", "#0064E0", "#0A0F2E"],
    claro: ["#0064E0", "#3D8BFF", "#0040DC", "#E6F0FF", "#0064E0"],
  }[modo];
  const a = t * 0.35;
  return [
    `radial-gradient(45% 35% at ${25 + 12 * Math.sin(a)}% ${18 + 8 * Math.cos(a * 1.3)}%, ${P[3]} 0%, transparent 70%)`,
    `radial-gradient(60% 45% at ${70 + 10 * Math.cos(a * 0.8)}% ${45 + 10 * Math.sin(a)}%, ${P[2]} 0%, transparent 70%)`,
    `radial-gradient(70% 50% at ${40 + 15 * Math.sin(a * 0.7)}% ${90 - 8 * Math.sin(a)}%, ${P[1]} 0%, transparent 70%)`,
    `linear-gradient(${160 + 20 * Math.sin(a)}deg, ${P[0]}, ${P[4]})`,
  ].join(",");
};

// triângulo de play com cantos arredondados, apontando para a direita
export const tri = (r: number, rad = 0.22) => {
  const P = [0, 1, 2].map((k) => {
    const a = (k * 2 * Math.PI) / 3;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
  let d = "";
  for (let k = 0; k < 3; k++) {
    const p0 = P[(k + 2) % 3], p1 = P[k], p2 = P[(k + 1) % 3];
    const a = [lerp(p1[0], p0[0], rad), lerp(p1[1], p0[1], rad)];
    const b = [lerp(p1[0], p2[0], rad), lerp(p1[1], p2[1], rad)];
    d += `${k ? "L" : "M"}${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${p1[0].toFixed(1)} ${p1[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  }
  return d + "Z";
};

// triângulo de play deslocado para (cx, cy) — usado como recorte (clip-path)
export const triEm = (r: number, cx: number, cy: number) =>
  tri(r).replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_, x, y) => `${(+x + cx).toFixed(1)} ${(+y + cy).toFixed(1)}`);

// mãozinha: posição no palco (fora da área segura), opacidade e clique 0..1
export type Mao = { x: number; y: number; op: number; clique: number };

// trechos do vídeo: [id, início, fim] (se sobrepõem um pouco para as emendas)
export const SECS: [string, number, number][] = [
  ["A", 0, 2.62], ["B", 2.56, 4.05], ["C", 4.0, 6.0], ["D", 5.93, 7.46],
  ["E", 7.4, 8.96], ["F", 8.56, 11.0], ["G", 10.9, 12.66], ["H", 12.6, 14.76],
  ["I", 14.7, 17.42], ["J", 17.22, 18.8], ["K", 18.73, 22.6], ["M", 22.28, 25.0],
];

export const FPS = 30;
export const DURACAO = 25;
