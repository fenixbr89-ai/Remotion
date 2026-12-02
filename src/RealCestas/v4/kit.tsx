import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { fonts } from "../theme";

// Estilo baseado nas referências do cliente (WJ Empilhadeira): cenas escuras com brilho laranja
// alternando com cenas claras, texto que aparece do desfoque, ícones laranja brilhantes e cartões de vidro.

export const OR = "#F26A2B";
export const OR2 = "#ff8a45";
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const eOut = Easing.bezier(0.16, 1, 0.3, 1);
export const eInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const lin = (f: number, a: number, b: number, from: number, to: number, ease = eOut) =>
  interpolate(f, [a, b], [from, to], { ...clamp, easing: ease });

/** Entrada do desfoque (sem "pulo") e saída também desfocando. */
export const blurIn = (f: number, at: number, out?: number, dur = 14, rise = 30): React.CSSProperties => {
  const o = out === undefined ? 0 : lin(f, out, out + 9, 0, 1, Easing.in(Easing.quad));
  const b = lin(f, at, at + dur, 24, 0) + o * 24;
  return {
    opacity: lin(f, at, at + dur * 0.7, 0, 1) * (1 - o),
    filter: b > 0.2 ? `blur(${b}px)` : undefined,
    translate: `0px ${lin(f, at, at + dur, rise, 0) - o * 20}px`,
    scale: lin(f, at, at + dur, 0.96, 1) * (1 + o * 0.04),
  };
};

