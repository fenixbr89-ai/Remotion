import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { DirBlur, useSceneFrame } from "../camera";
import { Background, Typed, typingEnd } from "../ui";
import { C, SANS, tone } from "../theme";

/**
 * Scene "movimento" — rebuilt from the first 25 frames of the Cervello
 * reference (measured frame by frame):
 *  - one giant regular-weight word (~400px) crossing the frame right→left;
 *  - it enters from the right edge fast (~216 px/frame) and decelerates in
 *    ~10 frames to a steady crawl of ~65 px/frame;
 *  - horizontal motion blur proportional to speed;
 *  - the whole crossing lasts ~24 frames, like "conheça o" (frames 3→24);
 *  - it fades out over the last 4 frames while still on screen (right edge
 *    around 0.5W), exactly like "…ça o" in the reference;
 *  - two outlined echo copies (~1.45x, ~22% opacity) at 19% and 83% of the
 *    height, trailing the main word by one frame and shifted left.
 */

const WORD = "movimento";
const SIZE = 400;
const T0 = 14; // ticker start (scene frame)

// left edge of the word, frames relative to T0
const KF_T = [0, 2, 4, 6, 8, 10, 24];
const KF_X = [1080, 760, 470, 230, 60, -80, -1445];

const leftAt = (t: number) =>
  interpolate(t, KF_T, KF_X, { extrapolateLeft: "clamp", extrapolateRight: "extend" });

export const S6Movimento: React.FC = () => {
  const f = useSceneFrame();
  const t = f - T0;
  const th = tone("lime");

  const x = leftAt(t);
  const v = Math.abs(x - leftAt(t - 1));
  const blur = t > 0 ? Math.max(0, v - 40) * 0.15 : 0;
  const opacity = interpolate(t, [20, 24], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const visible = t >= 0 && t <= 24;

  const echoX = leftAt(t - 1) - 260;

  const word = (style: React.CSSProperties) => (
    <div
      style={{
        position: "absolute",
        whiteSpace: "nowrap",
        fontFamily: SANS,
        fontWeight: 500,
        lineHeight: 1,
        letterSpacing: "-0.025em",
        ...style,
      }}
    >
      {WORD}
    </div>
  );

  const phraseEnd = typingEnd("o que vende hoje é", 0);

  return (
    <AbsoluteFill>
      <Background t="lime" glowY={960} glowSize={1300} />
      <Typed
        text="o que vende hoje é"
        start={0}
        color={th.phrase}
        style={{
          position: "absolute",
          top: 690,
          left: 0,
          right: 0,
          opacity: interpolate(f, [phraseEnd + 22, phraseEnd + 28], [1, 0.0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      {visible ? (
        <DirBlur id="ticker" x={blur} y={0} style={{ opacity }}>
          {/* echo top */}
          {word({
            left: echoX,
            top: 0.19 * 1920 - (SIZE * 1.45) / 2,
            fontSize: SIZE * 1.45,
            color: "transparent",
            WebkitTextStroke: "3px rgba(11,11,11,0.22)",
            filter: "blur(1.5px)",
          })}
          {/* main word */}
          {word({ left: x, top: 960 - SIZE / 2, fontSize: SIZE, color: C.black })}
          {/* echo bottom */}
          {word({
            left: echoX,
            top: 0.83 * 1920 - (SIZE * 1.45) / 2,
            fontSize: SIZE * 1.45,
            color: "transparent",
            WebkitTextStroke: "3px rgba(11,11,11,0.22)",
            filter: "blur(1.5px)",
          })}
        </DirBlur>
      ) : null}
    </AbsoluteFill>
  );
};
