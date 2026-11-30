import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { icon, Img, Words, YellowBg, DepthLayer } from "../theme";

const Comment: React.FC<{ text: string; at: number; rot: number }> = ({ text, at, rot }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 30px 14px 16px",
        borderRadius: 40,
        backgroundColor: "white",
        boxShadow: "0 14px 26px rgba(0,0,0,0.15)",
        rotate: `${rot}deg`,
        scale: interpolate(frame, [at, at + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 10 }) }),
        translate: `0px ${interpolate(frame, [at, at + 60], [20, -30], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px`,
      }}
    >
      <div style={{ width: 42, height: 42, borderRadius: "50%", backgroundColor: "#BDBDBD" }} />
      <span style={{ fontSize: 30, fontWeight: 600, color: "#111111" }}>{text}</span>
    </div>
  );
};

/** 20 — "Comenta MOTION ⬇" with comments popping up */
export const C20ComentaMotion: React.FC = () => {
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
          scale: interpolate(frame, [0, 14, durationInFrames], [1.26, 1, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["-2deg", "0deg", "1deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <Interactive.Div
          name="Anel branco"
          style={{
            position: "absolute",
            left: 150,
            top: 570,
            width: 780,
            height: 780,
            borderRadius: "50%",
            border: "4px solid rgba(255,255,255,0.75)",
            scale: interpolate(frame, [0, 16], [0.5, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 12 }), output: "perceptual-scale" }),
          }}
        />
        <Interactive.Div name="Comenta" style={{ position: "absolute", left: 0, right: 0, top: 810 }}>
          <Words text="Comenta" at={2} style={{ fontSize: 66, fontWeight: 700, color: "#111111" }} />
        </Interactive.Div>
        <Interactive.Div
          name="MOTION"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 875,
            textAlign: "center",
            fontSize: 190,
            fontWeight: 800,
            color: "white",
            letterSpacing: -3,
            lineHeight: 1.1,
            scale: interpolate(frame, [6, 18], [1.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 12 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [6, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [6, 14], [22, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          MOTION
        </Interactive.Div>
        <Interactive.Div
          name="Seta pra baixo"
          style={{
            position: "absolute",
            left: 474,
            top: 1100,
            scale: interpolate(frame, [12, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 10 }), output: "perceptual-scale" }),
            translate: interpolate(frame, [22, 28, 34, 40, 46, 52, 58], ["0px 0px", "0px 30px", "0px 0px", "0px 30px", "0px 0px", "0px 30px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.45, 0, 0.55, 1) }),
          }}
        >
          <Img name="Seta 3D" src={icon("arrow_dn2")} style={{ width: 132, filter: "drop-shadow(0 14px 18px rgba(0,0,0,0.3))" }} />
        </Interactive.Div>
        <Interactive.Div name="Comentário 1" style={{ position: "absolute", left: 70, top: 450 }}>
          <Comment text="motion" at={14} rot={-6} />
        </Interactive.Div>
        <Interactive.Div name="Comentário 2" style={{ position: "absolute", left: 600, top: 580 }}>
          <Comment text="MOTION" at={18} rot={4} />
        </Interactive.Div>
        <Interactive.Div name="Comentário 3" style={{ position: "absolute", left: 100, top: 1400 }}>
          <Comment text="motion!!" at={22} rot={4} />
        </Interactive.Div>
        <Interactive.Div name="Comentário 4" style={{ position: "absolute", left: 560, top: 1500 }}>
          <Comment text="quero motion" at={26} rot={-5} />
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={19} />
    </AbsoluteFill>
  );
};
