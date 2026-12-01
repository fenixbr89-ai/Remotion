import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame } from "remotion";
import { BIG_SIZE, BIG_TOP, PHRASE_TOP } from "./ui";
import { FPS, SANS, SERIF } from "./theme";

/**
 * Caption track in the motion50 style:
 *   - the grey phrase types in letter by letter (every letter keeps its final
 *     slot, so the line never slides sideways);
 *   - the big word(s) rise from below with vertical motion blur and the
 *     complement slides in from the right (Wayfluency), highlight in italic serif.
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
  cps?: number; // typing speed, matched to how fast the narrator says the phrase
};

export type CaptionColors = { big: string; italic: string; phrase: string };

const CPS = 1.1; // typed characters per frame (Wayfluency types a bit slower)

const sp = (f: number, d = 14) => spring({ frame: f, fps: FPS, config: { damping: 200, mass: 0.6 }, durationInFrames: d });

const TypedLine: React.FC<{ text: string; f: number; color: string; cps?: number }> = ({ text, f, color, cps = CPS }) => {
  const shown = f * cps;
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

/**
 * Big line entrance measured on the Wayfluency reference:
 *  - first group: each word rises ~70px from below in ~7 frames with a
 *    vertical motion blur (stretched) that clears as it lands;
 *  - later groups (after " | "): the word slides in from the right with a
 *    horizontal motion blur, like "inglês?".
 * Blur is directional (SVG feGaussianBlur), never a CSS zoom.
 */
const WordBlur: React.FC<{ id: string; x: number; y: number }> = ({ id, x, y }) => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <filter id={id} x="-60%" y="-120%" width="220%" height="340%" colorInterpolationFilters="sRGB">
      <feGaussianBlur stdDeviation={`${x.toFixed(2)} ${y.toFixed(2)}`} />
    </filter>
  </svg>
);

const BigLine: React.FC<{ id: string; text: string; f: number; beats: number[]; colors: CaptionColors }> = ({
  id,
  text,
  f,
  beats,
  colors,
}) => {
  return (
    <div style={{ textAlign: "center" }}>
      {parseBig(text).map((line, li) => {
        // long lines shrink so they always fit inside the 1080 frame
        const est = line.reduce(
          (a, w) =>
            a + w.t.split("").reduce((b, ch) => b + (ch !== ch.toLowerCase() ? 0.72 : w.i ? 0.47 : 0.58), 0) * (w.i ? 1.1 : 1),
          0.25 * (line.length - 1),
        );
        const size = Math.min(BIG_SIZE, 940 / Math.max(est, 1));
        return (
        <div key={li} style={{ whiteSpace: "nowrap", lineHeight: 1.02 }}>
          {line.map((w, wi) => {
            const t0 = (beats[w.g] ?? beats[beats.length - 1]) + w.k * 3;
            const p = sp(f - t0, 9);
            const side = w.g > 0; // complement words slide in from the right
            const o = interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });
            const dx = side ? (1 - p) * 180 : 0;
            const dy = side ? 0 : (1 - p) * 70;
            const bx = side ? (1 - p) * 26 : 0;
            const by = side ? 0 : (1 - p) * 26;
            const fid = `cap-${id}-${li}-${wi}`;
            const blurring = bx + by > 0.3;
            return (
              <span
                key={wi}
                style={{
                  display: "inline-block",
                  position: "relative",
                  marginLeft: wi > 0 ? size * 0.25 : 0,
                  fontFamily: w.i ? SERIF : SANS,
                  fontStyle: w.i ? "italic" : "normal",
                  fontWeight: w.i ? 400 : 800,
                  fontSize: w.i ? size * 1.1 : size,
                  letterSpacing: w.i ? "-0.01em" : "-0.045em",
                  color: w.i ? colors.italic : colors.big,
                  opacity: o,
                  transform: `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`,
                  filter: blurring ? `url(#${fid})` : undefined,
                }}
              >
                {blurring ? <WordBlur id={fid} x={bx} y={by} /> : null}
                {w.t}
              </span>
            );
          })}
        </div>
        );
      })}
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
              transform: fade < 1 ? `translateY(${(-(1 - fade) * 60).toFixed(2)}px)` : undefined,
              filter: fade < 1 ? `url(#cap-out-${idx})` : undefined,
            }}
          >
            {fade < 1 ? <WordBlur id={`cap-out-${idx}`} x={0} y={(1 - fade) * 18} /> : null}
            <div style={{ position: "absolute", top: PHRASE_TOP, left: 0, right: 0 }}>
              <TypedLine text={c.phrase} f={f} color={colors.phrase} cps={c.cps} />
            </div>
            <div style={{ position: "absolute", top: BIG_TOP, left: 0, right: 0 }}>
              <BigLine id={String(idx)} text={c.big} f={f} beats={c.beats} colors={colors} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
