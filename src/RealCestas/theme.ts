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

// Duração de cada cena (em frames, 30fps), alinhada à narração
export const SCENES = {
  natal: 63,
  familia: 75,
  colaboradores: 51,
  clientes: 51,
  conheca: 69,
  minutos: 84,
  site: 45,
  menu: 54,
  lista: 72,
  detalhes: 57,
  orcamento: 99,
  whatsapp: 207,
  facil: 54,
  assinatura: 207,
} as const;

export const TOTAL_FRAMES = Object.values(SCENES).reduce((a, b) => a + b, 0);
