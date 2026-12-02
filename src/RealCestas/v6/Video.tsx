import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { fonts } from "../theme";
import { Floor, GREY, Head, INK, OR, clamp, eInOut, lin, soft } from "../v5/Video";

// Roteiro sem o passo a passo do site (site só no final), estilo Apple, sem celular e sem elementos.
// Tempos provisórios (30fps) — serão ajustados quando a nova narração chegar.
export const V6_FRAMES = 960;

const CREAM = "#ffe2c6";
const SOFTW = "rgba(255,255,255,.86)";


type Tr = { type: "whipLeft" | "whipRight" | "up" | "bottom" | "zoom" | "iris" | "shrink" | "tilt"; at: number; dur: number; x?: number; y?: number };
const WHIP = Easing.bezier(0.7, 0, 0.3, 1);
const LIGHT_BG = "radial-gradient(90% 60% at 50% 45%,#ffffff 0%,#f5f5f7 60%,#ececf0 100%)";
const ORANGE_BG = "radial-gradient(90% 60% at 50% 35%,#ff8a3d 0%,#F26A2B 50%,#d9531a 100%)";

/** Uma "tomada": fundo próprio, câmera contínua (aproximação lenta + leve giro) e transições de entrada/saída. */
const Shot: React.FC<{ f: number; a: number; b: number; bg: "light" | "orange"; enter?: Tr; exit?: Tr; children: React.ReactNode; under?: React.ReactNode }> = ({
  f,
  a,
  b,
  bg,
  enter,
  exit,
  children,
  under,
}) => {
  if (f < a || f > b) return null;
  let tx = 0;
  let ty = 0;
  let sc = 1 + 0.035 * ((f - a) / (b - a));
  let blur = 0;
  let op = 1;
  let origin = "540px 960px";
  let clip: string | undefined;
  let radius = 0;
  let shadow = 0;
  let wrapOp = 1;
  let rot = Math.sin((f - a) / 90) * 0.4;
  let ring: React.ReactNode = null;
  if (enter) {
    const p = interpolate(f, [enter.at, enter.at + enter.dur], [0, 1], clamp);
    const e = WHIP(p);
    if (enter.type === "whipRight") { tx += 1080 * (1 - e); blur += 16 * (1 - p); }
    if (enter.type === "bottom") { ty += 1920 * (1 - e); blur += 16 * (1 - p); }
    if (enter.type === "zoom") { sc *= 1 + 0.4 * (1 - eInOut(p)); blur += 20 * (1 - p); wrapOp = interpolate(p, [0, 0.6], [0, 1], { ...clamp, easing: eInOut }); origin = `${enter.x ?? 540}px ${enter.y ?? 960}px`; }
    if (enter.type === "iris" && p < 1) {
      const r = 2300 * Easing.bezier(0.55, 0, 0.35, 1)(p);
      clip = `circle(${r}px at ${enter.x}px ${enter.y}px)`;
      ring = <div style={{ position: "absolute", left: (enter.x ?? 540) - r, top: (enter.y ?? 960) - r, width: r * 2, height: r * 2, borderRadius: "50%", boxShadow: `0 0 0 ${Math.max(0, 40 * (1 - p))}px rgba(255,255,255,.35)`, zIndex: 50 }} />;
    }
  }
  if (exit) {
    const p = interpolate(f, [exit.at, exit.at + exit.dur], [0, 1], clamp);
    const e = WHIP(p);
    if (exit.type === "whipLeft") { tx -= 1080 * e; blur += 16 * p; }
    if (exit.type === "up") { ty -= 1920 * e; blur += 16 * p; }
    if (exit.type === "shrink") {
      // câmera recua: a tela vira um cartão sobre a próxima cena e some
      const k = eInOut(p);
      sc *= 1 - 0.45 * k;
      radius = 90 * k;
      shadow = k;
      op *= interpolate(p, [0.7, 1], [1, 0], clamp);
      ty -= 60 * k;
    }
    if (exit.type === "tilt") {
      // a cena se afasta inclinando e desfocando
      sc *= 1 - 0.18 * eInOut(p);
      rot -= 7 * eInOut(p);
      blur += 18 * p;
      op *= interpolate(p, [0.4, 1], [1, 0], clamp);
    }
    if (exit.type === "zoom") { sc *= 1 + 0.9 * Easing.in(Easing.cubic)(p); blur += 22 * p; op *= interpolate(p, [0.5, 1], [1, 0], clamp); origin = `${exit.x ?? 540}px ${exit.y ?? 960}px`; }
  }
  return (
    <AbsoluteFill style={{ clipPath: clip, opacity: wrapOp }}>
      <AbsoluteFill
        style={{
          translate: `${tx}px ${ty}px`,
          scale: radius > 0 ? sc : 1,
          rotate: radius > 0 ? `${rot}deg` : undefined,
          borderRadius: radius,
          overflow: "hidden",
          boxShadow: shadow > 0 ? `0 60px 120px -20px rgba(60,20,0,${0.45 * shadow})` : undefined,
          opacity: radius > 0 ? op : 1,
        }}
      >
        <AbsoluteFill style={{ background: bg === "orange" ? ORANGE_BG : LIGHT_BG }} />
        {under ? <AbsoluteFill>{under}</AbsoluteFill> : null}
        <AbsoluteFill
          style={{
            scale: radius > 0 ? 1 : sc,
            rotate: radius > 0 ? undefined : `${rot}deg`,
            transformOrigin: origin,
            filter: blur > 0.2 ? `blur(${blur}px)` : undefined,
            opacity: radius > 0 ? 1 : op,
          }}
        >
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
      {ring}
    </AbsoluteFill>
  );
};

