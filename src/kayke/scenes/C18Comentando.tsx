import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { icon, Img, Words, YellowBg, DepthLayer, camPath } from "../theme";

/** 18 — "Enquanto você pensa, alguém já tá comentando..." */
export const C18Comentando: React.FC = () => {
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
          ...camPath(frame, durationInFrames, [[0, 540, 755, 1.7], [8, 540, 930, 1.9], [14, 540, 1000, 1.8], [20, 540, 1075, 1.7], [36, 540, 960, 1.0], [84, 540, 960, 1.0]]),
        }}
      >
        <Interactive.Div
          name="Balão"
          style={{
            position: "absolute",
            left: 435,
            top: 650,
            scale: interpolate(frame, [4, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }), output: "perceptual-scale" }),
            rotate: interpolate(frame, [4, 16, 30, 36, 42, durationInFrames], ["-10deg", "0deg", "0deg", "-3deg", "2deg", "0deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [16, durationInFrames], ["0px 0px", "0px -16px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img name="Balão 3D" src={icon("chat")} style={{ width: 210, filter: "drop-shadow(0 18px 22px rgba(0,0,0,0.35))" }} />
        </Interactive.Div>
        <Interactive.Div name="Enquanto você pensa" style={{ position: "absolute", left: 0, right: 0, top: 900 }}>
          <Words text="Enquanto você pensa," at={8} style={{ fontSize: 50, fontWeight: 600, color: "white" }} />
        </Interactive.Div>
        <Interactive.Div name="alguém já tá" style={{ position: "absolute", left: 0, right: 0, top: 968 }}>
          <Words text="alguém já tá" at={14} style={{ fontSize: 62, fontWeight: 700, color: "white" }} />
        </Interactive.Div>
        <Interactive.Div
          name="comentando"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1040,
            textAlign: "center",
            fontSize: 66,
            fontWeight: 800,
            color: "white",
            scale: interpolate(frame, [20, 30], [1.06, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [20, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [20, 28], [16, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          comentando
          <span style={{ opacity: interpolate(frame % 20, [4, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>.</span>
          <span style={{ opacity: interpolate(frame % 20, [9, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>.</span>
          <span style={{ opacity: interpolate(frame % 20, [14, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>.</span>
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={17} />
    </AbsoluteFill>
  );
};
