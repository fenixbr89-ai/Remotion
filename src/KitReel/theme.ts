// Identidade visual do Reel: branco e azul (cor do Kayke). Sem roxo, sem fundo escuro.
export const W = 1080;
export const H = 1920;
export const FPS = 60;

export const BLUE = "#0757D9";
export const BLUE_SOFT = "#E8F0FC";
export const BLUE_LINE = "#D5E3F8";
export const INK = "#0B1736";
export const MUTED = "#6B7894";
export const GRAY_LINE = "#E3E8F2";
export const WHITE = "#FFFFFF";

export const FONT = "KitInter, Inter, sans-serif";

// Margem segura do Instagram (px)
export const SAFE = { top: 250, bottom: 350, side: 60 };

// Linha do tempo (frames a 60 fps)
export const T = {
  s1: { from: 0, to: 206 }, // gancho
  t1Grow: 180, // ponto final vira círculo
  t1Cover: 206,
  t1Land: 236, // círculo encolhe e vira botão de enviar
  s2: { from: 206, to: 456 }, // erro genérico
  s2Click: 290,
  s2Cards: 300,
  t2Start: 424, // cards convergem e viram o quadrado do kit
  t2Impact: 452,
  s3: { from: 452, to: 730 }, // virada
  t3Start: 682, // badge vira cabeçalho da lista
  s4: { from: 682, to: 1040 }, // conteúdo do kit
  s4Cards: 724,
  s4Sweep: 790,
  t4Start: 1006, // cards convergem e viram a etiqueta de preço
  t4Impact: 1036,
  s5: { from: 1036, to: 1296 }, // preço
  s5Price: 1068,
  t5Grow: 1268, // etiqueta vira círculo que cobre a tela
  t5Cover: 1294,
  t5Land: 1326, // círculo encolhe e vira o balão "KIT"
  s6: { from: 1294, to: 1590 }, // CTA
  s6Click: 1460,
  total: 1590,
};
