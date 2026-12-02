import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { colors, fonts } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

// Entrada padrão: sobe, desfoca -> foca, fade
export const enter = (frame: number, start: number, dur = 14, dist = 60) => ({
  opacity: interpolate(frame, [start, start + dur], [0, 1], clamp),
  translate: `0px ${interpolate(frame, [start, start + dur], [dist, 0], { ...clamp, easing: easeOut })}px`,
  filter: `blur(${interpolate(frame, [start, start + dur], [14, 0], clamp)}px)`,
});

export const pop = (frame: number, start: number, dur = 18) => ({
  opacity: interpolate(frame, [start, start + 6], [0, 1], clamp),
  scale: interpolate(frame, [start, start + dur], [0.6, 1], {
    ...clamp,
    easing: Easing.spring({ damping: 12 }),
  }),
});

// Neve / brilho determinístico
export const Snow: React.FC<{ count?: number; color?: string; gold?: boolean }> = ({
  count = 80,
  color = "255,255,255",
  gold,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(count).fill(0).map((_, i) => {
        const x = random(`x${i}`) * 1080;
        const speed = 0.6 + random(`s${i}`) * 1.6;
        const y = ((random(`y${i}`) * 2000 + frame * speed) % 2000) - 40;
        const r = 2 + random(`r${i}`) * 5;
        const sway = Math.sin(frame / 25 + i) * 12;
        const c = gold && random(`g${i}`) < 0.5 ? "255,214,130" : color;
        const a = 0.35 + random(`a${i}`) * 0.6;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + sway,
              top: y,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              background: `rgba(${c},${a})`,
              boxShadow: `0 0 ${r * 3}px rgba(${c},${a})`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Fundo claro com ondas suaves (abertura)
export const LightBg: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(120% 60% at 80% 0%,#fde9e4 0%,transparent 55%),radial-gradient(90% 60% at 0% 100%,#fdeee2 0%,transparent 60%),#fbfaf7",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -200,
          top: -260,
          width: 1500,
          height: 900,
          borderRadius: "50%",
          background:
            "linear-gradient(160deg,rgba(255,255,255,0) 30%,rgba(217,174,91,.18) 55%,rgba(179,18,31,.10) 75%,rgba(255,255,255,0) 90%)",
          filter: "blur(6px)",
          rotate: `${-12 + Math.sin(frame / 40) * 2}deg`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -300,
          top: -120,
          width: 1600,
          height: 700,
          borderRadius: "50%",
          borderBottom: "60px solid rgba(255,255,255,.8)",
          filter: "blur(10px)",
          rotate: `${-14 + Math.sin(frame / 50) * 2}deg`,
        }}
      />
      <Snow count={60} color="217,174,91" />
      {children}
    </AbsoluteFill>
  );
};

// Cartão de vidro com mockup
export const Glass: React.FC<{
  src: string;
  style?: React.CSSProperties;
  cover?: boolean;
  blur?: boolean;
}> = ({ src, style, cover, blur }) => (
  <div
    style={{
      position: "absolute",
      borderRadius: 34,
      background: cover ? "rgba(255,255,255,.75)" : "linear-gradient(160deg,#fff 0%,#fbeee4 100%)",
      border: "5px solid #f59a6e",
      boxShadow: "inset 0 0 0 2px #fff,0 30px 60px rgba(140,50,10,.22)",
      padding: cover ? 14 : 30,
      overflow: "hidden",
      filter: blur ? "blur(10px)" : undefined,
      ...style,
    }}
  >
    <Img
      src={staticFile(src)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: cover ? "cover" : "contain",
        objectPosition: "50% 60%",
        borderRadius: cover ? 22 : 0,
      }}
    />
  </div>
);

export const Title: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  style,
}) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      textAlign: "center",
      fontFamily: fonts.title,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      lineHeight: 1.08,
      color: colors.orangeDark,
      ...style,
    }}
  >
    {children}
  </div>
);

