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

// Margem segura do Instagram (px), a mais rígida entre a skill starter e a skill do Kayke
export const SAFE = { top: 250, bottom: 420, left: 60, right: 120 };
// Conteúdo um pouco menor dentro do quadro (receita do vídeo aprovado do Kayke); o fundo segue em tela cheia
export const CONTENT_SCALE = 0.88;
export const CONTENT_ORIGIN_Y = 860;

// Linha do tempo (frames a 60 fps). Evento novo a cada 0,7–1,5 s, nenhuma cena acima de 3 s.
export const T = {
  // 1. Gancho: Text Morph na palavra-chave
  s1: { from: 0, to: 176 },
  hookMorphs: [44, 82, 120], // tremido -> genérico -> ruim
  t1: 154, // "ruim" vira "direção."
  // 2. Motivo
  s2: { from: 154, to: 252 },
  t2Grow: 230, // ponto final vira círculo
  t2Cover: 252,
  t2Land: 278, // círculo encolhe e vira o botão de enviar
  // 3. Erro genérico + mãozinha clicando em enviar
  s3: { from: 252, to: 410 },
  s3HandIn: 290,
  s3Click: 320,
  s3Cards: 326,
  t3Start: 380,
  t3Impact: 408,
  // 4. Virada: Word Rotate
  s4: { from: 408, to: 630 },
  rotate: [442, 476, 508, 540, 572],
  t4Grow: 598, // Scroll Morph Hero: KIT gigante
  t4Giant: 628,
  t4Shrink: 646,
  // 5. Conteúdo do kit
  s5: { from: 636, to: 862 },
  s5Cards: 660,
  s5Sweep: 708,
  // 6. Dual Wipe vertical revela o preço
  t5Close: 836,
  t5Meet: 862,
  t5Open: 892,
  s6: { from: 862, to: 990 },
  s6Price: 890,
  s6Pix: 914,
  // 7. Dual Wipe horizontal revela o CTA + mãozinha clicando no balão
  t6Close: 964,
  t6Meet: 990,
  t6Open: 1020,
  s7: { from: 990, to: 1300 },
  s7HandIn: 1080,
  s7Click: 1110,
  // 8. Fechamento: o balão vira o card Kayke.hs (Dynamic Island)
  s8Morph: 1114,
  total: 1290,
};
