import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, DarkBg, icon, Img, Shadow, Typing, Words, DepthLayer } from "../theme";

/** 06 — "Vagas Limitadas ⚠️" */
export const C06VagasLimitadas: React.FC = () => {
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
          scale: interpolate(frame, [0, 14, durationInFrames], [1.30, 1, 1.24], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          translate: interpolate(frame, [0, durationInFrames], ["0px 30px", "0px -30px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <Interactive.Div
          name="Alerta"
          style={{
            position: "absolute",
            left: 390,
            top: 690,
            scale: interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 9 }), output: "perceptual-scale" }),
            rotate: interpolate(frame, [12, 15, 18, 21, 24, 27, 30], ["0deg", "-12deg", "12deg", "-9deg", "9deg", "-4deg", "0deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img name="Alerta 3D" src={icon("warning")} style={{ width: 300, filter: Shadow }} />
        </Interactive.Div>
        <Interactive.Div name="Vagas" style={{ position: "absolute", left: 0, right: 0, top: 1020 }}>
          <Words text="Vagas" at={5} style={{ fontSize: 88, fontWeight: 700, color: "white" }} />
        </Interactive.Div>
        <Interactive.Div name="Limitadas" style={{ position: "absolute", left: 0, right: 0, top: 1105, display: "flex", justifyContent: "center" }}>
          <Typing text="Limitadas" at={8} style={{ fontSize: 150, fontWeight: 800, color: C.yellow, letterSpacing: -3 }} />
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={5} />
    </AbsoluteFill>
  );
};