const BAU = ["15luxo", "16premium", "17prestigio", "18extravaganza"];
const SHADOW = "drop-shadow(0 34px 30px rgba(60,20,0,.32)) drop-shadow(0 8px 10px rgba(60,20,0,.18))";
const BAU_NOMES = ["Luxo", "Premium", "Prestígio", "Extravaganza"];
const NOMES = ["Alegria", "Amor", "Amizade", "União", "Paz", "Esperança", "Bondade", "Harmonia", "Gentileza", "Lealdade", "Vida", "Fraternidade", "Felicidade", "Requinte"];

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

  const whipOut1 = WHIP(interpolate(f, [106, 126], [0, 1], clamp));
  const whipIn2 = 1 - WHIP(interpolate(f, [106, 126], [0, 1], clamp));
  return (
    <AbsoluteFill style={{ background: "#f5f5f7" }}>
      {/* 1 — Neste Natal, presenteie quem faz parte da sua história */}
      <Shot f={f} a={0} b={128} bg="light" exit={{ type: "whipLeft", at: 106, dur: 20 }}>
        <Head text={"Neste"} at={4} size={120} top={190} />
        {[-3, -2, -1, 1, 2].map((k) => {
          const t = lin(f, 14, 40, 1, 0, eInOut);
          return (
            <div
              key={k}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 320 + k * 120 * (0.25 + 0.75 * t),
                textAlign: "center",
                fontFamily: fonts.inter,
                fontWeight: 700,
                fontSize: 120,
                letterSpacing: "-0.045em",
                color: "rgba(179,18,31,.22)",
                filter: `blur(${Math.abs(k) * 1.2}px)`,
                opacity: interpolate(f, [12, 18, 40, 52], [0, 1 - Math.abs(k) * 0.22, 1 - Math.abs(k) * 0.22, 0], clamp),
              }}
            >
              Natal,
            </div>
          );
        })}
        <Head text={"_Natal,_"} at={12} size={120} top={320} />
        <Head text={"presenteie quem faz parte\nda sua *história.*"} at={34} size={62} top={490} weight={600} color={GREY} />
        <Floor y={1420} w={900} o={lin(f, 10, 40, 0, 1)} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 880, display: "flex", justifyContent: "center", ...soft(f, 10, undefined, 30, 120), translate: `${-380 * whipOut1}px ${-50 * whipOut1}px` }}>
          <Img src={staticFile("img/mock_tres.png")} style={{ width: 960, filter: SHADOW, scale: lin(f, 10, 116, 0.96, 1.04, Easing.linear) }} />
        </div>
      </Shot>

      {/* 1b — a família, os colaboradores e os clientes */}
      <Shot
        f={f}
        a={106}
        b={242}
        bg="orange"
        enter={{ type: "whipRight", at: 106, dur: 20 }}
        exit={{ type: "zoom", at: 226, dur: 14, x: 540, y: 1020 }}
        under={<AbsoluteFill style={{ background: LIGHT_BG, translate: `${(1 - WHIP(interpolate(f, [186, 202], [0, 1], clamp))) * 1100}px 0px` }} />}
      >
        <Head text="A sua _família._" at={120} out={148} size={110} top={280} color="#fff" accent={CREAM} accent2={CREAM} />
        <Head text="Seus _colaboradores._" at={154} out={186} size={100} top={280} color="#fff" accent={CREAM} accent2={CREAM} />
        <Head text="E os seus _clientes._" at={194} size={104} top={280} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 620, height: 900, ...soft(f, 112, undefined, 20, 80), translate: `${420 * whipIn2}px 0px` }}>
          <div style={{ position: "absolute", left: 540 - 380, top: 690, width: 760, height: 80, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(60,20,0,.32),rgba(60,20,0,0))" }} />
          {["img/mock_verde.png", "img/mock_vermelha.png", "img/18extravaganza.png"].map((src, i) => {
            const d = i - active;
            const ad = Math.min(1, Math.abs(d));
            return (
              <div
                key={src}
                style={{
                  position: "absolute",
                  left: 540 - 380 + d * 760,
                  top: 0,
                  width: 760,
                  height: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  scale: 1 - ad * 0.25,
                  opacity: 1 - ad * 0.6,
                  filter: `${SHADOW}${ad > 0.05 ? ` blur(${ad * 6}px)` : ""}`,
                }}
              >
                <Img src={staticFile(src)} style={{ maxWidth: i === 2 ? 760 : 600, maxHeight: 760, objectFit: "contain", scale: i === 2 ? 1.3 : 1 }} />
              </div>
            );
          })}
        </div>
      </Shot>

      {/* 3 — São 14 cestas de Natal e 4 cestas baú */}
      <Shot f={f} a={296} b={426} bg="orange" exit={{ type: "zoom", at: 410, dur: 14, x: 540, y: 875 }}>
        <Head text={"*14* cestas de Natal"} at={308} out={372} size={104} top={250} color="#fff" accent={CREAM} accent2={CREAM} />
        <Head text={"e *4* cestas baú."} at={376} size={110} top={250} color="#fff" accent={CREAM} accent2={CREAM} />
        {/* as cestas de Natal: mockups + os nomes passando */}
        <div style={{ position: "absolute", left: 540 - 480, top: 1120, width: 960, height: 80, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(60,20,0,.32),rgba(60,20,0,0))", opacity: lin(f, 312, 340, 0, 1) * lin(f, 370, 380, 1, 0) }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", ...soft(f, 310, 370, 24, 100) }}>
          <Img src={staticFile("img/mock_tres.png")} style={{ width: 940, filter: SHADOW, scale: lin(f, 310, 372, 0.96, 1.03, Easing.linear) }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1260, height: 110, overflow: "hidden", textAlign: "center", ...soft(f, 320, 370, 14, 20) }}>
          {NOMES.map((n, i) => {
            const t = lin(f, 324, 368, 0, NOMES.length - 1, Easing.linear);
            const d = i - t;
            return (
              <div
                key={n}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 10 + d * 110,
                  fontFamily: fonts.inter,
                  fontWeight: 600,
                  fontSize: 72,
                  letterSpacing: "-0.04em",
                  color: "#fff",
                  opacity: Math.max(0, 1 - Math.abs(d) * 1.2),
                }}
              >
                Cesta {n}
              </div>
            );
          })}
        </div>
        {/* as 4 cestas baú, uma de cada vez, com o nome */}
        {BAU.map((n, i) => {
          const at = 378 + i * 9;
          const vis = interpolate(f, [at - 1, at + 4, at + 9, at + 13], [0, 1, 1, i === 3 ? 1 : 0], clamp);
          return (
            <React.Fragment key={n}>
              <div style={{ position: "absolute", left: 540 - 500, top: 1150, width: 1000, height: 80, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(60,20,0,.32),rgba(60,20,0,0))", opacity: vis }} />
              <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", opacity: vis, translate: `${(1 - lin(f, at, at + 8, 0, 1)) * 120}px 0px` }}>
                <Img src={staticFile(`img/${n}.png`)} style={{ width: 960, filter: SHADOW }} />
              </div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 1280, textAlign: "center", opacity: vis ** 4, fontFamily: fonts.inter, fontWeight: 600, fontSize: 72, letterSpacing: "-0.04em", color: "#fff" }}>
                Baú {BAU_NOMES[i]}
              </div>
            </React.Fragment>
          );
        })}
      </Shot>

      {/* 2 — Conheça a Real Cestas */}
      <Shot f={f} a={226} b={316} bg="light" enter={{ type: "zoom", at: 226, dur: 14 }} exit={{ type: "shrink", at: 298, dur: 18 }}>
        <Head text="Conheça a" at={228} size={64} top={700} weight={600} color={GREY} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center", ...soft(f, 230, undefined, 18, 30) }}>
          <div style={{ clipPath: `inset(0 ${(1 - lin(f, 228, 244, 0, 1, eInOut)) * 100}% 0 0)`, filter: `blur(${lin(f, 228, 242, 14, 0)}px)` }}>
            <Img src={staticFile("img/logo_h.png")} style={{ width: 860, display: "block" }} />
          </div>
        </div>
      </Shot>

      {/* 3b — com produtos selecionados e as marcas que todo mundo ama */}
      <Shot f={f} a={410} b={514} bg="light" enter={{ type: "zoom", at: 410, dur: 14 }}>
        <Head text={"Produtos selecionados"} at={412} size={92} top={250} />
        <Head text={"e as marcas que todo mundo *ama.*"} at={424} size={58} top={370} weight={600} color={GREY} />
        <Floor y={1330} w={960} o={lin(f, 410, 430, 0, 1)} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", ...soft(f, 410, undefined, 18, 80) }}>
          <Img src={staticFile("img/16premium.png")} style={{ width: 1000, filter: SHADOW, scale: lin(f, 424, 502, 1.0, 1.1, Easing.linear) }} />
        </div>
      </Shot>

      {/* 4 — Aqui, você faz seu pedido em poucos minutos, direto pelo WhatsApp */}
      <Shot f={f} a={496} b={610} bg="orange" enter={{ type: "iris", at: 496, dur: 16, x: 540, y: 970 }} exit={{ type: "tilt", at: 592, dur: 18 }}>
        <Head text={"Aqui, você faz\nseu pedido em"} at={508} size={96} top={560} color="#fff" accent={CREAM} accent2={CREAM} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative", ...soft(f, 530, undefined, 14, 30) }}>
            <div style={{ position: "absolute", inset: 0, border: "6px solid #fff", borderRadius: 999, clipPath: `inset(0 ${(1 - draw) * 100}% 0 0)` }} />
            <div style={{ fontFamily: fonts.inter, fontWeight: 700, fontSize: 96, letterSpacing: "-0.045em", color: "#fff", padding: "6px 60px 26px 56px", whiteSpace: "nowrap" }}>poucos minutos</div>
          </div>
        </div>
        <Head text={"direto pelo WhatsApp."} at={566} size={64} top={1010} weight={600} color={SOFTW} />
      </Shot>

      {/* 5 — E a nossa equipe prepara uma proposta exclusiva para você */}
      <Shot f={f} a={596} b={708} bg="light" enter={{ type: "zoom", at: 596, dur: 16 }} exit={{ type: "zoom", at: 692, dur: 14, x: 450, y: 1010 }}>
        <Head text={"Uma proposta *exclusiva*\npara você."} at={598} size={92} top={250} />
        <div style={{ position: "absolute", left: 100, right: 100, top: 700, display: "flex", flexDirection: "column", gap: 30, ...soft(f, 598, undefined, 10, 0) }}>
          <Bubble f={f} at={604} me>
            Olá! Quero um orçamento de Cestas de Natal 🎄
          </Bubble>
          <Bubble f={f} at={630}>
            Claro! Nossa equipe já está preparando uma proposta exclusiva para você. 😊
          </Bubble>
        </div>
      </Shot>

      {/* 6 — Real Cestas. Há mais de 26 anos alimentando histórias */}
      <Shot f={f} a={692} b={814} bg="light" enter={{ type: "zoom", at: 692, dur: 14 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", ...soft(f, 694, undefined, 18, 30) }}>
          <Img src={staticFile("img/logo_h.png")} style={{ width: 760 }} />
        </div>
        <Head text={"Há mais de 26 anos\nalimentando *histórias.*"} at={706} size={68} top={560} weight={600} />
        <Floor y={1360} w={860} o={lin(f, 696, 716, 0, 1)} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", ...soft(f, 696, undefined, 24, 100) }}>
          <Img src={staticFile("img/mock_tres.png")} style={{ width: 900, filter: SHADOW, scale: lin(f, 716, 802, 0.97, 1.03, Easing.linear) }} />
        </div>
      </Shot>

      {/* 7 — Acesse realcestas.com.br e faça já o seu pedido */}
      <Shot f={f} a={796} b={960} bg="orange" enter={{ type: "iris", at: 796, dur: 16, x: 227, y: 436 }}>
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
      </Shot>
    </AbsoluteFill>
  );
};
