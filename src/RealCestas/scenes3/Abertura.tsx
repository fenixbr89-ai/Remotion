import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Snow } from "../components";
import { Bokeh, CharsPop, MaskLines, Sparkles, clamp, easeIn, easeOut, springy } from "../motion2";
import { colors } from "../theme";

export const CreamBg: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(80% 50% at 50% 70%,#fff6ec 0%,#fbefe2 45%,#f6dfc8 100%)",
      overflow: "hidden",
    }}
  >
    <Bokeh seed="cream" />
    <Snow count={50} color="217,174,91" />
    {children}
  </AbsoluteFill>
);

/** Produto no pedestal: entra girando (como um carrossel) e sai girando. */
const OnStage: React.FC<{ at: number; out: number; children: React.ReactNode }> = ({ at, out, children }) => {
  const frame = useCurrentFrame();
  if (frame < at || frame > out + 10) return null;
  const rotIn = interpolate(frame, [at, at + 14], [-80, 0], { ...clamp, easing: easeOut });
  const rotOut = interpolate(frame, [out, out + 10], [0, 80], { ...clamp, easing: easeIn });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 520,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        gap: 20,
        rotate: `y ${rotIn + rotOut}deg`,
        scale: interpolate(frame, [at, at + 16], [0.6, 1], { ...clamp, easing: springy }) * interpolate(frame, [out, out + 10], [1, 0.8], clamp),
        opacity: interpolate(frame, [at, at + 5, out + 5, out + 10], [0, 1, 1, 0], clamp),
        translate: `0px ${Math.sin(frame / 14) * 8}px`,
      }}
    >
      {children}
    </div>
  );
};

const shadow = "drop-shadow(0 30px 30px rgba(120,50,10,.35))";

// 01–04 — "Neste Natal, presenteie quem faz parte da sua história: a família, os colaboradores e os clientes."
export const Abertura3: React.FC = () => {
  const frame = useCurrentFrame();
  // "Neste Natal" nasce grande no centro e sobe para virar o título da abertura
  const k = interpolate(frame, [54, 70], [0, 1], { ...clamp, easing: easeOut });
  return (
    <CreamBg>
      <div style={{ perspective: 1800, position: "absolute", inset: 0 }}>
        {/* Pedestal */}
        <div
          style={{
            position: "absolute",
            left: 140,
            width: 800,
            bottom: 380,
            height: 180,
            borderRadius: "50%",
            background: "radial-gradient(closest-side,#ffffff 0%,#fbe6d2 60%,rgba(251,230,210,0) 100%)",
            opacity: interpolate(frame, [60, 74], [0, 1], clamp),
            scale: interpolate(frame, [60, 76], [0.4, 1], { ...clamp, easing: easeOut }),
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 200,
            width: 680,
            bottom: 470,
            height: 60,
            borderRadius: "50%",
            background: "rgba(120,50,10,.18)",
            filter: "blur(16px)",
            opacity: interpolate(frame, [60, 74], [0, 1], clamp),
          }}
        />

        {/* Título */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            textAlign: "center",
            top: interpolate(k, [0, 1], [820, 210]),
            scale: interpolate(k, [0, 1], [1, 0.62]),
          }}
        >
          <CharsPop
            text="Neste Natal"
            at={2}
            style={{ fontSize: 150, color: colors.orangeDark }}
            colors={(i) => (i >= 6 ? colors.red : undefined)}
          />
          {/* traço dourado sob "Natal" */}
          <svg width="420" height="40" viewBox="0 0 420 40" style={{ marginLeft: 240, marginTop: -10, overflow: "visible" }}>
            <path
              d="M5 25 C 120 5, 300 5, 415 22"
              fill="none"
              stroke="#d9ae5b"
              strokeWidth={10}
              strokeLinecap="round"
              strokeDasharray={430}
              strokeDashoffset={interpolate(frame, [22, 38], [430, 0], { ...clamp, easing: easeOut })}
            />
          </svg>
        </div>
        <Sparkles x={700} y={880} at={24} />

        {/* Subtítulo fixo */}
        <div style={{ position: "absolute", top: 420, left: 0, right: 0 }}>
          <MaskLines text="presenteie" at={62} out={228} color={colors.orangeDark} fontSize={62} />
        </div>

        {/* Palavra que troca */}
        <div style={{ position: "absolute", top: 510, left: 0, right: 0 }}>
          <MaskLines text="a sua *família*" at={68} out={128} color={colors.orangeDark} marker={colors.red} fontSize={104} />
        </div>
        <div style={{ position: "absolute", top: 510, left: 0, right: 0 }}>
          <MaskLines text="seus *colaboradores*" at={136} out={180} color={colors.orangeDark} marker={colors.red} fontSize={94} />
        </div>
        <div style={{ position: "absolute", top: 510, left: 0, right: 0 }}>
          <MaskLines text="e seus *clientes*" at={186} out={228} color={colors.orangeDark} marker={colors.red} fontSize={104} />
        </div>

        {/* Produtos no pedestal */}
        <OnStage at={70} out={128}>
          <Img src={staticFile("img/mock_tres.png")} style={{ width: 900, filter: shadow }} />
        </OnStage>
        <OnStage at={136} out={180}>
          <Img src={staticFile("img/mock_verde.png")} style={{ width: 430, filter: shadow, rotate: "-4deg" }} />
          <Img src={staticFile("img/mock_vermelha.png")} style={{ width: 430, filter: shadow, rotate: "4deg" }} />
        </OnStage>
        <OnStage at={186} out={240}>
          <div
            style={{
              width: 640,
              height: 520,
              borderRadius: 40,
              overflow: "hidden",
              border: "8px solid #fff",
              boxShadow: "0 30px 60px rgba(120,50,10,.3)",
            }}
          >
            <Img src={staticFile("img/shot_18extravaganza.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 60%" }} />
          </div>
        </OnStage>
        <Sparkles x={540} y={1150} at={74} count={18} radius={420} />
        <Sparkles x={540} y={1150} at={140} count={18} radius={420} />
        <Sparkles x={540} y={1150} at={190} count={18} radius={420} />
      </div>
    </CreamBg>
  );
};
