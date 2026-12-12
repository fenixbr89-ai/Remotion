import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { clamp, keyframes, lerp } from "./anim";
import { ensureFonts } from "./fonts";
import {
  DualWipe,
  KeyWord,
  KitBadge,
  SceneContents,
  SceneCta,
  SceneError,
  SceneHook,
  ScenePrice,
  SceneReason,
  SceneTurn,
  SEND,
} from "./Scenes";
import { BLUE, H, T, W, WHITE } from "./theme";

ensureFonts();

// Câmera contínua: aproxima durante a cena e recua na troca. Sem oscilação.
const CAM_SCALE: [number, number][] = [
  [0, 1.0],
  [T.t1, 1.05],
  [T.t1 + 30, 1.0],
  [T.t2Cover, 1.07],
  [T.t2Land + 8, 1.0],
  [T.t3Start, 1.05],
  [T.t3Impact + 20, 1.0],
  [T.t4Grow, 1.05],
  [T.t4Giant, 1.0],
  [T.t4Shrink, 1.04],
  [T.t4Shrink + 40, 1.0],
  [T.t5Close, 1.03],
  [T.t5Meet, 1.0],
  [T.t6Close, 1.06],
  [T.t6Meet, 1.0],
  [T.total, 1.07],
];
const CAM_Y: [number, number][] = [
  [0, 24],
  [T.t1, -10],
  [T.t1 + 30, 0],
  [T.t2Cover, -20],
  [T.t2Land + 8, 0],
  [T.t3Start, -24],
  [T.t3Impact + 20, 0],
  [T.t4Grow, 14],
  [T.t4Giant, 0],
  [T.t4Shrink + 40, 0],
  [T.t5Close, -26],
  [T.t5Meet, 0],
  [T.t6Close, 12],
  [T.t6Meet, 0],
  [T.total, -14],
];
const CAM_ROT: [number, number][] = [
  [0, 0],
  [T.t4Shrink + 40, 0],
  [T.s5Sweep + 60, 2.2],
  [T.t5Meet, 0],
  [T.total, 0],
];

const Background: React.FC<{ frame: number }> = ({ frame }) => {
  const d = frame / T.total;
  return (
    <AbsoluteFill style={{ background: WHITE }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${lerp(85, 70, d)}% ${lerp(8, 18, d)}%, rgba(7,87,217,0.12), rgba(7,87,217,0) 42%),
            radial-gradient(circle at ${lerp(10, 25, d)}% ${lerp(92, 82, d)}%, rgba(7,87,217,0.09), rgba(7,87,217,0) 45%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(7,87,217,0.10) 2px, transparent 2.5px)",
          backgroundSize: "54px 54px",
          backgroundPosition: `0px ${-frame * 0.25}px`,
          maskImage: "linear-gradient(180deg, rgba(0,0,0,0.9), rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.9))",
        }}
      />
    </AbsoluteFill>
  );
};

// Círculo que cobriu a tela encolhe e vira o botão de enviar da cena de erro
const ShrinkToSend: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < T.t2Cover || frame >= T.t2Land) return null;
  const s = interpolate(frame, [T.t2Cover, T.t2Land], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.45, 0, 0.15, 1),
  });
  const r = Math.exp(lerp(Math.log(2500), Math.log(SEND.r), s));
  const cx = lerp(540, SEND.cx, s);
  const cy = lerp(960, SEND.cy, s);
  return (
    <div style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: r, background: BLUE }} />
  );
};

type Sfx = { at: number; file: string; vol: number };
const SFX: Sfx[] = [
  { at: T.hookMorphs[0], file: "pop-elemento", vol: 0.35 }, // primeira palavra-chave
  { at: T.hookMorphs[1], file: "tick-contador", vol: 0.35 }, // troca de palavra
  { at: T.hookMorphs[2], file: "tick-contador", vol: 0.35 },
  { at: T.t1 + 8, file: "whoosh-transicao", vol: 0.38 }, // "ruim" vira "direção."
  { at: T.t2Grow, file: "whoosh-circulo", vol: 0.45 }, // ponto vira círculo
  { at: T.t2Land, file: "pop-elemento", vol: 0.35 }, // círculo vira botão
  { at: T.s3Click, file: "clique-cursor", vol: 0.4 },
  ...[0, 1, 2, 3].map((i) => ({ at: T.s3Cards + Math.round(i * 4.2), file: `pop-cascata-${i + 1}`, vol: 0.3 })),
  { at: T.t3Impact - 48, file: "riser-virada", vol: 0.4 },
  { at: T.t3Impact, file: "boom-impacto", vol: 0.7 }, // cards viram o KIT
  ...T.rotate.slice(1).map((at) => ({ at, file: "tick-contador", vol: 0.3 })), // Word Rotate
  { at: T.t4Grow, file: "whoosh-transicao", vol: 0.42 }, // KIT gigante
  { at: T.t4Shrink, file: "swoosh-scan", vol: 0.38 }, // KIT vira cabeçalho
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({
    at: T.s5Cards + Math.round(i * 4.2),
    file: `pop-cascata-${Math.min(i + 1, 5)}`,
    vol: 0.28,
  })),
  { at: T.t5Close, file: "whoosh-transicao", vol: 0.42 }, // cortinas fecham
  { at: T.t5Meet + 6, file: "pop-elemento", vol: 0.4 }, // etiqueta de preço
  { at: T.s6Price, file: "ding-confirmacao", vol: 0.45 }, // 39,90 assenta
  { at: T.t6Close, file: "whoosh-circulo", vol: 0.42 }, // cortinas do CTA
  { at: T.t6Meet + 6, file: "pop-pilula-cta", vol: 0.55 }, // balão KIT
  { at: T.s7Click, file: "clique-seguir", vol: 0.55 }, // clique final, no silêncio
];

export const KitReel: React.FC = () => {
  const frame = useCurrentFrame();
  const inRange = (r: { from: number; to: number }) => frame >= r.from && frame < r.to;
  return (
    <AbsoluteFill style={{ width: W, height: H, overflow: "hidden" }}>
      <Background frame={frame} />
      <AbsoluteFill style={{ perspective: 2400 }}>
        <AbsoluteFill
          style={{
            transform: `translateY(${keyframes(frame, CAM_Y)}px) rotateX(${keyframes(frame, CAM_ROT)}deg) scale(${keyframes(frame, CAM_SCALE)})`,
            transformOrigin: "50% 50%",
          }}
        >
          {inRange(T.s1) ? <SceneHook frame={frame} /> : null}
          {frame >= T.s2.from && frame < T.t2Cover ? <SceneReason frame={frame} /> : null}
          <KeyWord frame={frame} />
          {inRange(T.s3) ? <SceneError frame={frame} /> : null}
          {inRange(T.s4) ? <SceneTurn frame={frame} /> : null}
          {inRange(T.s5) ? <SceneContents frame={frame} /> : null}
          <KitBadge frame={frame} />
          {inRange(T.s6) ? <ScenePrice frame={frame} /> : null}
          {inRange(T.s7) ? <SceneCta frame={frame} /> : null}
          <ShrinkToSend frame={frame} />
        </AbsoluteFill>
      </AbsoluteFill>
      <DualWipe frame={frame} close={T.t5Close} meet={T.t5Meet} open={T.t5Open} dir="vertical" />
      <DualWipe frame={frame} close={T.t6Close} meet={T.t6Meet} open={T.t6Open} dir="horizontal" />
      {SFX.map((s, i) => (
        <Sequence key={i} from={s.at} durationInFrames={90} layout="none">
          <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
