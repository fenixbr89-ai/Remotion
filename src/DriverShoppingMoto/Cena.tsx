import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Desfocados, FundoCena, Fundo, ip, LogoTopo } from "./ui";

export type Entrada = "nenhuma" | "zoom" | "circulo" | "afasta" | "fade";
export const TRANSICAO = 18; // frames de sobreposição entre cenas

// Uma cena: fundo em tela cheia, conteúdo reduzido para a área segura (74%)
// e câmera calma andando até o fim. A cena nova entra POR CIMA da anterior
// (evita quadro preto entre cenas).
export const Cena: React.FC<{
  fundo: Fundo;
  entrada: Entrada;
  dur: number;
  semente?: number;
  brilhoY?: number;
  children: React.ReactNode;
}> = ({ fundo, entrada, dur, semente = 0, brilhoY, children }) => {
  const f = useCurrentFrame();
  const t: [number, number] = [0, TRANSICAO];

  let estilo: React.CSSProperties = {};
  if (entrada === "zoom") {
    estilo = {
      opacity: ip(f, t, [0, 1]),
      scale: ip(f, t, [1.1, 1]),
      filter: `blur(${ip(f, t, [18, 0])}px)`,
    };
  } else if (entrada === "afasta") {
    estilo = {
      opacity: ip(f, t, [0, 1]),
      scale: ip(f, t, [0.9, 1]),
      filter: `blur(${ip(f, t, [14, 0])}px)`,
    };
  } else if (entrada === "circulo") {
    estilo = {
      clipPath: `circle(${ip(f, [0, TRANSICAO + 4], [0, 80], Easing.bezier(0.65, 0, 0.35, 1))}% at 50% 46%)`,
    };
  } else if (entrada === "fade") {
    estilo = { opacity: ip(f, t, [0, 1]) };
  }

  return (
    <AbsoluteFill style={estilo}>
      <FundoCena tipo={fundo} brilhoY={brilhoY} />
      <Desfocados fundo={fundo} semente={semente} />
      <AbsoluteFill
        style={{
          transformOrigin: "540px 800px",
          scale: 0.74 * ip(f, [0, dur], [1, 1.045], Easing.inOut(Easing.sin)),
        }}
      >
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 96,
            // largura útil: a área segura (60 a 960 px reais) dividida pela escala 0,74
            left: -28,
            width: 1136,
          }}
        >
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
      <LogoTopo />
    </AbsoluteFill>
  );
};
