import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DepthLayer, PlayIcon, YellowBg } from "../theme";

/** 21 — "kayke.hs · MOTION DESIGN" end card (Instagram CTA, as in the storyboard). */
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
          scale: interpolate(frame, [0, 16, durationInFrames], [1.1, 1, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.bezier(0.65, 0, 0.35, 1)], output: "perceptual-scale" }),
          opacity: interpolate(frame, [durationInFrames - 20, durationInFrames - 2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <Interactive.Div
          name="Ícone"
          style={{
            position: "absolute",
            left: 465,
            top: 755,
            width: 150,
            height: 150,
            borderRadius: 38,
            background: "linear-gradient(160deg, #E6FF8A, #D4F55A 55%, #A9CC2E)",
            boxShadow: "0 24px 50px rgba(212,245,90,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: interpolate(frame, [0, 18], [0.7, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [18, durationInFrames], ["0px 0px", "0px -12px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.65, 0, 0.35, 1) }),
          }}
        >
          <PlayIcon size={80} color="#0A0A0A" />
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
            color: "white",
            opacity: interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [10, 24], [18, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
            translate: interpolate(frame, [10, 26], ["0px 24px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.65, 0, 0.35, 1) }),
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
            color: "#D4F55A",
            letterSpacing: interpolate(frame, [18, 40], [30, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.65, 0, 0.35, 1) }),
            opacity: interpolate(frame, [18, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          MOTION DESIGN
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={21} />
    </AbsoluteFill>
  );
};
