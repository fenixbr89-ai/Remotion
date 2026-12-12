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

// Linha do tempo (frames a 60 fps). Nenhuma cena passa de 3 s (180 frames).
export const T = {
  // 1. Gancho com Text Morph na palavra-chave
  s1: { from: 0, to: 176 },
  hookMorphs: [44, 78, 112], // tremido -> genérico -> ruim
  t1: 150, // "ruim" vira "direção." gigante
  // 2. Motivo: "por falta de direção."
  s2: { from: 150, to: 316 },
  t2Grow: 270, // ponto final vira círculo
  t2Cover: 292,
  t2Land: 318, // círculo encolhe e vira botão de enviar
  // 3. Erro genérico
  s3: { from: 292, to: 476 },
  s3Click: 360,
  s3Cards: 368,
  t3Start: 448, // cards convergem no quadrado do kit
  t3Impact: 476,
  // 4. Virada com Word Rotate
  s4: { from: 476, to: 680 },
  rotate: [512, 542, 570, 598, 626], // minha skill -> 12 prompts -> templates -> 17 sons -> tudo isso
  // 5. Scroll Morph Hero: KIT gigante vira cabeçalho compacto
  t4Grow: 652,
  t4Giant: 682,
  t4Shrink: 700,
  s5: { from: 690, to: 912 },
  s5Cards: 716,
  s5Sweep: 760,
  // 6. Dual Wipe vertical revela o preço
  t5Close: 878,
  t5Meet: 904,
  t5Open: 934,
  s6: { from: 904, to: 1094 },
  s6Price: 924,
  // 7. Dual Wipe horizontal revela o CTA
  t6Close: 1056,
  t6Meet: 1082,
  t6Open: 1112,
  s7: { from: 1082, to: 1262 },
  s7Click: 1196,
  total: 1262,
};
