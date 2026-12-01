import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { useSceneFrame } from "./camera";
import { C, FPS, SANS, SERIF, Tone, tone } from "./theme";

/* ------------------------------------------------------------------ */
/* motion helpers                                                      */
/* ------------------------------------------------------------------ */

/** Smooth 0→1 spring without overshoot (nothing wobbles / floats). */
export const ease01 = (frame: number, delay: number, dur = 16) =>
  spring({
    frame: frame - delay,
    fps: FPS,
    config: { damping: 200, mass: 0.6 },
    durationInFrames: dur,
  });

/** Element entrance used across the motion: scale up from 0.88 with blur. */
export const popStyle = (p: number, from = 0.88): React.CSSProperties => ({
  opacity: interpolate(p, [0, 0.6], [0, 1], { extrapolateRight: "clamp" }),
  transform: `scale(${from + (1 - from) * p})`,
  filter: p < 0.995 ? `blur(${((1 - p) * 14).toFixed(2)}px)` : undefined,
});

/** Entrance from below (SaveClip: elements arrive from under the frame). */
export const riseStyle = (p: number, dist = 90): React.CSSProperties => ({
  opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateRight: "clamp" }),
  transform: `translateY(${((1 - p) * dist).toFixed(2)}px)`,
  filter: p < 0.995 ? `blur(${((1 - p) * 10).toFixed(2)}px)` : undefined,
});

export const usePop = (delay: number, dur?: number) => ease01(useSceneFrame(), delay, dur);

/* ------------------------------------------------------------------ */
/* background: flat colour + square grid + soft glow                    */
/* ------------------------------------------------------------------ */

