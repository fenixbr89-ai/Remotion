import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Counter, icon, Img, LightBg, Shadow, Words, DepthLayer } from "../theme";

/** 14 — "Hoje, um vídeo motion sai em média de R$100 a R$300" */
export const C14Precos: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily: "Poppins" }}>
      <LightBg tint="#F6F3EC" shapes={false} />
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
        <Interactive.Div
          name="Cifrão pequeno"
          style={{
            position: "absolute",
            left: 50,
            top: 200,
            translate: interpolate(frame, [4, 16, durationInFrames], ["-300px 0px", "0px 0px", "0px -40px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
            rotate: interpolate(frame, [4, durationInFrames], ["-30deg", "-4deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `perspective(900px) rotateY(${interpolate(frame, [4, durationInFrames], [-40, 30], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}deg)`,
          }}
        >
          <Img name="Cifrão 3D A" src={icon("dollar")} style={{ width: 190, filter: Shadow }} />
        </Interactive.Div>
        <Interactive.Div
          name="Cifrão desfocado"
          style={{
            position: "absolute",
            left: 720,
            top: 180,
            filter: "blur(4px)",
            opacity: interpolate(frame, [6, 14], [0, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [6, durationInFrames], ["0px 30px", "0px -50px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            rotate: interpolate(frame, [6, durationInFrames], ["14deg", "-10deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img name="Cifrão 3D B" src={icon("dollar")} style={{ width: 150 }} />
        </Interactive.Div>
        <Interactive.Div
          name="Cifrão grande"
          style={{
            position: "absolute",
            left: 640,
            top: 1220,
            translate: interpolate(frame, [8, 22, durationInFrames], ["300px 300px", "0px 0px", "-10px -40px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
            rotate: interpolate(frame, [8, durationInFrames], ["40deg", "10deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `perspective(900px) rotateY(${interpolate(frame, [8, 24, durationInFrames], [360, 0, -30], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
          }}
        >
          <Img name="Cifrão 3D C" src={icon("dollar")} style={{ width: 300, filter: Shadow }} />
        </Interactive.Div>
        <Interactive.Div name="Hoje" style={{ position: "absolute", left: 0, right: 0, top: 740 }}>
          <Words text="Hoje, um vídeo motion" at={0} stagger={2} style={{ fontSize: 48, fontWeight: 600, color: "#111111" }} />
        </Interactive.Div>
        <Interactive.Div name="sai em média" style={{ position: "absolute", left: 0, right: 0, top: 808 }}>
          <Words text="sai em média de ↗" at={6} stagger={2} style={{ fontSize: 48, fontWeight: 600, color: "#111111" }} />
        </Interactive.Div>
        <Interactive.Div
          name="R$ 100"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 895,
            textAlign: "center",
            fontSize: 130,
            fontWeight: 800,
            color: "#111111",
            scale: interpolate(frame, [12, 24], [1.06, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [12, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Counter from={0} to={100} at={12} dur={16} prefix="R$ " />
        </Interactive.Div>
        <Interactive.Div
          name="a"
          style={{ position: "absolute", left: 0, right: 0, top: 1050, textAlign: "center", fontSize: 44, fontWeight: 600, color: "#111111", opacity: interpolate(frame, [22, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}
        >
          a
        </Interactive.Div>
        <Interactive.Div
          name="R$ 300"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1105,
            textAlign: "center",
            fontSize: 130,
            fontWeight: 800,
            color: "#111111",
            scale: interpolate(frame, [24, 36], [1.06, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 26 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [24, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Counter from={0} to={300} at={24} dur={16} prefix="R$ " />
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={13} />
    </AbsoluteFill>
  );
};
