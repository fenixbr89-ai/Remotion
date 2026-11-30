import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, icon, Img, Shadow, Words, YellowBg, DepthLayer } from "../theme";

/** 01 — "Para de ROLAR ✋" */
export const C01ParaDeRolar: React.FC = () => {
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
          transform: `perspective(1800px) rotateX(${interpolate(frame, [0, 16, durationInFrames], [24, 8, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg) rotateY(${interpolate(frame, [0, 16, durationInFrames], [-34, -12, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
          scale: interpolate(frame, [0, 14, durationInFrames], [1.28, 1, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["-3deg", "0deg", "1.5deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <Interactive.Div name="Para de" style={{ position: "absolute", left: 0, right: 0, top: 820 }}>
          <Words text="Para de" at={0} style={{ fontSize: 92, fontWeight: 700, color: C.ink }} />
        </Interactive.Div>
        <Interactive.Div
          name="ROLAR"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 940,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 18,
            scale: interpolate(frame, [6, 18], [1.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 12 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [6, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [6, 14], [18, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          <span style={{ fontSize: 170, fontWeight: 800, color: C.ink, letterSpacing: -4, lineHeight: 1 }}>ROLAR</span>
          <Interactive.Div
            name="Mão acenando"
            style={{
              transformOrigin: "50% 90%",
              rotate: interpolate(frame, [10, 16, 22, 28, 34, 40], ["0deg", "-18deg", "14deg", "-12deg", "8deg", "0deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.45, 0, 0.55, 1) }),
            }}
          >
            <Img name="Mão 3D" src={icon("hand_stop")} style={{ width: 140, filter: Shadow }} />
          </Interactive.Div>
        </Interactive.Div>
        <Interactive.Div
          name="Eco ROLAR"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1150,
            textAlign: "center",
            fontSize: 170,
            fontWeight: 800,
            letterSpacing: -4,
            color: "#5a4a00",
            filter: "blur(5px)",
            opacity: interpolate(frame, [10, 20], [0, 0.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [10, durationInFrames], ["0px 0px", "0px 60px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          ROLAR
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={0} />
    </AbsoluteFill>
  );
};
