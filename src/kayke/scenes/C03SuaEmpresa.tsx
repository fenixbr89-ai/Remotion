import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, DarkBg, icon, Img, Shadow, Typing, Words, DepthLayer } from "../theme";

/** 03 — "pra sua empresa 💼" */
export const C03SuaEmpresa: React.FC = () => {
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
          scale: interpolate(frame, [0, 14, durationInFrames], [1.26, 1, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          translate: interpolate(frame, [0, durationInFrames], ["30px 0px", "-30px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <Interactive.Div name="pra sua" style={{ position: "absolute", left: 150, top: 800, display: "flex", alignItems: "center", gap: 18 }}>
          <Words text="pra sua" at={0} style={{ fontSize: 62, fontWeight: 600, color: "white" }} />

        </Interactive.Div>
        <Interactive.Div
          name="empresa"
          style={{
            position: "absolute",
            left: 150,
            top: 880,
            translate: interpolate(frame, [2, 20], ["500px 0px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          }}
        >
          <Typing text="empresa" at={2} speed={1.6} style={{ fontSize: 178, fontWeight: 800, color: C.yellow, letterSpacing: -3 }} />
        </Interactive.Div>
        <Interactive.Div
          name="Maleta flutuando"
          style={{
            position: "absolute",
            left: 640,
            top: 560,
            translate: interpolate(frame, [0, durationInFrames], ["0px 14px", "0px -14px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            rotate: interpolate(frame, [0, durationInFrames], ["6deg", "-6deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Interactive.Div
            name="Maleta cai"
            style={{
              translate: interpolate(frame, [8, 22], ["0px -700px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }) }),
              rotate: interpolate(frame, [8, 22], ["-40deg", "0deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }) }),
              transform: `perspective(900px) rotateY(${interpolate(frame, [8, durationInFrames], [-25, 25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}deg)`,
            }}
          >
            <Img name="Maleta 3D" src={icon("briefcase")} style={{ width: 330, filter: Shadow }} />
          </Interactive.Div>
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={2} />
    </AbsoluteFill>
  );
};
