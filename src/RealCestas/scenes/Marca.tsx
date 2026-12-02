import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { LogoBadge, Snow, WhatsIcon } from "../components";
import { Words, ZoomIn, ZoomOut, clamp, easeOut } from "../motion";
import { colors, fonts } from "../theme";

export const OrangeBg: React.FC<{ children?: React.ReactNode; gold?: boolean }> = ({ children, gold }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(90% 60% at ${30 + Math.sin(frame / 40) * 10}% ${20 + Math.cos(frame / 50) * 6}%,#ff9a5c 0%,#F26A2B 50%,#c8461b 100%)`,
        overflow: "hidden",
      }}
    >
      <Snow count={110} gold={gold} />
      {children}
    </AbsoluteFill>
  );
};

const Column: React.FC<{ children: React.ReactNode; gap: number }> = ({ children, gap }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      gap,
    }}
  >
    {children}
  </div>
);

const Trio: React.FC<{ width: number; at: number }> = ({ width, at }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        translate: `0px ${interpolate(frame, [at, at + 18], [500, 0], { ...clamp, easing: easeOut }) + Math.sin(frame / 20) * 6}px`,
        filter: `blur(${interpolate(frame, [at, at + 12], [16, 0], clamp)}px)`,
        opacity: interpolate(frame, [at, at + 6], [0, 1], clamp),
        rotate: `${interpolate(frame, [at, at + 18], [-6, 0], clamp)}deg`,
      }}
    >
      <Img
        src={staticFile("img/mock_tres.png")}
        style={{ width, display: "block", filter: "drop-shadow(0 30px 40px rgba(0,0,0,.4))" }}
      />
    </div>
  );
};

const Badge: React.FC<{ at: number; width: number }> = ({ at, width }) => {
  const frame = useCurrentFrame();
  return (
    <LogoBadge
      width={width}
      style={{
        opacity: interpolate(frame, [at, at + 5], [0, 1], clamp),
        scale: interpolate(frame, [at, at + 20], [0.3, 1], { ...clamp, easing: Easing.spring({ damping: 11 }) }),
        rotate: `${interpolate(frame, [at, at + 20], [-12, 0], { ...clamp, easing: easeOut })}deg`,
        filter: `blur(${interpolate(frame, [at, at + 8], [12, 0], clamp)}px)`,
      }}
    />
  );
};

const white: React.CSSProperties = { color: "#fff" };

// 05 — "Conheça a Real Cestas" (continua do cartão que virou fundo)
export const Conheca: React.FC = () => (
  <OrangeBg>
    <ZoomOut end={69}>
      <Column gap={36}>
        <Words text="Conheça a" at={2} style={{ ...white, fontSize: 64 }} />
        <Badge at={8} width={230} />
        <Trio width={760} at={16} />
      </Column>
    </ZoomOut>
  </OrangeBg>
);

// 06 — "Aqui, você faz seu pedido em poucos minutos"
export const PoucosMinutos: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [30, 46], [100, 0], { ...clamp, easing: easeOut });
  return (
    <OrangeBg>
      <ZoomIn>
        <ZoomOut end={84}>
          <div
            style={{
              position: "absolute",
              top: 1040,
              left: interpolate(frame, [0, 84], [250, -900]),
              fontFamily: fonts.title,
              fontWeight: 700,
              fontSize: 340,
              color: "rgba(255,255,255,.28)",
              filter: "blur(14px)",
              whiteSpace: "nowrap",
            }}
          >
            poucos minutos
          </div>
          <div style={{ position: "absolute", top: 640, left: 0, right: 0, textAlign: "center" }}>
            <Words text={"Aqui, você faz\nseu pedido em"} at={2} style={{ ...white, fontSize: 80 }} />
            <div style={{ position: "relative", display: "inline-block", marginTop: 18 }}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  border: "6px solid #fff",
                  borderRadius: 999,
                  clipPath: `inset(0 ${draw}% 0 0)`,
                }}
              />
              <Words text="poucos minutos" at={26} style={{ ...white, fontSize: 80, padding: "6px 22px 16px 40px" }} />
            </div>
          </div>
        </ZoomOut>
      </ZoomIn>
    </OrangeBg>
  );
};

// 13 — "Viu como é fácil?"
export const ViuComo: React.FC = () => (
  <OrangeBg>
    <ZoomIn>
      <ZoomOut end={54}>
        <Column gap={70}>
          <Words text={"Viu como\né *fácil?*"} at={2} accent="#ffe2a6" style={{ ...white, fontSize: 104 }} />
          <Trio width={780} at={10} />
        </Column>
      </ZoomOut>
    </ZoomIn>
  </OrangeBg>
);

// 14 — Assinatura
export const Assinatura: React.FC = () => {
  const frame = useCurrentFrame();
  const rise = (at: number): React.CSSProperties => ({
    opacity: interpolate(frame, [at, at + 6], [0, 1], clamp),
    translate: `0px ${interpolate(frame, [at, at + 14], [80, 0], { ...clamp, easing: easeOut })}px`,
    filter: `blur(${interpolate(frame, [at, at + 10], [12, 0], clamp)}px)`,
  });
  return (
    <OrangeBg gold>
      <ZoomIn>
        <Column gap={34}>
          <Badge at={2} width={190} />
          <Words text={"há mais de 26 anos\nalimentando histórias"} at={44} stagger={2} style={{ ...white, fontSize: 44 }} />
          <Trio width={700} at={12} />
          <div
            style={{
              fontFamily: fonts.script,
              fontSize: 110,
              color: "#ffe2a6",
              lineHeight: 1,
              ...rise(150),
              scale: interpolate(frame, [150, 170], [0.7, 1], { ...clamp, easing: Easing.spring({ damping: 10 }) }),
            }}
          >
            Boas Festas!
          </div>
          <div style={{ width: 760, display: "grid", gap: 20 }}>
            <div
              style={{
                background: "#fff",
                borderRadius: 26,
                padding: "22px 30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 20,
                color: colors.orangeDark,
                fontFamily: fonts.ui,
                fontSize: 46,
                fontWeight: 900,
                ...rise(70),
              }}
            >
              <WhatsIcon size={64} />
              (11) 92746-9715
            </div>
            <div
              style={{
                background: colors.wine,
                borderRadius: 26,
                padding: "26px 30px",
                color: "#fff",
                fontFamily: fonts.ui,
                fontSize: 44,
                fontWeight: 900,
                ...rise(78),
              }}
            >
              www.realcestas.com.br
            </div>
          </div>
        </Column>
      </ZoomIn>
    </OrangeBg>
  );
};
