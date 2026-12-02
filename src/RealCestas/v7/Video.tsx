import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { fonts } from "../theme";

// Versão contínua: um único "palco" em que fundo, produtos e textos se transformam
// uns nos outros (sem cortes, sem cartões, sem deslizes). Ritmo calmo.
export const V7_FRAMES = 960;

const INK = "#1d1d1f";
const GREY = "#6e6e73";
const OR = "#F26A2B";
const RED = "#b3121f";
const CREAM = "#ffe2c6";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const SHADOW = "drop-shadow(0 34px 30px rgba(60,20,0,.30)) drop-shadow(0 8px 10px rgba(60,20,0,.16))";

/** 0→1 na entrada, 1→0 na saída (curvas longas e suaves). */
const vis = (f: number, at: number, out?: number, inDur = 22, outDur = 18) =>
  interpolate(f, [at, at + inDur], [0, 1], { ...clamp, easing: ease }) *
  (out === undefined ? 1 : interpolate(f, [out, out + outDur], [1, 0], { ...clamp, easing: ease }));

// Fundo: 0 = branco, 1 = laranja. Passa de um para o outro devagar, sem corte.
const BG: [number, number][] = [
  [0, 0], [112, 0], [140, 1], [188, 1], [214, 0], [296, 0], [322, 1], [412, 1], [438, 0], [494, 0], [520, 1], [592, 1], [618, 0],
];

/** Linha de texto inteira: aparece subindo levemente, saindo do desfoque. *x* = destaque. */
const Line: React.FC<{
  text: string;
  at: number;
  out?: number;
  top: number;
  size: number;
  weight?: number;
  color: string;
  accent?: string;
}> = ({ text, at, out, top, size, weight = 700, color, accent = OR }) => {
  const f = useCurrentFrame();
  const i = interpolate(f, [at, at + 24], [0, 1], { ...clamp, easing: ease });
  const o = out === undefined ? 0 : interpolate(f, [out, out + 18], [0, 1], { ...clamp, easing: ease });
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        right: 40,
        top,
        textAlign: "center",
        whiteSpace: "nowrap",
        fontFamily: fonts.inter,
        fontWeight: weight,
        fontSize: size,
        letterSpacing: "-0.04em",
        lineHeight: 1.12,
        color,
        opacity: i * (1 - o),
        translate: `0px ${(1 - i) * 28 - o * 18}px`,
        filter: (1 - i) * 10 + o * 10 > 0.2 ? `blur(${(1 - i) * 10 + o * 10}px)` : undefined,
      }}
    >
      {text.split("\n").map((l, k) => (
        <div key={k}>
          {l.split(/(\*[^*]+\*)/).map((p, j) =>
            p.startsWith("*") ? (
              <span key={j} style={{ color: accent }}>
                {p.slice(1, -1)}
              </span>
            ) : (
              <span key={j}>{p}</span>
            ),
          )}
        </div>
      ))}
    </div>
  );
};

/** Produto: aparece e some por dissolução, com leve aproximação contínua. */
const Prod: React.FC<{ src: string; at: number; out?: number; w: number; cy: number; floor: number }> = ({ src, at, out, w, cy, floor }) => {
  const f = useCurrentFrame();
  const v = vis(f, at, out, 26, 22);
  if (v <= 0.001) return null;
  const end = out === undefined ? at + 200 : out + 22;
  const s = interpolate(f, [at, end], [0.97, 1.04], clamp);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 540 - floor / 2,
          top: cy + 230,
          width: floor,
          height: 80,
          borderRadius: "50%",
          background: "radial-gradient(closest-side,rgba(60,20,0,.28),rgba(60,20,0,0))",
          opacity: v,
        }}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: cy, height: 0, display: "flex", justifyContent: "center", alignItems: "center", opacity: v }}>
        <Img src={staticFile(src)} style={{ width: w, flex: "none", filter: SHADOW, scale: s }} />
      </div>
    </>
  );
};

const Bubble: React.FC<{ at: number; out: number; me?: boolean; children: React.ReactNode }> = ({ at, out, me, children }) => {
  const f = useCurrentFrame();
  const v = vis(f, at, out, 20, 18);
  return (
    <div
      style={{
        alignSelf: me ? "flex-end" : "flex-start",
        maxWidth: 720,
        background: me ? "#dcf8c6" : "#ffffff",
        color: INK,
        fontFamily: fonts.inter,
        fontSize: 42,
        fontWeight: 500,
        letterSpacing: "-0.02em",
        lineHeight: 1.3,
        padding: "28px 36px",
        borderRadius: me ? "40px 40px 10px 40px" : "40px 40px 40px 10px",
        boxShadow: "0 24px 50px -24px rgba(0,0,0,.25)",
        opacity: v,
        translate: `0px ${(1 - v) * 24}px`,
      }}
    >
      {children}
    </div>
  );
};

