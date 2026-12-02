import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { WhatsIcon } from "../components";
import { Camera, HandPath, Pill, ZoomIn, clamp, easeOut } from "../motion";
import { colors, fonts } from "../theme";

// O site é desenhado em 904x1604 e ampliado para ocupar o quadro inteiro (1080x1920)
export const SW = 904;
export const SH = 1810; // proporção real de iPhone (com a barra de status acima)
const SCALE = 1080 / SW;

export const TopBar: React.FC = () => (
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

export const LogoBar: React.FC<{ icon?: string }> = ({ icon = "☰" }) => (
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

const Page: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; bg?: string }> = ({
  children,
  style,
  bg = colors.siteBg,
}) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: SW, height: SH, background: bg, overflow: "hidden", ...style }}>
    {children}
  </div>
);

export const Home: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Page bg="#fff">
      <TopBar />
      <LogoBar />
      <div style={{ position: "relative", height: 1300, overflow: "hidden" }}>
        <Img
          src={staticFile("img/vime.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 80%",
            scale: interpolate(frame, [0, 60], [1.1, 1]),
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
          }}
        >
          Uma seleção de
          <br />
          sentimentos
          <br />
          para o seu Natal
        </div>
      </div>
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
    </Page>
  );
};

export const Menu: React.FC<{ at: number; tap: number }> = ({ at, tap }) => {
  const frame = useCurrentFrame();
  const item = (i: number): React.CSSProperties => ({
    opacity: interpolate(frame, [at + 4 + i * 2, at + 12 + i * 2], [0, 1], clamp),
    translate: `${interpolate(frame, [at + 4 + i * 2, at + 14 + i * 2], [60, 0], { ...clamp, easing: easeOut })}px 0px`,
  });
  return (
    <Page
      bg="#fbf6f2"
      style={{ translate: `${interpolate(frame, [at, at + 10], [SW, 0], { ...clamp, easing: easeOut })}px 0px` }}
    >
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
                ...(c === "Cesta de Natal" && frame >= tap
                  ? { color: colors.orange, fontWeight: 800, background: "#fdf1e7", marginLeft: -20, paddingLeft: 20, borderRadius: 14 }
                  : {}),
              }}
            >
              <span style={{ color: colors.orange }}>●</span>&nbsp; {c}
            </div>
          ))}
        </div>
        <div style={{ padding: "30px 50px", ...item(7) }}>Doe Cestas</div>
        <div style={{ padding: "30px 50px", ...item(8) }}>Lojas</div>
      </div>
    </Page>
  );
};

