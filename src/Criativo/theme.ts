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
// Cada vídeo usa uma paleta. Troque os valores aqui para mudar as cores.
export type Palette = {
  accent: string; // cor de destaque
  accentDark: string; // sombra/lateral do cifrão 3D
  accentLight: string; // brilho do cifrão 3D
  dark: string; // fundo escuro
  darkCard: string; // cards escuros
  light: string; // fundo claro
  white: string;
  gray: string;
  onAccent: string; // texto sobre o fundo de destaque
  onAccentHi: string; // palavra em destaque sobre o fundo de destaque
  /** true = palavras de destaque sobre fundo claro viram texto escuro com marca-texto */
  highlightOnLight: boolean;
};

export const PALETTES = {
  // vídeo "Criativo"
  azul: {
    accent: "#2F6BFF",
    accentDark: "#1C47C9",
    accentLight: "#7FA4FF",
    dark: "#0B1020",
    darkCard: "#141A2E",
    light: "#F2F5FA",
    white: "#FFFFFF",
    gray: "#C9CFDA",
    onAccent: "#0B1020",
    onAccentHi: "#FFFFFF",
    highlightOnLight: false,
  },
  // vídeo "Roteiro" (combina com os ícones 3D)
  amarelo: {
    accent: "#F5C400",
    accentDark: "#B38E00",
    accentLight: "#FFE27A",
    dark: "#121212",
    darkCard: "#1C1C1C",
    light: "#ECECEA",
    white: "#FFFFFF",
    gray: "#BDBDBD",
    onAccent: "#121212",
    onAccentHi: "#121212",
    highlightOnLight: true,
  },
} satisfies Record<string, Palette>;

let current: Palette = PALETTES.azul;

/** Called by each composition before its scenes render. */
export const setPalette = (name: keyof typeof PALETTES) => {
  current = PALETTES[name];
};

export const COLORS: Palette = new Proxy({} as Palette, {
  get: (_t, key: string) => current[key as keyof Palette],
});

// ===== SUA MARCA =====
export const BRAND = {
  name: "Sua Agência",
  tagline: "COMUNICAÇÃO VISUAL",
};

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
