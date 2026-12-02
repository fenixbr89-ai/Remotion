import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fontes locais (public/fonts) — renderiza sem depender de internet
const local = (family: string, file: string, weight: string) => {
  loadFont({ family, url: staticFile(`fonts/${file}`), weight, format: "woff2" });
  return family;
};

export const fonts = {
  title: local("Quicksand", "Quicksand.woff2", "300 700"),
  ui: local("Nunito", "Nunito.woff2", "200 1000"),
  script: local("Great Vibes", "GreatVibes.woff2", "400"),
  serif: local("Cormorant SC", "CormorantSC.woff2", "600"),
  site: local("Montserrat", "Montserrat.woff2", "100 900"),
  inter: local("Inter Tight", "InterTight.woff2", "100 900"),
};

export const colors = {
  orange: "#F26A2B",
  orangeDark: "#b8431a",
  orangeDeep: "#c8461b",
  red: "#b3121f",
  wine: "#8e1a10",
  gold: "#d9ae5b",
  cream: "#fbfaf7",
  siteBg: "#f7f5f2",
  whatsapp: "#25D366",
};

export const FPS = 30;

// Duração de cada bloco (em frames, 30fps), alinhada à narração
export const SCENES = {
  abertura: 240, // Neste Natal · família · colaboradores · clientes
  conheca: 69,
  minutos: 84,
  celular: 534, // site → orçamento → WhatsApp
  facil: 54,
  final: 207,
} as const;

export const TOTAL_FRAMES = Object.values(SCENES).reduce((a, b) => a + b, 0);
