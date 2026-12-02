import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { fonts } from "../theme";
import { Floor, GREY, Head, INK, OR, Win, clamp, eInOut, lin, soft } from "../v5/Video";

// Roteiro sem o passo a passo do site (site só no final), estilo Apple, sem celular e sem elementos.
// Tempos provisórios (30fps) — serão ajustados quando a nova narração chegar.
export const V6_FRAMES = 960;

const CREAM = "#ffe2c6";
const SOFTW = "rgba(255,255,255,.86)";
// Cenas em fundo laranja (cor da marca) alternando com cenas claras
const ORANGE_KEYS: [number, number][] = [
  [0, 0], [112, 0], [124, 1], [228, 1], [240, 0], [298, 0], [310, 1], [414, 1], [426, 0], [498, 0], [510, 1], [598, 1], [610, 0], [800, 0], [812, 1],
];

const Card: React.FC<{ src: string; w: number; h: number; style?: React.CSSProperties; cover?: boolean }> = ({ src, w, h, style, cover = true }) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: 44,
      overflow: "hidden",
      background: "#fff",
      boxShadow: "0 40px 70px -30px rgba(0,0,0,.28)",
      flex: "none",
      padding: cover ? 0 : 50,
      ...style,
    }}
  >
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: cover ? "cover" : "contain", objectPosition: "50% 66%" }} />
  </div>
);

const NATAL = ["01alegria", "02amor", "03amizade", "04uniao", "05paz", "06esperanca", "07bondade", "08harmonia", "09gentileza", "10lealdade", "11vida", "12fraternidade", "13felicidade", "14requinte"];
const BAU = ["15luxo", "16premium", "17prestigio", "18extravaganza"];

const Bubble: React.FC<{ f: number; at: number; me?: boolean; children: React.ReactNode }> = ({ f, at, me, children }) => (
  <div
    style={{
      alignSelf: me ? "flex-end" : "flex-start",
      maxWidth: 720,
      background: me ? "#dcf8c6" : "#ffffff",
      color: INK,
      fontFamily: fonts.inter,
      fontSize: 42,
      fontWeight: 500,
      letterSpacing: "-0.02em",
      lineHeight: 1.3,
      padding: "28px 36px",
      borderRadius: me ? "40px 40px 10px 40px" : "40px 40px 40px 10px",
      boxShadow: "0 24px 50px -24px rgba(0,0,0,.25)",
      transformOrigin: me ? "100% 100%" : "0% 100%",
      scale: interpolate(f, [at, at + 16], [0.7, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) }),
      opacity: lin(f, at, at + 8, 0, 1),
    }}
  >
    {children}
  </div>
);

