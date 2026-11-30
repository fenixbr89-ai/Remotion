import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { LightBg, PlayIcon, Words, DepthLayer } from "../theme";

/** 17 — "Passou disso: só R$ 30 — e nem isso vai durar muito." */
export const C17So30: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily: "Poppins" }}>
      <LightBg shapes={false} />
      <Interactive.Div
        name="Câmera"
        style={{
          position: "absolute",
          inset: 0,
          transform: `perspective(1800px) rotateX(${interpolate(frame, [0, 16, durationInFrames], [24, 8, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg) rotateY(${interpolate(frame, [0, 16, durationInFrames], [-34, -12, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
          scale: interpolate(frame, [0, 14, durationInFrames], [1.24, 1, 1.24], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["-2deg", "0deg", "1deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <Interactive.Div
          name="30 gigante"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 430,
            textAlign: "center",
            fontSize: 640,
            fontWeight: 700,
            color: "transparent",
            WebkitTextStroke: "6px #F2C40C",
            letterSpacing: -20,
            lineHeight: 1,
            scale: interpolate(frame, [0, 16, durationInFrames], [2.2, 1, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
            opacity: interpolate(frame, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [0, 12], [24, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          30
        </Interactive.Div>
        <Interactive.Div
          name="Pílula só R$ 30"
          style={{
            position: "absolute",
            left: 200,
            top: 840,
            width: 680,
            height: 150,
            borderRadius: 24,
            backgroundColor: "#F2C40C",
            boxShadow: "0 24px 40px rgba(0,0,0,0.12)",
            display: "flex",
            alignItems: "center",
            gap: 26,
            paddingLeft: 34,
            lineHeight: 1,
            scale: interpolate(frame, [12, 24], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 11 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [12, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            rotate: interpolate(frame, [12, 24, durationInFrames], ["-8deg", "0deg", "-2deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 11 }), Easing.linear] }),
          }}
        >
          <div style={{ width: 74, height: 74, borderRadius: 16, backgroundColor: "#111111", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <PlayIcon size={38} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 28, fontWeight: 600, color: "#4a3d00" }}>Passou disso:</span>
            <span style={{ fontSize: 62, fontWeight: 800, color: "#111111" }}>só R$ 30</span>
          </div>
        </Interactive.Div>
        <Interactive.Div name="e nem isso" style={{ position: "absolute", left: 0, right: 0, top: 1430 }}>
          <Words text="e nem isso vai durar muito." at={24} style={{ fontSize: 42, fontWeight: 600, color: "#555" }} />
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={16} />
    </AbsoluteFill>
  );
};
