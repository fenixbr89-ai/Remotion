import React, { createContext, useContext, useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { camT, lerp, outCubic, prog } from "./base";

// Inter (licença OFL) servida de public/fonts, sem depender da internet na hora de renderizar
export const INTER = "Inter";
const carregarInter = () => {
  const handle = delayRender("carregando Inter");
  const pesos: [string, string][] = [["500", "Inter-Medium.otf"], ["600", "Inter-SemiBold.otf"], ["700", "Inter-Bold.otf"]];
  const pronto = Promise.all(
    pesos.map(([peso, arq]) => {
      const f = new FontFace(INTER, `url(${staticFile(`fonts/${arq}`)}) format("opentype")`, { weight: peso });
      return f.load().then(() => document.fonts.add(f));
    }),
  ).then(() => continueRender(handle));
  return { waitUntilDone: () => pronto };
};
export const fonte = carregarInter();

// tempo global (s) disponível para todas as peças da cena
export const Tempo = createContext(0);
export const useT = () => useContext(Tempo);

export const Sec: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({
  style,
  children,
}) => <div style={{ position: "absolute", inset: 0, overflow: "hidden", ...style }}>{children}</div>;

export const Fundo: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ position: "absolute", inset: 0, ...style }} />
);

// área segura: conteúdo em 74% (origem 50% 41,7%), fundo sempre fora dela
export const Safe: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", inset: 0, transform: "scale(.74)", transformOrigin: "50% 41.7%" }}>
    {children}
  </div>
);

export const Cam: React.FC<{ s?: number; px?: number; py?: number; children: React.ReactNode }> = ({
  s = 1,
  px = 270,
  py = 490,
  children,
}) => (
  <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: camT(s, px, py) }}>
    {children}
  </div>
);

export const Linha: React.FC<{ top: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  top,
  style,
  children,
}) => (
  <div
    style={{
      position: "absolute",
      left: -60,
      right: -60,
      top,
      textAlign: "center",
      whiteSpace: "nowrap",
      letterSpacing: "-.035em",
      fontWeight: 600,
      ...style,
    }}
  >
    {children}
  </div>
);

export const GLOW = "0 0 18px rgba(0,100,224,.9),0 0 42px rgba(0,100,224,.7)";

// palavra (como na referência): aparece já no tamanho final, meio apagada e um pouco abaixo,
// sobe e acende em ~0,2 s. Com "cresce", ela ocupa espaço aos poucos e a frase se recentraliza suave.
export const W: React.FC<{
  t0: number;
  style?: React.CSSProperties;
  filtro?: string;
  cresce?: boolean;
  espaco?: boolean;
  children: React.ReactNode;
}> = ({ t0, style, filtro, cresce = false, espaco = false, children }) => {
  const t = useT();
  const x = outCubic(prog(t, t0, t0 + 0.2));
  const k = outCubic(prog(t, t0, t0 + 0.3));
  const n = typeof children === "string" ? children.length : 4;
  return (
    <span
      style={{
        display: "inline-block",
        whiteSpace: "pre",
        ...style,
        opacity: t < t0 ? 0 : lerp(0.35, 1, x),
        filter: filtro,
        transform: `translateY(${(1 - x) * 14}px)`,
        maxWidth: cresce && k < 1 ? `${k * (n * 0.62 + (espaco ? 0.3 : 0))}em` : undefined,
      }}
    >
      {espaco ? " " : ""}
      {children}
    </span>
  );
};

// frase que cresce palavra por palavra: [texto, momento, estilo?]
export type Pal = [string, number, React.CSSProperties?];
export const Frase: React.FC<{ p: Pal[]; filtro?: (i: number) => string | undefined }> = ({ p, filtro }) => (
  <>
    {p.map(([txt, t0, st], i) => (
      <W key={i} t0={t0} style={st} cresce espaco={i > 0} filtro={filtro?.(i)}>
        {txt}
      </W>
    ))}
  </>
);

// largura de texto medida no canvas, depois que a Inter carregou
export const useLarguras = (pedidos: { texto: string; font: string; ls: number }[]) => {
  const chave = JSON.stringify(pedidos);
  const [handle] = useState(() => delayRender("medindo texto"));
  const [larg, setLarg] = useState<number[] | null>(null);
  useEffect(() => {
    fonte.waitUntilDone().then(() => {
      const ctx = document.createElement("canvas").getContext("2d")!;
      const r = (JSON.parse(chave) as typeof pedidos).map(({ texto, font, ls }) => {
        ctx.font = font;
        (ctx as unknown as { letterSpacing: string }).letterSpacing = `${ls}px`;
        return ctx.measureText(texto).width;
      });
      setLarg(r);
      continueRender(handle);
    });
  }, [chave, handle]);
  return larg;
};
