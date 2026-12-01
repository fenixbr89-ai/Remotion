import React from "react";
import { AbsoluteFill, Easing, Img, staticFile, useCurrentFrame } from "remotion";
import { iv, LINEAR, Pop } from "../Criativo/helpers";
import { alpha, COLORS, FONT } from "../Criativo/theme";

/* ---------- Kinetic caption: words pop in one after another ---------- */
export type W = string | { t: string; a?: boolean; big?: boolean; c?: string };

export const Words: React.FC<{
  words: W[];
  at?: number;
  step?: number;
  size?: number;
  color?: string;
  accent?: string;
  weight?: number;
  maxWidth?: number;
  dx?: number;
  dy?: number;
  stretch?: number;
  lineHeight?: number;
  align?: "center" | "flex-start";
  /** words sit on a light background (accent words get a highlighter instead of colored text) */
  onLight?: boolean;
}> = ({
  words,
  at = 0,
  step = 3,
  size = 72,
  color = COLORS.white,
  accent = COLORS.accent,
  weight = 700,
  maxWidth = 980,
  dx = 60,
  dy = 0,
  stretch = 0.4,
  lineHeight = 1.05,
  align = "center",
  onLight = false,
}) => (
  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: align,
      alignItems: "baseline",
      columnGap: size * 0.26,
      rowGap: size * 0.24,
      maxWidth,
      lineHeight,
      fontFamily: FONT,
    }}
  >
    {words.map((w, i) => {
      const o = typeof w === "string" ? { t: w } : w;
      const marker = onLight && (o.a || o.big) && COLORS.highlightOnLight && !o.c;
      return (
        <Pop key={i} at={at + i * step} dur={7} dx={dx} dy={dy} blur={10} stretch={stretch}>
          <span
            style={{
              fontSize: o.big ? size * 1.7 : size,
              fontWeight: o.a || o.big ? 800 : weight,
              color: marker ? COLORS.dark : o.c ?? (o.a ? accent : color),
              letterSpacing: o.big ? -3 : -1,
              ...(marker
                ? {
                    background: COLORS.accent,
                    padding: "0 0.14em",
                    borderRadius: size * 0.14,
                    boxShadow: `0 10px 30px ${alpha(COLORS.accent, 0.35)}`,
                  }
                : {}),
            }}
          >
            {o.t}
          </span>
        </Pop>
      );
    })}
  </div>
);

/* ---------- Phone mockup ---------- */
export const Phone: React.FC<{
  w?: number;
  h?: number;
  children: React.ReactNode;
  glow?: number;
}> = ({ w = 520, h = 1050, children, glow = 0 }) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: w * 0.14,
      background: "#0A0A0F",
      padding: w * 0.026,
      boxShadow: `0 50px 90px rgba(0,0,0,0.3), inset 0 0 0 3px #2A2A33${glow ? `, 0 0 ${80 * glow}px ${alpha(COLORS.accent, 0.7 * glow)}` : ""}`,
      position: "relative",
      flexShrink: 0,
    }}
  >
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: w * 0.12,
        overflow: "hidden",
        position: "relative",
        background: COLORS.white,
      }}
    >
      {children}
      <div
        style={{
          position: "absolute",
          top: w * 0.04,
          left: "50%",
          translate: "-50% 0",
          width: w * 0.27,
          height: w * 0.075,
          borderRadius: w * 0.04,
          background: "#0A0A0F",
        }}
      />
    </div>
  </div>
);

/** A dull, static image post (mountain + sun glyph). */
export const StaticPost: React.FC<{ w: number; h: number; tone?: number }> = ({
  w,
  h,
  tone = 0,
}) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: 18,
      background: `hsl(220 ${8 + tone * 4}% ${80 - tone * 6}%)`,
      position: "relative",
      overflow: "hidden",
      flexShrink: 0,
    }}
  >
    <div
      style={{
        position: "absolute",
        right: w * 0.18,
        top: h * 0.18,
        width: w * 0.16,
        height: w * 0.16,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.6)",
      }}
    />
    <svg
      width={w}
      height={h * 0.6}
      viewBox="0 0 100 60"
      preserveAspectRatio="none"
      style={{ position: "absolute", bottom: 0 }}
    >
      <path d="M0 60 L30 20 L50 42 L70 14 L100 50 L100 60 Z" fill="rgba(255,255,255,0.45)" />
    </svg>
  </div>
);

