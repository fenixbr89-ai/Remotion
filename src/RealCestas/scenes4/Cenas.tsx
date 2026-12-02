import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { At, Caption, INK, Label, Paper, Rings, Tile, mola, prog, quartIn, springIn } from "../clean";
import { WhatsIcon } from "../components";
import { colors, fonts } from "../theme";

const CX = 540;
const CY = 1020;

const Trio: React.FC<{ at: number; out?: number; width?: number }> = ({ at, out, width = 860 }) => {
  const frame = useCurrentFrame();
  return (
    <Img
      src={staticFile("img/mock_tres.png")}
      style={{ width, filter: "drop-shadow(0 34px 34px rgba(120,50,10,.28))", ...springIn(frame, at, out, -8) }}
    />
  );
};

// ---------- ícones (desenhos genéricos) ----------
const IconCasa = () => (
  <>
    <path d="M14 46 50 16l36 30" />
    <path d="M24 40v44h52V40" />
    <path d="M50 74c-10-7-16-12-16-19a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 7-6 12-16 19z" fill="#fff" stroke="none" />
  </>
);
const IconMaleta = () => (
  <>
    <rect x="12" y="32" width="76" height="52" rx="10" />
    <path d="M36 32v-8a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v8" />
    <path d="M12 54h76" />
    <path d="M44 54v8h12v-8" />
  </>
);
const IconPresente = () => (
  <>
    <rect x="14" y="40" width="72" height="44" rx="6" />
    <rect x="10" y="28" width="80" height="14" rx="5" />
    <path d="M50 28v56" />
    <path d="M50 28c-6-14-24-16-24-6 0 6 12 6 24 6zM50 28c6-14 24-16 24-6 0 6-12 6-24 6z" />
  </>
);
const IconCheck: React.FC<{ draw: number }> = ({ draw }) => (
  <path d="M20 52 40 72 80 30" strokeWidth={9} strokeDasharray={90} strokeDashoffset={90 * (1 - draw)} />
);

// ---------- A + B — abertura (0–240) ----------
export const Abertura: React.FC = () => {
  const frame = useCurrentFrame();
  const tiles: { at: number; out?: number; label: string; icon: React.ReactNode; l2: string }[] = [
    { at: 118, out: 146, label: "Família", icon: <IconCasa />, l2: "a sua *família*" },
    { at: 154, out: 184, label: "Colaboradores", icon: <IconMaleta />, l2: "seus *colaboradores*" },
    { at: 192, out: 231, label: "Clientes", icon: <IconPresente />, l2: "e seus *clientes*" },
  ];
  return (
    <Paper>
      {/* A */}
      <Caption l1="Neste Natal, presenteie" l2={"quem faz parte\nda sua *história*".replace("\n", " ")} at={4} out={108} size2={76} />
      <Rings at={10} x={CX} y={CY} size={560} />
      <At x={CX} y={CY}>
        <Trio at={10} out={110} />
      </At>
      <Label text="Cestas de Natal 2026" at={34} out={108} top={1330} />

      {/* B */}
      {tiles.map((t, i) => (
        <React.Fragment key={t.label}>
          <Caption l1={i === 0 ? "para" : undefined} l2={t.l2} at={t.at} out={t.out} size2={92} top={i === 0 ? 300 : 370} />
          <Rings at={t.at + 2} x={CX} y={CY} />
          <At x={CX} y={CY}>
            <div style={springIn(frame, t.at + 2, t.out)}>
              <Tile>{t.icon}</Tile>
            </div>
          </At>
          <Label text={t.label} at={t.at + 14} out={t.out} top={1220} />
        </React.Fragment>
      ))}
    </Paper>
  );
};

// ---------- C — Conheça a Real Cestas (240–309) ----------
export const Conheca: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <Caption l1="Conheça a" l2="Real Cestas" at={0} out={60} />
      <Rings at={6} x={CX} y={CY} size={520} />
      <At x={CX} y={CY}>
        <Img src={staticFile("img/logo_v.png")} style={{ width: 440, ...springIn(frame, 6, 60, -10) }} />
      </At>
    </Paper>
  );
};

