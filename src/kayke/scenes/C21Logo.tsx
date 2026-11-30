import { AbsoluteFill, Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DepthLayer, YellowBg } from "../theme";

/** 21 — "kayke.hs · MOTION DESIGN" end card (Instagram CTA, as in the storyboard). */
export const C21Logo: React.FC = () => {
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
          scale: interpolate(frame, [0, 16, durationInFrames], [1.1, 1, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.bezier(0.65, 0, 0.35, 1)], output: "perceptual-scale" }),
          opacity: interpolate(frame, [durationInFrames - 20, durationInFrames - 2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <Interactive.Div
          name="Foto"
          style={{
            position: "absolute",
            left: 400,
            top: 600,
            width: 280,
            height: 280,
            borderRadius: "50%",
            overflow: "hidden",
            boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
            scale: interpolate(frame, [0, 18], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [18, durationInFrames], ["0px 0px", "0px -12px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.65, 0, 0.35, 1) }),
          }}
        >
          <Img name="Foto do Kayke" src={staticFile("assets/kayke-foto.jpg")} style={{ width: 280, height: 280, objectFit: "cover", scale: interpolate(frame, [0, durationInFrames], [1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
        </Interactive.Div>
        <Interactive.Div
          name="kayke.hs"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 960,
            textAlign: "center",
            fontSize: 112,
            fontWeight: 700,
            color: "white",
            opacity: interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [10, 24], [18, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
            translate: interpolate(frame, [10, 26], ["0px 24px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.65, 0, 0.35, 1) }),
          }}
        >
          kayke.hs
        </Interactive.Div>
        <Interactive.Div
          name="MOTION DESIGN"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1100,
            textAlign: "center",
            fontSize: 30,
            fontWeight: 700,
            color: "#D4F55A",
            letterSpacing: interpolate(frame, [18, 40], [30, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.65, 0, 0.35, 1) }),
            opacity: interpolate(frame, [18, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          MOTION DESIGN
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={21} />
    </AbsoluteFill>
  );
};
