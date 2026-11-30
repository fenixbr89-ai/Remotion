import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, DarkBg, icon, Img, Shadow, Typing, Words, DepthLayer } from "../theme";

/** 05 — "Só vale pra quem assistir até o Final ⏰" */
export const C05AteOFinal: React.FC = () => {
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
          scale: interpolate(frame, [0, 14, durationInFrames], [1.26, 1, 1.23], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["3deg", "0deg", "-1.5deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <circle cx={540} cy={1060} r={490} stroke="#F2C40C" strokeOpacity={0.18} strokeWidth={3} fill="none" />
          <circle
            cx={540}
            cy={1060}
            r={350}
            stroke="#F2C40C"
            strokeWidth={6}
            fill="none"
            strokeDasharray={2199}
            strokeDashoffset={interpolate(frame, [0, 20], [2199, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) })}
            transform="rotate(-60 540 1060)"
          />
          <path
            d="M440 1300 q25 -20 50 0 t50 0 t50 0 t50 0"
            stroke="white"
            strokeWidth={5}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={260}
            strokeDashoffset={interpolate(frame, [22, 34], [260, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) })}
          />
        </svg>
        <Interactive.Div
          name="Relógio"
          style={{
            position: "absolute",
            left: 720,
            top: 590,
            scale: interpolate(frame, [8, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 10 }), output: "perceptual-scale" }),
            rotate: interpolate(frame, [20, 24, 28, 32, 36, 40, 44], ["0deg", "-10deg", "10deg", "-8deg", "8deg", "-4deg", "0deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [0, durationInFrames], ["0px 10px", "0px -14px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img name="Relógio 3D" src={icon("clock")} style={{ width: 250, filter: Shadow }} />
        </Interactive.Div>
        <Interactive.Div name="Só vale" style={{ position: "absolute", left: 0, right: 0, top: 960 }}>
          <Words text="Só vale" at={2} style={{ fontSize: 80, fontWeight: 700, color: "white" }} />
        </Interactive.Div>
        <Interactive.Div name="pra quem assistir" style={{ position: "absolute", left: 0, right: 0, top: 1052 }}>
          <Words text="pra quem assistir" at={8} stagger={2} style={{ fontSize: 36, fontWeight: 600, color: "white", textDecoration: "underline" }} />
        </Interactive.Div>
        <Interactive.Div name="até o Final" style={{ position: "absolute", left: 0, right: 0, top: 1125, display: "flex", justifyContent: "center" }}>
          <Typing text="até o Final" at={12} style={{ fontSize: 118, fontWeight: 700, color: C.yellow, letterSpacing: -2 }} />
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={4} />
    </AbsoluteFill>
  );
};