export const RealCestasV6: React.FC = () => {
  const f = useCurrentFrame();
  const active = interpolate(f, [120, 130, 152, 164, 192, 204], [0, 0, 0, 1, 1, 2], { ...clamp, easing: eInOut });
  const draw = lin(f, 540, 562, 0, 1, eInOut);
  const strip = lin(f, 312, 410, 0, 1, Easing.bezier(0.33, 0, 0.25, 1));

  const orange = interpolate(f, ORANGE_KEYS.map((k) => k[0]), ORANGE_KEYS.map((k) => k[1]), { ...clamp, easing: eInOut });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(90% 60% at 50% 45%,#ffffff 0%,#f5f5f7 60%,#ececf0 100%)" }}>
      <AbsoluteFill style={{ opacity: orange, background: "radial-gradient(90% 60% at 50% 35%,#ff8a3d 0%,#F26A2B 50%,#d9531a 100%)" }} />
      {/* 1 — Neste Natal, presenteie quem faz parte da sua história */}
      <Win f={f} a={0} b={116}>
        <Head text={"Neste _Natal,_"} at={6} out={104} size={120} top={260} />
        <Head text={"presenteie quem faz parte\nda sua *história.*"} at={24} out={104} size={66} top={420} weight={600} color={GREY} />
        <Floor y={1420} w={900} o={lin(f, 10, 40, 0, 1) * lin(f, 104, 116, 1, 0)} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 880, display: "flex", justifyContent: "center", ...soft(f, 10, 104, 30, 120) }}>
          <Img src={staticFile("img/mock_tres.png")} style={{ width: 960, scale: lin(f, 10, 116, 0.96, 1.04, Easing.linear) }} />
        </div>
      </Win>

      {/* 1b — a família, os colaboradores e os clientes */}
      <Win f={f} a={118} b={232}>
        <Head text="A sua _família._" at={120} out={148} size={110} top={280} color="#fff" accent={CREAM} accent2={CREAM} />
        <Head text="Seus _colaboradores._" at={154} out={186} size={100} top={280} color="#fff" accent={CREAM} accent2={CREAM} />
        <Head text="E os seus _clientes._" at={194} out={222} size={104} top={280} color="#fff" accent={CREAM} accent2={CREAM} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 620, height: 900, ...soft(f, 118, 222, 20, 80) }}>
          {[
            { src: "img/mock_verde.png", cover: false },
            { src: "img/mock_vermelha.png", cover: false },
            { src: "img/shot_18extravaganza.jpg", cover: true },
          ].map((p, i) => {
            const d = i - active;
            const ad = Math.min(1, Math.abs(d));
            return (
              <div key={p.src} style={{ position: "absolute", left: 540 - 300 + d * 640, top: 0, scale: 1 - ad * 0.14, opacity: 1 - ad * 0.55, filter: ad > 0.05 ? `blur(${ad * 4}px)` : undefined }}>
                <Card src={p.src} w={600} h={760} cover={p.cover} />
              </div>
            );
          })}
        </div>
      </Win>

      {/* 2 — Conheça a Real Cestas */}
      <Win f={f} a={234} b={302}>
        <Head text="Conheça a" at={238} out={292} size={64} top={700} weight={600} color={GREY} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center", ...soft(f, 246, 292, 22, 30) }}>
          <div style={{ clipPath: `inset(0 ${(1 - lin(f, 246, 274, 0, 1, eInOut)) * 100}% 0 0)` }}>
            <Img src={staticFile("img/logo_h.png")} style={{ width: 860, display: "block" }} />
          </div>
        </div>
      </Win>

      {/* 3 — São 14 cestas de Natal e 4 cestas baú */}
      <Win f={f} a={304} b={420}>
        <Head text={"*14* cestas de Natal"} at={308} out={372} size={104} top={250} color="#fff" accent={CREAM} accent2={CREAM} />
        <Head text={"e *4* cestas baú."} at={376} out={412} size={110} top={250} color="#fff" accent={CREAM} accent2={CREAM} />
        {/* faixa com as 14 cestas, passando */}
        <div style={{ position: "absolute", top: 560, left: 0, display: "flex", gap: 40, translate: `${540 - 260 - strip * (13 * 560)}px 0px`, ...soft(f, 306, 370, 18, 60) }}>
          {NATAL.map((n) => (
            <Card key={n} src={`img/shot_${n}.jpg`} w={520} h={720} />
          ))}
        </div>
        {/* as 4 cestas baú lado a lado */}
        <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "grid", gridTemplateColumns: "repeat(2, 460px)", gap: 40, justifyContent: "center" }}>
          {BAU.map((n, i) => (
            <div key={n} style={soft(f, 378 + i * 4, 412, 18, 60)}>
              <Card src={`img/shot_${n}.jpg`} w={460} h={560} />
            </div>
          ))}
        </div>
      </Win>

      {/* 3b — com produtos selecionados e as marcas que todo mundo ama */}
      <Win f={f} a={420} b={502}>
        <Head text={"Produtos selecionados"} at={424} out={494} size={92} top={250} />
        <Head text={"e as marcas que todo mundo *ama.*"} at={436} out={494} size={58} top={370} weight={600} color={GREY} />
        <div style={{ position: "absolute", left: 90, top: 560, width: 900, height: 1100, borderRadius: 56, overflow: "hidden", boxShadow: "0 50px 90px -40px rgba(0,0,0,.35)", ...soft(f, 424, 494, 22, 80) }}>
          <Img
            src={staticFile("img/shot_16premium.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 62%", scale: lin(f, 424, 502, 1.0, 1.18, Easing.linear) }}
          />
        </div>
      </Win>

      {/* 4 — Aqui, você faz seu pedido em poucos minutos, direto pelo WhatsApp */}
      <Win f={f} a={504} b={602}>
        <div
          style={{
            position: "absolute",
            top: 1180,
            left: lin(f, 504, 602, 160, -1100, Easing.linear),
            fontFamily: fonts.inter,
            fontWeight: 800,
            fontSize: 420,
            letterSpacing: "-0.06em",
            color: "rgba(255,255,255,.2)",
            filter: "blur(10px)",
            whiteSpace: "nowrap",
            opacity: lin(f, 506, 524, 0, 1) * lin(f, 590, 602, 1, 0),
          }}
        >
          poucos minutos
        </div>
        <Head text={"Aqui, você faz\nseu pedido em"} at={508} out={592} size={96} top={560} color="#fff" accent={CREAM} accent2={CREAM} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative", ...soft(f, 530, 592, 14, 30) }}>
            <svg viewBox="0 0 700 150" width={700} height={150} style={{ position: "absolute", left: -10, top: -6, overflow: "visible" }}>
              <rect x="4" y="4" width="692" height="142" rx="71" fill="none" stroke="#fff" strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
            </svg>
            <div style={{ fontFamily: fonts.inter, fontWeight: 700, fontSize: 96, letterSpacing: "-0.045em", color: "#fff", padding: "4px 50px 24px" }}>poucos minutos</div>
          </div>
        </div>
        <Head text={"direto pelo WhatsApp."} at={566} out={592} size={64} top={1010} weight={600} color={SOFTW} />
      </Win>

      {/* 5 — E a nossa equipe prepara uma proposta exclusiva para você */}
      <Win f={f} a={604} b={702}>
        <Head text={"Uma proposta *exclusiva*\npara você."} at={608} out={692} size={92} top={250} />
        <div style={{ position: "absolute", left: 100, right: 100, top: 700, display: "flex", flexDirection: "column", gap: 30, ...soft(f, 606, 692, 10, 0) }}>
          <Bubble f={f} at={616} me>
            Olá! Quero um orçamento de Cestas de Natal 🎄
          </Bubble>
          <Bubble f={f} at={646}>
            Claro! Nossa equipe já está preparando uma proposta exclusiva para você. 😊
          </Bubble>
        </div>
      </Win>

      {/* 6 — Real Cestas. Há mais de 26 anos alimentando histórias */}
      <Win f={f} a={704} b={802}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", ...soft(f, 708, 794, 22, 30) }}>
          <Img src={staticFile("img/logo_h.png")} style={{ width: 760 }} />
        </div>
        <Head text={"Há mais de 26 anos\nalimentando *histórias.*"} at={724} out={794} size={68} top={560} weight={600} />
        <Floor y={1360} w={860} o={lin(f, 716, 746, 0, 1) * lin(f, 790, 802, 1, 0)} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", ...soft(f, 716, 794, 30, 100) }}>
          <Img src={staticFile("img/mock_tres.png")} style={{ width: 900, scale: lin(f, 716, 802, 0.97, 1.03, Easing.linear) }} />
        </div>
      </Win>

      {/* 7 — Acesse realcestas.com.br e faça já o seu pedido */}
      <Win f={f} a={804} b={1000}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", ...soft(f, 806, undefined, 20, 30) }}>
          <div style={{ background: "#fff", borderRadius: 48, padding: "40px 52px", boxShadow: "0 30px 60px -20px rgba(120,40,0,.45)" }}>
            <Img src={staticFile("img/logo_v.png")} style={{ width: 260, display: "block" }} />
          </div>
        </div>
        <Head text="Acesse" at={814} size={60} top={900} weight={600} color={SOFTW} />
        <Head text="realcestas.com.br" at={822} size={104} top={980} color="#fff" />
        <Head text="e faça já o seu pedido." at={846} size={60} top={1120} weight={600} color={SOFTW} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", ...soft(f, 870, undefined, 18, 20) }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 16,
              fontFamily: fonts.inter,
              fontWeight: 600,
              fontSize: 42,
              letterSpacing: "-0.02em",
              color: OR,
              background: "#fff",
              padding: "24px 50px",
              borderRadius: 999,
            }}
          >
            WhatsApp (11) 92746-9715
          </span>
        </div>
      </Win>
    </AbsoluteFill>
  );
};
