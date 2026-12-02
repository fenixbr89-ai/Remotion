import React from "react";
import { AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Detalhes, FIELDS, Formulario, Home, Lista, Menu, SH, SW, T } from "../scenes/Site";
import { Chat } from "../scenes4/Celular";
import { fonts } from "../theme";

// Estrutura do vídeo da farmácia (referência) com acabamento "estilo Apple":
// fundo claro, tipografia preta grande, laranja só como destaque, iPhone em proporção real, movimentos lentos.

export const INK = "#1d1d1f";
export const GREY = "#6e6e73";
export const OR = "#F26A2B";
export const RED = "#b3121f";
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const eOut = Easing.bezier(0.22, 1, 0.36, 1);
export const eInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const eIn = Easing.bezier(0.55, 0, 0.75, 0);
export const lin = (f: number, a: number, b: number, x: number, y: number, e = eOut) => interpolate(f, [a, b], [x, y], { ...clamp, easing: e });

/** Aparece do desfoque, subindo de leve; sai desfocando. */
export const soft = (f: number, at: number, out?: number, dur = 18, rise = 40): React.CSSProperties => {
  const o = out === undefined ? 0 : lin(f, out, out + 12, 0, 1, eIn);
  const b = lin(f, at, at + dur, 18, 0) + o * 18;
  return {
    opacity: lin(f, at, at + dur * 0.8, 0, 1) * (1 - o),
    translate: `0px ${lin(f, at, at + dur, rise, 0) - o * 24}px`,
    filter: b > 0.2 ? `blur(${b}px)` : undefined,
  };
};

