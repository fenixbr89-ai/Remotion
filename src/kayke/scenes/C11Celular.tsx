import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { LightBg, Words, DepthLayer } from "../theme";
import { C01ParaDeRolar } from "./C01ParaDeRolar";

/** 11 — "Vídeo Motion igual esse que você tá vendo agora!" (phone playing scene 01) */
export const C11Celular: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ fontFamily: "Poppins" }}>
      <LightBg shapes={false} />
      <Interactive.Div
        name="Câmera"
        style={{
          position: "absolute",
          inset: 0,
          transform: `perspective(1800px) rotateX(${interpolate(frame, [0, 16, durationInFrames], [24, 8, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg) rotateY(${interpolate(frame, [0, 16, durationInFrames], [-34, -12, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
          scale: interpolate(frame, [0, 14, durationInFrames], [1.22, 1, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
        }}
      >

        <Interactive.Div
          name="Título"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 240,
            textAlign: "center",
            fontSize: 92,
            fontWeight: 700,
            color: "#111111",
            scale: interpolate(frame, [0, 12], [1.06, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [0, 8], [16, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          <span style={{ color: "#111111" }}>Vídeo</span> Motion
        </Interactive.Div>
        <Interactive.Div name="Subtítulo" style={{ position: "absolute", left: 0, right: 0, top: 352 }}>
          <Words text="igual esse que você tá vendo agora!" at={6} stagger={2} style={{ fontSize: 40, fontWeight: 600, color: "#333" }} />
        </Interactive.Div>
        <Interactive.Div
          name="Celular"
          style={{
            position: "absolute",
            left: 300,
            top: 480,
            width: 490,
            height: 1010,
            borderRadius: 70,
            border: "16px solid #111",
            backgroundColor: "#111",
            overflow: "hidden",
            boxShadow: "0 60px 90px rgba(0,0,0,0.3)",
            translate: interpolate(frame, [4, 22], ["0px 1300px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }) }),
            rotate: interpolate(frame, [4, 22, durationInFrames], ["-16deg", "-4deg", "2deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 26 }), Easing.linear] }),
            transform: `perspective(1600px) rotateY(${interpolate(frame, [4, durationInFrames], [-18, 14], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}deg) rotateX(${interpolate(frame, [4, durationInFrames], [8, -4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}deg)`,
          }}
        >
          <div style={{ position: "absolute", width: 1080, height: 1920, left: -311, top: -471, scale: 0.56 }}>
            <C01ParaDeRolar />
          </div>
          <div style={{ position: "absolute", left: 160, top: 18, width: 140, height: 34, borderRadius: 20, backgroundColor: "#111" }} />
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={10} />
    </AbsoluteFill>
  );
};
