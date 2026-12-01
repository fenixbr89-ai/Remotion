import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame } from "remotion";
import { BIG_SIZE, BIG_TOP, PHRASE_TOP } from "./ui";
import { FPS, SANS, SERIF } from "./theme";

/**
 * Caption track in the motion50 style:
 *   - the grey phrase types in letter by letter (every letter keeps its final
 *     slot, so the line never slides sideways);
 *   - the big word(s) enter with zoom (1.7 → 1) and blur (20 → 0), the
 *     highlight in italic serif.
 *
 * The track lives above the camera, so a caption stays on screen through the
 * cut into the next scene. It only fades out (in place) when the next caption
 * starts typing, and that next phrase is written as the continuation of the
 * sentence — the previous line links into the next one.
 *
 * `big` may contain " | " to hold the following words until a later beat
 * (`beats`, frames relative to the caption start).
 */

export type Cap = {
  at: number; // global frame where the grey phrase starts typing
  phrase: string;
  big: string;
  beats: number[]; // when each " | "-separated group of the big line enters
};

export type CaptionColors = { big: string; italic: string; phrase: string };

const CPS = 1.4; // typed characters per frame

const sp = (f: number, d = 14) => spring({ frame: f, fps: FPS, config: { damping: 200, mass: 0.6 }, durationInFrames: d });

const TypedLine: React.FC<{ text: string; f: number; color: string }> = ({ text, f, color }) => {
  const shown = f * CPS;
  return (
    <div
      style={{
        fontFamily: SANS,
        fontWeight: 400,
        fontSize: 46,
        color,
        letterSpacing: "-0.01em",
        whiteSpace: "pre",
        textAlign: "center",
      }}
    >
      {text.split("").map((ch, i) => {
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

type Word = { t: string; i: boolean; g: number; k: number };

const parseBig = (s: string): Word[][] => {
  let g = 0;
  return s.split("\n").map((line) => {
    const out: Word[] = [];
    for (const tok of line.split(" ").filter(Boolean)) {
      if (tok === "|") {
        g++;
        continue;
      }
      const k = out.filter((w) => w.g === g).length;
      out.push(tok.startsWith("*") && tok.endsWith("*") ? { t: tok.slice(1, -1), i: true, g, k } : { t: tok, i: false, g, k });
    }
    return out;
  });
};

const BigLine: React.FC<{ text: string; f: number; beats: number[]; colors: CaptionColors }> = ({ text, f, beats, colors }) => {
  const size = BIG_SIZE;
  return (
    <div style={{ textAlign: "center" }}>
      {parseBig(text).map((line, li) => (
        <div key={li} style={{ whiteSpace: "nowrap", lineHeight: 1.02 }}>
          {line.map((w, wi) => {
            const p = sp(f - (beats[w.g] ?? beats[beats.length - 1]) - w.k * 5);
            const o = interpolate(p, [0, 0.45], [0, 1], { extrapolateRight: "clamp" });
            return (
              <span
                key={wi}
                style={{
                  display: "inline-block",
                  marginLeft: wi > 0 ? size * 0.25 : 0,
                  fontFamily: w.i ? SERIF : SANS,
                  fontStyle: w.i ? "italic" : "normal",
                  fontWeight: w.i ? 400 : 800,
                  fontSize: w.i ? size * 1.1 : size,
                  letterSpacing: w.i ? "-0.01em" : "-0.045em",
                  color: w.i ? colors.italic : colors.big,
                  opacity: o,
                  transform: `scale(${(1.7 - 0.7 * p).toFixed(4)})`,
                  filter: p < 0.995 ? `blur(${((1 - p) * 20).toFixed(2)}px)` : undefined,
                }}
              >
                {w.t}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export const CaptionTrack: React.FC<{
  caps: Cap[];
  colorsAt: (frame: number) => CaptionColors;
}> = ({ caps, colorsAt }) => {
  const frame = useCurrentFrame();
  const colors = colorsAt(frame);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {caps.map((c, idx) => {
        const next = caps[idx + 1];
        const f = frame - c.at;
        if (f < 0) return null;
        // previous caption fades out in place while the next one starts typing
        const fade = next ? interpolate(frame, [next.at - 2, next.at + 5], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
        if (fade <= 0) return null;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              inset: 0,
              opacity: fade,
              filter: fade < 1 ? `blur(${((1 - fade) * 8).toFixed(2)}px)` : undefined,
            }}
          >
            <div style={{ position: "absolute", top: PHRASE_TOP, left: 0, right: 0 }}>
              <TypedLine text={c.phrase} f={f} color={colors.phrase} />
            </div>
            <div style={{ position: "absolute", top: BIG_TOP, left: 0, right: 0 }}>
              <BigLine text={c.big} f={f} beats={c.beats} colors={colors} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
