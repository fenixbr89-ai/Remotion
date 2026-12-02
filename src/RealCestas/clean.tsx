import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { colors, fonts } from "./theme";

// ---------- curvas ----------
const c01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const prog = (f: number, a: number, d: number) => c01((f - a) / d);
export const expoOut = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
export const quintOut = (x: number) => 1 - Math.pow(1 - x, 5);
export const quartIn = (x: number) => x * x * x * x;
/** Mola: passa um pouco do ponto e assenta. */
export const mola = (x: number, forca = 6) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.exp(-forca * x) * Math.cos(8.5 * x));

export const INK = "#2b1d16";
export const GREY = "#9a8f88";

// ---------- fundo ----------
export const Paper: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(90% 60% at 50% 55%,#ffffff 0%,#fffaf4 55%,#fbefe3 100%)", overflow: "hidden" }}>
      {/* brilho dourado suave caindo */}
      {new Array(36).fill(0).map((_, i) => {
        const x = random(`px${i}`) * 1080;
        const sp = 0.5 + random(`ps${i}`) * 1.2;
        const y = ((random(`py${i}`) * 2000 + frame * sp) % 2000) - 40;
        const r = 2 + random(`pr${i}`) * 4;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + Math.sin(frame / 30 + i) * 10,
              top: y,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              background: i % 3 === 0 ? "rgba(242,106,43,.35)" : "rgba(217,174,91,.45)",
            }}
          />
        );
      })}
      {children}
    </AbsoluteFill>
  );
};

// ---------- legenda de duas linhas (cinza pequena + laranja forte), subindo de uma máscara ----------
export const Caption: React.FC<{
  l1?: string;
  l2: string;
  at: number;
  out?: number;
  top?: number;
  size2?: number;
}> = ({ l1, l2, at, out, top = 300, size2 = 82 }) => {
  const frame = useCurrentFrame();
  const line = (i: number) => {
    const a = expoOut(prog(frame, at + i * 3, 21));
    const o = out === undefined ? 0 : quartIn(prog(frame, out + i * 2, 9));
    return { translate: `0px ${(1 - a) * 135 - o * 135}%` };
  };
  const parts = l2.split(/(\*[^*]+\*)/);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top, textAlign: "center" }}>
      {l1 ? (
        <div style={{ overflow: "hidden", height: 70 }}>
          <div style={{ ...line(0), fontFamily: fonts.ui, fontWeight: 600, fontSize: 48, lineHeight: "70px", color: GREY, letterSpacing: "-0.01em" }}>{l1}</div>
        </div>
      ) : null}
      <div style={{ overflow: "hidden", paddingBottom: 6 }}>
        <div
          style={{
            ...line(l1 ? 1 : 0),
            fontFamily: fonts.site,
            fontWeight: 800,
            fontSize: size2,
            lineHeight: 1.12,
            letterSpacing: "-0.035em",
            color: colors.orange,
          }}
        >
          {parts.map((p, k) => (p.startsWith("*") ? <span key={k} style={{ color: colors.red }}>{p.slice(1, -1)}</span> : <span key={k}>{p}</span>))}
        </div>
      </div>
    </div>
  );
};

// ---------- aros que se abrem atrás do objeto ----------
export const Rings: React.FC<{ at: number; x: number; y: number; size?: number; color?: string }> = ({
  at,
  x,
  y,
  size = 300,
  color = colors.orange,
}) => {
  const frame = useCurrentFrame();
  const a1 = quintOut(prog(frame, at, 33));
  const a2 = quintOut(prog(frame, at + 4, 36));
  const ring = (a: number, s: number, w: number, op: number, on: number) => (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        border: `${w}px solid ${color}`,
        scale: 0.5 + a * s,
        opacity: (1 - a) * op * on,
      }}
    />
  );
  return (
    <>
      {ring(a1, 1.25, 4, 0.9, prog(frame, at, 2))}
      {ring(a2, 1.9, 3, 0.6, prog(frame, at + 4, 2))}
    </>
  );
};

/** Entrada com mola (nasce menor e girado, assenta) e saída rápida. */
export const springIn = (frame: number, at: number, out?: number, rot = -14): React.CSSProperties => {
  const m = mola(prog(frame, at, 32));
  const e = expoOut(prog(frame, at, 24));
  const s = out === undefined ? 0 : quartIn(prog(frame, out, 9));
  const boia = Math.sin((frame - at) / 14) * 6 * prog(frame, at + 30, 18);
  return {
    translate: `0px ${(1 - e) * 70 + boia - s * 40}px`,
    scale: (0.45 + 0.55 * m) * (1 - s * 0.3),
    rotate: `${(1 - e) * rot}deg`,
    opacity: prog(frame, at, 4) * (1 - s),
  };
};

// ---------- ícone estilo app ----------
export const Tile: React.FC<{ children: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({ children, size = 280, style }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.235,
      background: "linear-gradient(155deg,#ff9a5c 0%,#F26A2B 50%,#c8461b 100%)",
      boxShadow: "0 44px 70px -18px rgba(140,50,10,.4),0 14px 26px -8px rgba(140,50,10,.25),inset 0 2px 0 rgba(255,255,255,.35),inset 0 -3px 0 rgba(0,0,0,.18)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      ...style,
    }}
  >
    <svg viewBox="0 0 100 100" style={{ width: "62%", height: "62%", overflow: "visible" }} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  </div>
);

// ---------- rótulo escuro embaixo ----------
export const Label: React.FC<{ text: string; at: number; out?: number; top: number }> = ({ text, at, out, top }) => {
  const frame = useCurrentFrame();
  const r = mola(prog(frame, at, 24), 7);
  const s = out === undefined ? 0 : quartIn(prog(frame, out, 9));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", translate: `0px ${(1 - r) * -34}px`, scale: 0.7 + 0.3 * r, opacity: prog(frame, at, 5) * (1 - s) }}>
      <span style={{ display: "inline-block", fontFamily: fonts.ui, fontWeight: 700, fontSize: 36, color: "#fff", background: INK, padding: "12px 28px 14px", borderRadius: 16 }}>
        {text}
      </span>
    </div>
  );
};

/** Posiciona um filho centrado em (x, y). */
export const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, display: "flex", alignItems: "center", justifyContent: "center", ...style }}>
    <div style={{ flex: "none", display: "flex", justifyContent: "center", alignItems: "center" }}>{children}</div>
  </div>
);

export const interp = interpolate;