// Sala escura + monitor vertical (como no vídeo de referência)
export const Monitor: React.FC<{
  children: React.ReactNode;
  screenBg?: string;
}> = ({ children, screenBg = "#fff" }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: "radial-gradient(70% 50% at 50% 40%,#2b1d16 0%,#0e0907 70%)" }}
    >
      <div
        style={{
          position: "absolute",
          left: -120,
          top: 600,
          width: 300,
          height: 700,
          borderRadius: "50%",
          background: "#1f2e18",
          filter: "blur(18px)",
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: interpolate(frame, [0, 200], [1, 1.035]),
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 440,
            top: 1710,
            width: 200,
            height: 210,
            background: "linear-gradient(#1e1a17,#0d0b0a)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 70,
            top: 70,
            width: 940,
            height: 1640,
            borderRadius: 26,
            background: "#05070a",
            padding: 18,
            boxShadow: "0 60px 120px rgba(0,0,0,.7)",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              borderRadius: 12,
              overflow: "hidden",
              background: screenBg,
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const orangeBg =
  "radial-gradient(90% 60% at 30% 20%,#ff9a5c 0%,#F26A2B 50%,#c8461b 100%)";

// Cursor de mão (ponta do dedo em x+0.35w, y+0.07w)
export const Hand: React.FC<{
  x: number;
  y: number;
  fromX?: number;
  fromY?: number;
  moveStart: number;
  tap: number;
  w?: number;
}> = ({ x, y, fromX, fromY, moveStart, tap, w = 70 }) => {
  const frame = useCurrentFrame();
  const fx = fromX ?? x + 160;
  const fy = fromY ?? y + 260;
  const ease = Easing.bezier(0.45, 0, 0.2, 1);
  return (
    <svg
      viewBox="0 0 120 140"
      style={{
        position: "absolute",
        width: w,
        left: interpolate(frame, [moveStart, tap - 4], [fx, x], { ...clamp, easing: ease }),
        top: interpolate(frame, [moveStart, tap - 4], [fy, y], { ...clamp, easing: ease }),
        opacity: interpolate(frame, [moveStart - 4, moveStart + 2], [0, 1], clamp),
        scale: interpolate(frame, [tap - 3, tap, tap + 4], [1, 0.82, 1], clamp),
        transformOrigin: "35% 8%",
        filter: "drop-shadow(0 8px 14px rgba(0,0,0,.35))",
        zIndex: 10,
      }}
    >
      <path
        d="M42 10c6 0 10 4 10 10v38l4-1V42c0-6 4-9 9-9s9 3 9 9v16l3-1v-8c0-6 4-9 9-9s9 3 9 9v12h1c1-5 4-7 9-7 5 0 8 4 8 9v28c0 22-15 37-36 37H67c-13 0-22-6-30-17L13 79c-3-5-2-10 2-13 5-3 10-2 13 2l4 5V20c0-6 4-10 10-10z"
        fill="#fff"
        stroke="#111"
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <path d="M60 96v18M74 96v18M88 96v18" stroke="#111" strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
};

// Onda de toque
export const Ripple: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [at, at + 14], [0, 1], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: x - 50,
        top: y - 50,
        width: 100,
        height: 100,
        borderRadius: "50%",
        border: "5px solid rgba(242,106,43,.8)",
        scale: s * 1.4,
        opacity: frame < at ? 0 : 1 - s,
        zIndex: 9,
      }}
    />
  );
};

export const Caption: React.FC<{ children: React.ReactNode; top: number; at: number }> = ({
  children,
  top,
  at,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        textAlign: "center",
        zIndex: 12,
        ...pop(frame, at),
      }}
    >
      <span
        style={{
          display: "inline-block",
          background: "rgba(184,67,26,.95)",
          color: "#fff",
          fontFamily: fonts.title,
          fontWeight: 700,
          fontSize: 52,
          padding: "20px 40px",
          borderRadius: 999,
          boxShadow: "0 16px 40px rgba(0,0,0,.3)",
        }}
      >
        {children}
      </span>
    </div>
  );
};

export const WhatsIcon: React.FC<{ size: number; bg?: boolean }> = ({ size, bg = true }) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    {bg ? <circle cx="32" cy="32" r="30" fill={colors.whatsapp} /> : null}
    <path
      d="M22 18c2-1 4 0 5 2l2 5c0 2-1 3-2 4 1 3 5 7 8 8 1-1 2-2 4-2l5 2c2 1 3 3 2 5-1 3-4 5-7 4-9-2-17-10-19-19-1-4 1-7 2-9z"
      fill="#fff"
    />
  </svg>
);

export const LogoBadge: React.FC<{ width: number; style?: React.CSSProperties }> = ({
  width,
  style,
}) => (
  <div
    style={{
      background: "#fff",
      borderRadius: 36,
      padding: "30px 40px",
      boxShadow: "0 20px 40px rgba(0,0,0,.25)",
      ...style,
    }}
  >
    <Img src={staticFile("img/logo_v.png")} style={{ width, display: "block" }} />
  </div>
);