/** Feed of posts inside a phone. `scroll` in px. */
export const Feed: React.FC<{ scroll: number; video?: number; dim?: boolean }> = ({
  scroll,
  video = -1,
  dim,
}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: COLORS.white, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 90 - scroll,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
        }}
      >
        {new Array(14).fill(0).map((_, i) => (
          <div key={i} style={{ width: "88%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 18, background: COLORS.gray }} />
              <div style={{ width: 120, height: 12, borderRadius: 6, background: COLORS.gray }} />
            </div>
            {i === video ? (
              <MovingPost w={440} h={440} f={f} />
            ) : (
              <div style={{ filter: dim ? "grayscale(1)" : undefined }}>
                <StaticPost w={440} h={440} tone={i % 3} />
              </div>
            )}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** A lively animated post (the "motion"). */
export const MovingPost: React.FC<{ w: number; h: number; f: number }> = ({ w, h, f }) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: 18,
      overflow: "hidden",
      position: "relative",
      background: `linear-gradient(${f * 4}deg, ${COLORS.accent}, ${COLORS.accentDark})`,
    }}
  >
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          width: w * (0.5 - i * 0.12),
          height: w * (0.5 - i * 0.12),
          borderRadius: "50%",
          border: `${8 - i * 2}px solid ${alpha(COLORS.onAccentHi, 0.5)}`,
          left: w * 0.5 + Math.cos(f / 8 + i * 2) * w * 0.22 - w * (0.25 - i * 0.06),
          top: h * 0.5 + Math.sin(f / 7 + i * 2) * h * 0.22 - w * (0.25 - i * 0.06),
        }}
      />
    ))}
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: w * 0.15,
        color: COLORS.onAccentHi,
        scale: `${1 + Math.sin(f / 4) * 0.06}`,
      }}
    >
      MOTION
    </div>
  </div>
);

/* ---------- Social widgets ---------- */
export const FollowButton: React.FC<{ on: number; scale?: number }> = ({ on, scale = 1 }) => (
  <div
    style={{
      height: 110 * scale,
      padding: `0 ${56 * scale}px`,
      borderRadius: 24 * scale,
      background: on > 0.5 ? COLORS.darkCard : COLORS.accent,
      border: `3px solid ${on > 0.5 ? alpha(COLORS.gray, 0.5) : COLORS.accent}`,
      color: on > 0.5 ? COLORS.white : COLORS.onAccentHi,
      display: "flex",
      alignItems: "center",
      gap: 16 * scale,
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: 50 * scale,
      boxShadow: `0 20px 50px ${alpha(COLORS.accent, 0.35)}`,
    }}
  >
    {on > 0.5 ? "✓ Seguindo" : "+ Seguir"}
  </div>
);

export const CommentBubble: React.FC<{ text: string; scale?: number; handle?: string }> = ({
  text,
  scale = 1,
  handle = "@voce",
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "flex-start",
      gap: 18 * scale,
      padding: `${22 * scale}px ${30 * scale}px`,
      borderRadius: 30 * scale,
      background: COLORS.white,
      boxShadow: "0 24px 60px rgba(0,0,0,0.25)",
      fontFamily: FONT,
    }}
  >
    <div
      style={{
        width: 70 * scale,
        height: 70 * scale,
        borderRadius: "50%",
        background: `linear-gradient(135deg, ${COLORS.accentLight}, ${COLORS.accent})`,
        flexShrink: 0,
      }}
    />
    <div>
      <div style={{ fontSize: 26 * scale, color: "#667", fontWeight: 600 }}>{handle}</div>
      <div style={{ fontSize: 56 * scale, color: COLORS.dark, fontWeight: 800, minWidth: 40 }}>
        {text}
        <span style={{ opacity: text.length < 6 ? 1 : 0, color: COLORS.accent }}>|</span>
      </div>
    </div>
  </div>
);

export const PriceTag: React.FC<{ value: string; strike?: number; scale?: number; color?: string }> = ({
  value,
  strike = 0,
  scale = 1,
  color = COLORS.white,
}) => (
  <div
    style={{
      position: "relative",
      display: "inline-block",
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: 150 * scale,
      color,
      letterSpacing: -4,
      lineHeight: 1,
    }}
  >
    <span style={{ fontSize: 70 * scale, verticalAlign: "top", marginRight: 10 }}>R$</span>
    {value}
    <div
      style={{
        position: "absolute",
        left: -10,
        top: "52%",
        height: 14 * scale,
        width: `${strike * 104}%`,
        background: "#FF3B4E",
        borderRadius: 7,
        rotate: "-8deg",
        transformOrigin: "left center",
      }}
    />
  </div>
);

