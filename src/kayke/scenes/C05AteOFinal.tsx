import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, DarkBg, icon, Img, Shadow, Typing, Words, DepthLayer, camPath } from "../theme";

/** 05 — "Só vale pra quem assistir até o Final ⏰" */
export const C05AteOFinal: React.FC = () => {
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
          ...camPath(frame, durationInFrames, [[0, 540, 1000, 1.9], [8, 540, 1070, 2.2], [16, 360, 1190, 1.4], [30, 720, 1190, 1.4], [42, 845, 715, 1.5], [60, 540, 1000, 1.0], [90, 540, 960, 1.0]]),
        }}
      >
        <Interactive.Div
          name="Relógio"
          style={{
            position: "absolute",
            left: 720,
            top: 590,
            scale: interpolate(frame, [8, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }), output: "perceptual-scale" }),
            rotate: interpolate(frame, [20, 24, 28, 32, 36, 40, 44], ["0deg", "-3deg", "3deg", "-2deg", "2deg", "-1deg", "0deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [0, durationInFrames], ["0px 10px", "0px -14px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img name="Relógio 3D" src={icon("clock")} style={{ width: 250, filter: Shadow }} />
        </Interactive.Div>
        <Interactive.Div name="Só vale" style={{ position: "absolute", left: 0, right: 0, top: 960 }}>
          <Words text="Só vale" at={2} style={{ fontSize: 80, fontWeight: 700, color: "white" }} />
        </Interactive.Div>
        <Interactive.Div name="pra quem assistir" style={{ position: "absolute", left: 0, right: 0, top: 1052 }}>
          <Words text="pra quem assistir" at={8} stagger={2} style={{ fontSize: 36, fontWeight: 600, color: "white", textDecoration: "underline" }} />
        </Interactive.Div>
        <Interactive.Div name="até o Final" style={{ position: "absolute", left: 0, right: 0, top: 1125, display: "flex", justifyContent: "center" }}>
          <Typing text="até o Final" at={12} style={{ fontSize: 118, fontWeight: 700, color: C.yellow, letterSpacing: -2 }} />
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={4} />
    </AbsoluteFill>
  );
};
