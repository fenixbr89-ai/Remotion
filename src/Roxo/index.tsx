// Vídeo "Editor, se você ainda só corta vídeo" no padrão do vídeo roxo da skill:
// um mundo só, com uma câmera contínua que sobe e vai para o lado de cena em cena;
// cada cena é um painel com borda em diagonal que entra varrendo a tela.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { inOut, lerp, outCubic, prog } from "../EditorMotion/base";
import { INTER, Tempo, useT, W } from "../EditorMotion/ui";
import { Trilha } from "../EditorMotion/trilha";
import { Cena, CENAS, centro, CHEGA, Fundo, SAI, tPalavra } from "./cenas";

const FPS = 30;
const ANG = -19.3; //        inclinação da borda dos painéis (sobe para a direita, como no roxo)
const TEXTO_Y = 77; //       o bloco de texto fica a ~42% da altura
const DERIVA = { x: 14, y: 30 }; // a câmera nunca para: deriva devagar durante a cena

const COR: Record<Fundo, { bg: string; brilho: string; p: string; g: string; d: string }> = {
  escuro: { bg: "#07080F", brilho: "radial-gradient(55% 32% at 50% 47%, rgba(18,52,170,.55), transparent 75%)", p: "#8C96B0", g: "#FFFFFF", d: "#3D8BFF" },
  claro: { bg: "#F4F2ED", brilho: "radial-gradient(55% 35% at 50% 45%, #FFFFFF, transparent 75%)", p: "#7A7A7A", g: "#111111", d: "#0064E0" },
  azul: { bg: "#0064E0", brilho: "radial-gradient(60% 40% at 35% 30%, rgba(140,190,255,.75), transparent 70%), radial-gradient(60% 40% at 70% 85%, rgba(0,40,140,.7), transparent 70%)", p: "rgba(255,255,255,.75)", g: "#FFFFFF", d: "#0A1A4F" },
};

// posição da câmera (centro da tela, no mundo) no tempo t
export const camera = (t: number) => {
  const ponto = (k: number, fase: number) => {
    const c = centro(k);
    return { x: c.x + DERIVA.x * fase, y: c.y + TEXTO_Y + DERIVA.y * fase };
  };
  for (let k = 0; k < CENAS.length; k++) {
    const a = CHEGA[k], s = SAI[k];
    if (t < s || k === CENAS.length - 1) {
      // parado na cena k, derivando
      const dur = Math.min(s, 25) - a;
      return ponto(k, lerp(-1, 1, prog(t, a, a + dur)));
    }
    if (t < CHEGA[k + 1]) {
      const de = ponto(k, 1), ate = ponto(k + 1, -1);
      const e = inOut(prog(t, s, CHEGA[k + 1]));
      return { x: lerp(de.x, ate.x, e), y: lerp(de.y, ate.y, e) };
    }
  }
  return ponto(CENAS.length - 1, 1);
};

const Linhas: React.FC<{ c: Cena; k: number }> = ({ c, k }) => {
  const cor = COR[c.fundo];
  return (
    <div style={{ position: "absolute", left: -400, width: 800, top: 620, transform: "translateY(-50%)", textAlign: "center", fontFamily: INTER }}>
      {c.linhas.map((l, i) => (
        <div
          key={i}
          style={{
            fontSize: l.tam === "g" ? 82 : 34, fontWeight: l.tam === "g" ? 700 : 600,
            letterSpacing: l.tam === "g" ? "-.045em" : "-.03em", lineHeight: l.tam === "g" ? 1.04 : 1.2,
            marginBottom: l.tam === "p" ? 8 : 0, color: l.tam === "g" ? cor.g : cor.p, whiteSpace: "nowrap",
          }}
        >
          {l.pal.map((x, j) => (
            <W key={j} t0={tPalavra(k, x.t)} espaco={j > 0} style={x.d ? { color: cor.d } : undefined}>
              {x.p}
            </W>
          ))}
        </div>
      ))}
    </div>
  );
};

