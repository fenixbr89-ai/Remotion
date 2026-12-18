// Roteiro do Kayke em cenas no padrão do vídeo roxo da skill.
// Cada palavra tem o momento em que é falada na narração (s). "d" = destaque (só cor).
export type Fundo = "escuro" | "claro" | "azul";
export type Pal = { p: string; t: number; d?: boolean };
export type Linha = { tam: "p" | "g"; pal: Pal[] };
export type Cena = { fundo: Fundo; linhas: Linha[]; perfil?: boolean };

const p = (...pal: Pal[]): Linha => ({ tam: "p", pal });
const g = (...pal: Pal[]): Linha => ({ tam: "g", pal });
const w = (pp: string, t: number, d = false): Pal => ({ p: pp, t, d });

export const CENAS: Cena[] = [
  { fundo: "escuro", linhas: [g(w("Editor,", 0.0))] },
  { fundo: "claro", linhas: [p(w("se", 0.9), w("você", 1.04), w("ainda", 1.22)), g(w("só", 1.4), w("corta", 1.64)), g(w("vídeo.", 2.08, true))] },
  { fundo: "escuro", linhas: [p(w("tá", 2.66), w("cobrando", 2.76)), g(w("50", 3.1, true), w("reais", 3.5))] },
  { fundo: "azul", linhas: [p(w("num", 4.02), w("trabalho", 4.22), w("que", 4.6), w("vale", 4.76)), g(w("R$ 2 mil.", 4.92, true))] },
  { fundo: "escuro", linhas: [p(w("empresa", 6.02), w("de", 6.5), w("app", 6.62), w("e", 6.9)), g(w("software", 7.08)), g(w("paga", 7.42), w("caro.", 7.72, true))] },
  { fundo: "claro", linhas: [p(w("por", 8.04), w("motion", 8.16), w("que", 8.56)), g(w("explica", 8.8)), g(w("o", 9.28), w("produto", 9.36, true))] },
  { fundo: "escuro", linhas: [p(w("em", 9.68)), g(w("20", 9.9, true), w("segundos.", 10.22))] },
  { fundo: "azul", linhas: [p(w("quem", 11.28), w("aprende", 11.4)), g(w("isso,", 11.78, true))] },
  { fundo: "escuro", linhas: [p(w("sai", 12.22), w("do", 12.38)), g(w("faz", 12.7), w("um", 12.94)), g(w("reels", 13.14, true), w("aí?", 13.4, true))] },
  { fundo: "claro", linhas: [p(w("e", 13.58), w("começa", 13.96), w("a", 14.16), w("fechar", 14.36), w("com", 14.64)), g(w("startup,", 14.76, true)), g(w("infoprodutor", 15.48, true)), g(w("e", 16.16), w("empresa.", 16.36, true))] },
  { fundo: "escuro", linhas: [p(w("não", 17.28), w("é", 17.44), w("sobre", 17.56)), g(w("efeito", 17.74)), g(w("bonito.", 18.12, true))] },
  { fundo: "claro", linhas: [p(w("é", 18.9), w("fazer", 18.98), w("o", 19.22), w("cliente", 19.34)), g(w("entender,", 19.74, true))] },
  { fundo: "azul", linhas: [g(w("querer", 20.48)), g(w("e", 20.76), w("comprar.", 21.2, true))] },
  { fundo: "escuro", linhas: [], perfil: true },
];

// ---- câmera: cada cena num ponto do mundo, mais abaixo e mais para o lado que a anterior ----
export const PASSO_Y = 1300; // distância vertical entre cenas (a câmera "sobe": o conteúdo sobe e sai por cima)
export const PASSO_X = 170; //  e vai para o lado
export const VIAGEM = 0.3; //   duração de cada viagem da câmera
export const centro = (k: number) => ({ x: k * PASSO_X, y: k * PASSO_Y });

const primeira = (c: Cena) => (c.perfil ? 22.42 : c.linhas[0].pal[0].t);
const ultima = (c: Cena) => Math.max(...c.linhas.flatMap((l) => l.pal.map((x) => x.t)));

// L[k] = quando a câmera sai da cena k; A[k] = quando chega nela
export const SAI: number[] = [];
export const CHEGA: number[] = [0];
CENAS.forEach((c, k) => {
  if (k === CENAS.length - 1) return;
  const prox = CENAS[k + 1];
  const s = prox.perfil ? 22.0 : Math.max(ultima(c) + 0.25, primeira(prox) - VIAGEM);
  SAI.push(s);
  CHEGA.push(s + VIAGEM);
});
SAI.push(99);

// a palavra só começa a subir quando o painel dela já está entrando na tela
export const tPalavra = (k: number, t: number) => (k === 0 ? t : Math.max(t, SAI[k - 1] + 0.12));
