import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PlayIcon, YellowBg, DepthLayer } from "../theme";

/** 21 — "kayke.hs · MOTION DESIGN" end card */
export const C21Logo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily: "Poppins" }}>
      <YellowBg />
      <Interactive.Div
        name="Câmera"
        style={{
          position: "absolute",
          inset: 0,
          transform: `perspective(1800px) rotateX(${interpolate(frame, [0, 16, durationInFrames], [24, 8, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg) rotateY(${interpolate(frame, [0, 16, durationInFrames], [-34, -12, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
          scale: interpolate(frame, [0, 14, durationInFrames], [1.22, 1, 1.19], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          opacity: interpolate(frame, [durationInFrames - 20, durationInFrames - 2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <Interactive.Div
          name="Ícone logo"
          style={{
            position: "absolute",
            left: 465,
            top: 755,
            width: 150,
            height: 150,
            borderRadius: 34,
            backgroundColor: "#111111",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: interpolate(frame, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 10 }), output: "perceptual-scale" }),
            transform: `perspective(900px) rotateY(${interpolate(frame, [0, 18], [360, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) })}deg)`,
          }}
        >
          <PlayIcon size={80} />
        </Interactive.Div>
        <Interactive.Div
          name="kayke.hs"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 960,
            textAlign: "center",
            fontSize: 112,
            fontWeight: 700,
            color: "#111111",
            clipPath: `inset(0 ${interpolate(frame, [10, 24], [100, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) })}% 0 0)`,
            translate: interpolate(frame, [10, 24], ["-40px 0px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          }}
        >
          kayke.hs
        </Interactive.Div>
        <Interactive.Div
          name="MOTION DESIGN"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1100,
            textAlign: "center",
            fontSize: 30,
            fontWeight: 700,
            color: "#111111",
            letterSpacing: interpolate(frame, [18, 36], [30, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
            opacity: interpolate(frame, [18, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          MOTION DESIGN
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={20} />
    </AbsoluteFill>
  );
};
