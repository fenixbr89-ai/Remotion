import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { fonts } from "./theme";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIn = Easing.bezier(0.7, 0, 0.84, 0);
export const springy = Easing.spring({ damping: 11 });

/**
 * Linhas que sobem de trás de uma máscara. *palavra* ganha um marcador colorido atrás.
 */
export const MaskLines: React.FC<{
  text: string;
  at: number;
  out?: number;
  color: string;
  marker?: string;
  markerText?: string;
  fontSize: number;
  stagger?: number;
  align?: "center" | "left";
}> = ({ text, at, out, color, marker = "#F26A2B", markerText = "#fff", fontSize, stagger = 5, align = "center" }) => {
  const frame = useCurrentFrame();
  const lines = text.split("\n");
  return (
    <div style={{ fontFamily: fonts.title, fontWeight: 700, letterSpacing: "-0.02em", textAlign: align, color }}>
      {lines.map((line, i) => {
        const s = at + i * stagger;
        const yIn = interpolate(frame, [s, s + 14], [110, 0], { ...clamp, easing: easeOut });
        const yOut = out === undefined ? 0 : interpolate(frame, [out + i * 2, out + i * 2 + 10], [0, -110], { ...clamp, easing: easeIn });
        return (
          <div key={i} style={{ overflow: "hidden", lineHeight: 1.18, padding: "0 10px" }}>
            <div style={{ translate: `0px ${yIn + yOut}%`, fontSize }}>
              {line.split(/(\*[^*]+\*)/).map((part, k) => {
                if (!part.startsWith("*")) return <span key={k}>{part}</span>;
                const m = interpolate(frame, [s + 10, s + 22], [0, 1], { ...clamp, easing: easeOut });
                return (
                  <span key={k} style={{ position: "relative", display: "inline-block", color: m > 0.5 ? markerText : color }}>
                    <span
                      style={{
                        position: "absolute",
                        left: "-0.12em",
                        right: "-0.12em",
                        top: "0.12em",
                        bottom: "0.02em",
                        background: marker,
                        borderRadius: "0.18em",
                        transformOrigin: "0% 50%",
                        scale: `${m} 1`,
                        rotate: "-2deg",
                      }}
                    />
                    <span style={{ position: "relative" }}>{part.slice(1, -1)}</span>
                  </span>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Letras que caem uma a uma com quique. */
export const CharsPop: React.FC<{ text: string; at: number; style?: React.CSSProperties; colors?: (i: number) => string | undefined }> = ({
  text,
  at,
  style,
  colors,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ fontFamily: fonts.title, fontWeight: 700, letterSpacing: "-0.02em", whiteSpace: "pre", ...style }}>
      {text.split("").map((ch, i) => {
        const s = at + i * 1.6;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              color: colors?.(i),
              opacity: interpolate(frame, [s, s + 3], [0, 1], clamp),
              translate: `0px ${interpolate(frame, [s, s + 16], [-140, 0], { ...clamp, easing: Easing.spring({ damping: 9 }) })}px`,
              rotate: `${interpolate(frame, [s, s + 16], [(random(`c${i}`) - 0.5) * 50, 0], clamp)}deg`,
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
};

/** Luzes desfocadas (bokeh) que flutuam ao fundo. */
export const Bokeh: React.FC<{ count?: number; palette?: string[]; seed?: string }> = ({
  count = 18,
  palette = ["255,214,130", "242,106,43", "255,255,255"],
  seed = "b",
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(count).fill(0).map((_, i) => {
        const r = 40 + random(`${seed}r${i}`) * 120;
        const x = random(`${seed}x${i}`) * 1080 + Math.sin(frame / 60 + i) * 30;
        const y = random(`${seed}y${i}`) * 1920 - frame * (0.2 + random(`${seed}s${i}`) * 0.5);
        const c = palette[i % palette.length];
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - r,
              top: ((y % 2100) + 2100) % 2100 - 100 - r,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              background: `radial-gradient(circle, rgba(${c},.55) 0%, rgba(${c},.18) 55%, rgba(${c},0) 70%)`,
              filter: "blur(6px)",
              opacity: 0.5 + 0.5 * Math.sin(frame / 30 + i),
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Explosão de estrelinhas douradas a partir de um ponto. */
export const Sparkles: React.FC<{ x: number; y: number; at: number; count?: number; radius?: number; color?: string }> = ({
  x,
  y,
  at,
  count = 14,
  radius = 260,
  color = "#ffd27a",
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [at, at + 26], [0, 1], { ...clamp, easing: easeOut });
  if (frame < at || t >= 1) return null;
  return (
    <>
      {new Array(count).fill(0).map((_, i) => {
        const a = (i / count) * Math.PI * 2 + random(`sp${at}${i}`) * 0.4;
        const d = radius * (0.6 + random(`sd${at}${i}`) * 0.5) * t;
        const s = 10 + random(`ss${at}${i}`) * 16;
        return (
          <svg
            key={i}
            viewBox="-10 -10 20 20"
            style={{
              position: "absolute",
              left: x + Math.cos(a) * d - s / 2,
              top: y + Math.sin(a) * d - s / 2,
              width: s,
              height: s,
              opacity: 1 - t,
              rotate: `${t * 180}deg`,
              zIndex: 40,
            }}
          >
            <path d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5Z" fill={color} />
          </svg>
        );
      })}
    </>
  );
};

/** Fita de Natal que atravessa a tela na diagonal (transição). Cobre a tela inteira no quadro `at`. */
export const RibbonWipe: React.FC<{ at: number; dur?: number }> = ({ at, dur = 18 }) => {
  const frame = useCurrentFrame();
  if (frame < at - dur / 2 || frame > at + dur / 2) return null;
  const x = interpolate(frame, [at - dur / 2, at + dur / 2], [-3400, 3400], { ...clamp, easing: Easing.bezier(0.45, 0, 0.55, 1) });
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none", zIndex: 100 }}>
      <div
        style={{
          position: "absolute",
          left: 540 - 1600,
          top: 960 - 1300,
          width: 3200,
          height: 2600,
          rotate: "-32deg",
          translate: `${x}px 0px`,
          display: "flex",
        }}
      >
        <div style={{ width: 70, background: "linear-gradient(90deg,#a77a2c,#f3d68f,#a77a2c)" }} />
        <div style={{ width: 30, background: "#fff" }} />
        <div
          style={{
            flex: 1,
            background:
              "repeating-linear-gradient(90deg,#b3121f 0px,#b3121f 180px,#9e0f1b 180px,#9e0f1b 200px),#b3121f",
          }}
        />
        <div style={{ width: 30, background: "#fff" }} />
        <div style={{ width: 70, background: "linear-gradient(90deg,#a77a2c,#f3d68f,#a77a2c)" }} />
      </div>
    </AbsoluteFill>
  );
};

/** Revelação em círculo (íris) a partir de um ponto. */
export const Iris: React.FC<{ children: React.ReactNode; dur?: number; x?: string; y?: string }> = ({
  children,
  dur = 14,
  x = "50%",
  y = "50%",
}) => {
  const frame = useCurrentFrame();
  const r = interpolate(frame, [0, dur], [0, 2300], { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
  return (
    <AbsoluteFill style={{ clipPath: r >= 2300 ? undefined : `circle(${r}px at ${x} ${y})` }}>
      {children}
      {r < 2300 ? (
        <div
          style={{
            position: "absolute",
            left: `calc(${x} - ${r}px)`,
            top: `calc(${y} - ${r}px)`,
            width: r * 2,
            height: r * 2,
            borderRadius: "50%",
            boxShadow: "inset 0 0 0 14px rgba(255,214,130,.9)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
