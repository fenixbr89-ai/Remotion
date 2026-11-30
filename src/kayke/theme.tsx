import { loadFont } from "@remotion/fonts";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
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
};

/* -------------------------------------------------------------------------- */
/*                                 Backgrounds                                */
/* -------------------------------------------------------------------------- */

export const YellowBg: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.yellow, overflow: "hidden", fontFamily }}>
      <svg width={1200} height={2040} style={{ position: "absolute", left: -60, top: -60, opacity: 0.35 }}>
        <defs>
          <pattern
            id="bolts"
            width={120}
            height={120}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${-frame * 0.6} ${frame * 0.6})`}
          >
            <path transform="translate(20 20) scale(0.9)" d="M14 0 L2 20 H11 L8 34 L22 12 H13 Z" fill={C.yellowDeep} />
            <path transform="translate(80 80) scale(0.9)" d="M14 0 L2 20 H11 L8 34 L22 12 H13 Z" fill={C.yellowDeep} />
          </pattern>
        </defs>
        <rect width={1200} height={2040} fill="url(#bolts)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Big soft rounded squares drifting slowly behind the content (parallax layer). */
const Shapes: React.FC<{ color: string; opacity: number }> = ({ color, opacity }) => {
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
            top: sh.y - frame * (0.6 + i * 0.2),
            width: sh.s,
            height: sh.s,
            borderRadius: 60,
            backgroundColor: color,
            opacity,
            rotate: `${sh.r + frame * 0.08}deg`,
          }}
        />
      ))}
    </>
  );
};

export const DarkBg: React.FC<{ grid?: boolean; shapes?: boolean }> = ({ grid = false, shapes = true }) => (
  <AbsoluteFill style={{ backgroundColor: C.dark, overflow: "hidden", fontFamily }}>
    {grid ? (
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(#1a1a1a 2px, transparent 2px), linear-gradient(90deg, #1a1a1a 2px, transparent 2px)",
          backgroundSize: "90px 90px",
        }}
      />
    ) : null}
    {shapes ? <Shapes color="#131313" opacity={0.8} /> : null}
  </AbsoluteFill>
);

export const LightBg: React.FC<{ tint?: string; shapes?: boolean }> = ({ tint = C.light, shapes = true }) => (
  <AbsoluteFill style={{ backgroundColor: tint, overflow: "hidden", fontFamily }}>
    {shapes ? <Shapes color="#EAEAEA" opacity={0.6} /> : null}
  </AbsoluteFill>
);

/* -------------------------------------------------------------------------- */
/*                         Reusable dynamic text pieces                       */
/* -------------------------------------------------------------------------- */

/** Words rise in one by one: opacity, blur 16→0 and 26px rise, ~0.08 s apart. */
export const Words: React.FC<{
  text: string;
  at: number;
  stagger?: number;
  style?: React.CSSProperties;
}> = ({ text, at, stagger = 3, style }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", gap: "0.25em", flexWrap: "wrap", justifyContent: "center", ...style }}>
      {text.split(" ").map((w, i) => {
        const p = interpolate(frame, [at + i * stagger, at + i * stagger + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateRight: "clamp" }),
              scale: 1.25 - 0.25 * p,
              translate: `0px ${(1 - p) * 18}px`,
              filter: `blur(${(1 - p) * 20}px)`,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** Keyword typed letter by letter; newest letters arrive big and blurred. */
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
        const p = interpolate(frame, [at + i * speed, at + i * speed + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
              scale: `1 ${3.2 - 2.2 * p}`,
              translate: `0px ${(1 - p) * -30}px`,
              filter: `blur(${(1 - p) * 10}px)`,
            }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
};

/** Counter that rolls from `from` to `to`. */
export const Counter: React.FC<{ from: number; to: number; at: number; dur: number; prefix?: string }> = ({
  from,
  to,
  at,
  dur,
  prefix = "",
}) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [at, at + dur], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return (
    <>
      {prefix}
      {Math.round(v)}
    </>
  );
};

export const PlayIcon: React.FC<{ size: number; color?: string }> = ({ size, color = "white" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M7 4.5 L19.5 12 L7 19.5 Z" fill={color} />
  </svg>
);

export const icon = (name: string) => staticFile(`assets/${name}.png`);

export const Shadow = "drop-shadow(0 18px 24px rgba(0,0,0,0.28))";

export { Img };

/**
 * Depth-of-field layer: soft out-of-focus glass shapes drifting in front of the
 * camera, like the foreground elements in the reference videos.
 */
export const DepthLayer: React.FC<{ seed?: number }> = ({ seed = 0 }) => {
  const frame = useCurrentFrame();
  const items = [
    { x: -140, y: 260, s: 260, vx: 2.2, vy: -0.6 },
    { x: 860, y: 1480, s: 320, vx: -2.6, vy: -1.2 },
    { x: 900, y: 120, s: 160, vx: -1.4, vy: 0.8 },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {items.map((it, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: it.x + (frame + seed * 13) * it.vx,
            top: it.y + (frame + seed * 7) * it.vy,
            width: it.s,
            height: it.s,
            borderRadius: it.s * 0.28,
            background: "linear-gradient(140deg, rgba(255,255,255,0.55), rgba(255,255,255,0.08))",
            border: "2px solid rgba(255,255,255,0.35)",
            filter: "blur(16px)",
            rotate: `${(frame + seed * 20) * 0.6 + i * 40}deg`,
            opacity: 0.55,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
