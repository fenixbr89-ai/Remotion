import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Caption, Hand, Monitor, Ripple, WhatsIcon, enter } from "../components";
import { colors, fonts } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

const TopBar: React.FC = () => (
  <div
    style={{
      background: colors.orange,
      color: "#fff",
      padding: "20px 34px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontFamily: fonts.ui,
      fontWeight: 700,
      fontSize: 28,
    }}
  >
    <span style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <WhatsIcon size={36} bg={false} />
      Peça seu orçamento
    </span>
    <span style={{ display: "flex", gap: 16 }}>
      {["f", "◎", "in"].map((t) => (
        <b
          key={t}
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            border: "3px solid #fff",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
          }}
        >
          {t}
        </b>
      ))}
    </span>
  </div>
);

const LogoBar: React.FC<{ icon?: string }> = ({ icon = "☰" }) => (
  <div
    style={{
      background: "#fff",
      padding: "24px 34px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      borderBottom: "1px solid #eee",
    }}
  >
    <Img src={staticFile("img/logo_h.png")} style={{ height: 70 }} />
    <span style={{ fontSize: 56, color: "#222", lineHeight: 1 }}>{icon}</span>
  </div>
);

const Fab: React.FC = () => (
  <div
    style={{
      position: "absolute",
      right: 40,
      bottom: 60,
      width: 130,
      height: 130,
      borderRadius: "50%",
      background: colors.whatsapp,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 10px 30px rgba(0,0,0,.25)",
    }}
  >
    <WhatsIcon size={80} bg={false} />
  </div>
);

// 07 — Página inicial do site
export const SiteHome: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Monitor>
      <div style={{ translate: `0px ${interpolate(frame, [0, 12], [80, 0], { ...clamp, easing: ease })}px` }}>
        <TopBar />
        <LogoBar />
        <div style={{ position: "relative", height: 1180, overflow: "hidden" }}>
          <Img
            src={staticFile("img/vime.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 80%",
              scale: interpolate(frame, [0, 45], [1.08, 1]),
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 50,
              top: 60,
              fontFamily: fonts.serif,
              fontSize: 74,
              lineHeight: 1.05,
              color: "#6b5a3a",
              fontWeight: 600,
              ...enter(frame, 6, 14, 30),
            }}
          >
            Uma seleção de
            <br />
            sentimentos
            <br />
            para o seu Natal
          </div>
        </div>
      </div>
      <Fab />
      <Caption top={1290} at={8}>
        Acesse o nosso site
      </Caption>
    </Monitor>
  );
};

// 08 — Menu > Cesta de Natal
export const SiteMenu: React.FC = () => {
  const frame = useCurrentFrame();
  const tap = 34;
  const item = (i: number): React.CSSProperties => ({
    opacity: interpolate(frame, [2 + i * 2, 10 + i * 2], [0, 1], clamp),
    translate: `${interpolate(frame, [2 + i * 2, 12 + i * 2], [-40, 0], { ...clamp, easing: ease })}px 0px`,
  });
  const active = frame >= tap;
  return (
    <Monitor screenBg="#fbf6f2">
      <TopBar />
      <LogoBar icon="✕" />
      <div style={{ fontFamily: fonts.ui, fontSize: 40, color: "#222" }}>
        <div style={{ background: "#fdf1e7", color: colors.orange, padding: "30px 50px", fontWeight: 700, ...item(0) }}>
          ⌂ Home
        </div>
        <div style={{ padding: "30px 50px", ...item(1) }}>Quem Somos</div>
        <div style={{ padding: "30px 50px", ...item(2) }}>Nossas Cestas</div>
        <div style={{ marginLeft: 56, borderLeft: "4px solid #eee", paddingLeft: 60, color: "#777" }}>
          {["Básica", "Cesta de Natal", "Higiene e Limpeza", "Sindicais"].map((c, i) => (
            <div
              key={c}
              style={{
                padding: "24px 0",
                ...item(3 + i),
                ...(c === "Cesta de Natal" && active ? { color: colors.orange, fontWeight: 800 } : {}),
              }}
            >
              <span style={{ color: colors.orange }}>●</span>&nbsp; {c}
            </div>
          ))}
        </div>
        <div style={{ padding: "30px 50px", ...item(7) }}>Doe Cestas</div>
        <div style={{ padding: "30px 50px", ...item(8) }}>Lojas</div>
      </div>
      <Ripple x={238} y={674} at={tap} />
      <Hand x={214} y={668} moveStart={10} tap={tap} />
      <Caption top={1330} at={4}>
        Escolha Cesta de Natal
      </Caption>
    </Monitor>
  );
};

