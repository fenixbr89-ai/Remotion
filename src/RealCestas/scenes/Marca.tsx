import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { LogoBadge, Monitor, Snow, WhatsIcon, enter, orangeBg, pop } from "../components";
import { colors, fonts } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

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
      zIndex: 1,
    }}
  >
    {children}
  </div>
);

const q: React.CSSProperties = {
  fontFamily: fonts.title,
  fontWeight: 700,
  letterSpacing: "-0.02em",
  color: "#fff",
  lineHeight: 1.12,
};

const Trio: React.FC<{ width: number; at: number }> = ({ width, at }) => {
  const frame = useCurrentFrame();
  return (
    <div style={enter(frame, at, 18, 160)}>
      <Img
        src={staticFile("img/mock_tres.png")}
        style={{ width, display: "block", filter: "drop-shadow(0 30px 40px rgba(0,0,0,.4))" }}
      />
    </div>
  );
};

// 05 — "Conheça a Real Cestas"
export const Conheca: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Monitor screenBg={orangeBg}>
      <Snow count={90} />
      <Column gap={36}>
        <div style={{ ...q, fontSize: 60, ...enter(frame, 0, 12) }}>Conheça a</div>
        <LogoBadge width={230} style={pop(frame, 6, 20)} />
        <Trio width={760} at={14} />
      </Column>
    </Monitor>
  );
};

// 06 — "Aqui, você faz seu pedido em poucos minutos"
export const PoucosMinutos: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Monitor screenBg={orangeBg}>
      <Snow count={90} />
      <div
        style={{
          ...q,
          position: "absolute",
          top: 880,
          left: interpolate(frame, [0, 84], [200, -500]),
          fontSize: 330,
          color: "rgba(255,255,255,.3)",
          filter: "blur(14px)",
          whiteSpace: "nowrap",
        }}
      >
        poucos minutos
      </div>
      <div style={{ position: "absolute", top: 540, left: 0, right: 0, textAlign: "center", fontSize: 72, ...q }}>
        <div style={enter(frame, 0, 12)}>Aqui, você faz</div>
        <div style={enter(frame, 8, 12)}>seu pedido em</div>
        <div style={{ marginTop: 14, ...pop(frame, 26, 18) }}>
          <span
            style={{
              display: "inline-block",
              border: "5px solid #fff",
              borderRadius: 999,
              padding: "4px 26px 12px",
            }}
          >
            poucos minutos
          </span>
        </div>
      </div>
    </Monitor>
  );
};

// 13 — "Viu como é fácil?"
export const ViuComo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Monitor screenBg={orangeBg}>
      <Snow count={120} />
      <Column gap={70}>
        <div style={{ ...q, fontSize: 96, ...pop(frame, 0, 16) }}>
          Viu como
          <br />é fácil?
        </div>
        <Trio width={780} at={8} />
      </Column>
    </Monitor>
  );
};

// 14 — Assinatura
export const Assinatura: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Monitor screenBg={orangeBg}>
      <Snow count={140} gold />
      <Column gap={34}>
        <LogoBadge width={190} style={pop(frame, 0, 20)} />
        <div style={{ ...q, fontSize: 42, ...enter(frame, 44, 14) }}>
          há mais de 26 anos
          <br />
          alimentando histórias
        </div>
        <Trio width={700} at={10} />
        <div
          style={{
            fontFamily: fonts.script,
            fontSize: 104,
            color: "#ffe2a6",
            lineHeight: 1,
            ...enter(frame, 150, 18),
            scale: interpolate(frame, [150, 170], [0.85, 1], clamp),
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
              ...enter(frame, 70, 14),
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
              ...enter(frame, 78, 14),
            }}
          >
            www.realcestas.com.br
          </div>
        </div>
      </Column>
    </Monitor>
  );
};