/** Texto em que as letras aparecem do desfoque, da esquerda para a direita. *palavra* = laranja. */
export const Reveal: React.FC<{
  text: string;
  at: number;
  out?: number;
  size: number;
  weight?: number;
  color: string;
  accent?: string;
  speed?: number;
  tracking?: string;
}> = ({ text, at, out, size, weight = 800, color, accent = OR, speed = 0.9, tracking = "-0.045em" }) => {
  const f = useCurrentFrame();
  const o = out === undefined ? 0 : lin(f, out, out + 9, 0, 1, Easing.in(Easing.quad));
  let n = 0;
  return (
    <div
      style={{
        fontFamily: fonts.inter,
        fontWeight: weight,
        fontSize: size,
        letterSpacing: tracking,
        lineHeight: 1.06,
        color,
        opacity: 1 - o,
        filter: o > 0 ? `blur(${o * 22}px)` : undefined,
      }}
    >
      {text.split("\n").map((line, li) => (
        <div key={li}>
          {line.split(/(\*[^*]+\*)/).map((part, k) => {
            const hi = part.startsWith("*");
            const t = hi ? part.slice(1, -1) : part;
            return (
              <span key={k} style={{ color: hi ? accent : undefined }}>
                {t.split("").map((ch, ci) => {
                  const s = at + n++ * speed;
                  return (
                    <span
                      key={ci}
                      style={{
                        opacity: lin(f, s, s + 7, 0, 1),
                        filter: `blur(${lin(f, s, s + 9, 16, 0)}px)`,
                        display: "inline-block",
                        whiteSpace: "pre",
                      }}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Bloco de título: linha pequena + linha grande (+ linha pequena opcional embaixo). */
export const Title: React.FC<{
  small?: string;
  big: string;
  foot?: string;
  at: number;
  out?: number;
  top: number;
  dark: boolean;
  bigSize?: number;
}> = ({ small, big, foot, at, out, top, dark, bigSize = 104 }) => (
  <div style={{ position: "absolute", left: 40, right: 40, top, textAlign: "center" }}>
    {small ? (
      <div style={{ marginBottom: 4 }}>
        <Reveal text={small} at={at} out={out} size={40} weight={500} tracking="-0.02em" color={dark ? "#d9cfc8" : "#4a4440"} speed={0.6} />
      </div>
    ) : null}
    <Reveal text={big} at={at + (small ? 6 : 0)} out={out} size={bigSize} color={dark ? "#ffffff" : "#1b1715"} />
    {foot ? (
      <div style={{ marginTop: 10 }}>
        <Reveal text={foot} at={at + 18} out={out} size={34} weight={500} tracking="-0.01em" color={dark ? "#cfc5be" : "#5a524c"} speed={0.6} />
      </div>
    ) : null}
  </div>
);

/** Ícone laranja brilhante em estilo de app. */
export const Glossy: React.FC<{ size: number; children?: React.ReactNode; style?: React.CSSProperties; dark?: boolean }> = ({
  size,
  children,
  style,
  dark,
}) => (
  <div
    style={{
      position: "relative",
      width: size,
      height: size,
      borderRadius: size * 0.27,
      background: dark
        ? "linear-gradient(160deg,#3a3633 0%,#1c1917 55%,#0f0d0c 100%)"
        : "linear-gradient(160deg,#ffa25a 0%,#f26a2b 48%,#d24f17 100%)",
      boxShadow: dark
        ? `0 ${size * 0.12}px ${size * 0.25}px rgba(0,0,0,.55), inset 0 2px 0 rgba(255,255,255,.25)`
        : `0 ${size * 0.12}px ${size * 0.3}px rgba(242,106,43,.42), inset 0 ${size * 0.015}px 0 rgba(255,255,255,.55), inset 0 -${size * 0.04}px ${size * 0.08}px rgba(140,40,0,.35)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        left: "6%",
        right: "6%",
        top: "4%",
        height: "48%",
        borderRadius: `${size * 0.24}px ${size * 0.24}px ${size * 0.5}px ${size * 0.5}px / ${size * 0.24}px ${size * 0.24}px ${size * 0.18}px ${size * 0.18}px`,
        background: "linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,0))",
      }}
    />
    {children ? (
      <svg
        viewBox="0 0 100 100"
        style={{ position: "relative", width: "52%", height: "52%", overflow: "visible", filter: "drop-shadow(0 2px 3px rgba(120,30,0,.35))" }}
        fill="none"
        stroke="#fff"
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    ) : null}
  </div>
);

// Ícones genéricos (desenhos próprios)
export const I = {
  gift: (
    <>
      <rect x="14" y="42" width="72" height="44" rx="7" />
      <rect x="9" y="28" width="82" height="16" rx="6" />
      <path d="M50 28v58" />
      <path d="M50 28c-7-15-26-17-26-6 0 6 13 6 26 6zM50 28c7-15 26-17 26-6 0 6-13 6-26 6z" />
    </>
  ),
  star: <path d="M50 10l11 25 27 3-20 18 6 27-24-14-24 14 6-27-20-18 27-3z" />,
  bell: (
    <>
      <path d="M26 70V46a24 24 0 0 1 48 0v24l7 8H19z" />
      <path d="M42 86a8 8 0 0 0 16 0" />
    </>
  ),
  heart: <path d="M50 84C24 66 12 52 12 36a18 18 0 0 1 38-8 18 18 0 0 1 38 8c0 16-12 30-38 48z" />,
  house: (
    <>
      <path d="M12 48 50 16l38 32" />
      <path d="M22 42v44h56V42" />
      <path d="M50 76c-9-6-14-10-14-16a7 7 0 0 1 14-3 7 7 0 0 1 14 3c0 6-5 10-14 16z" fill="#fff" stroke="none" />
    </>
  ),
  team: (
    <>
      <circle cx="36" cy="34" r="12" />
      <circle cx="68" cy="38" r="9" />
      <path d="M14 82c0-14 10-24 22-24s22 10 22 24" />
      <path d="M58 64c3-4 6-6 10-6 10 0 18 8 18 20" />
    </>
  ),
  shake: (
    <>
      <path d="M8 46l16-14 14 6 12-6 12 4 14-6 16 16" />
      <path d="M24 32 50 58c4 4 10 0 7-5l-9-11" />
      <path d="M42 66c3 4 9 1 7-4M34 70c3 4 9 1 7-4M62 50l12 12c4 4-1 10-5 6" />
    </>
  ),
  clock: (
    <>
      <circle cx="50" cy="54" r="34" />
      <path d="M50 54V34M50 54l14 10" />
      <path d="M42 12h16" />
    </>
  ),
  check: <path d="M22 52 42 72 80 30" strokeWidth={10} />,
  cart: (
    <>
      <path d="M10 18h14l10 46h44l8-32H30" />
      <circle cx="40" cy="80" r="6" />
      <circle cx="72" cy="80" r="6" />
    </>
  ),
  chat: <path d="M16 22h68v46H44l-18 14V68H16z" />,
  doc: (
    <>
      <path d="M24 10h36l18 18v62H24z" />
      <path d="M36 46h28M36 60h28M36 74h18" />
    </>
  ),
};

/** Fundo global: escuro com brilho laranja <-> claro, com ícones desfocados flutuando nos cantos. */
export const Stage: React.FC<{ dark: number }> = ({ dark }) => {
  const f = useCurrentFrame();
  const icons = [
    { x: -70, y: 120, s: 250, b: 10, g: I.gift, r: -14 },
    { x: 900, y: 700, s: 110, b: 3, g: I.star, r: 12 },
    { x: 80, y: 1480, s: 110, b: 2, g: I.bell, r: -8 },
    { x: 830, y: 1600, s: 280, b: 12, g: I.heart, r: 10 },
  ];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(80% 55% at 50% 50%,#ffffff 0%,#f4f1ee 60%,#e9e4df 100%)" }} />
      <AbsoluteFill
        style={{
          opacity: dark,
          background: "radial-gradient(70% 45% at 50% 38%,#4a1f08 0%,#241008 45%,#0d0705 100%)",
        }}
      />
      {/* brilho laranja que respira */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 380 + Math.sin(f / 50) * 40,
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(242,106,43,.35) 0%,rgba(242,106,43,0) 65%)",
          opacity: dark,
        }}
      />
      {icons.map((ic, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: ic.x + Math.sin(f / 40 + i) * 14,
            top: ic.y + Math.cos(f / 46 + i * 2) * 18,
            rotate: `${ic.r + Math.sin(f / 60 + i) * 4}deg`,
            filter: `blur(${ic.b}px)`,
            opacity: 0.25 + dark * 0.75,
          }}
        >
          <Glossy size={ic.s}>{ic.g}</Glossy>
        </div>
      ))}
      {/* granulado sutil */}
      <AbsoluteFill style={{ opacity: 0.05, backgroundImage: `radial-gradient(rgba(0,0,0,.6) 1px, transparent 1px)`, backgroundSize: "3px 3px", backgroundPosition: `${random(`g${f % 4}`) * 3}px 0px` }} />
    </AbsoluteFill>
  );
};

/** Cartão de vidro (escuro) ou cartão branco (claro). */
export const Card: React.FC<{ dark: boolean; children: React.ReactNode; style?: React.CSSProperties; w?: number }> = ({
  dark,
  children,
  style,
  w = 760,
}) => (
  <div
    style={{
      width: w,
      borderRadius: 30,
      padding: "26px 30px",
      background: dark ? "linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.04))" : "#ffffff",
      border: dark ? "1.5px solid rgba(255,255,255,.14)" : "1.5px solid #ece7e2",
      boxShadow: dark ? "0 30px 60px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.12)" : "0 24px 50px rgba(60,30,10,.10)",
      fontFamily: fonts.inter,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Linha de item: ícone laranja + título + subtítulo. */
export const Item: React.FC<{ dark: boolean; icon: React.ReactNode; title: string; sub: string; check?: number }> = ({
  dark,
  icon,
  title,
  sub,
  check,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
    <Glossy size={84}>{icon}</Glossy>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.03em", color: dark ? "#fff" : "#1b1715" }}>{title}</div>
      <div style={{ fontSize: 27, fontWeight: 500, color: dark ? "#b9aea6" : "#8a817a", marginTop: 2 }}>{sub}</div>
    </div>
    {check !== undefined ? (
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: "50%",
          background: OR,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          scale: check,
          opacity: Math.min(1, check * 2),
        }}
      >
        <svg viewBox="0 0 100 100" width={34} height={34} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 52 42 72 80 30" />
        </svg>
      </div>
    ) : null}
  </div>
);

/** Cursor de seta pequeno (como nas referências). */
export const Pointer: React.FC<{ x: number; y: number; press: number; opacity: number }> = ({ x, y, press, opacity }) => (
  <svg
    viewBox="0 0 24 24"
    style={{ position: "absolute", left: x - 6, top: y - 3, width: 54, height: 54, opacity, scale: press, transformOrigin: "10% 10%", zIndex: 80, filter: "drop-shadow(0 4px 6px rgba(0,0,0,.35))" }}
  >
    <path d="M4 2l16 9.5-7 1.6 4.2 7.4-3 1.7-4.2-7.5L4.5 19z" fill="#111" stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
  </svg>
);
