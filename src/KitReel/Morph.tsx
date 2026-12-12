import React from "react";
import { Easing, interpolate } from "remotion";
import { clamp, sp, SNAPPY } from "./anim";

const blurCss = (b: number) => (b > 0.05 ? `blur(${b.toFixed(2)}px)` : undefined);

export type MorphItem = { t: string; at: number; suffix?: React.ReactNode };

// Text Morph: a palavra-chave troca no mesmo lugar, uma sai desfocando enquanto a outra assenta nítida.
export const TextMorph: React.FC<{
  frame: number;
  items: MorphItem[];
  color: string;
  style?: React.CSSProperties;
}> = ({ frame, items, color, style }) => (
  <div style={{ position: "absolute", left: 0, width: "100%", ...style }}>
    {items.map((it, i) => {
      const next = items[i + 1]?.at ?? 1e7;
      if (frame < it.at || frame > next + 12) return null;
      const inL = frame - it.at;
      const outL = frame - next;
      const opacity =
        interpolate(inL, [0, 8], [0, 1], clamp) * interpolate(outL, [0, 8], [1, 0], clamp);
      const blur =
        interpolate(inL, [0, 10], [16, 0], { ...clamp, easing: Easing.out(Easing.quad) }) +
        interpolate(outL, [0, 9], [0, 16], { ...clamp, easing: Easing.in(Easing.quad) });
      const scale =
        interpolate(inL, [0, 10], [1.08, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) *
        interpolate(outL, [0, 9], [1, 0.94], { ...clamp, easing: Easing.in(Easing.cubic) });
      return (
        <div
          key={it.t + it.at}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            textAlign: "center",
            whiteSpace: "nowrap",
            color,
            opacity,
            filter: blurCss(blur),
            transform: `scale(${scale})`,
          }}
        >
          {it.t}
          {it.suffix}
        </div>
      );
    })}
  </div>
);

// Word Rotate: rotação vertical curta. A primeira palavra entra no lugar saindo do desfoque;
// as seguintes sobem de baixo enquanto a anterior sai para cima acelerando.
export const WordRotate: React.FC<{
  frame: number;
  items: MorphItem[];
  color: string;
  size: number;
  style?: React.CSSProperties;
}> = ({ frame, items, color, size, style }) => {
  const travel = size * 0.62;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        width: "100%",
        height: size * 1.3,
        clipPath: "inset(0 -400px)",
        ...style,
      }}
    >
      {items.map((it, i) => {
        const next = items[i + 1]?.at ?? 1e7;
        if (frame < it.at || frame > next + 6) return null;
        const inL = frame - it.at;
        let y = 0;
        let blur = 0;
        let opacity = 1;
        let scale = 1;
        if (i === 0) {
          opacity = interpolate(inL, [0, 7], [0, 1], clamp);
          blur = interpolate(inL, [0, 10], [14, 0], { ...clamp, easing: Easing.out(Easing.quad) });
          scale = interpolate(inL, [0, 10], [1.07, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        } else {
          const p = sp(frame, it.at, SNAPPY);
          const pp = sp(frame - 1, it.at, SNAPPY);
          y = (1 - p) * travel;
          blur = Math.min(14, Math.abs(p - pp) * travel * 0.45);
          opacity = interpolate(inL, [0, 6], [0, 1], clamp);
        }
        const e = (f: number) =>
          interpolate(f, [next - 5, next + 5], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
        const q = e(frame);
        y -= q * travel;
        blur += Math.min(14, Math.abs(q - e(frame - 1)) * travel * 0.45);
        opacity *= 1 - interpolate(q, [0.3, 1], [0, 1], clamp);
        return (
          <div
            key={it.t + it.at}
            style={{
              position: "absolute",
              left: 0,
              top: size * 0.12,
              width: "100%",
              textAlign: "center",
              whiteSpace: "nowrap",
              color,
              opacity,
              filter: blurCss(blur),
              transform: `translateY(${y}px) scale(${scale})`,
            }}
          >
            {it.t}
          </div>
        );
      })}
    </div>
  );
};
