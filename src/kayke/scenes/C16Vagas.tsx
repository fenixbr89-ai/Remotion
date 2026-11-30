import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { icon, Img, LightBg, PlayIcon, DepthLayer } from "../theme";

const VagaPill: React.FC<{ label: string; at: number; opacity: number }> = ({ label, at, opacity }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width: 700,
        height: 110,
        borderRadius: 22,
        backgroundColor: "#E4E4E4",
        display: "flex",
        alignItems: "center",
        gap: 24,
        paddingLeft: 30,
        opacity: interpolate(frame, [at, at + 8], [0, opacity], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        translate: `0px ${interpolate(frame, [at, at + 12], [80, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) })}px`,
      }}
    >
      <div style={{ width: 56, height: 56, borderRadius: 14, backgroundColor: "#BDBDBD" }} />
      <span style={{ fontSize: 44, fontWeight: 600, color: "#555" }}>{label}</span>
    </div>
  );
};

/** 16 — "Sua vaga" click, "Vaga 9/10, 8/10, 7/10", "Só 10." */
export const C16Vagas: React.FC = () => {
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
          translate: interpolate(frame, [0, durationInFrames], ["0px 40px", "0px -30px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <Interactive.Div name="Lista de vagas" style={{ position: "absolute", left: 190, top: 790, display: "flex", flexDirection: "column", gap: 60 }}>
          <VagaPill label="Vaga 9 / 10" at={4} opacity={0.9} />
          <VagaPill label="Vaga 8 / 10" at={7} opacity={0.6} />
          <VagaPill label="Vaga 7 / 10" at={10} opacity={0.3} />
        </Interactive.Div>
        <Interactive.Div
          name="Botão Sua vaga"
          style={{
            position: "absolute",
            left: 150,
            top: 610,
            width: 780,
            height: 150,
            borderRadius: 26,
            backgroundColor: "#F2C40C",
            boxShadow: "0 24px 40px rgba(242,196,12,0.35)",
            display: "flex",
            alignItems: "center",
            gap: 28,
            paddingLeft: 34,
            scale: interpolate(frame, [0, 12, 26, 29, 34], [0.5, 1, 1, 0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 12 }), Easing.linear, Easing.bezier(0.16, 1, 0.3, 1), Easing.spring({ damping: 10 })], output: "perceptual-scale" }),
            opacity: interpolate(frame, [0, 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ width: 76, height: 76, borderRadius: 18, backgroundColor: "#111111", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <PlayIcon size={40} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span style={{ fontSize: 62, fontWeight: 700, color: "#111111" }}>Sua vaga</span>
            <span style={{ fontSize: 24, fontWeight: 500, color: "#4a3d00", marginTop: 6 }}>só 10 vagas grátis</span>
          </div>
        </Interactive.Div>
        <Interactive.Div
          name="Onda do clique"
          style={{
            position: "absolute",
            left: 800,
            top: 590,
            width: 120,
            height: 120,
            borderRadius: "50%",
            border: "5px solid #111111",
            opacity: interpolate(frame, [26, 27, 38], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            scale: interpolate(frame, [26, 38], [0.4, 1.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1), output: "perceptual-scale" }),
          }}
        />
        <Interactive.Div
          name="Cursor"
          style={{
            position: "absolute",
            left: 840,
            top: 612,
            translate: interpolate(frame, [10, 26], ["200px 400px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.33, 1, 0.68, 1) }),
            scale: interpolate(frame, [26, 28, 32], [1, 0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            opacity: interpolate(frame, [8, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img name="Cursor 3D" src={icon("pointer")} style={{ width: 150, filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.3))" }} />
        </Interactive.Div>
        <Interactive.Div
          name="Só 10"
          style={{ position: "absolute", left: 0, right: 0, top: 1400, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, fontSize: 64, fontWeight: 700, color: "#111111", opacity: interpolate(frame, [30, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: interpolate(frame, [30, 40], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }) }}
        >
          Só
          <span style={{ position: "relative", padding: "0 10px", marginRight: -14 }}>
            <Interactive.Div
              name="Marca-texto 10"
              style={{ position: "absolute", inset: 0, backgroundColor: "#F2C40C", borderRadius: 6, transformOrigin: "left", scale: interpolate(frame, [32, 42], ["0 1", "1 1"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }) }}
            />
            <span style={{ position: "relative" }}>10</span>
          </span>
          <span>.</span>
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={15} />
    </AbsoluteFill>
  );
};
