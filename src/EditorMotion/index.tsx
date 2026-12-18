// Vídeo "Editor, se você ainda só corta vídeo" — Kayke.hs
// Mesma edição da referência, cena por cena; só o roteiro (narração do Kayke) e as cores mudaram.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { FPS, Mao, SECS } from "./base";
import { A, maoA } from "./cenas/A";
import { B, maoB } from "./cenas/B";
import { C } from "./cenas/C";
import { D } from "./cenas/D";
import { E } from "./cenas/E";
import { F, maoF } from "./cenas/F";
import { G } from "./cenas/G";
import { H, maoH } from "./cenas/H";
import { I, Iris, maoI } from "./cenas/I";
import { J } from "./cenas/J";
import { K } from "./cenas/K";
import { M, maoM } from "./cenas/M";
import { Trilha } from "./trilha";
import { INTER, Tempo } from "./ui";

const CENAS: Record<string, React.FC> = { A, B, C, D, E, F, G, H, I, J, K, M };
const MAOS: Record<string, (t: number) => Mao> = { A: maoA, B: maoB, F: maoF, H: maoH, I: maoI, M: maoM };
const NOMES: Record<string, string> = {
  A: "1 · Editor, só corta vídeo", B: "2 · R$ 50", C: "3 · vale R$ 2.000", D: "4 · software (órbitas)",
  E: "5 · paga caro por motion", F: "6-7 · play / player", G: "8 · Quem aprende isso", H: "9-10 · reels → pílula",
  I: "11-12 · checklist + contrato", J: "13 · efeito bonito", K: "14-16 · entender, querer, comprar", M: "17 · Kayke.hs",
};

const visivel = (t: number, i: number) => {
  const [, a, b] = SECS[i];
  return t >= a && (t < b || (i === SECS.length - 1 && t <= b));
};

// mãozinha oficial (branca de contorno preto), por cima de tudo
const MaoSvg: React.FC<{ t: number }> = ({ t }) => {
  let m: Mao | null = null;
  SECS.forEach(([id], i) => {
    if (visivel(t, i) && MAOS[id]) m = MAOS[id](t);
  });
  const mao = m as Mao | null;
  if (!mao || mao.op <= 0.01) return null;
  return (
    <svg
      viewBox="0 0 64 64"
      style={{
        position: "absolute", left: 0, top: 0, width: 62, height: 62, zIndex: 80, opacity: mao.op,
        transform: `translate(${mao.x - 18}px,${mao.y - 4}px) scale(${1 - 0.16 * mao.clique})`,
      }}
    >
      <path
        d="M25 5c3 0 5 2 5 5v17l2-1c3-1 5 0 6 2l1 1c3-1 5 0 6 2l1 1c3-1 6 1 6 4v12c0 9-6 15-15 15h-5c-5 0-9-2-12-6L10 38c-2-3-1-6 2-7 2-1 5 0 7 2l1 2V10c0-3 2-5 5-5z"
        fill="#fff" stroke="#000" strokeWidth={3} strokeLinejoin="round"
      />
    </svg>
  );
};

// palco de 540x960 desenhado em 2x (1080x1920)
export const Palco: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div style={{ position: "absolute", width: 540, height: 960, transform: "scale(2)", transformOrigin: "0 0", overflow: "hidden", fontFamily: INTER, WebkitFontSmoothing: "antialiased" }}>
        <Tempo.Provider value={t}>
          {SECS.map(([id, a, b], i) => {
            const C = CENAS[id];
            const de = Math.round(a * FPS);
            return (
              <Sequence key={id} from={de} durationInFrames={Math.round(b * FPS) - de + (i === SECS.length - 1 ? 1 : 0)} name={NOMES[id]} style={{ zIndex: id === "E" ? 7 : i + 1 }}>
                {visivel(t, i) ? <C /> : null}
              </Sequence>
            );
          })}
        </Tempo.Provider>
        <MaoSvg t={t} />
        <Iris t={t} />
      </div>
    </AbsoluteFill>
  );
};

export const EditorMotion: React.FC = () => (
  <>
    <Palco />
    <Trilha />
  </>
);
