import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT } from "./theme";

export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN = Easing.bezier(0.7, 0, 0.84, 0);
export const EASE_IO = Easing.bezier(0.65, 0, 0.35, 1);
export const LINEAR = Easing.linear;

/** Clamped interpolate */
export const iv = (
  f: number,
  input: number[],
  output: number[],
  easing: (t: number) => number = EASE,
) =>
  interpolate(f, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Text / element that enters with blur + motion (the "subtitle pop" used everywhere). */
export const Pop: React.FC<{
  at: number;
  dur?: number;
  dx?: number;
  dy?: number;
  blur?: number;
  scaleFrom?: number;
  stretch?: number; // horizontal motion-blur stretch
  stretchY?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  at,
  dur = 8,
  dx = 0,
  dy = 0,
  blur = 12,
  scaleFrom = 1,
  stretch = 0,
  stretchY = 0,
  style,
  children,
}) => {
  const f = useCurrentFrame();
  const p = iv(f, [at, at + dur], [0, 1]);
  const o = iv(f, [at, at + dur * 0.45], [0, 1], LINEAR);
  const s = scaleFrom + (1 - scaleFrom) * p;
  return (
    <span
      style={{
        display: "inline-block",
        opacity: o,
        translate: `${dx * (1 - p)}px ${dy * (1 - p)}px`,
        scale: `${s * (1 + stretch * (1 - p))} ${s * (1 + stretchY * (1 - p))}`,
        filter: `blur(${blur * (1 - p)}px)`,
        whiteSpace: "pre",
        ...style,
      }}
    >
      {children}
    </span>
  );
};

/** Letter-by-letter type-on, newest letter arrives blurred. */
export const TypeOn: React.FC<{
  text: string;
  at: number;
  speed?: number; // frames per letter
  blur?: number;
  style?: React.CSSProperties;
  letterStyle?: (i: number) => React.CSSProperties;
}> = ({ text, at, speed = 1.5, blur = 10, style, letterStyle }) => {
  const f = useCurrentFrame();
  return (
    <span style={{ display: "inline-block", whiteSpace: "pre", ...style }}>
      {text.split("").map((ch, i) => {
        const s = at + i * speed;
        const p = iv(f, [s, s + 5], [0, 1]);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: iv(f, [s, s + 2], [0, 1], LINEAR),
              filter: `blur(${blur * (1 - p)}px)`,
              translate: `${12 * (1 - p)}px 0px`,
              ...(letterStyle ? letterStyle(i) : {}),
            }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
};

/** Scene exit: shrink + blur + fade (the "suck back" exit of the reference). */
export const Exit: React.FC<{
  at: number;
  dur?: number;
  to?: number;
  blur?: number;
  dy?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ at, dur = 6, to = 0.55, blur = 14, dy = 0, children, style }) => {
  const f = useCurrentFrame();
  const p = iv(f, [at, at + dur], [0, 1], EASE_IN);
  return (
    <AbsoluteFill
      style={{
        scale: 1 + (to - 1) * p,
        opacity: 1 - iv(f, [at + dur * 0.3, at + dur], [0, 1], LINEAR),
        filter: `blur(${blur * p}px)`,
        translate: `0px ${dy * p}px`,
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Continuous slow camera push used on every scene. */
export const Cam: React.FC<{
  dur: number;
  from?: number;
  to?: number;
  children: React.ReactNode;
}> = ({ dur, from = 1.06, to = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ scale: iv(f, [0, dur], [from, to], Easing.out(Easing.quad)) }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Center: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <AbsoluteFill
    style={{
      justifyContent: "center",
      alignItems: "center",
      fontFamily: FONT,
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

/* ---------------- Backgrounds ---------------- */

export const DarkBg: React.FC<{ vignette?: boolean }> = ({ vignette = true }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.dark, overflow: "hidden" }}>
      {/* big soft arcs drifting behind, like the reference */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 1500 + i * 500,
            height: 1500 + i * 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, transparent 62%, rgba(255,255,255,0.028) 67%, transparent 72%)",
            left: -900 + i * 300 + f * 0.6,
            top: -500 + i * 250 - f * 0.4,
          }}
        />
      ))}
      {vignette ? <DarkVignette /> : null}
    </AbsoluteFill>
  );
};

/** Screen-space vignette for dark scenes (kept out of parallax layers). */
export const DarkVignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.04) 0%, rgba(0,0,0,0.45) 100%)",
    }}
  />
);

export const LightBg: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.light, overflow: "hidden" }}>
      {/* faint large tiles */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(0,0,0,0.018) 25%, transparent 25%, transparent 50%, rgba(0,0,0,0.018) 50%, rgba(0,0,0,0.018) 75%, transparent 75%)",
          backgroundSize: "360px 360px",
          backgroundPosition: `${f * 0.5}px ${f * 0.3}px`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.7) 0%, rgba(0,0,0,0.05) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const AccentBg: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: COLORS.accent }}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.10) 0%, rgba(0,0,0,0.10) 100%)",
      }}
    />
  </AbsoluteFill>
);

/** Circle reveal with a soft (blurred) edge — the white "bubble" wipes. */
export const CircleReveal: React.FC<{
  start: number;
  dur?: number;
  x?: string;
  y?: string;
  maxR?: number;
  children: React.ReactNode;
}> = ({ start, dur = 9, x = "50%", y = "50%", maxR = 2400, children }) => {
  const f = useCurrentFrame();
  const r = iv(f, [start, start + dur], [0, maxR], Easing.in(Easing.quad));
  const mask = `radial-gradient(circle ${Math.max(r, 0.01)}px at ${x} ${y}, #000 82%, transparent 100%)`;
  return (
    <AbsoluteFill style={{ WebkitMaskImage: mask, maskImage: mask }}>
      {children}
    </AbsoluteFill>
  );
};

/** Halftone dotted big "$" used as background decoration. */
export const HalftoneDollar: React.FC<{
  size: number;
  x: number;
  y: number;
  rot?: number;
  opacity?: number;
}> = ({ size, x, y, rot = 0, opacity = 0.22 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1,
      rotate: `${rot}deg`,
      backgroundImage: `radial-gradient(${COLORS.accent} 32%, transparent 36%)`,
      backgroundSize: "14px 14px",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      color: "transparent",
      opacity,
    }}
  >
    $
  </div>
);
