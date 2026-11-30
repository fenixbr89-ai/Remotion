import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DarkBg, icon, Img, PlayIcon, DepthLayer } from "../theme";

export type CardSceneProps = {
  n: string;
  icon: string;
  top: string;
  topSize: number;
  main: string[];
  mainColor: string;
  mainSize: number;
  sub?: string;
  /** First card: the yellow diagonal sweeps in. */
  first?: boolean;
  /** Speed lines for "Movimento". */
  speed?: boolean;
};

/** Shared layout for scenes 08–10: dark grid, yellow diagonal and a 3D card. */
export const CardScene: React.FC<CardSceneProps> = (p) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily: "Poppins" }}>
      <DarkBg grid shapes={false} />
      <Interactive.Div
        name="Câmera"
        style={{
          position: "absolute",
          inset: 0,
          transform: `perspective(1800px) rotateX(${interpolate(frame, [0, 16, durationInFrames], [24, 8, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg) rotateY(${interpolate(frame, [0, 16, durationInFrames], [-34, -12, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] })}deg)`,
          scale: interpolate(frame, [0, 14, durationInFrames], [1.36, 1, 1.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear], output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 14, durationInFrames], ["-2deg", "0deg", "1deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear] }),
        }}
      >
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <polygon
            points="-200,1620 1280,145 1280,2200 -200,2200"
            fill="#F2C40C"
            transform={`translate(${p.first ? interpolate(frame, [0, 14], [900, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }) : 0} ${p.first ? interpolate(frame, [0, 14], [900, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }) : 0})`}
          />
        </svg>
        {p.speed
          ? [
              { x: 0, y: 420, w: 420, d: 0 },
              { x: 90, y: 480, w: 300, d: 8 },
              { x: 600, y: 1590, w: 480, d: 4 },
              { x: 420, y: 1660, w: 300, d: 12 },
            ].map((l, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: l.x,
                  top: l.y,
                  width: l.w,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: "white",
                  translate: `${interpolate((frame + l.d) % 20, [0, 20], [-200, 200])}px 0px`,
                  opacity: interpolate((frame + l.d) % 20, [0, 10, 20], [0, 1, 0]),
                }}
              />
            ))
          : null}
        <Interactive.Div
          name="Número"
          style={{
            position: "absolute",
            left: 150,
            top: 600,
            fontSize: 84,
            fontWeight: 700,
            color: "white",
            scale: interpolate(frame, [2, 12], [1.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 12 }), output: "perceptual-scale" }),
            opacity: interpolate(frame, [2, 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {p.n}
        </Interactive.Div>
        <Interactive.Div
          name="Card"
          style={{
            position: "absolute",
            left: 240,
            top: 660,
            width: 630,
            height: 550,
            translate: interpolate(frame, [0, 14], [p.first ? "0px 260px" : "0px 0px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
            opacity: interpolate(frame, [0, 6], [p.first ? 0 : 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `perspective(1400px) rotateY(${interpolate(frame, [0, durationInFrames], [-12, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}deg) rotateX(${interpolate(frame, [0, durationInFrames], [10, -4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}deg)`,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 40,
              background: "linear-gradient(160deg, #2A241B, #1E1A14 55%, #15120E)",
              border: "2px solid rgba(242,196,12,0.35)",
              boxShadow: "0 50px 80px rgba(0,0,0,0.45)",
              rotate: "-1.5deg",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              textAlign: "center",
              lineHeight: 1,
            }}
          >
            <Interactive.Div
              name="Ícone do card"
              style={{
                scale: interpolate(frame, [6, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 9 }), output: "perceptual-scale" }),
                rotate: interpolate(frame, [6, 18, durationInFrames], ["-30deg", "0deg", "8deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 9 }), Easing.linear] }),
              }}
            >
              <Img name="Ícone 3D" src={icon(p.icon)} style={{ width: 140, filter: "drop-shadow(0 12px 16px rgba(0,0,0,0.4))" }} />
            </Interactive.Div>
            <div style={{ fontSize: p.topSize, fontWeight: 600, color: "white", marginTop: 6 }}>{p.top}</div>
            {p.main.map((m, i) => (
              <div
                key={m}
                style={{
                  fontSize: p.mainSize,
                  fontWeight: 800,
                  color: p.mainColor,
                  scale: interpolate(frame, [9 + i * 3, 19 + i * 3], [1.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 12 }) }),
                  opacity: interpolate(frame, [9 + i * 3, 13 + i * 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  filter: `blur(${interpolate(frame, [9 + i * 3, 16 + i * 3], [14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
                }}
              >
                {m}
              </div>
            ))}
            {p.sub ? (
              <div style={{ fontSize: 28, fontWeight: 500, color: "#B9B2A6", marginTop: 12, opacity: interpolate(frame, [14, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
                {p.sub}
              </div>
            ) : null}
          </div>
        </Interactive.Div>
        <Interactive.Div
          name="Botão play"
          style={{
            position: "absolute",
            left: 800,
            top: 600,
            width: 118,
            height: 118,
            borderRadius: "50%",
            backgroundColor: "#151515",
            border: "4px solid white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: interpolate(frame, [8, 18, 30, 34, 38], [0, 1, 1, 1.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: [Easing.spring({ damping: 10 }), Easing.linear, Easing.bezier(0.16, 1, 0.3, 1), Easing.bezier(0.16, 1, 0.3, 1)], output: "perceptual-scale" }),
          }}
        >
          <PlayIcon size={48} />
        </Interactive.Div>
      </Interactive.Div>
      <DepthLayer seed={21} />
    </AbsoluteFill>
  );
};