/** Rubber-stamp that slams in. */
export const Stamp: React.FC<{ text: string; at: number; color?: string; rot?: number; size?: number }> = ({
  text,
  at,
  color = COLORS.accent,
  rot = 0,
  size = 90,
}) => {
  const f = useCurrentFrame();
  const p = iv(f, [at, at + 6], [0, 1]);
  return (
    <div
      style={{
        opacity: iv(f, [at, at + 2], [0, 1], LINEAR),
        scale: `${2.4 - 1.4 * p}`,
        rotate: `${rot}deg`,
        filter: `blur(${(1 - p) * 8}px)`,
        border: `${size * 0.08}px solid ${color}`,
        borderRadius: size * 0.2,
        padding: `${size * 0.08}px ${size * 0.3}px`,
        color,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: size,
        letterSpacing: 2,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

/** Row of slots, `filled` of them lit. */
export const Slots: React.FC<{ total: number; filled: number; size?: number }> = ({
  total,
  filled,
  size = 64,
}) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 18, width: size * 5 + 18 * 4, justifyContent: "center" }}>
    {new Array(total).fill(0).map((_, i) => {
      const on = Math.max(0, Math.min(1, filled - i));
      return (
        <div
          key={i}
          style={{
            width: size,
            height: size,
            borderRadius: size * 0.3,
            background: on > 0 ? COLORS.accent : "transparent",
            border: `4px solid ${on > 0 ? COLORS.accent : alpha(COLORS.white, 0.35)}`,
            scale: `${0.7 + on * 0.3}`,
            boxShadow: on > 0 ? `0 0 24px ${alpha(COLORS.accent, 0.6)}` : undefined,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: on > 0 ? COLORS.onAccentHi : COLORS.white,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: size * 0.42,
          }}
        >
          {i + 1}
        </div>
      );
    })}
  </div>
);

/** Instagram-like progress bar of a video. */
export const ProgressBar: React.FC<{ p: number; w?: number }> = ({ p, w = 760 }) => (
  <div style={{ width: w, height: 16, borderRadius: 8, background: alpha(COLORS.white, 0.2), overflow: "visible", position: "relative" }}>
    <div style={{ width: `${p * 100}%`, height: "100%", borderRadius: 8, background: COLORS.accent, boxShadow: `0 0 20px ${alpha(COLORS.accent, 0.8)}` }} />
    <div
      style={{
        position: "absolute",
        left: `calc(${p * 100}% - 18px)`,
        top: -10,
        width: 36,
        height: 36,
        borderRadius: 18,
        background: COLORS.white,
        boxShadow: "0 4px 14px rgba(0,0,0,0.4)",
      }}
    />
  </div>
);

/* ---------- 3D icons (public/icons/*.png, background removed) ---------- */
export type IconName =
  | "alerta" | "aviao" | "balao" | "barras" | "clique" | "dollar" | "escudo" | "imagem"
  | "mais" | "maleta" | "mao" | "play" | "queda" | "raio" | "relogio" | "seta" | "swipe";

/**
 * A 3D icon that lands with an overshoot, then floats and wobbles slightly,
 * with a soft contact shadow so it sits in the scene.
 */
export const Icon3D: React.FC<{
  name: IconName;
  size: number; // width in px
  at?: number;
  float?: number; // px of vertical bob
  rot?: number; // base rotation
  wobble?: number; // degrees of rotation wobble
  spinY?: number; // degrees per frame around Y (turntable)
  from?: number; // starting scale
  style?: React.CSSProperties;
}> = ({ name, size, at = 0, float = 14, rot = 0, wobble = 4, spinY = 0, from = 0.2, style }) => {
  const f = useCurrentFrame();
  const t = f - at;
  const p = iv(t, [0, 12], [0, 1], Easing.out(Easing.back(1.8)));
  const pin = iv(t, [0, 5], [0, 1], LINEAR);
  return (
    <div
      style={{
        width: size,
        opacity: pin,
        transform: `translateY(${Math.sin(f / 16) * float}px) rotate(${rot + Math.sin(f / 22) * wobble}deg) rotateY(${t * spinY}deg) scale(${from + (1 - from) * p})`,
        filter: `drop-shadow(0 ${size * 0.08}px ${size * 0.09}px rgba(0,0,0,0.35)) blur(${(1 - pin) * 10}px)`,
        ...style,
      }}
    >
      <Img src={staticFile(`icons/${name}.png`)} style={{ width: "100%", height: "auto", display: "block" }} />
    </div>
  );
};
