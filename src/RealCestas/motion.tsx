import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { colors, fonts } from "./theme";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

/**
 * Texto cinético: cada palavra entra deslizando da direita, saindo do desfoque
 * (como no vídeo de referência). Palavras entre *asteriscos* ganham a cor de destaque.
 */
export const Words: React.FC<{
  text: string;
  at: number;
  stagger?: number;
  dur?: number;
  out?: number;
  style?: React.CSSProperties;
  accent?: string;
  from?: number;
}> = ({ text, at, stagger = 3, dur = 12, out, style, accent = colors.red, from = 70 }) => {
  const frame = useCurrentFrame();
  const lines = text.split("\n");
  let idx = 0;
  return (
    <div style={{ fontFamily: fonts.title, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, ...style }}>
      {lines.map((line, li) => (
        <div key={li}>
          {line.split(" ").map((raw, wi) => {
            const i = idx++;
            const hi = raw.startsWith("*");
            const word = raw.replace(/\*/g, "");
            const s = at + i * stagger;
            const outBlur = out === undefined ? 0 : interpolate(frame, [out, out + 8], [0, 16], clamp);
            const outOp = out === undefined ? 1 : interpolate(frame, [out, out + 8], [1, 0], clamp);
            return (
              <span
                key={wi}
                style={{
                  display: "inline-block",
                  marginRight: "0.25em",
                  color: hi ? accent : undefined,
                  opacity: interpolate(frame, [s, s + dur * 0.6], [0, 1], clamp) * outOp,
                  translate: `${interpolate(frame, [s, s + dur], [from, 0], { ...clamp, easing: easeOut }) + (out === undefined ? 0 : interpolate(frame, [out, out + 8], [0, -60], clamp))}px 0px`,
                  filter: `blur(${interpolate(frame, [s, s + dur], [12, 0], clamp) + outBlur}px)`,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Palavra com "eco": cópias empilhadas que se recolhem na palavra (efeito da referência). */
export const Echo: React.FC<{
  word: string;
  at: number;
  copies?: number;
  color: string;
  ghost: string;
  fontSize: number;
}> = ({ word, at, copies = 3, color, ghost, fontSize }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [at, at + 22], [1, 0], { ...clamp, easing: easeOut });
  const op = interpolate(frame, [at, at + 6, at + 26, at + 40], [0, 1, 1, 0.35], clamp);
  return (
    <span style={{ position: "relative", display: "inline-block", color }}>
      {new Array(copies * 2).fill(0).map((_, k) => {
        const n = k < copies ? -(k + 1) : k - copies + 1;
        return (
          <span
            key={k}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              color: ghost,
              opacity: op * (1 - Math.abs(n) / (copies + 1)),
              translate: `0px ${n * fontSize * 0.95 * (0.35 + 0.65 * t)}px`,
              filter: `blur(${Math.abs(n) * 0.8}px)`,
            }}
          >
            {word}
          </span>
        );
      })}
      <span style={{ position: "relative" }}>{word}</span>
    </span>
  );
};

/**
 * Câmera: aproxima/afasta em torno de um ponto (fx, fy) do quadro 1080x1920.
 * keys: [frame, fx, fy, escala]
 */
export const Camera: React.FC<{
  keys: [number, number, number, number][];
  children: React.ReactNode;
  w?: number;
  h?: number;
}> = ({ keys, children, w = 1080, h = 1920 }) => {
  const frame = useCurrentFrame();
  const at = (f: number) => {
    const fr = keys.map((k) => k[0]);
    const o = { ...clamp, easing: easeInOut };
    return {
      fx: interpolate(f, fr, keys.map((k) => k[1]), o),
      fy: interpolate(f, fr, keys.map((k) => k[2]), o),
      s: interpolate(f, fr, keys.map((k) => k[3]), o),
    };
  };
  const c = at(frame);
  const p = at(frame - 1);
  const speed = Math.hypot(c.fx - p.fx, c.fy - p.fy) + Math.abs(c.s - p.s) * 900;
  return (
    <div
      style={{
        position: "absolute",
        width: w,
        height: h,
        transformOrigin: "0 0",
        transform: `translate(${w / 2}px, ${h / 2}px) scale(${c.s}) translate(${-c.fx}px, ${-c.fy}px)`,
        filter: speed > 6 ? `blur(${Math.min(6, (speed - 6) / 6)}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
};

/** Entrada "zoom-through": a cena chega de um zoom com desfoque. */
export const ZoomIn: React.FC<{ children: React.ReactNode; dur?: number; from?: number }> = ({
  children,
  dur = 10,
  from = 1.35,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        scale: interpolate(frame, [0, dur], [from, 1], { ...clamp, easing: easeOut }),
        filter: `blur(${interpolate(frame, [0, dur], [18, 0], clamp)}px)`,
        opacity: interpolate(frame, [0, 3], [0, 1], clamp),
      }}
    >
      {children}
    </div>
  );
};

/** Saída "zoom-through": a cena avança para a câmera nos últimos quadros. */
export const ZoomOut: React.FC<{ children: React.ReactNode; end: number; dur?: number }> = ({
  children,
  end,
  dur = 8,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        scale: interpolate(frame, [end - dur, end], [1, 1.5], { ...clamp, easing: Easing.in(Easing.cubic) }),
        filter: `blur(${interpolate(frame, [end - dur, end], [0, 20], clamp)}px)`,
      }}
    >
      {children}
    </div>
  );
};

/** Cursor de mão que percorre uma trajetória e "toca" nos quadros indicados. */
export const HandPath: React.FC<{
  path: [number, number, number][]; // [frame, x, y] (posição da ponta do dedo)
  taps: number[];
  w?: number;
  hideAfter?: number;
}> = ({ path, taps, w = 70, hideAfter }) => {
  const frame = useCurrentFrame();
  const fr = path.map((p) => p[0]);
  const o = { ...clamp, easing: easeInOut };
  const pos = (f: number) => ({
    x: interpolate(f, fr, path.map((p) => p[1]), o),
    y: interpolate(f, fr, path.map((p) => p[2]), o),
  });
  const c = pos(frame);
  const p = pos(frame - 1);
  const v = Math.hypot(c.x - p.x, c.y - p.y);
  const press = taps.reduce(
    (acc, t) => Math.min(acc, interpolate(frame, [t - 3, t, t + 4], [1, 0.8, 1], clamp)),
    1,
  );
  const visible =
    interpolate(frame, [fr[0], fr[0] + 4], [0, 1], clamp) *
    (hideAfter === undefined ? 1 : interpolate(frame, [hideAfter, hideAfter + 4], [1, 0], clamp));
  return (
    <>
      {taps.map((t) => {
        const s = interpolate(frame, [t, t + 14], [0, 1], clamp);
        const tp = pos(t);
        return (
          <div
            key={t}
            style={{
              position: "absolute",
              left: tp.x - 50,
              top: tp.y - 50,
              width: 100,
              height: 100,
              borderRadius: "50%",
              border: "5px solid rgba(242,106,43,.85)",
              scale: s * 1.5,
              opacity: frame < t ? 0 : 1 - s,
              zIndex: 19,
            }}
          />
        );
      })}
      <svg
        viewBox="0 0 120 140"
        style={{
          position: "absolute",
          width: w,
          left: c.x - w * 0.35,
          top: c.y - w * 0.083,
          opacity: visible,
          scale: press,
          transformOrigin: "35% 8%",
          filter: `drop-shadow(0 8px 14px rgba(0,0,0,.35)) blur(${Math.min(3, v / 25)}px)`,
          zIndex: 20,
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
    </>
  );
};

/** Legenda cinética em "pílula" (texto palavra por palavra). */
export const Pill: React.FC<{ text: string; at: number; top: number; out?: number }> = ({ text, at, top, out }) => {
  const frame = useCurrentFrame();
  const bgOp =
    interpolate(frame, [at, at + 6], [0, 1], clamp) *
    (out === undefined ? 1 : interpolate(frame, [out, out + 8], [1, 0], clamp));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", zIndex: 25 }}>
      <div
        style={{
          display: "inline-block",
          background: `rgba(184,67,26,${0.95 * bgOp})`,
          borderRadius: 999,
          padding: "22px 34px 22px 46px",
          boxShadow: `0 16px 40px rgba(0,0,0,${0.3 * bgOp})`,
          scale: interpolate(frame, [at, at + 12], [0.85, 1], { ...clamp, easing: easeOut }),
        }}
      >
        <Words text={text} at={at + 2} out={out} accent="#ffd27a" style={{ color: "#fff", fontSize: 58 }} />
      </div>
    </div>
  );
};
