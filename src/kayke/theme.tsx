import { loadFont } from "@remotion/fonts";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Poppins is bundled locally (public/fonts) so rendering works offline.
export const fontFamily = "Poppins";
for (const weight of ["400", "500", "600", "700", "800"]) {
  loadFont({
    family: fontFamily,
    url: staticFile(`fonts/Poppins-${weight}.woff2`),
    weight,
  });
}

export const C = {
  yellow: "#F2C40C",
  yellowDeep: "#E3B400",
  dark: "#0C0C0C",
  card: "#1E1A14",
  light: "#F3F3F3",
  ink: "#111111",
  gray: "#7A7A7A",
};

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIn = Easing.bezier(0.7, 0, 0.84, 0);

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** 0 → 1 progress between two frames with a strong ease-out. */
export const prog = (
  frame: number,
  start: number,
  dur: number,
  easing = easeOut,
) => interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing });

export const springy = Easing.spring({ damping: 12, stiffness: 160, mass: 0.8 });

/* -------------------------------------------------------------------------- */
/*                                 Backgrounds                                */
/* -------------------------------------------------------------------------- */

const Bolt: React.FC<{ x: number; y: number; color: string }> = ({
  x,
  y,
  color,
}) => (
  <path
    transform={`translate(${x} ${y}) scale(0.9)`}
    d="M14 0 L2 20 H11 L8 34 L22 12 H13 Z"
    fill={color}
  />
);

export const YellowBg: React.FC<{ drift?: boolean }> = ({ drift = true }) => {
  const frame = useCurrentFrame();
  const offset = drift ? (frame * 0.6) % 120 : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.yellow, overflow: "hidden" }}>
      <svg
        width={1080}
        height={1920}
        style={{ position: "absolute", inset: 0, opacity: 0.35 }}
      >
        <defs>
          <pattern
            id="bolts"
            width={120}
            height={120}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${-offset} ${offset})`}
          >
            <Bolt x={20} y={20} color={C.yellowDeep} />
            <Bolt x={80} y={80} color={C.yellowDeep} />
          </pattern>
        </defs>
        <rect width={1080} height={1920} fill="url(#bolts)" />
      </svg>
    </AbsoluteFill>
  );
};

const Shapes: React.FC<{ color: string; strength?: number }> = ({
  color,
  strength = 1,
}) => {
  const frame = useCurrentFrame();
  const shapes = [
    { x: 520, y: 120, s: 420, r: 22 },
    { x: 560, y: 1230, s: 380, r: 18 },
    { x: -180, y: 980, s: 340, r: 28 },
    { x: 760, y: 1520, s: 300, r: 24 },
  ];
  return (
    <>
      {shapes.map((sh, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: sh.x,
            top: sh.y + Math.sin((frame + i * 40) / 40) * 12,
            width: sh.s,
            height: sh.s,
            borderRadius: 60,
            backgroundColor: color,
            opacity: strength,
            rotate: `${sh.r + frame * 0.05}deg`,
          }}
        />
      ))}
    </>
  );
};

export const DarkBg: React.FC<{ grid?: boolean; shapes?: boolean }> = ({
  grid = false,
  shapes = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: C.dark, overflow: "hidden" }}>
    {grid ? (
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(#1a1a1a 2px, transparent 2px), linear-gradient(90deg, #1a1a1a 2px, transparent 2px)",
          backgroundSize: "90px 90px",
        }}
      />
    ) : null}
    {shapes ? <Shapes color="#131313" strength={0.8} /> : null}
  </AbsoluteFill>
);

export const LightBg: React.FC<{ tint?: string; shapes?: boolean }> = ({
  tint = C.light,
  shapes = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: tint, overflow: "hidden" }}>
    {shapes ? <Shapes color="#EAEAEA" strength={0.6} /> : null}
  </AbsoluteFill>
);

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */

/** Wraps a scene: zoom-blur exit in the last frames (whip-cut feel). */
export const SceneWrap: React.FC<{
  children: React.ReactNode;
  exit?: number;
}> = ({ children, exit = 6 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t =
    exit > 0
      ? interpolate(frame, [durationInFrames - exit, durationInFrames], [0, 1], {
          ...clamp,
          easing: easeIn,
        })
      : 0;
  return (
    <AbsoluteFill
      style={{
        fontFamily,
        scale: 1 + t * 0.18,
        filter: t > 0 ? `blur(${t * 18}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Pop-in with motion blur. */
export const Pop: React.FC<{
  at: number;
  dur?: number;
  from?: number;
  dx?: number;
  dy?: number;
  blur?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ at, dur = 12, from = 0.6, dx = 0, dy = 0, blur = 14, style, children }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, at, dur);
  const s = interpolate(frame, [at, at + dur * 1.4], [from, 1], {
    ...clamp,
    easing: springy,
  });
  return (
    <div
      style={{
        position: "absolute",
        opacity: interpolate(p, [0, 0.35], [0, 1], clamp),
        scale: s,
        translate: `${(1 - p) * dx}px ${(1 - p) * dy}px`,
        filter: p < 1 ? `blur(${(1 - p) * blur}px)` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Absolutely positioned, horizontally centred text block. */
export const Center: React.FC<{
  y: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ y, children, style }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      top: y,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      lineHeight: 1,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Words revealed one by one with blur. */
export const Words: React.FC<{
  text: string;
  at: number;
  stagger?: number;
  style?: React.CSSProperties;
  wordStyle?: (i: number) => React.CSSProperties | undefined;
}> = ({ text, at, stagger = 3, style, wordStyle }) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  return (
    <div style={{ display: "flex", gap: "0.25em", flexWrap: "wrap", justifyContent: "center", ...style }}>
      {words.map((w, i) => {
        const p = prog(frame, at + i * stagger, 9);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: p,
              translate: `0px ${(1 - p) * 24}px`,
              filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined,
              ...wordStyle?.(i),
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

export const Asset: React.FC<{
  name: string;
  width: number;
  style?: React.CSSProperties;
}> = ({ name, width, style }) => (
  <Img
    src={staticFile(`assets/${name}.png`)}
    style={{
      width,
      display: "block",
      filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.25))",
      ...style,
    }}
  />
);

/** Blurred "echo" of a word, like the reflection under ROLAR. */
export const Ghost: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div style={{ filter: "blur(5px)", opacity: 0.22, ...style }}>{children}</div>
);

export const PlayIcon: React.FC<{ size: number; color?: string }> = ({
  size,
  color = "white",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M7 4.5 L19.5 12 L7 19.5 Z" fill={color} />
  </svg>
);

/** Simple hand-pointer cursor (white with dark outline). */
export const Pointer: React.FC<{ size: number; style?: React.CSSProperties }> = ({
  size,
  style,
}) => (
  <svg
    width={size}
    height={size * 1.2}
    viewBox="0 0 40 48"
    style={{ filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.25))", ...style }}
  >
    <path
      d="M14 4 a3.5 3.5 0 0 1 7 0 V20 a3.5 3.5 0 0 1 7 0 v2 a3.5 3.5 0 0 1 7 0 v10 c0 8 -5 14 -13 14 h-3 c-6 0 -9 -3 -12 -8 L2 30 a3.5 3.5 0 0 1 6 -4 l6 6 Z"
      fill="white"
      stroke="#111"
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <path d="M21 20 v8 M28 22 v6" stroke="#111" strokeWidth={2} strokeLinecap="round" />
  </svg>
);