/** Título estilo Apple: palavra por palavra, subindo do desfoque. *x* = laranja, _x_ = vermelho. */
export const Head: React.FC<{ text: string; at: number; out?: number; size: number; top: number; color?: string; weight?: number; accent?: string; accent2?: string }> = ({
  text,
  at,
  out,
  size,
  top,
  color = INK,
  weight = 700,
  accent = OR,
  accent2 = RED,
}) => {
  const f = useCurrentFrame();
  let n = 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top,
        textAlign: "center",
        fontFamily: fonts.inter,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.08,
        letterSpacing: "-0.045em",
        color,
      }}
    >
      {text.split("\n").map((line, li) => (
        <div key={li}>
          {line.split(" ").map((w, wi) => {
            const s = at + n++ * 3;
            const o = out === undefined ? 0 : lin(f, out + wi, out + wi + 12, 0, 1, eIn);
            const hi = w.startsWith("*") ? accent : w.startsWith("_") ? accent2 : undefined;
            const clean = w.replace(/[*_]/g, "");
            const b = lin(f, s, s + 18, 14, 0) + o * 14;
            return (
              <span
                key={wi}
                style={{
                  display: "inline-block",
                  marginRight: "0.24em",
                  color: hi,
                  opacity: lin(f, s, s + 14, 0, 1) * (1 - o),
                  translate: `${lin(f, s, s + 18, size * 0.55, 0) - o * size * 0.3}px ${lin(f, s, s + 18, size * 0.08, 0)}px`,
                  filter: b > 0.2 ? `blur(${b}px)` : undefined,
                }}
              >
                {clean}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export const Win: React.FC<{ f: number; a: number; b: number; children: React.ReactNode }> = ({ f, a, b, children }) =>
  f >= a - 2 && f <= b + 14 ? <>{children}</> : null;

export const Floor: React.FC<{ y: number; w: number; o?: number }> = ({ y, w, o = 1 }) => (
  <div style={{ position: "absolute", left: 540 - w / 2, top: y, width: w, height: 70, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(0,0,0,.18),rgba(0,0,0,0))", opacity: o }} />
);

// ---------------- iPhone (proporção real) ----------------
const K = 0.6; // escala da tela
const STATUS = 150; // altura da barra de status (coordenadas da página)
const SCR_W = SW * K; // ~759
const SCR_H = (SH + STATUS) * K; // ~1646  → 2,17:1 como um iPhone
const BEZ = 11;
const PH_W = SCR_W + BEZ * 2;
const PH_X = 540 - PH_W / 2;
const PH_Y = 400;

const Hand: React.FC<{ x: number; y: number; press: number; o: number }> = ({ x, y, press, o }) => (
  <svg
    viewBox="0 0 120 140"
    style={{ position: "absolute", width: 64, left: x - 64 * 0.35, top: y - 64 * 0.08, opacity: o, scale: press, transformOrigin: "35% 8%", filter: "drop-shadow(0 6px 10px rgba(0,0,0,.3))", zIndex: 30 }}
  >
    <path
      d="M42 10c6 0 10 4 10 10v38l4-1V42c0-6 4-9 9-9s9 3 9 9v16l3-1v-8c0-6 4-9 9-9s9 3 9 9v12h1c1-5 4-7 9-7 5 0 8 4 8 9v28c0 22-15 37-36 37H67c-13 0-22-6-30-17L13 79c-3-5-2-10 2-13 5-3 10-2 13 2l4 5V20c0-6 4-10 10-10z"
      fill="#fff"
      stroke="#111"
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <path d="M60 96v18M74 96v18M88 96v18" stroke="#111" strokeWidth={5} strokeLinecap="round" />
  </svg>
);

const StatusBar: React.FC<{ darkText?: boolean }> = () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: SW, height: STATUS, background: "#fff", zIndex: 25, fontFamily: fonts.inter }}>
    <div style={{ position: "absolute", left: 74, top: 46, fontSize: 46, fontWeight: 700, letterSpacing: "-0.02em", color: "#000" }}>9:41</div>
    {/* Dynamic Island */}
    <div style={{ position: "absolute", left: SW / 2 - 150, top: 30, width: 300, height: 88, borderRadius: 44, background: "#000" }} />
    <div style={{ position: "absolute", right: 70, top: 56, display: "flex", gap: 14, alignItems: "center" }}>
      <svg width="46" height="30" viewBox="0 0 46 30">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={i * 12} y={22 - i * 7} width="8" height={8 + i * 7} rx="2" fill="#000" />
        ))}
      </svg>
      <svg width="40" height="30" viewBox="0 0 40 30">
        <path d="M20 26 4 10a23 23 0 0 1 32 0z" fill="#000" />
      </svg>
      <div style={{ width: 62, height: 30, borderRadius: 9, border: "3px solid rgba(0,0,0,.45)", padding: 3 }}>
        <div style={{ width: "80%", height: "100%", borderRadius: 4, background: "#000" }} />
      </div>
    </div>
  </div>
);

const ip = (f: number, keys: number[], vals: number[]) => {
  for (let i = 0; i < keys.length - 1; i++) {
    if (f <= keys[i + 1]) return interpolate(f, [keys[i], keys[i + 1]], [vals[i], vals[i + 1]], { ...clamp, easing: eInOut });
  }
  return vals[vals.length - 1];
};
const PATH: [number, number, number][] = [
  [16, 700, 1400], [34, 848, 139], [52, 848, 139], [76, 238, 674], [104, 238, 674], [140, 600, 1150], [154, 338, 699],
  [180, 338, 699], [212, 338, 1049], [224, 338, 1049], [240, 760, 1500], [294, 760, 1500], [306, 444, 1242], [330, 700, 1600],
];
const TAPS = [34, T.menuTap, T.listaTap, T.detalhesTap, T.formTap];
// Zoom de câmera nos cliques (quadros locais do celular): [quadro, x, y da página, escala]
const CAM: [number, number, number, number][] = [
  [0, 452, 900, 1], [26, 452, 900, 1], [38, 760, 200, 1.22], [52, 452, 900, 1], [66, 452, 900, 1], [80, 300, 674, 1.25],
  [98, 452, 900, 1], [144, 452, 900, 1], [158, 338, 699, 1.25], [178, 452, 900, 1], [204, 452, 900, 1], [216, 338, 1049, 1.25],
  [234, 452, 900, 1], [246, 452, 700, 1.15], [290, 452, 1100, 1.15], [310, 444, 1242, 1.28], [330, 452, 900, 1],
];

const PhoneContent: React.FC = () => {
  const f = useCurrentFrame(); // 0 = início do site
  const px = ip(f, PATH.map((p) => p[0]), PATH.map((p) => p[1]));
  const py = ip(f, PATH.map((p) => p[0]), PATH.map((p) => p[2]));
  const press = TAPS.some((t) => f >= t - 2 && f <= t + 4) ? 0.85 : 1;
  const camS = ip(f, CAM.map((c) => c[0]), CAM.map((c) => c[3]));
  const cx = ip(f, CAM.map((c) => c[0]), CAM.map((c) => c[1]));
  const cy = ip(f, CAM.map((c) => c[0]), CAM.map((c) => c[2]));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: SW, height: SH + STATUS, scale: camS, transformOrigin: `${cx}px ${cy + STATUS}px` }}>
      <StatusBar />
      <div style={{ position: "absolute", left: 0, top: STATUS, width: SW, height: SH, overflow: "hidden" }}>
        {f < T.lista + 14 ? <Home /> : null}
        {f >= T.menu && f < T.lista + 14 ? <Menu at={T.menu} tap={T.menuTap} /> : null}
        {f >= T.lista && f < T.detalhes + 12 ? <Lista at={T.lista} tap={T.listaTap} /> : null}
        {f >= T.detalhes && f < T.form + 14 ? <Detalhes at={T.detalhes} tap={T.detalhesTap} /> : null}
        {f >= T.form && f < 347 ? <Formulario at={T.form} tap={T.formTap} fields={FIELDS} /> : null}
        {f >= 327 ? <Chat at={327} /> : null}
        <Hand x={px} y={py} press={press} o={interpolate(f, [12, 18, 318, 326], [0, 1, 1, 0], clamp)} />
      </div>
    </div>
  );
};

