import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, DarkBg, icon, Img, Shadow, Typing, Words, DepthLayer, camPath } from "../theme";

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
          ...camPath(frame, durationInFrames, [[0, 250, 835, 2.0], [8, 330, 835, 2.0], [14, 330, 980, 1.3], [26, 620, 980, 1.3], [36, 800, 720, 1.4], [52, 540, 900, 1.0], [72, 540, 900, 1.0]]),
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
