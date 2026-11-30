import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, icon, Img, Shadow, Typing, Words, YellowBg, DepthLayer } from "../theme";

/** 02 — "Vou criar um Vídeo Motion" */
export const C02VideoMotion: React.FC = () => {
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
          scale: interpolate(frame, [0, 14, durationInFrames], [1.24, 1, 1.21], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["2deg", "0deg", "-1.5deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <Interactive.Div
          name="Círculo branco"
          style={{
            position: "absolute",
            left: -280,
            top: 180,
            width: 1640,
            height: 1640,
            borderRadius: "50%",
            backgroundColor: "#F4F4F4",
            scale: interpolate(frame, [0, 16], [0.6, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1), output: "perceptual-scale" }),
          }}
        />
        <Interactive.Div
          name="Anel"
          style={{
            position: "absolute",
            left: -20,
            top: 440,
            width: 1120,
            height: 1120,
            borderRadius: "50%",
            border: "3px solid #F2C40C",
            opacity: interpolate(frame, [8, 20], [0, 0.3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            scale: interpolate(frame, [8, durationInFrames], [0.85, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp", output: "perceptual-scale" }),
          }}
        />
        <Interactive.Div
          name="Play flutuando"
          style={{
            position: "absolute",
            left: 300,
            top: 520,
            translate: interpolate(frame, [0, durationInFrames], ["0px 16px", "0px -16px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            rotate: interpolate(frame, [0, durationInFrames], ["-5deg", "5deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Interactive.Div
            name="Play giro 3D"
            style={{
              opacity: interpolate(frame, [0, 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              scale: interpolate(frame, [0, 22], [2.6, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 14 }), output: "perceptual-scale" }),
              transform: `perspective(1200px) rotateY(${interpolate(frame, [0, 22, durationInFrames], [540, 0, -20], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
              filter: `blur(${interpolate(frame, [0, 14], [16, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
            }}
          >
            <Img name="Play 3D" src={icon("play3d")} style={{ width: 480, filter: Shadow }} />
          </Interactive.Div>
        </Interactive.Div>
        <Interactive.Div name="Vou criar um" style={{ position: "absolute", left: 0, right: 0, top: 1140 }}>
          <Words text="Vou criar um" at={10} style={{ fontSize: 58, fontWeight: 600, color: C.ink }} />
        </Interactive.Div>
        <Interactive.Div name="Vídeo Motion" style={{ position: "absolute", left: 0, right: 0, top: 1225, display: "flex", justifyContent: "center" }}>
          <Typing text="Vídeo Motion" at={14} style={{ fontSize: 118, fontWeight: 700, color: C.yellow, letterSpacing: -2 }} />
        </Interactive.Div>
        <Interactive.Div
          name="Eco Vídeo Motion"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1380,
            textAlign: "center",
            fontSize: 118,
            fontWeight: 700,
            letterSpacing: -2,
            color: "#F2C40C",
            filter: "blur(5px)",
            opacity: interpolate(frame, [22, 32], [0, 0.18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Vídeo Motion
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={1} />
    </AbsoluteFill>
  );
};