const Card: React.FC<{ img: string; name: string; pressed?: boolean }> = ({ img, name, pressed }) => (
  <div style={{ background: "#fff", border: "2px solid #eee", borderRadius: 30, padding: 30, textAlign: "center", fontFamily: fonts.ui }}>
    <Img
      src={staticFile(`img/shot_${img}.jpg`)}
      style={{ width: "100%", height: 340, objectFit: "cover", objectPosition: "50% 70%", borderRadius: 16 }}
    />
    <div style={{ fontSize: 42, fontWeight: 800, color: "#222", marginTop: 18 }}>{name}</div>
    <div style={{ fontSize: 30, color: "#777", margin: "6px 0 20px" }}>Cesta de Natal</div>
    <div
      style={{
        border: `3px solid ${colors.orange}`,
        color: pressed ? "#fff" : colors.orange,
        background: pressed ? colors.orange : "transparent",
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

export const Lista: React.FC<{ at: number; tap: number }> = ({ at, tap }) => {
  const frame = useCurrentFrame();
  return (
    <Page
      style={{
        translate: `0px ${interpolate(frame, [at, at + 12], [SH, 0], { ...clamp, easing: easeOut })}px`,
      }}
    >
      <LogoBar />
      <div
        style={{
          padding: "40px 60px",
          display: "grid",
          gap: 40,
          translate: `0px ${interpolate(frame, [at + 8, at + 40], [700, 0], { ...clamp, easing: Easing.bezier(0.33, 0, 0.2, 1) })}px`,
        }}
      >
        <Card img="10lealdade" name="Cesta Lealdade" pressed={frame >= tap && frame < tap + 10} />
        <Card img="04uniao" name="Cesta União" />
        <Card img="01alegria" name="Cesta Alegria" />
      </div>
    </Page>
  );
};

export const Detalhes: React.FC<{ at: number; tap: number }> = ({ at, tap }) => {
  const frame = useCurrentFrame();
  return (
    <Page
      style={{
        opacity: interpolate(frame, [at, at + 4], [0, 1], clamp),
        scale: interpolate(frame, [at, at + 12], [1.4, 1], { ...clamp, easing: easeOut }),
        transformOrigin: "338px 699px",
        filter: `blur(${interpolate(frame, [at, at + 10], [16, 0], clamp)}px)`,
      }}
    >
      <LogoBar />
      <div style={{ padding: "36px 50px", fontFamily: fonts.ui }}>
        <div style={{ background: "#fff", borderRadius: 30, overflow: "hidden", border: "2px solid #eee" }}>
          <Img
            src={staticFile("img/shot_10lealdade.jpg")}
            style={{
              width: "100%",
              height: 520,
              objectFit: "cover",
              objectPosition: "50% 68%",
              scale: interpolate(frame, [at, at + 50], [1.15, 1]),
            }}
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
                boxShadow: frame >= tap ? `0 0 ${interpolate(frame, [tap, tap + 12], [40, 0], clamp)}px rgba(242,106,43,.9)` : undefined,
              }}
            >
              Solicitar orçamento
            </div>
          </div>
        </div>
      </div>
    </Page>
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
        boxShadow: caret ? "0 0 0 4px rgba(242,106,43,.15)" : undefined,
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

export const Formulario: React.FC<{ at: number; tap: number; fields: { start: number; text: string }[] }> = ({ at, tap, fields: f }) => {
  const frame = useCurrentFrame();
  const cur = f.findIndex((x, i) => frame >= x.start && (i === f.length - 1 || frame < f[i + 1].start));
  return (
    <Page style={{ translate: `${interpolate(frame, [at, at + 12], [SW, 0], { ...clamp, easing: easeOut })}px 0px` }}>
      <LogoBar />
      <div style={{ padding: "30px 44px", fontFamily: fonts.ui }}>
        <div style={{ background: "#fff", borderRadius: 30, padding: "30px 36px 36px", boxShadow: "0 6px 20px rgba(0,0,0,.05)" }}>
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
          <div style={{ background: colors.siteBg, border: "2px solid #eee", borderRadius: 26, padding: "28px 30px" }}>
            <Field label="Nome / Empresa" req value={typed(f[0].text, frame, f[0].start)} caret={cur === 0} />
            <Field label="Telefone" req value={typed(f[1].text, frame, f[1].start)} caret={cur === 1} />
            <div style={{ display: "flex", gap: 16, alignItems: "center", fontSize: 28, margin: "-4px 0 24px" }}>
              <span style={{ width: 38, height: 38, border: "2px solid #ccc", borderRadius: 8, background: "#fff" }} />
              Quero inserir um Ramal
            </div>
            <Field label="E-mail" value={typed(f[2].text, frame, f[2].start)} caret={cur === 2} />
            <Field label="Observações" h={130} value={typed(f[3].text, frame, f[3].start, 2.2)} caret={cur === 3 && frame < tap} />
            <div
              style={{
                background: colors.orange,
                color: "#fff",
                borderRadius: 20,
                padding: 24,
                textAlign: "center",
                fontSize: 38,
                fontWeight: 800,
                boxShadow: frame >= tap ? `0 0 ${interpolate(frame, [tap, tap + 10], [50, 10], clamp)}px rgba(242,106,43,.9)` : undefined,
              }}
            >
              Enviar
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
};

// Linha do tempo do site (quadros locais)
export const T = {
  menu: 42,
  menuTap: 79,
  lista: 99,
  listaTap: 157,
  detalhes: 171,
  detalhesTap: 215,
  form: 228,
  formTap: 308,
  end: 327,
};

export const FIELDS = [
  { start: 242, text: "Exemplo Ltda." },
  { start: 258, text: "(11) 9XXXX-XXXX" },
  { start: 274, text: "contato@exemplo.com.br" },
  { start: 290, text: "20 Cestas Lealdade para a nossa equipe 🎄" },
];

// 07–11 — navegação contínua pelo site, em tela cheia
export const Site: React.FC = () => {
  const frame = useCurrentFrame();
  const cx = SW / 2;
  const cy = SH / 2;
  const burst = interpolate(frame, [T.formTap + 4, T.end], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <ZoomIn>
        <div style={{ position: "absolute", width: SW, height: SH, scale: SCALE, transformOrigin: "0 0" }}>
          <Camera
            w={SW}
            h={SH}
            keys={[
              [0, cx, cy, 1.18],
              [30, cx, cy, 1],
              [36, 760, 300, 1.12],
              [48, cx, cy, 1],
              [70, 260, 680, 1.14],
              [86, cx, cy, 1],
              [140, cx, cy, 1],
              [156, 338, 699, 1.18],
              [176, cx, cy, 1],
              [204, 338, 1000, 1.14],
              [222, cx, cy, 1],
              [240, cx, cy, 1],
              [250, cx, 620, 1.2],
              [266, cx, 760, 1.2],
              [282, cx, 940, 1.2],
              [298, cx, 1110, 1.2],
              [310, 444, 1242, 1.3],
            ]}
          >
            {frame < T.lista + 14 ? <Home /> : null}
            {frame >= T.menu && frame < T.lista + 14 ? <Menu at={T.menu} tap={T.menuTap} /> : null}
            {frame >= T.lista && frame < T.detalhes + 12 ? <Lista at={T.lista} tap={T.listaTap} /> : null}
            {frame >= T.detalhes && frame < T.form + 14 ? <Detalhes at={T.detalhes} tap={T.detalhesTap} /> : null}
            {frame >= T.form ? <Formulario at={T.form} tap={T.formTap} fields={FIELDS} /> : null}
            <HandPath
              path={[
                [14, 700, 1300],
                [34, 848, 139],
                [52, 848, 139],
                [76, 238, 674],
                [104, 238, 674],
                [140, 600, 1100],
                [154, 338, 699],
                [180, 338, 699],
                [212, 338, 1049],
                [222, 338, 1049],
                [232, 980, 1500],
                [294, 980, 1500],
                [306, 444, 1242],
              ]}
              taps={[34, T.menuTap, T.listaTap, T.detalhesTap, T.formTap]}
            />
            {/* Transição: o WhatsApp "explode" a partir do botão Enviar */}
            <div
              style={{
                position: "absolute",
                left: 444 - 1900 * burst,
                top: 1242 - 1900 * burst,
                width: 3800 * burst,
                height: 3800 * burst,
                borderRadius: "50%",
                background: "radial-gradient(circle,#ff9a5c 0%,#F26A2B 55%,#c8461b 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 30,
              }}
            >
              {burst > 0.05 ? <WhatsIcon size={140 * Math.min(1, burst * 3)} /> : null}
            </div>
          </Camera>
        </div>
      </ZoomIn>

      <Pill text="Acesse o nosso *site*" at={6} out={40} top={1680} />
      <Pill text="Escolha a sua *cesta*" at={52} out={94} top={1680} />
      <Pill text="*14* Cestas de Natal + *4* Baús" at={112} out={166} top={1680} />
      <Pill text="Veja os *detalhes*" at={178} out={222} top={1680} />
      <Pill text="Preencha seus *dados*" at={236} out={300} top={1700} />
    </AbsoluteFill>
  );
};
