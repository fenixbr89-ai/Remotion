import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { icon, Img, LightBg, Shadow, Words, DepthLayer } from "../theme";

/** 15 — "Os 10 primeiros GRÁTIS que me seguirem e comentarem MOTION" */
export const C15DezPrimeiros: React.FC = () => {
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
          scale: interpolate(frame, [0, 14, durationInFrames], [1.26, 1, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["2deg", "0deg", "-1deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <circle
            cx={540}
            cy={990}
            r={390}
            stroke="#F2C40C"
            strokeWidth={5}
            fill="none"
            strokeDasharray={2451}
            strokeDashoffset={interpolate(frame, [0, 22], [2451, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) })}
            transform="rotate(-90 540 990)"
          />
        </svg>
        <Interactive.Div
          name="Escudo"
          style={{
            position: "absolute",
            left: 425,
            top: 505,
            translate: interpolate(frame, [2, 16, durationInFrames], ["0px -260px", "0px 0px", "0px -16px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 11 }), Easing.linear] }),
            transform: `perspective(900px) rotateY(${interpolate(frame, [2, 18, durationInFrames], [-180, 0, 18], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
          }}
        >
          <Img name="Escudo 3D" src={icon("shield")} style={{ width: 230, filter: Shadow }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 30, fontSize: 100, fontWeight: 800, color: "#F2C40C", letterSpacing: -4 }}>
            10
          </div>
        </Interactive.Div>
        <Interactive.Div
          name="Preço riscado"
          style={{ position: "absolute", left: 0, right: 0, top: 905, display: "flex", justifyContent: "center", opacity: interpolate(frame, [6, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}
        >
          <div style={{ position: "relative", fontSize: 38, fontWeight: 600, color: "#888" }}>
            R$ 100 – R$ 300
            <Interactive.Div
              name="Risco"
              style={{
                position: "absolute",
                left: -6,
                right: -6,
                top: "52%",
                height: 5,
                backgroundColor: "#E0322B",
                rotate: "-4deg",
                borderRadius: 3,
                transformOrigin: "left",
                scale: interpolate(frame, [14, 24], ["0 1", "1 1"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
              }}
            />
          </div>
        </Interactive.Div>
        <Interactive.Div name="Os 10 primeiros" style={{ position: "absolute", left: 0, right: 0, top: 965 }}>
          <Words text="Os 10 primeiros" at={16} style={{ fontSize: 54, fontWeight: 700, color: "#111111" }} />
        </Interactive.Div>
        <Interactive.Div
          name="GRÁTIS"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1030,
            textAlign: "center",
            fontSize: 150,
            fontWeight: 800,
            color: "#F2C40C",
            letterSpacing: -2,
            scale: interpolate(frame, [22, 34], [1.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 12 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [22, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: `blur(${interpolate(frame, [22, 30], [22, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          GRÁTIS
        </Interactive.Div>
        <Interactive.Div name="que me seguirem" style={{ position: "absolute", left: 0, right: 0, top: 1420 }}>
          <Words text="que me seguirem e comentarem" at={34} stagger={2} style={{ fontSize: 44, fontWeight: 600, color: "#111111" }} />
        </Interactive.Div>
        <Interactive.Div
          name="MOTION no meu último vídeo"
          style={{ position: "absolute", left: 0, right: 0, top: 1490, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, fontSize: 54, fontWeight: 700, color: "#111111", opacity: interpolate(frame, [40, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}
        >
          <span style={{ position: "relative", padding: "4px 12px" }}>
            <Interactive.Div
              name="Marca-texto MOTION"
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "#F2C40C",
                borderRadius: 6,
                transformOrigin: "left",
                scale: interpolate(frame, [42, 52], ["0 1", "1 1"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
              }}
            />
            <span style={{ position: "relative", fontWeight: 800 }}>MOTION</span>
          </span>
          no meu último vídeo
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={14} />
    </AbsoluteFill>
  );
};
