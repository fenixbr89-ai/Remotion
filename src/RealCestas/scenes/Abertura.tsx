import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { LightBg } from "../components";
import { Echo, Words, clamp, easeOut } from "../motion";
import { colors, fonts } from "../theme";

const inOut = (
  frame: number,
  a: number,
  b: number,
  from: [number, number],
  to: [number, number],
  dur = 14,
): React.CSSProperties => {
  const x = interpolate(frame, [a, a + dur, b, b + 10], [from[0], 0, 0, to[0]], {
    ...clamp,
    easing: easeOut,
  });
  const y = interpolate(frame, [a, a + dur, b, b + 10], [from[1], 0, 0, to[1]], {
    ...clamp,
    easing: easeOut,
  });
  const blur = interpolate(frame, [a, a + dur * 0.7, b, b + 10], [14, 0, 0, 16], clamp);
  return {
    translate: `${x}px ${y}px`,
    filter: blur > 0.1 ? `blur(${blur}px)` : undefined,
    opacity: interpolate(frame, [a, a + 5, b + 6, b + 10], [0, 1, 1, 0], clamp),
  };
};

const GlassCard: React.FC<{
  src: string;
  style: React.CSSProperties;
  cover?: boolean;
  fill?: number; // 0..1 — preenche o cartão de laranja (transição)
}> = ({ src, style, cover, fill = 0 }) => (
  <div
    style={{
      position: "absolute",
      borderRadius: 34,
      background: "linear-gradient(160deg,#fff 0%,#fbeee4 100%)",
      border: "5px solid #f59a6e",
      boxShadow: "inset 0 0 0 2px #fff,0 30px 60px rgba(140,50,10,.22)",
      padding: cover ? 14 : 30,
      overflow: "hidden",
      ...style,
    }}
  >
    <Img
      src={staticFile(src)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: cover ? "cover" : "contain",
        objectPosition: "50% 60%",
        borderRadius: cover ? 22 : 0,
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(90% 60% at 30% 20%,#ff9a5c 0%,#F26A2B 50%,#c8461b 100%)",
        opacity: fill,
      }}
    />
  </div>
);

const T: React.CSSProperties = {
  position: "absolute",
  left: 0,
  right: 0,
  textAlign: "center",
  color: colors.orangeDark,
};

// 01–04 — abertura contínua: "Neste Natal, presenteie a sua família, seus colaboradores e seus clientes"
export const Abertura: React.FC = () => {
  const frame = useCurrentFrame();

  // Transição final: o cartão do baú cresce até virar o fundo laranja da próxima cena
  const g = interpolate(frame, [222, 240], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const bau = {
    left: interpolate(g, [0, 1], [440, -20]),
    top: interpolate(g, [0, 1], [1080, -20]),
    width: interpolate(g, [0, 1], [580, 1120]),
    height: interpolate(g, [0, 1], [460, 1960]),
    borderRadius: interpolate(g, [0, 1], [34, 0]),
  };

  return (
    <AbsoluteFill>
      <LightBg>
        {/* A — Neste Natal */}
        <div style={{ ...T, top: 860, fontSize: 124, ...inOut(frame, 0, 56, [0, 0], [0, -260]) }}>
          <div style={{ fontFamily: fonts.title, fontWeight: 700, letterSpacing: "-0.02em" }}>
            <span style={{ display: "inline-block", marginRight: "0.25em" }}>
              <Words text="Neste" at={2} style={{ display: "inline-block" }} />
            </span>
            <span
              style={{
                display: "inline-block",
                opacity: interpolate(frame, [10, 16], [0, 1], clamp),
                translate: `${interpolate(frame, [10, 24], [80, 0], { ...clamp, easing: easeOut })}px 0px`,
              }}
            >
              <Echo word="Natal" at={10} color={colors.red} ghost="rgba(179,18,31,.28)" fontSize={124} copies={3} />
            </span>
          </div>
        </div>

        {/* B — presenteie a sua família */}
        <div style={{ ...T, top: 520 }}>
          <Words text="presenteie" at={62} out={130} style={{ fontSize: 72 }} />
          <Words text="a sua *família*" at={68} out={130} style={{ fontSize: 92 }} />
        </div>
        <GlassCard
          src="img/mock_tres.png"
          style={{
            left: 100,
            top: 820,
            width: 880,
            height: 540,
            ...inOut(frame, 66, 128, [0, 700], [-1100, -100], 18),
            rotate: `${interpolate(frame, [66, 90], [6, 0], clamp)}deg`,
          }}
        />

        {/* C — seus colaboradores */}
        <div style={{ ...T, top: 600 }}>
          <Words text="seus *colaboradores*" at={136} out={182} style={{ fontSize: 86 }} />
        </div>
        <GlassCard
          src="img/mock_verde.png"
          style={{ left: 110, top: 800, width: 420, height: 470, rotate: "-3deg", ...inOut(frame, 138, 180, [900, 0], [-1000, 0]) }}
        />
        <GlassCard
          src="img/mock_vermelha.png"
          style={{ left: 570, top: 900, width: 410, height: 460, rotate: "3deg", ...inOut(frame, 143, 180, [900, 0], [-1000, 0]) }}
        />

        {/* D — e seus clientes */}
        <div style={{ ...T, top: 820 }}>
          <Words text="e seus *clientes*" at={188} out={216} style={{ fontSize: 94 }} />
        </div>
        <GlassCard
          src="img/mock_verde.png"
          style={{ left: 60, top: 330, width: 380, height: 420, rotate: "-4deg", ...inOut(frame, 190, 214, [-900, 0], [-400, -900]) }}
        />
        <GlassCard
          cover
          src="img/shot_18extravaganza.jpg"
          fill={interpolate(frame, [224, 236], [0, 1], clamp)}
          style={{
            ...bau,
            rotate: `${interpolate(g, [0, 1], [3, 0])}deg`,
            border: g > 0.9 ? "none" : "5px solid #f59a6e",
            ...(frame < 222 ? inOut(frame, 194, 999, [900, 0], [0, 0]) : {}),
          }}
        />
      </LightBg>
    </AbsoluteFill>
  );
};
