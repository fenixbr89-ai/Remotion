import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, icon, Img, LightBg, Shadow, Typing, Words, DepthLayer, camPath } from "../theme";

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
          ...camPath(frame, durationInFrames, [[0, 300, 715, 2.2], [14, 780, 715, 2.2], [18, 540, 875, 1.6], [22, 330, 1080, 1.35], [36, 750, 1080, 1.35], [42, 540, 1190, 1.6], [58, 540, 960, 1.0], [84, 540, 960, 1.0]]),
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
