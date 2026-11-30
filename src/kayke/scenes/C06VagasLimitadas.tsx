import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, DarkBg, icon, Img, Shadow, Typing, Words, DepthLayer, camPath } from "../theme";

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
          ...camPath(frame, durationInFrames, [[0, 540, 835, 1.6], [8, 540, 1065, 1.9], [14, 330, 1185, 1.4], [26, 750, 1185, 1.4], [42, 540, 960, 1.0], [72, 540, 960, 1.0]]),
        }}
      >
        <Interactive.Div
          name="Alerta"
          style={{
            position: "absolute",
            left: 390,
            top: 690,
            scale: interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }), output: "perceptual-scale" }),
            rotate: interpolate(frame, [12, 15, 18, 21, 24, 27, 30], ["0deg", "-3deg", "3deg", "-2deg", "2deg", "-1deg", "0deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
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
