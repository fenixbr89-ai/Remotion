import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { icon, Img, Words, YellowBg, DepthLayer } from "../theme";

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
          transform: `perspective(1800px) rotateX(${interpolate(frame, [0, 16, durationInFrames], [24, 8, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg) rotateY(${interpolate(frame, [0, 16, durationInFrames], [-34, -12, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
          scale: interpolate(frame, [0, 14, durationInFrames], [1.24, 1, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["2deg", "0deg", "-1.5deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <Interactive.Div
          name="Anel branco"
          style={{
            position: "absolute",
            left: 160,
            top: 580,
            width: 760,
            height: 760,
            borderRadius: "50%",
            border: "5px solid white",
            scale: interpolate(frame, [0, 16, durationInFrames], [0.4, 1, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 12 }), Easing.linear], output: "perceptual-scale" }),
            opacity: interpolate(frame, [0, 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        />
        <Interactive.Div
          name="Balão"
          style={{
            position: "absolute",
            left: 435,
            top: 650,
            scale: interpolate(frame, [4, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 9 }), output: "perceptual-scale" }),
            rotate: interpolate(frame, [4, 16, 30, 36, 42, durationInFrames], ["-25deg", "0deg", "0deg", "-8deg", "6deg", "0deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [16, durationInFrames], ["0px 0px", "0px -16px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img name="Balão 3D" src={icon("chat")} style={{ width: 210, filter: "drop-shadow(0 18px 22px rgba(0,0,0,0.35))" }} />
        </Interactive.Div>
        <Interactive.Div name="Enquanto você pensa" style={{ position: "absolute", left: 0, right: 0, top: 900 }}>
          <Words text="Enquanto você pensa," at={8} style={{ fontSize: 50, fontWeight: 600, color: "#111111" }} />
        </Interactive.Div>
        <Interactive.Div name="alguém já tá" style={{ position: "absolute", left: 0, right: 0, top: 968 }}>
          <Words text="alguém já tá" at={14} style={{ fontSize: 62, fontWeight: 700, color: "#111111" }} />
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
            scale: interpolate(frame, [20, 30], [1.5, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 12 }), output: "perceptual-scale" }),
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
