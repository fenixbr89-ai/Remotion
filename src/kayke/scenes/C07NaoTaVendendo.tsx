import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DarkBg, icon, Img, Shadow, Words, DepthLayer } from "../theme";

/** 07 — "Se a sua empresa não tá vendendo? 📉" */
export const C07NaoTaVendendo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily: "Poppins" }}>
      <DarkBg />
      <Interactive.Div
        name="Câmera"
        style={{
          position: "absolute",
          inset: 0,
          transform: `perspective(1800px) rotateX(${interpolate(frame, [0, 16, durationInFrames], [24, 8, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg) rotateY(${interpolate(frame, [0, 16, durationInFrames], [-34, -12, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
          scale: interpolate(frame, [0, 14, durationInFrames], [1.24, 1, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["-2deg", "0deg", "2deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <Interactive.Div name="Se a sua empresa" style={{ position: "absolute", left: 150, top: 960 }}>
          <Words text="Se a sua empresa" at={0} style={{ fontSize: 64, fontWeight: 600, color: "white", justifyContent: "flex-start" }} />
        </Interactive.Div>
        <Interactive.Div
          name="não tá"
          style={{
            position: "absolute",
            left: 150,
            top: 1040,
            fontSize: 118,
            fontWeight: 800,
            color: "#D4F55A",
            letterSpacing: -2,
            translate: interpolate(frame, [8, 20], ["-200px 0px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
            opacity: interpolate(frame, [8, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [8, 16], [16, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          não tá
        </Interactive.Div>
        <Interactive.Div
          name="vendendo?"
          style={{
            position: "absolute",
            left: 150,
            top: 1160,
            fontSize: 118,
            fontWeight: 800,
            color: "#D4F55A",
            letterSpacing: -2,
            translate: interpolate(frame, [12, 24], ["-200px 0px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
            opacity: interpolate(frame, [12, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [12, 20], [16, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          vendendo<span style={{ color: "white" }}>?</span>
        </Interactive.Div>
        <Interactive.Div
          name="Seta caindo"
          style={{
            position: "absolute",
            left: 700,
            top: 520,
            translate: interpolate(frame, [10, 24, durationInFrames], ["-240px -240px", "0px 0px", "30px 30px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
            opacity: interpolate(frame, [10, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [10, 20], [14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          <Img name="Seta 3D" src={icon("arrow_down")} style={{ width: 290, filter: Shadow }} />
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={6} />
    </AbsoluteFill>
  );
};
