import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Counter, DarkBg, icon, Img, DepthLayer } from "../theme";

/** 04 — "R$0 ⚡ Totalmente GRÁTIS" */
export const C04Gratis: React.FC = () => {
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
          scale: interpolate(frame, [0, 14, durationInFrames], [1.26, 1, 1.24], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["-2deg", "0deg", "-1deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <Interactive.Div
          name="R$ contador"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 720,
            textAlign: "center",
            fontSize: 270,
            fontWeight: 800,
            color: "#F2C40C",
            letterSpacing: -6,
            lineHeight: 1,
            scale: interpolate(frame, [0, 16, 18, 24], [1.3, 1, 1.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear, Easing.bezier(0.16, 1, 0.3, 1)], output: "perceptual-scale" }),
            opacity: interpolate(frame, [0, 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Counter from={300} to={0} at={0} dur={16} prefix="R$" />
        </Interactive.Div>
        <Interactive.Div
          name="Totalmente"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1075,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            translate: interpolate(frame, [14, 26], ["-300px 0px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
            opacity: interpolate(frame, [14, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [14, 24], [16, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          <Interactive.Div
            name="Raio"
            style={{
              rotate: interpolate(frame, [14, 26, durationInFrames], ["-30deg", "0deg", "8deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 10 }), Easing.linear] }),
            }}
          >
            <Img name="Raio 3D" src={icon("bolt")} style={{ width: 56 }} />
          </Interactive.Div>
          <span style={{ fontSize: 66, fontWeight: 600, color: "white" }}>Totalmente</span>
        </Interactive.Div>
        <Interactive.Div
          name="GRÁTIS"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1165,
            textAlign: "center",
            fontSize: 210,
            fontWeight: 800,
            color: "#F2C40C",
            letterSpacing: -4,
            lineHeight: 1,
            scale: interpolate(frame, [18, 30], [1.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 12 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [18, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [18, 26], [22, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          GRÁTIS
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={3} />
    </AbsoluteFill>
  );
};
