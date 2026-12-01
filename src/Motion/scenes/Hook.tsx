import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { DirBlur, useSceneFrame } from "../camera";
import { Background, PHONE, Phone, Pill, popStyle, usePop } from "../ui";
import { C, SANS } from "../theme";

/**
 * Hook (first 2.5s): moving from frame 0, carrying the offer — "eu vou fazer
 * um vídeo desse pra você de graça". A feed of static posts races up
 * the phone with vertical motion blur and brakes hard on the one post that
 * moves — the viewer's own thumb-stop, shown on screen. When it lands the
 * camera punches in.
 */

const STEP = 560;
const STOP_AT = 6; // index of the motion post
const BRAKE = 26; // frame where the feed stops

const scrollAt = (f: number) =>
  interpolate(f, [0, BRAKE], [0, STOP_AT * STEP], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.2, 0.75, 0.25, 1),
  });

const StaticPost: React.FC<{ top: number }> = ({ top }) => (
  <div style={{ position: "absolute", left: 30, right: 30, top, fontFamily: SANS }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#e2e4e2" }} />
      <div style={{ width: 150, height: 12, borderRadius: 6, background: "#e2e4e2" }} />
    </div>
    <div
      style={{
        marginTop: 20,
        height: 400,
        borderRadius: 18,
        background: "#dcdedc",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 46,
        fontWeight: 800,
        color: "#a9aca9",
      }}
    >
      PROMOÇÃO
    </div>
  </div>
);

const MotionPost: React.FC<{ top: number; f: number }> = ({ top, f }) => {
  // the content of this post plays (it is a video): ball sweeps, title slides
  const sweep = interpolate(f % 40, [0, 20, 40], [0, 1, 0], { easing: Easing.inOut(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top, fontFamily: SANS }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 40, height: 40, borderRadius: "50%", background: C.lime }} />
        <div style={{ width: 150, height: 12, borderRadius: 6, background: "#cfd2cf" }} />
      </div>
      <div
        style={{
          position: "relative",
          marginTop: 20,
          height: 400,
          borderRadius: 18,
          background: C.black,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 30 + sweep * 170,
            top: 150,
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: C.lime,
            boxShadow: "0 0 50px rgba(208,248,93,0.5)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 30,
            top: 34,
            color: C.white,
            fontSize: 46,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
          }}
        >
          EM
          <br />
          MOTION
        </div>
      </div>
    </div>
  );
};

export const S0Hook: React.FC = () => {
  const f = useSceneFrame();
  const y = scrollAt(f);
  const v = Math.abs(y - scrollAt(f - 1));
  const blurY = Math.min(v * 0.22, 34);
  // camera punch when the feed brakes (scale only, nothing tilts)
  const punch = interpolate(f, [BRAKE - 2, BRAKE + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const flash = interpolate(f, [BRAKE - 1, BRAKE + 2, BRAKE + 10], [0, 0.15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tag = usePop(46, 12); // "pra você" is said at 1.53s
  const free = usePop(70, 12); // "de graça" at 2.34s

  return (
    <AbsoluteFill>
      <Background t="dark" glowY={770} glowSize={1050} />
      <AbsoluteFill style={{ transform: `scale(${1 + 0.07 * punch})` }}>
        <Phone variant="light">
          <DirBlur id="hook-feed" x={0} y={blurY}>
            <div style={{ position: "absolute", inset: 0, transform: `translateY(${(-y).toFixed(2)}px)` }}>
              {Array.from({ length: STOP_AT + 2 }).map((_, i) =>
                i === STOP_AT ? <MotionPost key={i} top={120 + i * STEP} f={f} /> : <StaticPost key={i} top={120 + i * STEP} />,
              )}
            </div>
          </DirBlur>
        </Phone>
        <div style={{ position: "absolute", left: PHONE.x + PHONE.w - 120, top: PHONE.y + 160, ...popStyle(tag, 0.7) }}>
          <Pill bg={C.lime} color={C.black} size={30}>
            ✓ pra você
          </Pill>
        </div>
        {/* free price tag pinned to the phone's left edge */}
        <div style={{ position: "absolute", left: PHONE.x - 110, top: PHONE.y + 640, ...popStyle(free, 0.7) }}>
          <Pill bg={C.white} color={C.black} size={34}>
            R$ 0,00
          </Pill>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.lime, opacity: flash, mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
};