const IPhone: React.FC<{ f: number }> = ({ f }) => {
  const inn = lin(f, 386, 418, 0, 1);
  const out = lin(f, 912, 926, 0, 1, eIn);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div
        style={{
          position: "absolute",
          left: PH_X,
          top: PH_Y,
          width: PH_W,
          height: SCR_H + BEZ * 2,
          borderRadius: PH_W * 0.163,
          padding: BEZ,
          background: "linear-gradient(135deg,#8e8e93 0%,#3a3a3c 18%,#1c1c1e 50%,#3a3a3c 82%,#8e8e93 100%)",
          boxShadow: "0 80px 120px -30px rgba(0,0,0,.35), 0 30px 50px -20px rgba(0,0,0,.25), inset 0 0 0 2px rgba(255,255,255,.18)",
          translate: `0px ${(1 - inn) * 520 + out * 300 + Math.sin(f / 45) * 4}px`,
          opacity: inn * (1 - out),
          filter: inn < 1 || out > 0 ? `blur(${(1 - inn) * 16 + out * 16}px)` : undefined,
        }}
      >
        {/* botões laterais */}
        <div style={{ position: "absolute", left: -5, top: 215, width: 5, height: 64, borderRadius: 3, background: "#2c2c2e" }} />
        <div style={{ position: "absolute", left: -5, top: 307, width: 5, height: 107, borderRadius: 3, background: "#2c2c2e" }} />
        <div style={{ position: "absolute", right: -5, top: 300, width: 5, height: 143, borderRadius: 3, background: "#2c2c2e" }} />
        <div style={{ position: "relative", width: SCR_W, height: SCR_H, borderRadius: SCR_W * 0.15, overflow: "hidden", background: "#000" }}>
          <div style={{ position: "absolute", width: SW, height: SH + STATUS, scale: K, transformOrigin: "0 0", background: "#fff" }}>
            <Sequence from={393} layout="none">
              <PhoneContent />
            </Sequence>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------- vídeo ----------------
const products = [
  { at: 120, src: "img/mock_verde.png", cover: false },
  { at: 156, src: "img/mock_vermelha.png", cover: false },
  { at: 190, src: "img/shot_18extravaganza.jpg", cover: true },
];

export const RealCestasV5: React.FC = () => {
  const f = useCurrentFrame();
  // carrossel das cestas (família → colaboradores → clientes)
  const active = interpolate(f, [120, 132, 156, 168, 190, 202], [0, 0, 0, 1, 1, 2], { ...clamp, easing: eInOut });
  const draw = lin(f, 344, 366, 0, 1, eInOut);

  return (
    <AbsoluteFill style={{ background: "radial-gradient(90% 60% at 50% 45%,#ffffff 0%,#f5f5f7 60%,#ececf0 100%)" }}>
      {/* 1 — Neste Natal, presenteie quem faz parte da sua história */}
      <Win f={f} a={0} b={116}>
        <Head text={"Neste _Natal,_"} at={6} out={104} size={120} top={260} />
        <Head text={"presenteie quem faz parte\nda sua *história.*"} at={24} out={104} size={66} top={420} weight={600} color={GREY} />
        <Floor y={1420} w={900} o={lin(f, 10, 40, 0, 1) * lin(f, 104, 116, 1, 0)} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 880, display: "flex", justifyContent: "center", ...soft(f, 10, 104, 30, 120) }}>
          <Img src={staticFile("img/mock_tres.png")} style={{ width: 960, scale: lin(f, 10, 116, 0.96, 1.04, Easing.linear) }} />
        </div>
      </Win>

      {/* 2 — a família, os colaboradores e os clientes */}
      <Win f={f} a={118} b={236}>
        <Head text="A sua _família._" at={120} out={150} size={110} top={280} />
        <Head text="Seus _colaboradores._" at={156} out={184} size={100} top={280} />
        <Head text="E os seus _clientes._" at={190} out={226} size={104} top={280} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 620, height: 900, ...soft(f, 118, 226, 20, 80) }}>
          {products.map((p, i) => {
            const d = i - active;
            return (
              <div
                key={p.src}
                style={{
                  position: "absolute",
                  left: 540 - 300 + d * 640,
                  top: 0,
                  width: 600,
                  height: 760,
                  borderRadius: 56,
                  background: "#fff",
                  boxShadow: "0 40px 80px -30px rgba(0,0,0,.25)",
                  overflow: "hidden",
                  scale: 1 - Math.min(1, Math.abs(d)) * 0.14,
                  opacity: 1 - Math.min(1, Math.abs(d)) * 0.55,
                  filter: Math.abs(d) > 0.05 ? `blur(${Math.min(1, Math.abs(d)) * 4}px)` : undefined,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: p.cover ? 0 : 60,
                }}
              >
                <Img src={staticFile(p.src)} style={{ width: "100%", height: "100%", objectFit: p.cover ? "cover" : "contain", objectPosition: "50% 60%" }} />
              </div>
            );
          })}
        </div>
      </Win>

      {/* 3 — Conheça a Real Cestas */}
      <Win f={f} a={240} b={304}>
        <Head text="Conheça a" at={244} out={296} size={64} top={700} weight={600} color={GREY} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center", ...soft(f, 252, 296, 22, 30) }}>
          <div style={{ clipPath: `inset(0 ${(1 - lin(f, 252, 280, 0, 1, eInOut)) * 100}% 0 0)` }}>
            <Img src={staticFile("img/logo_h.png")} style={{ width: 860, display: "block" }} />
          </div>
        </div>
      </Win>

      {/* 4 — Aqui, você faz seu pedido em poucos minutos */}
      <Win f={f} a={309} b={392}>
        <div
          style={{
            position: "absolute",
            top: 1060,
            left: lin(f, 309, 392, 160, -1100, Easing.linear),
            fontFamily: fonts.inter,
            fontWeight: 800,
            fontSize: 420,
            letterSpacing: "-0.06em",
            color: "#e6e6ea",
            filter: "blur(10px)",
            whiteSpace: "nowrap",
            opacity: lin(f, 312, 330, 0, 1) * lin(f, 380, 392, 1, 0),
          }}
        >
          poucos minutos
        </div>
        <Head text={"Aqui, você faz\nseu pedido em"} at={312} out={380} size={96} top={640} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 880, display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative", ...soft(f, 334, 380, 14, 30) }}>
            <svg viewBox="0 0 700 150" width={700} height={150} style={{ position: "absolute", left: -10, top: -6, overflow: "visible" }}>
              <rect x="4" y="4" width="692" height="142" rx="71" fill="none" stroke={OR} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
            </svg>
            <div style={{ fontFamily: fonts.inter, fontWeight: 700, fontSize: 96, letterSpacing: "-0.045em", color: OR, padding: "4px 50px 24px" }}>poucos minutos</div>
          </div>
        </div>
      </Win>

      {/* 5/6 — site e WhatsApp no iPhone */}
      <Win f={f} a={386} b={926}>
        <Floor y={PH_Y + SCR_H + BEZ * 2 - 10} w={PH_W + 140} o={lin(f, 400, 430, 0, 1) * lin(f, 906, 922, 1, 0)} />
        <IPhone f={f} />
        {/* véu branco no topo para o título ficar legível sobre o celular */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 330, background: "linear-gradient(#f5f5f7 60%,rgba(245,245,247,0))", opacity: lin(f, 392, 410, 0, 1) * lin(f, 916, 926, 1, 0) }} />
        <Head text="Entre no nosso *site.*" at={398} out={434} size={76} top={150} />
        <Head text={"Escolha a cesta que\nmais te *agradar.*"} at={442} out={494} size={68} top={110} />
        <Head text={"São *14* cestas de Natal\ne *4* cestas baú."} at={502} out={608} size={68} top={110} />
        <Head text={"Preencha seus dados\ne clique em *enviar.*"} at={620} out={712} size={68} top={110} />
        <Head text={"Sua solicitação chega\ndireto no *WhatsApp.*"} at={722} out={812} size={68} top={110} />
        <Head text={"Nossa equipe prepara uma\nproposta *exclusiva* para você."} at={820} out={912} size={62} top={110} />
      </Win>

      {/* 7 — Viu como é fácil? */}
      <Win f={f} a={927} b={980}>
        <Head text={"Viu como\né *fácil?*"} at={930} out={970} size={150} top={760} />
      </Win>

      {/* 8 — assinatura */}
      <Win f={f} a={981} b={1200}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", ...soft(f, 986, undefined, 22, 30) }}>
          <Img src={staticFile("img/logo_h.png")} style={{ width: 720 }} />
        </div>
        <Head text={"Há mais de 26 anos\nalimentando *histórias.*"} at={1027} size={60} top={470} weight={600} />
        <Floor y={1130} w={760} o={lin(f, 1000, 1030, 0, 1)} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 690, display: "flex", justifyContent: "center", ...soft(f, 1000, undefined, 30, 100) }}>
          <Img src={staticFile("img/mock_tres.png")} style={{ width: 800 }} />
        </div>
        <Head text="Boas _Festas!_" at={1130} size={104} top={1210} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1420, textAlign: "center", fontFamily: fonts.inter, ...soft(f, 1062, undefined, 18, 20) }}>
          <span
            style={{
              display: "inline-block",
              background: OR,
              color: "#fff",
              fontWeight: 600,
              fontSize: 44,
              letterSpacing: "-0.02em",
              padding: "24px 56px",
              borderRadius: 999,
            }}
          >
            Peça pelo WhatsApp
          </span>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1560, textAlign: "center", fontFamily: fonts.inter, color: GREY, fontSize: 40, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.5, ...soft(f, 1072, undefined, 18, 20) }}>
          (11) 92746-9715
          <br />
          realcestas.com.br
        </div>
      </Win>
    </AbsoluteFill>
  );
};
