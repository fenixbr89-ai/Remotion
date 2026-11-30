import { continueRender, delayRender, staticFile } from "remotion";

// Fonte Sora embutida em /public/fonts (funciona offline).
const FACES: [string, string][] = [
  [
    "fonts/Sora-latin.woff2",
    "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
  ],
  [
    "fonts/Sora-latin-ext.woff2",
    "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
  ],
];

if (typeof document !== "undefined") {
  const handle = delayRender("Loading Sora font");
  Promise.all(
    FACES.map(([file, unicodeRange]) => {
      const face = new FontFace(
        "Sora",
        `url(${staticFile(file)}) format("woff2")`,
        { weight: "100 800", unicodeRange },
      );
      return face.load().then((loaded) => document.fonts.add(loaded));
    }),
  ).then(
    () => continueRender(handle),
    (err) => {
      console.error(err);
      continueRender(handle);
    },
  );
}

export const FONT = "Sora, sans-serif";

// ===== SUAS CORES =====
// Troque aqui para mudar a paleta do vídeo inteiro.
export const COLORS = {
  accent: "#2F6BFF", // cor de destaque (no original era o amarelo)
  accentDark: "#1C47C9", // sombra/lateral do cifrão 3D
  accentLight: "#7FA4FF", // brilho do cifrão 3D
  dark: "#0B1020", // fundo escuro
  darkCard: "#141A2E", // cards escuros
  light: "#F2F5FA", // fundo claro
  white: "#FFFFFF",
  gray: "#C9CFDA",
};

// ===== SUA MARCA =====
export const BRAND = {
  name: "Sua Agência",
  tagline: "COMUNICAÇÃO VISUAL",
};

// Cor do texto sobre o fundo de destaque (no original: texto escuro sobre amarelo)
export const ON_ACCENT = COLORS.dark;

export const alpha = (hex: string, a: number) => {
  const h = hex.replace("#", "");
  const n = parseInt(h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

// ===== VÍDEO DO REELS (tela do celular) =====
// Coloque seu vídeo em /public (ex: public/reels.mp4) e escreva o nome aqui.
// Vazio = usa o placeholder animado.
export const REELS_VIDEO = "";

// ===== SEU PERFIL (usado no vídeo "Roteiro") =====
export const HANDLE = "@seuperfil";
