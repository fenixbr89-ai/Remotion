import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { icon, Img, LightBg, PlayIcon, Shadow, Typing, Words, DepthLayer } from "../theme";

/** 19 — "corre, me segue" + Seguir click + paper plane */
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
        <Interactive.Div name="Corre, me segue" style={{ position: "absolute", left: 0, right: 0, top: 740 }}>
          <Words text="corre," at={0} style={{ fontSize: 60, fontWeight: 500, color: "#111111" }} />
        </Interactive.Div>
        <Interactive.Div name="me segue" style={{ position: "absolute", left: 0, right: 0, top: 825, display: "flex", justifyContent: "center" }}>
          <Typing text="me segue" at={6} style={{ fontSize: 120, fontWeight: 800, color: "#111111", letterSpacing: -2 }} />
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
            backgroundColor: followed ? "#111111" : "#D4F55A",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
            scale: interpolate(frame, [12, 24, 30, 32, 37], [0.4, 1, 1, 0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 26 }), Easing.linear, Easing.bezier(0.16, 1, 0.3, 1), Easing.spring({ damping: 26 })], output: "perceptual-scale" }),
            opacity: interpolate(frame, [12, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ width: 96, height: 96, borderRadius: "50%", backgroundColor: followed ? "#D4F55A" : "#111111", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <PlayIcon size={44} color={followed ? "#111111" : "white"} />
          </div>
          <span style={{ fontSize: 50, fontWeight: 700, color: followed ? "white" : "#111111" }}>{followed ? "Seguindo" : "Seguir"}</span>
          <div style={{ width: 96, height: 96, borderRadius: "50%", backgroundColor: followed ? "#D4F55A" : "#111111", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, fontWeight: 700, color: followed ? "#111111" : "#D4F55A", lineHeight: 1 }}>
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