const Card: React.FC<{ img: string; name: string }> = ({ img, name }) => (
  <div
    style={{
      background: "#fff",
      border: "2px solid #eee",
      borderRadius: 30,
      padding: 30,
      textAlign: "center",
      fontFamily: fonts.ui,
    }}
  >
    <Img
      src={staticFile(`img/shot_${img}.jpg`)}
      style={{ width: "100%", height: 340, objectFit: "cover", objectPosition: "50% 70%", borderRadius: 16 }}
    />
    <div style={{ fontSize: 42, fontWeight: 800, color: "#222", marginTop: 18 }}>{name}</div>
    <div style={{ fontSize: 30, color: "#777", margin: "6px 0 20px" }}>Cesta de Natal</div>
    <div
      style={{
        border: `3px solid ${colors.orange}`,
        color: colors.orange,
        borderRadius: 18,
        padding: 16,
        fontSize: 34,
        fontWeight: 700,
      }}
    >
      Ver Detalhes
    </div>
  </div>
);

// 09 — Lista de cestas (14 + 4)
export const SiteLista: React.FC = () => {
  const frame = useCurrentFrame();
  const tap = 58;
  return (
    <Monitor screenBg="#f7f5f2">
      <LogoBar />
      <div
        style={{
          background: "#f7f5f2",
          padding: "40px 60px",
          display: "grid",
          gap: 40,
          translate: `0px ${interpolate(frame, [0, 16], [300, 0], { ...clamp, easing: ease })}px`,
        }}
      >
        <Card img="10lealdade" name="Cesta Lealdade" />
        <Card img="04uniao" name="Cesta União" />
      </div>
      <Ripple x={338} y={699} at={tap} />
      <Hand x={314} y={693} moveStart={34} tap={tap} />
      <Caption top={1300} at={10}>
        <span style={{ color: "#ffd27a" }}>14</span> Cestas de Natal + <span style={{ color: "#ffd27a" }}>4</span> Baús
      </Caption>
    </Monitor>
  );
};

// 10 — Detalhes da cesta
export const SiteDetalhes: React.FC = () => {
  const frame = useCurrentFrame();
  const tap = 44;
  return (
    <Monitor screenBg="#f7f5f2">
      <LogoBar />
      <div
        style={{
          padding: "36px 50px",
          fontFamily: fonts.ui,
          translate: `${interpolate(frame, [0, 14], [900, 0], { ...clamp, easing: ease })}px 0px`,
        }}
      >
        <div style={{ background: "#fff", borderRadius: 30, overflow: "hidden", border: "2px solid #eee" }}>
          <Img
            src={staticFile("img/shot_10lealdade.jpg")}
            style={{ width: "100%", height: 520, objectFit: "cover", objectPosition: "50% 68%" }}
          />
          <div style={{ padding: "30px 40px" }}>
            <div style={{ fontSize: 52, fontWeight: 900, color: "#222" }}>Cesta Lealdade</div>
            <div style={{ fontSize: 30, color: "#777", margin: "8px 0 20px" }}>Cesta de Natal · caixa vermelha</div>
            <div style={{ fontSize: 28, color: "#555", lineHeight: 1.6 }}>
              • Panetone
              <br />• Vinho tinto e espumante
              <br />• Doces, chocolates e salgados
            </div>
            <div
              style={{
                marginTop: 30,
                background: colors.orange,
                color: "#fff",
                borderRadius: 18,
                padding: 24,
                textAlign: "center",
                fontSize: 38,
                fontWeight: 900,
                scale: interpolate(frame, [tap - 2, tap + 2, tap + 6], [1, 0.96, 1], clamp),
              }}
            >
              Solicitar orçamento
            </div>
          </div>
        </div>
      </div>
      <Ripple x={338} y={1049} at={tap} />
      <Hand x={314} y={1043} moveStart={20} tap={tap} />
      <Caption top={1360} at={6}>
        Veja os detalhes
      </Caption>
    </Monitor>
  );
};