export const Background: React.FC<{
  t: Tone;
  glowY?: number;
  glowSize?: number;
}> = ({ t, glowY = 760, glowSize = 900 }) => {
  const th = tone(t);
  const cell = 108;
  return (
    <AbsoluteFill style={{ backgroundColor: th.bg }}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${th.grid} 2px, transparent 2px), linear-gradient(90deg, ${th.grid} 2px, transparent 2px)`,
          backgroundSize: `${cell}px ${cell}px`,
          backgroundPosition: "-1px -1px",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle ${glowSize / 2}px at 540px ${glowY}px, ${th.glow}, transparent 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Caption: grey phrase typed char by char + big word(s) with zoom/blur */
/* ------------------------------------------------------------------ */

export const PHRASE_TOP = 1385;
export const BIG_TOP = 1452;
export const BIG_SIZE = 112;

const parseLines = (s: string) =>
  s.split("\n").map((line) =>
    line
      .split(" ")
      .filter(Boolean)
      .map((w) => (w.startsWith("*") && w.endsWith("*") ? { t: w.slice(1, -1), i: true } : { t: w, i: false })),
  );

export const typingEnd = (phrase: string, start: number, cps = 1.4) => start + phrase.length / cps;

export const Typed: React.FC<{
  text: string;
  start: number;
  color: string;
  size?: number;
  cps?: number;
  style?: React.CSSProperties;
}> = ({ text, start, color, size = 46, cps = 1.4, style }) => {
  const f = useSceneFrame();
  const shown = (f - start) * cps;
  return (
    <div
      style={{
        fontFamily: SANS,
        fontWeight: 400,
        fontSize: size,
        color,
        letterSpacing: "-0.01em",
        whiteSpace: "pre",
        textAlign: "center",
        ...style,
      }}
    >
      {text.split("").map((ch, i) => {
        // every char keeps its final slot, so the line never shifts sideways
        const o = interpolate(shown - i, [0, 2.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <span key={i} style={{ opacity: o, filter: o < 1 ? `blur(${((1 - o) * 4).toFixed(2)}px)` : undefined }}>
            {ch}
          </span>
        );
      })}
    </div>
  );
};

/** Big word enters with zoom (1.7 → 1) and blur (20 → 0). */
export const BigWords: React.FC<{
  text: string;
  start: number;
  t: Tone;
  size?: number;
  stagger?: number;
  style?: React.CSSProperties;
}> = ({ text, start, t, size = BIG_SIZE, stagger = 5, style }) => {
  const f = useSceneFrame();
  const th = tone(t);
  let k = 0;
  return (
    <div style={{ textAlign: "center", ...style }}>
      {parseLines(text).map((line, li) => (
        <div key={li} style={{ whiteSpace: "nowrap", lineHeight: 1.02 }}>
          {line.map((w, wi) => {
            const p = ease01(f, start + k++ * stagger, 14);
            const o = interpolate(p, [0, 0.45], [0, 1], { extrapolateRight: "clamp" });
            return (
              <React.Fragment key={wi}>
                <span
                  style={{
                    display: "inline-block",
                    marginLeft: wi > 0 ? size * 0.25 : 0,
                    fontFamily: w.i ? SERIF : SANS,
                    fontStyle: w.i ? "italic" : "normal",
                    fontWeight: w.i ? 400 : 800,
                    fontSize: w.i ? size * 1.1 : size,
                    letterSpacing: w.i ? "-0.01em" : "-0.045em",
                    color: w.i ? th.italic : th.big,
                    opacity: o,
                    transform: `scale(${(1.7 - 0.7 * p).toFixed(4)})`,
                    filter: p < 0.995 ? `blur(${((1 - p) * 20).toFixed(2)}px)` : undefined,
                  }}
                >
                  {w.t}
                </span>
              </React.Fragment>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export const Caption: React.FC<{
  t: Tone;
  phrase: string;
  big: string;
  typeStart?: number;
  bigDelay?: number;
  stagger?: number;
}> = ({ t, phrase, big, typeStart = 4, bigDelay = 2, stagger }) => {
  const th = tone(t);
  const bigStart = typingEnd(phrase, typeStart) + bigDelay;
  return (
    <>
      <Typed
        text={phrase}
        start={typeStart}
        color={th.phrase}
        style={{ position: "absolute", top: PHRASE_TOP, left: 0, right: 0 }}
      />
      <BigWords
        text={big}
        start={bigStart}
        t={t}
        stagger={stagger}
        style={{ position: "absolute", top: BIG_TOP, left: 0, right: 0 }}
      />
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Phone: always straight, centred                                     */
/* ------------------------------------------------------------------ */

export const PHONE = { w: 456, h: 940, x: 312, y: 300, r: 74 };

export const Phone: React.FC<{
  variant: "dark" | "light";
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ variant, children, style }) => {
  const dark = variant === "dark";
  return (
    <div
      style={{
        position: "absolute",
        left: PHONE.x,
        top: PHONE.y,
        width: PHONE.w,
        height: PHONE.h,
        borderRadius: PHONE.r,
        border: dark ? "10px solid #2a2a2a" : "13px solid #0b0b0b",
        background: dark ? "#141414" : C.white,
        boxShadow: dark ? "0 40px 90px rgba(0,0,0,0.6)" : "0 40px 80px rgba(0,0,0,0.12)",
        overflow: "hidden",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {!dark ? (
        <div
          style={{
            position: "absolute",
            top: 22,
            left: "50%",
            width: 120,
            height: 34,
            marginLeft: -60,
            borderRadius: 20,
            background: C.black,
            zIndex: 5,
          }}
        />
      ) : null}
      {children}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Small UI parts                                                      */
/* ------------------------------------------------------------------ */

export const Pill: React.FC<{
  bg: string;
  color: string;
  children: React.ReactNode;
  size?: number;
  style?: React.CSSProperties;
}> = ({ bg, color, children, size = 30, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: size * 0.35,
      padding: `${size * 0.42}px ${size * 0.75}px`,
      borderRadius: 999,
      background: bg,
      color,
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: size,
      letterSpacing: "-0.02em",
      lineHeight: 1,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Check: React.FC<{ size?: number; color?: string; bg?: string }> = ({
  size = 30,
  color = C.black,
  bg = C.lime,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.3,
      background: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
      <path d="M4 12.5l5 5L20 6.5" stroke={color} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

export const PlayIcon: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M8 5.5v13l11-6.5z" fill={color} />
  </svg>
);

export const ImageIcon: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="18" height="16" rx="3" stroke={color} strokeWidth="1.8" />
    <circle cx="9" cy="9.5" r="1.8" stroke={color} strokeWidth="1.6" />
    <path d="M4 17l5-4.5 4 3.5 3-2.5 4 3.5" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

export const SendIcon: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 12L20 4l-6 16-3-7z" fill={color} />
  </svg>
);

/** Price layout used by three cards: R$ + big integer + ,00 superscript. */
export const Price: React.FC<{
  value: string;
  color: string;
  size: number;
  cents?: string;
}> = ({ value, color, size, cents = "00" }) => (
  <div
    style={{
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      fontFamily: SANS,
      color,
      fontWeight: 800,
      lineHeight: 1,
    }}
  >
    <span style={{ fontSize: size * 0.32, marginTop: size * 0.2, marginRight: size * 0.08, letterSpacing: "-0.03em" }}>
      R$
    </span>
    <span style={{ fontSize: size, letterSpacing: "-0.06em", fontVariantNumeric: "tabular-nums" }}>{value}</span>
    <span style={{ fontSize: size * 0.32, marginTop: size * 0.08, marginLeft: size * 0.03 }}>,{cents}</span>
  </div>
);
