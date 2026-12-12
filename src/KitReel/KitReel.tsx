import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { clamp, keyframes, lerp } from "./anim";
import { ensureFonts } from "./fonts";
import { SceneContents, SceneCta, SceneError, SceneHook, ScenePrice, SceneTurn, KitBadge, SEND } from "./Scenes";
import { BLUE, H, T, W, WHITE } from "./theme";

ensureFonts();

// Câmera contínua: aproxima durante a cena, recua na troca. Sem oscilação.
const CAM_SCALE: [number, number][] = [
  [0, 1.0],
  [T.t1Cover, 1.08],
  [T.t1Land + 10, 1.0],
  [T.t2Start, 1.05],
  [T.t2Impact + 20, 1.0],
  [T.t3Start, 1.06],
  [T.t3Start + 50, 1.0],
  [T.t4Start, 1.03],
  [T.t4Impact + 14, 1.0],
  [T.t5Grow, 1.07],
  [T.t5Land, 1.0],
  [T.total, 1.06],
];
const CAM_Y: [number, number][] = [
  [0, 20],
  [T.t1Cover, -20],
  [T.t1Land + 10, 0],
  [T.t2Start, -24],
  [T.t2Impact + 20, 0],
  [T.t3Start, 16],
  [T.t3Start + 50, 0],
  [T.t4Start, -30],
  [T.t4Impact + 14, 0],
  [T.t5Grow, 10],
  [T.t5Land, 0],
  [T.total, -16],
];
const CAM_ROT: [number, number][] = [
  [0, 0],
  [T.t3Start + 50, 0],
  [T.s4Sweep, 2.5],
  [T.t4Start, -1.5],
  [T.t4Impact + 14, 0],
  [T.total, 0],
];

const Background: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = frame / T.total;
  return (
    <AbsoluteFill style={{ background: WHITE }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${lerp(85, 70, drift)}% ${lerp(8, 18, drift)}%, rgba(31,91,255,0.13), rgba(31,91,255,0) 42%),
            radial-gradient(circle at ${lerp(10, 25, drift)}% ${lerp(92, 82, drift)}%, rgba(31,91,255,0.10), rgba(31,91,255,0) 45%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(31,91,255,0.10) 2px, transparent 2.5px)",
          backgroundSize: "54px 54px",
          backgroundPosition: `0px ${-frame * 0.25}px`,
          maskImage: "linear-gradient(180deg, rgba(0,0,0,0.9), rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.9))",
        }}
      />
    </AbsoluteFill>
  );
};

// Círculo que cobriu a tela encolhe e vira o botão de enviar da cena 2
const ShrinkToSend: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < T.t1Cover || frame >= T.t1Land) return null;
  const s = interpolate(frame, [T.t1Cover, T.t1Land], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.45, 0, 0.15, 1),
  });
  const r = Math.exp(lerp(Math.log(2500), Math.log(SEND.r), s));
  const cx = lerp(540, SEND.cx, s);
  const cy = lerp(960, SEND.cy, s);
  return (
    <div
      style={{
        position: "absolute",
        left: cx - r,
        top: cy - r,
        width: r * 2,
        height: r * 2,
        borderRadius: r,
        background: BLUE,
      }}
    />
  );
};

type Sfx = { at: number; file: string; vol: number };
const SFX: Sfx[] = [
  { at: 4 + 7 * 9, file: "pop-elemento", vol: 0.35 }, // "falta" (palavra-chave) entra
  { at: T.t1Grow, file: "whoosh-circulo", vol: 0.45 }, // ponto vira círculo
  { at: T.t1Land, file: "pop-elemento", vol: 0.35 }, // círculo vira botão
  { at: T.s2Click, file: "clique-cursor", vol: 0.4 }, // botão clicado
  ...[0, 1, 2, 3].map((i) => ({ at: T.s2Cards + Math.round(i * 4.2), file: `pop-cascata-${i + 1}`, vol: 0.3 })),
  { at: T.t2Impact - 48, file: "riser-virada", vol: 0.4 }, // sobe até a virada
  { at: T.t2Impact, file: "boom-impacto", vol: 0.7 }, // cards viram o KIT
  { at: T.t3Start, file: "whoosh-transicao", vol: 0.4 }, // KIT vira cabeçalho
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({
    at: T.s4Cards + Math.round(i * 4.2),
    file: `pop-cascata-${Math.min(i + 1, 5)}`,
    vol: 0.28,
  })),
  { at: T.t4Start, file: "whoosh-transicao", vol: 0.4 }, // cards convergem
  { at: T.t4Impact, file: "pop-elemento", vol: 0.4 }, // viram etiqueta de preço
  { at: T.s5Price, file: "ding-confirmacao", vol: 0.45 }, // 39,90 assenta
  { at: T.t5Grow, file: "whoosh-circulo", vol: 0.45 }, // etiqueta cobre a tela
  { at: T.t5Land, file: "pop-pilula-cta", vol: 0.55 }, // balão KIT
  { at: T.s6Click, file: "clique-seguir", vol: 0.55 }, // clique final, no silêncio
];

export const KitReel: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = keyframes(frame, CAM_SCALE);
  const y = keyframes(frame, CAM_Y);
  const rot = keyframes(frame, CAM_ROT);
  const inRange = (r: { from: number; to: number }) => frame >= r.from && frame < r.to;

  return (
    <AbsoluteFill style={{ width: W, height: H, overflow: "hidden" }}>
      <Background frame={frame} />
      <AbsoluteFill style={{ perspective: 2400 }}>
        <AbsoluteFill
          style={{
            transform: `translateY(${y}px) rotateX(${rot}deg) scale(${scale})`,
            transformOrigin: "50% 50%",
          }}
        >
          {inRange(T.s1) ? <SceneHook frame={frame} /> : null}
          {inRange(T.s2) ? <SceneError frame={frame} /> : null}
          {inRange(T.s3) ? <SceneTurn frame={frame} /> : null}
          {inRange(T.s4) ? <SceneContents frame={frame} /> : null}
          <KitBadge frame={frame} />
          {inRange(T.s5) ? <ScenePrice frame={frame} /> : null}
          {inRange(T.s6) ? <SceneCta frame={frame} /> : null}
          <ShrinkToSend frame={frame} />
        </AbsoluteFill>
      </AbsoluteFill>
      {SFX.map((s, i) => (
        <Sequence key={i} from={s.at} durationInFrames={90} layout="none">
          <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
