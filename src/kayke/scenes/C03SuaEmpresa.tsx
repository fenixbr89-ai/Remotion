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
          <svg width={130} height={70} style={{ overflow: "visible" }}>
            <path
              d="M0 60 H60 V12 H118 M104 0 L120 12 L104 24"
              stroke="white"
              strokeWidth={5}
              fill="none"
              strokeDasharray={260}
              strokeDashoffset={interpolate(frame, [4, 16], [260, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) })}
            />
          </svg>
        </Interactive.Div>
        <Interactive.Div
          name="Losango"
          style={{
            position: "absolute",
            left: 118,
            top: 920,
            width: 22,
            height: 22,
            border: "4px solid #F2C40C",
            rotate: interpolate(frame, [0, durationInFrames], ["45deg", "225deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            opacity: interpolate(frame, [6, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        />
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
              translate: interpolate(frame, [8, 22], ["0px -700px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 11 }) }),
              rotate: interpolate(frame, [8, 22], ["-40deg", "0deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 11 }) }),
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
