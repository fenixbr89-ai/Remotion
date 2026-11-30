import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { LightBg, Words, DepthLayer } from "../theme";

/** 12 — "Você parou pra ver esse vídeo." */
export const C12VoceParou: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily: "Poppins" }}>
      <LightBg />
      <Interactive.Div
        name="Câmera"
        style={{
          position: "absolute",
          inset: 0,
          transform: `perspective(1800px) rotateX(${interpolate(frame, [0, 16, durationInFrames], [24, 8, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg) rotateY(${interpolate(frame, [0, 16, durationInFrames], [-34, -12, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
          scale: interpolate(frame, [0, 14, durationInFrames], [1.27, 1, 1.26], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["2deg", "0deg", "-1deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <Interactive.Div name="Frase" style={{ position: "absolute", left: 0, right: 0, top: 895, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, fontSize: 76, fontWeight: 600, color: "#111111" }}>
          <Words text="Você" at={0} />
          <span style={{ position: "relative", padding: "6px 14px" }}>
            <Interactive.Div
              name="Marca-texto"
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "#F2C40C",
                borderRadius: 8,
                transformOrigin: "left",
                scale: interpolate(frame, [8, 18], ["0 1", "1 1"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
              }}
            />
            <span style={{ position: "relative" }}>
              <Words text="parou" at={4} />
            </span>
          </span>
          <Words text="pra ver" at={8} />
        </Interactive.Div>
        <Interactive.Div name="esse vídeo" style={{ position: "absolute", left: 0, right: 0, top: 1010 }}>
          <Words text="esse vídeo." at={16} style={{ fontSize: 46, fontWeight: 600, color: "#444" }} />
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={11} />
    </AbsoluteFill>
  );
};