// ---------- D — poucos minutos (309–393) ----------
export const Minutos: React.FC = () => {
  const frame = useCurrentFrame();
  const t = prog(frame, 14, 54);
  const a = -90 + t * 360;
  return (
    <Paper>
      <Caption l1="Aqui, você faz seu pedido" l2="em *poucos minutos*" at={2} out={76} />
      <Rings at={4} x={CX} y={CY} />
      <At x={CX} y={CY}>
        <div style={{ position: "relative", ...springIn(frame, 4, 76) }}>
          <svg width={380} height={380} viewBox="0 0 380 380" style={{ position: "absolute", left: -50, top: -50 }}>
            <circle cx={190} cy={190} r={176} fill="none" stroke="rgba(242,106,43,.18)" strokeWidth={10} />
            <circle
              cx={190}
              cy={190}
              r={176}
              fill="none"
              stroke={colors.orange}
              strokeWidth={10}
              strokeLinecap="round"
              strokeDasharray={1106}
              strokeDashoffset={1106 * (1 - t)}
              transform="rotate(-90 190 190)"
            />
          </svg>
          <Tile>
            <circle cx="50" cy="54" r="32" />
            <path d="M42 12h16M50 12v10" />
            <path d={`M50 54 L${50 + Math.cos((a * Math.PI) / 180) * 22} ${54 + Math.sin((a * Math.PI) / 180) * 22}`} strokeWidth={7} />
          </Tile>
        </div>
      </At>
      <Label text="Rápido e sem complicação" at={22} out={76} top={1240} />
    </Paper>
  );
};

// ---------- F — Viu como é fácil? (927–981) ----------
export const Facil: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <Caption l1="Viu como" l2="é *fácil?*" at={2} out={46} size2={110} />
      <Rings at={4} x={CX} y={CY} />
      <At x={CX} y={CY}>
        <div style={springIn(frame, 4, 46)}>
          <Tile>
            <IconCheck draw={prog(frame, 14, 14)} />
          </Tile>
        </div>
      </At>
    </Paper>
  );
};

// ---------- G — assinatura (981–1188) ----------
export const Final: React.FC = () => {
  const frame = useCurrentFrame();
  const rise = (at: number): React.CSSProperties => {
    const r = mola(prog(frame, at, 24), 7);
    return { translate: `0px ${(1 - r) * 50}px`, opacity: prog(frame, at, 6) };
  };
  const script = prog(frame, 150, 22);
  return (
    <Paper>
      <Rings at={4} x={CX} y={420} size={420} />
      <At x={CX} y={420}>
        <Img src={staticFile("img/logo_v.png")} style={{ width: 330, ...springIn(frame, 4, undefined, -10) }} />
      </At>
      <Caption l1="Há mais de 26 anos" l2="alimentando *histórias*" at={44} top={640} size2={70} />
      <At x={CX} y={1080}>
        <Trio at={20} width={760} />
      </At>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1300,
          textAlign: "center",
          fontFamily: fonts.script,
          fontSize: 124,
          color: colors.red,
          lineHeight: 1.2,
          clipPath: `inset(0 ${(1 - script) * 100}% 0 0)`,
        }}
      >
        Boas Festas!
      </div>
      <div style={{ position: "absolute", left: 130, right: 130, top: 1500, display: "grid", gap: 18 }}>
        <div
          style={{
            background: "#fff",
            border: "2px solid #f1e3d6",
            borderRadius: 24,
            padding: "18px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            color: INK,
            fontFamily: fonts.ui,
            fontSize: 44,
            fontWeight: 800,
            boxShadow: "0 14px 30px rgba(140,50,10,.12)",
            ...rise(70),
          }}
        >
          <WhatsIcon size={56} />
          (11) 92746-9715
        </div>
        <div
          style={{
            background: colors.orange,
            borderRadius: 24,
            padding: "22px 26px",
            textAlign: "center",
            color: "#fff",
            fontFamily: fonts.ui,
            fontSize: 42,
            fontWeight: 800,
            boxShadow: "0 14px 30px rgba(140,50,10,.2)",
            ...rise(78),
          }}
        >
          www.realcestas.com.br
        </div>
      </div>
      {/* fade final */}
      <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: quartIn(prog(frame, 196, 11)) }} />
    </Paper>
  );
};