const typed = (text: string, frame: number, start: number, cps = 1.6) =>
  text.slice(0, Math.max(0, Math.floor((frame - start) * cps)));

const Field: React.FC<{ label: string; value: string; req?: boolean; h?: number; caret?: boolean }> = ({
  label,
  value,
  req,
  h = 86,
  caret,
}) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{ fontSize: 30, color: "#222", marginBottom: 10 }}>
      {label}
      {req ? <span style={{ color: colors.orange }}> *</span> : null}
    </div>
    <div
      style={{
        border: `2px solid ${caret ? colors.orange : "#ddd"}`,
        borderRadius: 20,
        padding: "20px 24px",
        fontSize: 30,
        color: "#222",
        background: "#fff",
        minHeight: h,
        lineHeight: 1.35,
      }}
    >
      {value}
      {caret ? <span style={{ color: colors.orange }}>|</span> : null}
    </div>
  </div>
);

// 11 — Formulário de orçamento
export const SiteOrcamento: React.FC = () => {
  const frame = useCurrentFrame();
  const tap = 80;
  const f = [
    { start: 8, text: "Exemplo Ltda." },
    { start: 22, text: "(11) 9XXXX-XXXX" },
    { start: 36, text: "contato@exemplo.com.br" },
    { start: 52, text: "20 Cestas Lealdade para a nossa equipe 🎄" },
  ];
  const cur = f.findIndex((x, i) => frame >= x.start && (i === f.length - 1 || frame < f[i + 1].start));
  return (
    <Monitor screenBg="#f7f5f2">
      <LogoBar />
      <div style={{ padding: "30px 44px", fontFamily: fonts.ui }}>
        <div
          style={{
            background: "#fff",
            borderRadius: 30,
            padding: "30px 36px 36px",
            boxShadow: "0 6px 20px rgba(0,0,0,.05)",
            ...enter(frame, 0, 12, 80),
          }}
        >
          <div style={{ textAlign: "center" }}>
            <span
              style={{
                display: "inline-block",
                background: colors.orange,
                color: "#fff",
                fontFamily: fonts.site,
                fontWeight: 600,
                letterSpacing: "0.12em",
                fontSize: 26,
                padding: "10px 34px",
                borderRadius: 999,
              }}
            >
              ORÇAMENTO
            </span>
            <div style={{ fontFamily: fonts.site, fontWeight: 800, fontSize: 46, color: "#222", margin: "20px 0 8px" }}>
              Solicite um orçamento
            </div>
            <div style={{ fontSize: 28, color: "#6e6e6e", marginBottom: 26 }}>
              Nossa equipe preparará uma proposta
              <br />
              exclusiva para você.
            </div>
          </div>
          <div style={{ background: "#f7f5f2", border: "2px solid #eee", borderRadius: 26, padding: "28px 30px" }}>
            <Field label="Nome / Empresa" req value={typed(f[0].text, frame, f[0].start)} caret={cur === 0} />
            <Field label="Telefone" req value={typed(f[1].text, frame, f[1].start)} caret={cur === 1} />
            <div style={{ display: "flex", gap: 16, alignItems: "center", fontSize: 28, margin: "-4px 0 24px" }}>
              <span style={{ width: 38, height: 38, border: "2px solid #ccc", borderRadius: 8, background: "#fff" }} />
              Quero inserir um Ramal
            </div>
            <Field label="E-mail" value={typed(f[2].text, frame, f[2].start)} caret={cur === 2} />
            <Field label="Observações" h={130} value={typed(f[3].text, frame, f[3].start, 2)} caret={cur === 3 && frame < tap} />
            <div
              style={{
                background: colors.orange,
                color: "#fff",
                borderRadius: 20,
                padding: 24,
                textAlign: "center",
                fontSize: 38,
                fontWeight: 800,
                scale: interpolate(frame, [tap - 2, tap + 2, tap + 6], [1, 0.96, 1], clamp),
              }}
            >
              Enviar
            </div>
          </div>
        </div>
      </div>
      <Ripple x={444} y={1242} at={tap} />
      <Hand x={420} y={1236} moveStart={60} tap={tap} />
      <Caption top={1420} at={4}>
        Preencha seus dados
      </Caption>
    </Monitor>
  );
};
