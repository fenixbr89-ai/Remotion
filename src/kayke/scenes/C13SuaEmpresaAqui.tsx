import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, icon, Img, LightBg, Shadow, Typing, Words, DepthLayer } from "../theme";

/** 13 — "Imagina o seu cliente parando pra ver: Sua Empresa AQUI" */
export const C13SuaEmpresaAqui: React.FC = () => {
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
          scale: interpolate(frame, [0, 14, durationInFrames], [1.24, 1, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          translate: interpolate(frame, [0, durationInFrames], ["0px 30px", "0px -20px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <Interactive.Div name="Imagina" style={{ position: "absolute", left: 0, right: 0, top: 690 }}>
          <Words text="Imagina o seu cliente parando pra ver" at={0} stagger={2} style={{ fontSize: 40, fontWeight: 600, color: "#555" }} />
        </Interactive.Div>
        <Interactive.Div
          name="Gráfico"
          style={{
            position: "absolute",
            left: 445,
            top: 780,
            scale: interpolate(frame, [8, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }), output: "perceptual-scale" }),
            rotate: interpolate(frame, [8, 20, durationInFrames], ["25deg", "0deg", "-6deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 26 }), Easing.linear] }),
            translate: interpolate(frame, [20, durationInFrames], ["0px 0px", "0px -18px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img name="Gráfico 3D" src={icon("chart")} style={{ width: 190, filter: Shadow }} />
        </Interactive.Div>
        <Interactive.Div name="Sua Empresa" style={{ position: "absolute", left: 0, right: 0, top: 1015, display: "flex", justifyContent: "center" }}>
          <Typing text="Sua Empresa" at={11} style={{ fontSize: 118, fontWeight: 700, color: C.ink, letterSpacing: -2 }} />
        </Interactive.Div>
        <Interactive.Div
          name="AQUI"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1170,
            textAlign: "center",
            fontSize: 32,
            fontWeight: 700,
            color: "#111111",
            letterSpacing: interpolate(frame, [22, 38], [44, 18], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
            opacity: interpolate(frame, [22, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          AQUI
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={12} />
    </AbsoluteFill>
  );
};
