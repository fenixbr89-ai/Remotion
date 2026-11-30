import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, LightBg, Words, DepthLayer } from "../theme";
import { C01ParaDeRolar } from "./C01ParaDeRolar";

/** 11 — "Vídeo Motion igual esse que você tá vendo agora!" (phone playing scene 01) */
export const C11Celular: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const lines = [
    { y: 520, x: 860, w: 220, d: 0 },
    { y: 900, x: 0, w: 260, d: 9 },
    { y: 1300, x: 820, w: 260, d: 17 },
    { y: 1560, x: 0, w: 420, d: 5 },
    { y: 1700, x: 620, w: 380, d: 13 },
  ];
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
        {lines.map((l, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: l.y,
              left: l.x,
              width: l.w,
              height: 8,
              borderRadius: 4,
              backgroundColor: "#F2C40C",
              translate: `${interpolate((frame + l.d) % 28, [0, 28], [120, -220])}px 0px`,
              opacity: interpolate((frame + l.d) % 28, [0, 14, 28], [0, 0.9, 0]),
            }}
          />
        ))}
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
            scale: interpolate(frame, [0, 12], [1.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 12 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [0, 8], [16, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          <span style={{ color: C.yellow }}>Vídeo</span> Motion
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
            translate: interpolate(frame, [4, 22], ["0px 1300px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 14 }) }),
            rotate: interpolate(frame, [4, 22, durationInFrames], ["-16deg", "-4deg", "2deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 14 }), Easing.linear] }),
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
