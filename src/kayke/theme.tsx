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
  yellow: "#D4F55A",
  yellowDeep: "#B9DA3C",
  dark: "#0C0C0C",
  card: "#1E1A14",
  light: "#F3F3F3",
  ink: "#111111",
};

/* -------------------------------------------------------------------------- */
/*                                 Backgrounds                                */
/* -------------------------------------------------------------------------- */

/** Black with a soft lime glow behind the content (brand: lime on black, no patterns). */
export const YellowBg: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0A0A0A", fontFamily }}>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 46%, rgba(212,245,90,0.28) 0%, rgba(212,245,90,0.08) 35%, rgba(0,0,0,0) 65%)" }} />
  </AbsoluteFill>
);

export const DarkBg: React.FC<{ grid?: boolean; shapes?: boolean }> = ({ grid = false, shapes = true }) => (
  <AbsoluteFill style={{ backgroundColor: C.dark, overflow: "hidden", fontFamily }}>
    {grid || shapes ? (
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(212,245,90,0.16) 0%, rgba(212,245,90,0.04) 40%, rgba(0,0,0,0) 70%)" }} />
    ) : null}
  </AbsoluteFill>
);

export const LightBg: React.FC<{ tint?: string; shapes?: boolean }> = ({ tint = C.light }) => (
  <AbsoluteFill style={{ backgroundColor: tint, overflow: "hidden", fontFamily }}>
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

export const icon = (name: string) => staticFile(`assets-lime/${name}.png`);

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
            opacity: 0.22,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

/** Camera stop: [frame, x, y, zoom] — the point (x, y) of the 1080×1920 scene is centred at that zoom. */
export type CamStop = [number, number, number, number];

/**
 * Camera that travels word by word like the references: it frames each word/line
 * as it appears (left/right, up/down) and pulls back at the end. Moves between
 * stops use a smooth ease-in-out; a slow push keeps it from ever freezing.
 */
export const camPath = (frame: number, durationInFrames: number, stops: CamStop[]): React.CSSProperties => {
  const f = stops.map((s) => s[0]);
  const opts = {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  } as const;
  const x = interpolate(frame, f, stops.map((s) => s[1]), opts);
  const y = interpolate(frame, f, stops.map((s) => s[2]), opts);
  const z =
    interpolate(frame, f, stops.map((s) => s[3]), opts) *
    interpolate(frame, [0, durationInFrames], [1, 1.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return { translate: `${-(x - 540) * z}px ${-(y - 960) * z}px`, scale: z };
};