// fechamento: card do perfil com a foto oficial, Seguir → Seguindo com a mãozinha
const Perfil: React.FC = () => {
  const t = useT();
  const x = prog(t, 22.3, 22.6);
  const e = outCubic(x);
  const y = t < 22.6 ? lerp(140, -14, e) : -14 * (1 - inOut(prog(t, 22.6, 23.3)));
  const v = prog(t, 23.25, 23.42);
  const en = outCubic(prog(t, 22.85, 23.15)), sa = inOut(prog(t, 23.75, 24.2));
  const cl = Math.sin(Math.PI * prog(t, 23.15, 23.38));
  return (
    <div
      style={{
        position: "absolute", left: -245, top: 620 - 115, width: 490, height: 230, borderRadius: 48, background: "#fff",
        boxShadow: "0 30px 80px rgba(0,0,0,.5),0 0 70px rgba(0,100,224,.35)", display: "flex", alignItems: "center",
        padding: "0 28px", gap: 22, fontFamily: INTER, opacity: Math.min(1, e * 1.4),
        filter: e < 1 ? `blur(${(1 - e) * 12}px)` : undefined, transform: `translateY(${y}px) scaleY(${1 + 0.3 * (1 - e)})`,
      }}
    >
      <div style={{ width: 140, height: 140, borderRadius: "50%", overflow: "hidden", position: "relative", flex: "none", background: "#ddd" }}>
        <Img src={staticFile("privado/kayke-foto.jpg")} style={{ position: "absolute", width: 250, left: -54, top: -44 }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ fontWeight: 700, fontSize: 42, letterSpacing: "-.035em", color: "#111" }}>Kayke.hs</div>
      <div
        style={{
          position: "relative", width: 190, height: 68, borderRadius: 34,
          background: `color-mix(in srgb,#E9E7E2 ${v * 100}%,#0064E0)`, color: "#fff", fontWeight: 700, fontSize: 26,
          display: "flex", alignItems: "center", justifyContent: "center",
          transform: `scale(${1 + 0.1 * Math.sin(Math.PI * prog(t, 23.2, 23.5))})`,
        }}
      >
        <span style={{ opacity: 1 - v }}>Seguir</span>
        <span style={{ position: "absolute", color: "#111", opacity: v }}>Seguindo</span>
      </div>
      </div>
      {/* mãozinha oficial (branca de contorno preto) */}
      <svg
        viewBox="0 0 64 64"
        style={{
          position: "absolute", width: 78, height: 78, left: 28 + 140 + 22 + 95 - 20, top: 115 + 30,
          opacity: en * (1 - sa), transform: `translate(${(1 - en) * 110 + sa * 150}px,${(1 - en) * 220 + sa * 260}px) scale(${1 - 0.16 * cl})`,
        }}
      >
        <path d="M25 5c3 0 5 2 5 5v17l2-1c3-1 5 0 6 2l1 1c3-1 5 0 6 2l1 1c3-1 6 1 6 4v12c0 9-6 15-15 15h-5c-5 0-9-2-12-6L10 38c-2-3-1-6 2-7 2-1 5 0 7 2l1 2V10c0-3 2-5 5-5z" fill="#fff" stroke="#000" strokeWidth={3} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

// painel da cena k: área do mundo abaixo de uma borda inclinada; o conteúdo vem junto
const Painel: React.FC<{ c: Cena; k: number }> = ({ c, k }) => {
  const { x, y } = centro(k);
  const cor = COR[c.fundo];
  return (
    <div
      style={{
        position: "absolute", left: x - 4000, top: y - 620, width: 8000, height: 7000, transformOrigin: "4000px 0px",
        transform: `rotate(${ANG}deg)`, background: cor.bg, overflow: "hidden", zIndex: k + 1,
        boxShadow: "0 -18px 50px rgba(0,0,0,.45)",
      }}
    >
      <div style={{ position: "absolute", left: 4000, top: 0, transformOrigin: "0 0", transform: `rotate(${-ANG}deg)` }}>
        <div style={{ position: "absolute", left: -700, top: 620 - 900, width: 1400, height: 1800, background: cor.brilho }} />
        {c.perfil ? <Perfil /> : <Linhas c={c} k={k} />}
      </div>
    </div>
  );
};

export const Palco: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const cam = camera(t);
  const ant = camera(t - 1 / 60);
  const vel = Math.hypot(cam.x - ant.x, cam.y - ant.y) * 60; // px/s
  // só as cenas perto da câmera precisam existir
  const perto = CENAS.map((_, k) => Math.abs(centro(k).y - cam.y) < 2600);
  return (
    <AbsoluteFill style={{ background: "#07080F", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 540, height: 960, transform: "scale(2)", transformOrigin: "0 0", overflow: "hidden" }}>
        <Tempo.Provider value={t}>
          <div
            style={{
              position: "absolute", left: 0, top: 0,
              transform: `translate(${270 - cam.x}px,${480 - cam.y}px)`,
              filter: vel > 300 ? `blur(${Math.min(9, vel / 500)}px)` : undefined,
            }}
          >
            {CENAS.map((c, k) => (perto[k] ? <Painel key={k} c={c} k={k} /> : null))}
          </div>
        </Tempo.Provider>
      </div>
    </AbsoluteFill>
  );
};

export const EditorMotionRoxo: React.FC = () => (
  <>
    <Palco />
    <Trilha comEfeitos={false} />
  </>
);
