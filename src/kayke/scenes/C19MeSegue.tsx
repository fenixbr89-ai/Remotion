import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, icon, Img, LightBg, PlayIcon, Shadow, Typing, Words, DepthLayer } from "../theme";

/** 19 — "Corre, me segue @kayke.hs" + Seguir click + paper plane */
export const C19MeSegue: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const followed = frame >= 32;
  return (
    <AbsoluteFill style={{ fontFamily: "Poppins" }}>
      <LightBg shapes={false} />
      <Interactive.Div
        name="Câmera"
        style={{
          position: "absolute",
          inset: 0,
          transform: `perspective(1800px) rotateX(${interpolate(frame, [0, 16, durationInFrames], [24, 8, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg) rotateY(${interpolate(frame, [0, 16, durationInFrames], [-34, -12, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
          scale: interpolate(frame, [0, 14, durationInFrames], [1.24, 1, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["-2deg", "0deg", "1.5deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d="M680 120 C 820 240, 980 230, 1080 300" stroke="#F2C40C" strokeWidth={6} fill="none" strokeDasharray="18 16" strokeDashoffset={interpolate(frame, [0, durationInFrames], [0, -140])} opacity={interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
          <path d="M120 1260 C 200 1400, 60 1520, 160 1640 C 230 1720, 320 1660, 260 1580" stroke="#F2C40C" strokeWidth={6} fill="none" strokeDasharray="18 16" strokeDashoffset={interpolate(frame, [0, durationInFrames], [0, 140])} opacity={interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        </svg>
        <Interactive.Div name="Corre, me segue" style={{ position: "absolute", left: 0, right: 0, top: 740 }}>
          <Words text="Corre, me segue" at={0} style={{ fontSize: 70, fontWeight: 600, color: "#111111" }} />
        </Interactive.Div>
        <Interactive.Div name="@kayke.hs" style={{ position: "absolute", left: 0, right: 0, top: 825, display: "flex", justifyContent: "center" }}>
          <Typing text="@kayke.hs" at={6} style={{ fontSize: 112, fontWeight: 800, color: C.yellow, letterSpacing: -2 }} />
        </Interactive.Div>
        <Interactive.Div
          name="Botão Seguir"
          style={{
            position: "absolute",
            left: 290,
            top: 1000,
            width: 500,
            height: 128,
            borderRadius: 64,
            backgroundColor: followed ? "#111111" : "#F2C40C",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
            scale: interpolate(frame, [12, 24, 30, 32, 37], [0.4, 1, 1, 0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 11 }), Easing.linear, Easing.bezier(0.16, 1, 0.3, 1), Easing.spring({ damping: 10 })], output: "perceptual-scale" }),
            opacity: interpolate(frame, [12, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ width: 96, height: 96, borderRadius: "50%", backgroundColor: followed ? "#F2C40C" : "#111111", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <PlayIcon size={44} color={followed ? "#111111" : "white"} />
          </div>
          <span style={{ fontSize: 50, fontWeight: 700, color: followed ? "white" : "#111111" }}>{followed ? "Seguindo" : "Seguir"}</span>
          <div style={{ width: 96, height: 96, borderRadius: "50%", backgroundColor: followed ? "#F2C40C" : "#111111", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, fontWeight: 700, color: followed ? "#111111" : "#F2C40C", lineHeight: 1 }}>
            {followed ? "✓" : "+"}
          </div>
        </Interactive.Div>
        <Interactive.Div
          name="Cursor"
          style={{
            position: "absolute",
            left: 706,
            top: 1028,
            translate: interpolate(frame, [14, 30], ["250px 350px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.33, 1, 0.68, 1) }),
            scale: interpolate(frame, [30, 32, 36], [1, 0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            opacity: interpolate(frame, [12, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img name="Cursor 3D" src={icon("pointer")} style={{ width: 140, filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.3))" }} />
        </Interactive.Div>
        <Interactive.Div
          name="Avião"
          style={{
            position: "absolute",
            left: 680,
            top: 1290,
            translate: interpolate(frame, [6, 26, durationInFrames], ["-560px 360px", "0px 0px", "40px -40px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
            rotate: interpolate(frame, [6, 26, durationInFrames], ["30deg", "0deg", "-6deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
            opacity: interpolate(frame, [6, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img name="Avião 3D" src={icon("plane")} style={{ width: 270, filter: Shadow }} />
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={18} />
    </AbsoluteFill>
  );
};