export const RealCestasV7: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, BG.map((k) => k[0]), BG.map((k) => k[1]), { ...clamp, easing: ease });
  // cor do texto acompanha o fundo nas cenas laranja
  const draw = interpolate(f, [530, 560], [0, 1], { ...clamp, easing: ease });
  const logoV = vis(f, 244, 300, 28, 20);
  const finalV = vis(f, 806, undefined, 30);

  return (
    <AbsoluteFill style={{ background: "#f5f5f7" }}>
      <AbsoluteFill style={{ background: "radial-gradient(90% 60% at 50% 45%,#ffffff 0%,#f5f5f7 60%,#ececf0 100%)" }} />
      <AbsoluteFill style={{ opacity: o, background: "radial-gradient(90% 60% at 50% 38%,#ff8a3d 0%,#F26A2B 52%,#d9531a 100%)" }} />

      {/* câmera: deriva lenta e contínua durante todo o vídeo */}
      <AbsoluteFill
        style={{
          scale: 1 + 0.02 * Math.sin(f / 140),
          translate: `${Math.sin(f / 170) * 8}px ${Math.cos(f / 190) * 6}px`,
        }}
      >
        {/* 1 — Neste Natal */}
        <Line text="Neste *Natal,*" at={12} out={110} top={300} size={124} color={INK} accent={RED} />
        <Line text={"presenteie quem faz parte\nda sua *história.*"} at={34} out={110} top={470} size={60} weight={600} color={GREY} />
        <Prod src="img/mock_tres.png" at={18} out={118} w={960} cy={1080} floor={900} />

        {/* família · colaboradores · clientes (produto troca no mesmo lugar) */}
        <Line text="A sua *família.*" at={128} out={164} top={330} size={112} color="#fff" accent={CREAM} />
        <Prod src="img/mock_verde.png" at={122} out={166} w={620} cy={1060} floor={620} />
        <Line text="Seus *colaboradores.*" at={170} out={202} top={330} size={100} color="#fff" accent={CREAM} />
        <Prod src="img/mock_vermelha.png" at={164} out={206} w={620} cy={1060} floor={620} />
        <Line text="E os seus *clientes.*" at={212} out={240} top={330} size={104} color={INK} accent={RED} />
        <Prod src="img/18extravaganza.png" at={206} out={244} w={980} cy={1060} floor={940} />

        {/* Conheça a Real Cestas */}
        <Line text="Conheça a" at={244} out={300} top={760} size={60} weight={600} color={GREY} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", opacity: logoV, filter: `blur(${(1 - logoV) * 10}px)`, scale: 0.97 + 0.03 * logoV }}>
          <Img src={staticFile("img/logo_h.png")} style={{ width: 860 }} />
        </div>

        {/* 14 cestas de Natal → 4 cestas baú → produtos selecionados (o baú fica, o fundo muda) */}
        <Line text="*14* cestas de Natal" at={310} out={372} top={300} size={108} color="#fff" accent={CREAM} />
        <Prod src="img/mock_tres.png" at={304} out={374} w={960} cy={1060} floor={900} />
        <Line text="e *4* cestas baú." at={380} out={418} top={300} size={112} color="#fff" accent={CREAM} />
        <Prod src="img/16premium.png" at={374} out={500} w={980} cy={1060} floor={940} />
        <Line text="Produtos selecionados" at={430} out={494} top={300} size={92} color={INK} />
        <Line text="e as marcas que todo mundo *ama.*" at={442} out={494} top={420} size={56} weight={600} color={GREY} />

        {/* Aqui, você faz seu pedido em poucos minutos */}
        <Line text={"Aqui, você faz\nseu pedido em"} at={500} out={592} top={620} size={96} color="#fff" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 870, display: "flex", justifyContent: "center", opacity: vis(f, 514, 592) }}>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, border: "6px solid #fff", borderRadius: 999, clipPath: `inset(0 ${(1 - draw) * 100}% 0 0)` }} />
            <div style={{ fontFamily: fonts.inter, fontWeight: 700, fontSize: 96, letterSpacing: "-0.045em", color: "#fff", padding: "6px 60px 26px 56px", whiteSpace: "nowrap" }}>
              poucos minutos
            </div>
          </div>
        </div>
        <Line text="direto pelo WhatsApp." at={560} out={592} top={1090} size={60} weight={600} color="rgba(255,255,255,.88)" />

        {/* proposta exclusiva */}
        <Line text={"Uma proposta *exclusiva*\npara você."} at={602} out={692} top={300} size={92} color={INK} />
        <div style={{ position: "absolute", left: 100, right: 100, top: 720, display: "flex", flexDirection: "column", gap: 30 }}>
          <Bubble at={614} out={692} me>
            Olá! Quero um orçamento de Cestas de Natal 🎄
          </Bubble>
          <Bubble at={642} out={692}>
            Claro! Nossa equipe já está preparando uma proposta exclusiva para você. 😊
          </Bubble>
        </div>

        {/* 26 anos */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", opacity: vis(f, 704, 796, 26, 20) }}>
          <Img src={staticFile("img/logo_h.png")} style={{ width: 760 }} />
        </div>
        <Line text={"Há mais de 26 anos\nalimentando *histórias.*"} at={718} out={796} top={540} size={66} weight={600} color={INK} />
        <Prod src="img/mock_tres.png" at={712} out={798} w={920} cy={1120} floor={880} />

        {/* final — fundo branco, logo solta */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center", opacity: finalV, scale: 0.96 + 0.04 * finalV, filter: `blur(${(1 - finalV) * 10}px)` }}>
          <Img src={staticFile("img/logo_v.png")} style={{ width: 330 }} />
        </div>
        <Line text="Acesse" at={826} top={900} size={58} weight={600} color={GREY} />
        <Line text="realcestas.com.br" at={836} top={980} size={100} color={INK} />
        <Line text="e faça já o seu pedido." at={850} top={1120} size={58} weight={600} color={GREY} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1290, textAlign: "center", opacity: vis(f, 872), translate: `0px ${(1 - vis(f, 872)) * 24}px` }}>
          <span
            style={{
              display: "inline-block",
              fontFamily: fonts.inter,
              fontWeight: 600,
              fontSize: 42,
              letterSpacing: "-0.02em",
              color: "#fff",
              background: OR,
              padding: "24px 50px",
              borderRadius: 999,
            }}
          >
            WhatsApp (11) 92746-9715
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
