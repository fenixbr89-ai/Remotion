import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { WhatsIcon } from "../components";
import { Words, ZoomOut, clamp, easeOut } from "../motion";
import { colors, fonts } from "../theme";
import { OrangeBg } from "./Marca";

const Typing: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  return (
    <div style={{ background: "#262626", borderRadius: "4px 20px 20px 20px", padding: "20px 24px", display: "flex", gap: 10, width: 120 }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: "#9a9a9a",
            translate: `0px ${Math.sin((frame - from) / 3 - i) * 5}px`,
          }}
        />
      ))}
    </div>
  );
};

const bubble = (frame: number, at: number, origin: string): React.CSSProperties => ({
  opacity: interpolate(frame, [at, at + 4], [0, 1], clamp),
  scale: interpolate(frame, [at, at + 14], [0.4, 1], { ...clamp, easing: Easing.spring({ damping: 12 }) }),
  transformOrigin: origin,
});

// 12 — A solicitação chega no WhatsApp
export const WhatsApp: React.FC = () => {
  const frame = useCurrentFrame();
  // Ícone grande (continuação da transição) sobe e encolhe
  const k = interpolate(frame, [0, 16], [0, 1], { ...clamp, easing: easeOut });
  return (
    <OrangeBg>
      <ZoomOut end={207}>
        <div
          style={{
            position: "absolute",
            left: 540 - 70 * (1 - k) - 40 * k,
            top: 960 - 70 * (1 - k) - 870 * k,
            opacity: interpolate(frame, [12, 18], [1, 0], clamp),
          }}
        >
          <WhatsIcon size={140 - 60 * k} />
        </div>
        <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center" }}>
          <Words
            text={"e o seu pedido chega\ndireto no nosso *WhatsApp*"}
            at={8}
            accent="#ffe2a6"
            style={{ color: "#fff", fontSize: 66 }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 150,
            top: 380,
            width: 780,
            height: 1160,
            borderRadius: 48,
            background: "#111",
            overflow: "hidden",
            boxShadow: "0 40px 80px rgba(0,0,0,.45)",
            fontFamily: fonts.ui,
            translate: `0px ${interpolate(frame, [10, 30], [1400, 0], { ...clamp, easing: easeOut })}px`,
            rotate: `${interpolate(frame, [10, 30], [8, 0], clamp)}deg`,
            scale: interpolate(frame, [30, 200], [1, 1.04]),
          }}
        >
          <div style={{ background: "#262626", padding: "30px 32px", display: "flex", gap: 20, alignItems: "center", color: "#fff" }}>
            <div style={{ width: 84, height: 84, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Img src={staticFile("img/symbol.png")} style={{ width: 60 }} />
            </div>
            <div>
              <div style={{ fontSize: 38, fontWeight: 800 }}>Real Cestas</div>
              <div style={{ fontSize: 26, color: "#9a9a9a" }}>{frame > 70 && frame < 96 ? "digitando..." : "online"}</div>
            </div>
          </div>
          <div style={{ padding: "34px 28px", display: "grid", gap: 26 }}>
            <div
              style={{
                justifySelf: "end",
                maxWidth: "86%",
                background: "#005c4b",
                color: "#e9edef",
                borderRadius: "22px 4px 22px 22px",
                padding: "20px 26px",
                fontSize: 31,
                lineHeight: 1.45,
                ...bubble(frame, 28, "100% 0%"),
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
            <Typing from={66} to={96} />
            {frame >= 96 ? (
              <div
                style={{
                  maxWidth: "84%",
                  background: "#262626",
                  color: "#e9edef",
                  borderRadius: "4px 22px 22px 22px",
                  padding: "20px 26px",
                  fontSize: 31,
                  lineHeight: 1.4,
                  ...bubble(frame, 96, "0% 0%"),
                }}
              >
                Olá! 😊 Recebemos sua solicitação. Já vamos te passar o orçamento!
              </div>
            ) : null}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 120,
            right: 120,
            top: 1640,
            background: "#fff",
            borderRadius: 34,
            padding: 26,
            display: "flex",
            gap: 20,
            alignItems: "center",
            justifyContent: "center",
            color: colors.orangeDark,
            fontFamily: fonts.ui,
            fontSize: 58,
            fontWeight: 900,
            boxShadow: "0 20px 40px rgba(0,0,0,.3)",
            opacity: interpolate(frame, [130, 136], [0, 1], clamp),
            translate: `0px ${interpolate(frame, [130, 146], [200, 0], { ...clamp, easing: easeOut })}px`,
          }}
        >
          <WhatsIcon size={62} />
          (11) 92746-9715
        </div>
      </ZoomOut>
    </OrangeBg>
  );
};
