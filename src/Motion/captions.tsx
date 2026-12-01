import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, spring, useCurrentFrame } from "remotion";
import { BIG_SIZE, BIG_TOP, PHRASE_TOP } from "./ui";
import { FPS, SANS, SERIF } from "./theme";

/**
 * Continuous caption track. It lives above the camera, so it never whips or
 * blurs with the scenes: the sentence carries across every cut.
 *
 *   chunk N enters big (zoom 1.7→1 + blur, word by word)
 *   when chunk N+1 enters, chunk N rises into the small grey line
 *   when chunk N+2 enters, chunk N leaves upwards and fades
 *
 * So the line above is always the end of the previous thought and the big
 * line below always continues it ("a frase anterior liga na próxima").
 */

export type Chunk = { at: number; text: string };
export type CaptionColors = { big: string; italic: string; phrase: string };

const SMALL = 46;

const parse = (s: string) =>
  s
    .split(" ")
    .filter(Boolean)
    .map((w) => (w.startsWith("*") && w.endsWith("*") ? { t: w.slice(1, -1), i: true } : { t: w, i: false }));

/** Big size shrinks for long chunks so every line fits 1080 with margins. */
const fitSize = (text: string) => {
  const est = parse(text).reduce((a, w) => a + w.t.length * (w.i ? 0.45 : 0.56) + 0.25, -0.25);
  return Math.min(BIG_SIZE, 960 / Math.max(est, 1));
};

const sp = (f: number, d = 14) => spring({ frame: f, fps: FPS, config: { damping: 200, mass: 0.6 }, durationInFrames: d });

const Line: React.FC<{
  words: { t: string; i: boolean }[];
  size: number;
  regular: boolean;
  colors: CaptionColors;
  grey: number; // 0 = big colours, 1 = grey phrase colour
  wordP?: (i: number) => number;
}> = ({ words, size, regular, colors, grey, wordP }) => (
  <div style={{ whiteSpace: "nowrap", lineHeight: 1.02, textAlign: "center" }}>
    {words.map((w, i) => {
      const p = wordP ? wordP(i) : 1;
      const base = w.i ? colors.italic : colors.big;
      return (
        <span
          key={i}
          style={{
            display: "inline-block",
            marginLeft: i > 0 ? size * 0.25 : 0,
            fontFamily: w.i ? SERIF : SANS,
            fontStyle: w.i ? "italic" : "normal",
            fontWeight: w.i ? 400 : regular ? 400 : 800,
            fontSize: w.i ? size * 1.2 : size,
            letterSpacing: w.i ? "-0.01em" : regular ? "-0.01em" : "-0.045em",
            color: interpolateColors(grey, [0, 1], [base, colors.phrase]),
            opacity: interpolate(p, [0, 0.45], [0, 1], { extrapolateRight: "clamp" }),
            transform: p < 1 ? `scale(${(1.7 - 0.7 * p).toFixed(4)})` : undefined,
            filter: p < 0.995 ? `blur(${((1 - p) * 20).toFixed(2)}px)` : undefined,
          }}
        >
          {w.t}
        </span>
      );
    })}
  </div>
);

export const CaptionTrack: React.FC<{
  chunks: Chunk[];
  colorsAt: (frame: number) => CaptionColors;
}> = ({ chunks, colorsAt }) => {
  const f = useCurrentFrame();
  const colors = colorsAt(f);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {chunks.map((c, idx) => {
        const next = chunks[idx + 1];
        const after = chunks[idx + 2];
        if (f < c.at - 1) return null;
        if (after && f > after.at + 16) return null;
        const words = parse(c.text);
        const size = fitSize(c.text);
        const up = next ? sp(f - next.at) : 0;
        const out = after ? sp(f - after.at, 12) : 0;
        const scale = 1 - up * (1 - SMALL / size);
        const top = BIG_TOP - up * (BIG_TOP - PHRASE_TOP) - out * 70;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top,
              transform: `scale(${scale.toFixed(4)})`,
              transformOrigin: "50% 0",
              opacity: 1 - out,
              filter: out > 0.01 ? `blur(${(out * 8).toFixed(2)}px)` : undefined,
            }}
          >
            {/* bold layer (big line) cross-fades into a regular layer (grey line) */}
            <div style={{ opacity: 1 - up }}>
              <Line
                words={words}
                size={size}
                regular={false}
                colors={colors}
                grey={up}
                wordP={(i) => sp(f - c.at - i * 4)}
              />
            </div>
            {up > 0.001 ? (
              <div style={{ position: "absolute", left: 0, right: 0, top: 0, opacity: up }}>
                <Line words={words} size={size} regular colors={colors} grey={1} />
              </div>
            ) : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
