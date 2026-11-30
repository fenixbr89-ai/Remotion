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

/**
 * Wraps a scene in a living "camera": a punch-in when the scene starts,
 * a continuous slow push-in, a gentle handheld drift and a slow roll.
 */
export const SceneWrap: React.FC<{
  children: React.ReactNode;
  push?: number;
  roll?: number;
}> = ({ children, push = 0.1, roll = 1 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const punch = interpolate(frame, [0, 16], [0.14, 0], {
    ...clamp,
    easing: easeOut,
  });
  const dolly = interpolate(frame, [0, durationInFrames], [0, push], clamp);
  const shakeX = Math.sin(frame * 0.21) * 6 + Math.sin(frame * 0.53 + 1) * 2.5;
  const shakeY = Math.cos(frame * 0.17) * 6 + Math.sin(frame * 0.47 + 2) * 2.5;
  const rot = roll * (Math.sin(frame / 22) * 1.2 + interpolate(frame, [0, 16], [-3, 0], { ...clamp, easing: easeOut }));
  return (
    <AbsoluteFill style={{ fontFamily, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          scale: 1.06 + punch + dolly,
          rotate: `${rot}deg`,
          translate: `${shakeX}px ${shakeY}px`,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Text typed letter by letter; the newest letters arrive blurred and big. */
export const Typing: React.FC<{
  text: string;
  at: number;
  speed?: number;
  style?: React.CSSProperties;
}> = ({ text, at, speed = 1.3, style }) => {
  const frame = useCurrentFrame();
  return (
    <span style={{ display: "inline-flex", whiteSpace: "pre", ...style }}>
      {text.split("").map((ch, i) => {
        const p = prog(frame, at + i * speed, 8);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: interpolate(p, [0, 0.4], [0, 1], clamp),
              scale: 1.8 - 0.8 * p,
              translate: `${(1 - p) * 40}px 0px`,
              filter: p < 1 ? `blur(${(1 - p) * 14}px)` : undefined,
            }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
};

/** Continuous floating motion: bob, sway and a 3D wobble. */
export const Float: React.FC<{
  children: React.ReactNode;
  seed?: number;
  amp?: number;
  style?: React.CSSProperties;
}> = ({ children, seed = 0, amp = 1, style }) => {
  const frame = useCurrentFrame();
  const t = frame + seed * 37;
  return (
    <div
      style={{
        translate: `${Math.sin(t / 19) * 8 * amp}px ${Math.sin(t / 13) * 16 * amp}px`,
        rotate: `${Math.sin(t / 17) * 7 * amp}deg`,
        transform: `perspective(900px) rotateY(${Math.sin(t / 15) * 24 * amp}deg) rotateX(${Math.cos(t / 21) * 10 * amp}deg)`,
        scale: 1 + Math.sin(t / 11) * 0.03 * amp,
        ...style,
      }}
    >
      {children}
    </div>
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

/** 3D icon. Floats continuously unless `still` is set. */
export const Asset: React.FC<{
  name: string;
  width: number;
  style?: React.CSSProperties;
  still?: boolean;
  amp?: number;
}> = ({ name, width, style, still, amp = 1 }) => {
  const img = (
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
  if (still) return img;
  const seed = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % 50;
  return (
    <Float seed={seed} amp={amp}>
      {img}
    </Float>
  );
};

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

/** 3D hand-pointer cursor (tip near the top-left of the image). */
export const Pointer: React.FC<{ size: number; style?: React.CSSProperties }> = ({
  size,
  style,
}) => (
  <Img
    src={staticFile("assets/pointer.png")}
    style={{
      width: size,
      display: "block",
      filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.3))",
      ...style,
    }}
  />
);
