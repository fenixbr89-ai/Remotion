import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DepthLayer, Words, YellowBg } from "../theme";

/** 21 — CTA final: chamada + botão "Chamar no WhatsApp" + número (sem @, sem logo, sem cursor). */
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
          transform: `perspective(1800px) rotateX(${interpolate(frame, [0, 16, durationInFrames], [16, 6, -4], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.bezier(0.65, 0, 0.35, 1)] })}deg) rotateY(${interpolate(frame, [0, 16, durationInFrames], [-20, -8, 8], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.bezier(0.65, 0, 0.35, 1)] })}deg)`,
          scale: interpolate(frame, [0, 16, durationInFrames], [1.12, 1, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.bezier(0.65, 0, 0.35, 1)], output: "perceptual-scale" }),
        }}
      >
        <Interactive.Div name="quer um vídeo assim?" style={{ position: "absolute", left: 0, right: 0, top: 640 }}>
          <Words text="quer um vídeo assim?" at={0} stagger={3} style={{ fontSize: 50, fontWeight: 500, color: "white" }} />
        </Interactive.Div>
        <Interactive.Div name="me chama" style={{ position: "absolute", left: 0, right: 0, top: 720 }}>
          <Words text="me chama" at={8} stagger={4} style={{ fontSize: 150, fontWeight: 800, color: "#D4F55A", letterSpacing: -4 }} />
        </Interactive.Div>
        <Interactive.Div
          name="Botão WhatsApp"
          style={{
            position: "absolute",
            left: 140,
            top: 960,
            width: 800,
            height: 150,
            borderRadius: 75,
            backgroundColor: "#D4F55A",
            boxShadow: "0 30px 60px rgba(212,245,90,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            scale: interpolate(frame, [18, 34], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [18, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [18, 34], ["0px 40px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.65, 0, 0.35, 1) }),
          }}
        >
          <svg width={64} height={64} viewBox="0 0 24 24">
            <path d="M12 3C6.9 3 3 6.6 3 11c0 2.3 1.1 4.4 2.9 5.8L5 21l4.3-2.3c.9.2 1.8.3 2.7.3 5.1 0 9-3.6 9-8s-3.9-8-9-8z" fill="#0A0A0A" />
          </svg>
          <span style={{ fontSize: 54, fontWeight: 700, color: "#0A0A0A" }}>Chamar no WhatsApp</span>
        </Interactive.Div>
        <Interactive.Div
          name="Caixa do número"
          style={{
            position: "absolute",
            left: 190,
            top: 1170,
            width: 700,
            height: 150,
            borderRadius: 32,
            background: "linear-gradient(140deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))",
            border: "2px solid rgba(255,255,255,0.14)",
            display: "flex",
            alignItems: "center",
            gap: 26,
            paddingLeft: 36,
            opacity: interpolate(frame, [28, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [28, 44], ["0px 40px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.65, 0, 0.35, 1) }),
          }}
        >
          <div style={{ width: 84, height: 84, borderRadius: 24, backgroundColor: "#D4F55A", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={46} height={46} viewBox="0 0 24 24">
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" fill="#0A0A0A" />
            </svg>
          </div>
          <span style={{ fontSize: 58, fontWeight: 700, color: "white", letterSpacing: 1 }}>(00) 00000-0000</span>
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={21} />
    </AbsoluteFill>
  );
};
