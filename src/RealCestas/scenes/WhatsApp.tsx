import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { Monitor, Snow, WhatsIcon, enter, orangeBg, pop } from "../components";
import { colors, fonts } from "../theme";

// 12 — A solicitação chega no WhatsApp
export const WhatsApp: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Monitor screenBg={orangeBg}>
      <Snow count={60} />
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: fonts.title,
          fontWeight: 700,
          fontSize: 58,
          color: "#fff",
          lineHeight: 1.15,
          ...enter(frame, 0, 14),
        }}
      >
        e o seu pedido chega
        <br />
        direto no nosso WhatsApp
      </div>
      <div
        style={{
          position: "absolute",
          zIndex: 2,
          left: 110,
          top: 330,
          width: 680,
          height: 1000,
          borderRadius: 40,
          background: "#111",
          overflow: "hidden",
          boxShadow: "0 40px 80px rgba(0,0,0,.45)",
          fontFamily: fonts.ui,
          ...enter(frame, 6, 16, 200),
        }}
      >
        <div style={{ background: "#262626", padding: "26px 28px", display: "flex", gap: 18, alignItems: "center", color: "#fff" }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Img src={staticFile("img/symbol.png")} style={{ width: 52 }} />
          </div>
          <div>
            <div style={{ fontSize: 32, fontWeight: 800 }}>Real Cestas</div>
            <div style={{ fontSize: 22, color: "#9a9a9a" }}>online</div>
          </div>
        </div>
        <div style={{ padding: "30px 24px", display: "grid", gap: 22 }}>
          <div
            style={{
              justifySelf: "end",
              maxWidth: "84%",
              background: "#005c4b",
              color: "#e9edef",
              borderRadius: "20px 4px 20px 20px",
              padding: "18px 22px",
              fontSize: 26,
              lineHeight: 1.45,
              transformOrigin: "100% 0%",
              ...pop(frame, 24, 16),
            }}
          >
            Olá! Gostaria de um orçamento 🎄
            <br />
            <b>Nome / Empresa:</b> Exemplo Ltda.
            <br />
            <b>Telefone:</b> (11) 9XXXX-XXXX
            <br />
            <b>E-mail:</b> contato@exemplo.com.br
            <br />
            <b>Observações:</b> 20 Cestas Lealdade para a nossa equipe
          </div>
          <div
            style={{
              maxWidth: "82%",
              background: "#262626",
              color: "#e9edef",
              borderRadius: "4px 20px 20px 20px",
              padding: "18px 22px",
              fontSize: 26,
              transformOrigin: "0% 0%",
              ...pop(frame, 96, 16),
            }}
          >
            Olá! 😊 Recebemos sua solicitação. Já vamos te passar o orçamento!
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 70,
          top: 1400,
          background: "#fff",
          borderRadius: 30,
          padding: 24,
          display: "flex",
          gap: 20,
          alignItems: "center",
          justifyContent: "center",
          color: colors.orangeDark,
          fontFamily: fonts.ui,
          fontSize: 54,
          fontWeight: 900,
          boxShadow: "0 20px 40px rgba(0,0,0,.3)",
          ...enter(frame, 40, 14),
        }}
      >
        <WhatsIcon size={56} />
        (11) 92746-9715
      </div>
    </Monitor>
  );
};
