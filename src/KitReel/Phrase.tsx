import React from "react";
import { Easing, interpolate } from "remotion";
import { clamp, flyOut, motionStyle } from "./anim";
import { BLUE, FONT, INK, W } from "./theme";

export type Word = { t: string; hl?: boolean; suffix?: React.ReactNode };
export type Line = { words: Word[]; size: number; weight?: number };

// Frase que entra no lugar: palavra por palavra, saindo de um desfoque leve e rápido.
// Destaque só pela cor. Nada de digitação, marca-texto ou sublinhado.
export const WordIn: React.FC<{
  frame: number;
  at: number;
  word: Word;
  color?: string;
  hlColor?: string;
}> = ({ frame, at, word, color = INK, hlColor = BLUE }) => {
  const local = frame - at;
  const opacity = interpolate(local, [0, 6], [0, 1], clamp);
  const blur = interpolate(local, [0, 9], [12, 0], {
    ...clamp,
    easing: Easing.out(Easing.quad),
  });
  const scale = interpolate(local, [0, 10], [1.07, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <span
      style={{
        display: "inline-block",
        opacity,
        filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined,
        transform: `scale(${scale})`,
        color: word.hl ? hlColor : color,
        whiteSpace: "nowrap",
      }}
    >
      {word.t}
      {word.suffix}
    </span>
  );
};

export const Phrase: React.FC<{
  frame: number;
  lines: Line[];
  start: number;
  gap: number;
  top: number;
  lineGap?: number;
  exit?: { start: number; dur: number; dy: number };
  color?: string;
}> = ({ frame, lines, start, gap, top, lineGap = 0, exit, color }) => {
  let idx = 0;
  const m = exit ? flyOut(frame, exit.start, exit.dur, { dy: exit.dy }) : null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top,
        width: W,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: lineGap,
        fontFamily: FONT,
        ...(m ? motionStyle(m) : {}),
      }}
    >
      {lines.map((line, li) => (
        <div
          key={li}
          style={{
            display: "flex",
            gap: line.size * 0.26,
            fontSize: line.size,
            fontWeight: line.weight ?? 800,
            letterSpacing: -line.size * 0.025,
            lineHeight: 1.12,
          }}
        >
          {line.words.map((w) => {
            const at = start + idx * gap;
            idx++;
            return <WordIn key={idx} frame={frame} at={at} word={w} color={color} />;
          })}
        </div>
      ))}
    </div>
  );
};
