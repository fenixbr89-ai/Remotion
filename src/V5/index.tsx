// Versão 5: uma transição própria em cada virada (sem slide diagonal repetido), 60 fps.
// Mapa cena a cena: ver o mapa aprovado na conversa (molde C da skill, 25,5 s).
import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { INTER, Tempo, useLarguras, useT, W } from "../EditorMotion/ui";

export const FPS5 = 60;
export const DURACAO5 = 25.5;

// ---------- curvas ----------
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const lerp = (a: number, b: number, e: number) => a + (b - a) * e;
const outCubic = (x: number) => 1 - Math.pow(1 - x, 3);
const inCubic = (x: number) => x * x * x;
const outExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const inOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const inOutQuart = (x: number) => (x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2);
const outBack = (x: number) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
// mola amortecida (assenta com um passo além e volta)
const mola = (x: number) => (x >= 1 ? 1 : 1 - Math.exp(-6.5 * x) * Math.cos(9 * x));

// ---------- paleta (vídeo roxo da skill) ----------
const ROXO = "#7A5AFE";
const ESCURO = "#0B0911";
const CLARO = "#F3F1ED";
type Ato = "escuro" | "claro" | "roxo";
const COR: Record<Ato, { p: string; g: string; d: string }> = {
  escuro: { p: "#8F89A8", g: "#FFFFFF", d: "#9277FF" },
  claro: { p: "#7B7784", g: "#141119", d: ROXO },
  roxo: { p: "rgba(255,255,255,.78)", g: "#FFFFFF", d: "#1B1240" },
};

// ---------- tipografia ----------
const G = 92; //  legenda grande (igual em todas as cenas)
const P = 31; //  linha pequena de cima
const CY = 440; // centro do bloco de texto no palco 540×960

type Pal = [string, number, boolean?]; // texto, momento da fala, destaque
const LinhaG: React.FC<{ p: Pal[]; ato: Ato; style?: React.CSSProperties }> = ({ p, ato, style }) => (
  <div style={{ textAlign: "center", whiteSpace: "nowrap", fontSize: G, fontWeight: 700, letterSpacing: "-.045em", lineHeight: 1.0, color: COR[ato].g, ...style }}>
    {p.map(([txt, t0, d], i) => (
      <W key={i} t0={t0} espaco={i > 0} style={d ? { color: COR[ato].d } : undefined}>{txt}</W>
    ))}
  </div>
);
const LinhaP: React.FC<{ p: Pal[]; ato: Ato; style?: React.CSSProperties }> = ({ p, ato, style }) => (
  <div style={{ textAlign: "center", whiteSpace: "nowrap", fontSize: P, fontWeight: 600, letterSpacing: "-.03em", lineHeight: 1.25, color: COR[ato].p, marginBottom: 10, ...style }}>
    {p.map(([txt, t0, d], i) => (
      <W key={i} t0={t0} espaco={i > 0} style={d ? { color: COR[ato].d } : undefined}>{txt}</W>
    ))}
  </div>
);

// vidro do iPhone: fosco, transparente, borda clara e brilho em cima
const vidro = (fundo: "claro" | "escuro"): React.CSSProperties => ({
  background: fundo === "claro" ? "rgba(255,255,255,.36)" : "rgba(255,255,255,.09)",
  backdropFilter: "blur(26px) saturate(180%)",
  WebkitBackdropFilter: "blur(26px) saturate(180%)",
  border: `1px solid ${fundo === "claro" ? "rgba(255,255,255,.8)" : "rgba(255,255,255,.22)"}`,
  boxShadow: fundo === "claro"
    ? "0 18px 44px rgba(60,35,140,.16), inset 0 1px 0 rgba(255,255,255,.95)"
    : "0 30px 80px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.28)",
});
// luzes roxas atrás do vidro (é o que o vidro deixa ver desfocado)
const Luzes: React.FC<{ pontos: [number, number, number, string][]; opacity?: number }> = ({ pontos, opacity = 1 }) => (
  <>
    {pontos.map(([x, y, r, cor], i) => (
      <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: `radial-gradient(circle, ${cor}, transparent 70%)`, opacity }} />
    ))}
  </>
);

// camada do palco inteiro, com transformação e filtro
const Camada: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 960, ...style }}>{children}</div>
);
// bloco centralizado em (270, cy)
const Bloco: React.FC<{ cy?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ cy = CY, style, children }) => (
  <div style={{ position: "absolute", left: -200, width: 940, top: cy, transform: "translateY(-50%)", fontFamily: INTER, ...style }}>{children}</div>
);

// desfoque de movimento só na direção do movimento (filtro SVG)
const DirBlur: React.FC<{ id: string; x: number; y: number }> = ({ id, x, y }) => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation={`${Math.max(0, x)} ${Math.max(0, y)}`} />
    </filter>
  </svg>
);

// câmera de cada cena: zoom contínuo 100% → 103% + o movimento da cena
const cam = (t: number, a: number, b: number, extra = "") => {
  const s = 1 + 0.03 * prog(t, a, b);
  return `${extra} translate(270px,${CY}px) scale(${s}) translate(-270px,${-CY}px)`;
};

// ---------- fundos por ato (sem flash: cada troca é íris, orbe ou morph) ----------
// íris off-white saindo do ponto de "caro." (7,95 → 8,40)
const IRIS = { a: 7.95, b: 8.4 };
// orbe roxo nascendo dos cartões (17,02 → 17,42)
const ORBE = { a: 16.94, b: 17.34 };
// tela roxa encolhendo até virar o botão Seguir (22,55 → 23,15)
const BOTAO = { x: 232, y: 488, w: 186, h: 64 };
const VIRA_BOTAO = { a: 22.55, b: 23.15 };

const Brilho: React.FC<{ cor: string; forca?: number }> = ({ cor, forca = 1 }) => (
  <div style={{ position: "absolute", inset: 0, opacity: forca, background: `radial-gradient(62% 36% at 50% 46%, ${cor}, transparent 75%)` }} />
);

// ---------- cenas ----------

// alturas das linhas (palco 540×960): G = 92, P = 31·1,25 + 10
const HG = G, HP = P * 1.25 + 10;
const centros = (cy: number, tipos: ("G" | "P")[]) => {
  const alt = tipos.map((k) => (k === "G" ? HG : HP));
  let y = cy - alt.reduce((x, v) => x + v, 0) / 2;
  return alt.map((h, i) => {
    const c = y + (tipos[i] === "P" ? (h - 10) / 2 : h / 2);
    y += h;
    return c;
  });
};
const Y2 = centros(CY, ["P", "G", "G"]);
const Y34 = (() => {
  const top = CY - (HP + G * 1.12) / 2;
  return [top + (HP - 10) / 2, top + HP + (G * 1.12) / 2];
})();

// 1 · "Editor," — o ponto roxo vira a palavra; saída: a palavra encolhe e vira o começo da linha de cima da cena 2 (morph)
const C1: React.FC = () => {
  const t = useT();
  const larg = useLarguras([
    { texto: "Editor,", font: `600 ${P}px Inter`, ls: -0.03 * P },
    { texto: "Editor, se você ainda", font: `600 ${P}px Inter`, ls: -0.03 * P },
  ]);
  if (t > 1.5 || !larg) return null;
  const pop = outBack(prog(t, 0, 0.14));
  const vira = prog(t, 0.06, 0.22);
  const m = inOutCubic(prog(t, 1.08, 1.42));
  const xE = 270 - larg[1] / 2 + larg[0] / 2;
  const bl = Math.sin(Math.PI * m) * 6;
  return (
    <Camada style={{ transform: cam(t, 0, 1.45) }}>
      <DirBlur id="c1" x={bl * 0.6} y={bl} />
      <div style={{ position: "absolute", left: 270 - 13, top: CY - 13, width: 26, height: 26, borderRadius: 13, background: ROXO, transform: `scale(${pop * (1 - vira)})`, boxShadow: `0 0 30px ${ROXO}` }} />
      <Bloco cy={lerp(CY, Y2[0], m)} style={{ transform: `translate(${(xE - 270) * m}px,-50%) scale(${lerp(1 + 0.05 * prog(t, 0, 1.08), P / G, m)})`, opacity: 1 - prog(t, 1.39, 1.44), filter: bl > 0.3 ? "url(#c1)" : undefined }}>
        <LinhaG ato="escuro" p={[["Editor,", 0.04, true]]} style={{ color: `color-mix(in srgb, ${COR.escuro.p} ${m * 100}%, ${COR.escuro.d})` }} />
      </Bloco>
    </Camada>
  );
};

// 2 · "Editor, se você ainda / só corta / vídeo." — saída: "vídeo." vira ponto roxo que cai e vira o 50
const C2: React.FC = () => {
  const t = useT();
  if (t < 0.86 || t > 3.24) return null;
  const sP = prog(t, 2.62, 2.84), sG = prog(t, 3.0, 3.22); // saem com 2–3 quadros de defasagem, depois de "tá" entrar
  const enc = inCubic(prog(t, 2.2, 2.4)); // "vídeo." encolhe no ponto
  const fora = (p: number): React.CSSProperties => ({ transform: `translateY(${-34 * outCubic(p)}px)`, opacity: 1 - p, filter: p > 0 ? `blur(${p * 10}px)` : undefined });
  return (
    <Camada style={{ transform: cam(t, 0.86, 3.24, `translateX(${lerp(-5, 7, prog(t, 0.86, 3.24))}px)`) }}>
      <Bloco>
        <div style={fora(sP)}>
          <div style={{ textAlign: "center", whiteSpace: "nowrap", fontSize: P, fontWeight: 600, letterSpacing: "-.03em", lineHeight: 1.25, color: COR.escuro.p, marginBottom: 10 }}>
            <span style={{ display: "inline-block", opacity: prog(t, 1.38, 1.43) }}>Editor,</span>
            {([["se", 0.9], ["você", 1.04], ["ainda", 1.22]] as [string, number][]).map(([w, t0], i) => (
              <W key={i} t0={t0} espaco>{w}</W>
            ))}
          </div>
        </div>
        <LinhaG ato="escuro" style={fora(sG)} p={[["só", 1.4], ["corta", 1.64]]} />
        <LinhaG ato="escuro" style={{ transform: `scale(${1 - 0.92 * enc})`, opacity: 1 - prog(t, 2.33, 2.42), filter: enc > 0 ? `blur(${enc * 6}px)` : undefined }} p={[["vídeo.", 2.08, true]]} />
      </Bloco>
    </Camada>
  );
};

// ponto que liga a cena 2 à 3: nasce de "vídeo.", cai até o lugar do número e vira o 50
const Ponto23: React.FC = () => {
  const t = useT();
  const larg = useLarguras([{ texto: " reais", font: `700 ${G}px Inter`, ls: -0.045 * G }]);
  if (t < 2.3 || t > 3.24 || !larg) return null;
  const slot = 1.15 * G;
  const x50 = 270 - (slot + larg[0]) / 2 + slot / 2;
  const nasce = outBack(prog(t, 2.3, 2.42));
  const cai = inOutCubic(prog(t, 2.4, 2.72));
  const vira = prog(t, 3.08, 3.2);
  const resp = 1 + 0.14 * Math.sin((t - 2.72) * 10) * prog(t, 2.72, 2.85);
  return (
    <div style={{ position: "absolute", left: lerp(270, x50, cai) - 14, top: lerp(Y2[2], Y34[1], cai) - 14, width: 28, height: 28, borderRadius: 14, background: "#9277FF", boxShadow: "0 0 34px #7A5AFE", transform: `scale(${nasce * resp * (1 - 0.6 * vira)})`, opacity: 1 - vira }} />
  );
};

// número rolando (odômetro) dentro de uma janela
const Rola: React.FC<{ de: React.ReactNode; para: React.ReactNode; a: number; b: number }> = ({ de, para, a, b }) => {
  const t = useT();
  const e = inOutQuart(prog(t, a, b));
  const bl = Math.sin(Math.PI * e) * 9;
  return (
    <div style={{ position: "relative", height: G * 1.12, overflow: "hidden" }}>
      <DirBlur id="rola" x={0} y={bl} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${-e * 115}%)`, filter: bl > 0.2 ? "url(#rola)" : undefined }}>{de}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${(1 - e) * 115}%)`, filter: bl > 0.2 ? "url(#rola)" : undefined }}>{para}</div>
    </div>
  );
};

// 3 + 4 · "tá cobrando 50 reais" → "num trabalho que vale R$ 2 mil." — a linha de cima troca no lugar, o 50 rola até "R$ 2 mil."
// saída: câmera vai pro lado (tudo sai pela esquerda com blur horizontal)
const C34: React.FC = () => {
  const t = useT();
  if (t < 2.6 || t > 6.2) return null;
  const sai = inCubic(prog(t, 5.8, 6.15));
  const bx = sai * 22;
  const conta = Math.round(50 * outCubic(prog(t, 3.1, 3.42)));
  const trocaP = prog(t, 3.92, 4.12);
  const afasta = 1.07 - 0.07 * outCubic(prog(t, 2.45, 3.9));
  const cor = COR.escuro;
  return (
    <Camada style={{ transform: cam(t, 2.45, 5.8, `translateX(${-12 * prog(t, 3.9, 5.8) - 620 * sai}px)`) + ` translate(270px,${CY}px) scale(${afasta}) translate(-270px,${-CY}px)`, filter: bx > 0.3 ? "url(#c34)" : undefined }}>
      <DirBlur id="c34" x={bx} y={0} />
      <Bloco>
        <div style={{ position: "relative", height: P * 1.25 + 10 }}>
          <div style={{ position: "absolute", left: 0, right: 0, transform: `translateY(${-30 * outCubic(trocaP)}px)`, opacity: 1 - trocaP, filter: trocaP > 0 ? `blur(${trocaP * 10}px)` : undefined }}>
            <LinhaP ato="escuro" p={[["tá", 2.66], ["cobrando", 2.76]]} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0 }}>
            <LinhaP ato="escuro" p={[["num", 4.02], ["trabalho", 4.22], ["que", 4.6], ["vale", 4.76]]} />
          </div>
        </div>
        <div style={{ fontSize: G, fontWeight: 700, letterSpacing: "-.045em", lineHeight: 1.0, textAlign: "center", whiteSpace: "nowrap" }}>
          <Rola
            a={4.86}
            b={5.12}
            de={
              <span>
                <W t0={3.08} style={{ color: cor.d, minWidth: "1.15em", textAlign: "right" }}>{String(conta)}</W>
                <W t0={3.5} espaco style={{ color: cor.g }}>reais</W>
              </span>
            }
            para={<span style={{ color: cor.d }}>R$ 2 mil.</span>}
          />
        </div>
      </Bloco>
    </Camada>
  );
};

// 5 · "Empresa / de app e / software / paga caro." — entra pela direita na mesma velocidade; saída: íris off-white do ponto de "caro."
const Y5 = centros(CY, ["G", "P", "G", "G"]);
const escala5 = (t: number) => (1 + 0.07 * prog(t, 6.3, 8.05)) * (1 + 0.03 * prog(t, 5.95, 8.4));
const useIris = () => {
  const larg = useLarguras([
    { texto: "paga caro.", font: `700 ${G}px Inter`, ls: -0.045 * G },
    { texto: ".", font: `700 ${G}px Inter`, ls: -0.045 * G },
  ]);
  if (!larg) return null;
  return { x: 270 + larg[0] / 2 - larg[1] * 0.6, y: Y5[3] + G * 0.27 };
};
const raioIris = (t: number) => 7 * outBack(prog(t, IRIS.a - 0.1, IRIS.a)) + 1250 * inOutQuart(prog(t, IRIS.a, IRIS.b));
const C5: React.FC = () => {
  const t = useT();
  const iris = useIris();
  if (t < 5.9 || t > 8.45) return null;
  const en = outCubic(prog(t, 5.95, 6.3));
  const bx = en > 0 && en < 1 ? (1 - en) * 22 : 0;
  return (
    <Camada style={{ transform: `translateX(${620 * (1 - en)}px) translate(270px,${CY}px) scale(${escala5(t)}) translate(-270px,${-CY}px)`, filter: bx > 0.3 ? "url(#c5)" : undefined }}>
      <DirBlur id="c5" x={bx} y={0} />
      <Bloco>
        <LinhaG ato="escuro" p={[["Empresa", 6.02]]} />
        <LinhaP ato="escuro" p={[["de", 6.5], ["app", 6.62], ["e", 6.9]]} />
        <LinhaG ato="escuro" p={[["software", 7.08]]} />
        <LinhaG ato="escuro" p={[["paga", 7.42], ["caro.", 7.72, true]]} />
      </Bloco>
      {iris && t >= IRIS.a - 0.1 && (() => {
        const r = raioIris(t);
        const cheio = t >= IRIS.a;
        return <div style={{ position: "absolute", left: iris.x - r, top: iris.y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: cheio ? CLARO : "#9277FF", boxShadow: cheio ? "0 0 40px rgba(0,0,0,.35)" : `0 0 20px ${ROXO}` }} />;
      })()}
    </Camada>
  );
};

// 6 · "por motion / que explica / o produto" — aparece dentro da íris; saída: câmera sobe (a frase desce e sai)
const C6: React.FC = () => {
  const t = useT();
  const iris = useIris();
  if (t < 7.98 || t > 10.0 || !iris) return null;
  const sai = inCubic(prog(t, 9.58, 9.95));
  const by = sai * 20;
  const k = escala5(t);
  const cx = 270 + (iris.x - 270) * k, cy = CY + (iris.y - CY) * k;
  return (
    <Camada style={{ clipPath: t < IRIS.b ? `circle(${raioIris(t) * k}px at ${cx}px ${cy}px)` : undefined }}>
      <Camada style={{ transform: `translateY(${18 * prog(t, 8.05, 9.58) + 780 * sai}px)` + cam(t, 8.0, 9.95), filter: by > 0.3 ? "url(#c6)" : undefined }}>
        <DirBlur id="c6" x={0} y={by} />
        <Bloco>
          <LinhaG ato="claro" p={[["por", 8.04], ["motion", 8.16, true]]} />
          <LinhaP ato="claro" p={[["que", 8.56], ["explica", 8.8]]} />
          <LinhaG ato="claro" p={[["o", 9.28], ["produto", 9.36]]} />
        </Bloco>
      </Camada>
    </Camada>
  );
};

// 7 · "em 20 / segundos." + barra 0:00 → 0:20 — desce de cima; saída: vira cartão que encolhe e vai pro canto
const C7: React.FC = () => {
  const t = useT();
  if (t < 9.6 || t > 12.35) return null;
  const en = outCubic(prog(t, 9.64, 10.0));
  const by = en > 0 && en < 1 ? (1 - en) * 20 : 0;
  const k = inOutCubic(prog(t, 11.08, 11.55)); // encolhe pro canto
  const card = outCubic(prog(t, 11.0, 11.2));
  const sumir = prog(t, 12.0, 12.3);
  const enche = outCubic(prog(t, 9.95, 10.95));
  const seg = Math.round(20 * enche);
  const s = lerp(1, 0.34, k);
  const afasta = 1.05 - 0.05 * prog(t, 10.0, 11.0);
  return (
    <Camada style={{ transform: `translateY(${-780 * (1 - en)}px)` + cam(t, 9.64, 11.0) + ` translate(270px,${CY}px) scale(${afasta}) translate(-270px,${-CY}px)`, filter: by > 0.3 ? "url(#c7)" : undefined }}>
      <DirBlur id="c7" x={0} y={by} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 960, transformOrigin: `270px ${CY}px`, transform: `translate(${-150 * k + 8 * prog(t, 11.55, 12.3)}px,${-318 * k}px) scale(${s})`, opacity: 1 - sumir, filter: sumir > 0 ? `blur(${sumir * 10}px)` : k > 0.7 ? "blur(1.5px)" : undefined }}>
        <Luzes opacity={card} pontos={[[130, CY - 150, 190, "rgba(122,90,254,.55)"], [430, CY + 110, 170, "rgba(170,140,255,.5)"]]} />
        <div style={{ position: "absolute", left: 30, width: 480, top: CY - 190, height: 350, borderRadius: 44, ...vidro("claro"), opacity: card }} />
        <Bloco cy={CY - 40}>
          <LinhaG ato="claro" p={[["em", 9.68], ["20", 9.9, true]]} />
          <LinhaG ato="claro" p={[["segundos.", 10.22]]} />
        </Bloco>
        <div style={{ position: "absolute", left: 120, width: 300, top: CY + 72, height: 10, borderRadius: 5, background: "rgba(20,17,25,.1)", opacity: outCubic(prog(t, 9.9, 10.1)) }}>
          <div style={{ width: `${enche * 100}%`, height: "100%", borderRadius: 5, background: ROXO }} />
        </div>
        <div style={{ position: "absolute", left: 120, width: 300, top: CY + 92, fontFamily: INTER, fontWeight: 600, fontSize: 22, color: "#7B7784", display: "flex", justifyContent: "space-between", opacity: outCubic(prog(t, 9.9, 10.1)) }}>
          <span>0:{String(seg).padStart(2, "0")}</span>
          <span>0:20</span>
        </div>
      </div>
    </Camada>
  );
};

// 8 · "quem / aprende / isso," — nasce no centro enquanto o cartão vai pro canto; saída: gira como cubo
const CUBO = { a: 12.08, b: 12.5 };
const MEIO = (3 * HG) / 2; // meia altura do bloco (profundidade do cubo)
const C8: React.FC = () => {
  const t = useT();
  if (t < 11.2 || t > CUBO.b + 0.02) return null;
  const e = inOutCubic(prog(t, CUBO.a, CUBO.b));
  const by = Math.sin(Math.PI * e) * 10;
  return (
    <Camada style={{ perspective: 1100, perspectiveOrigin: `270px ${CY}px` }}>
      <DirBlur id="c8" x={0} y={by} />
      <Camada style={{ transformOrigin: `270px ${CY}px ${-MEIO}px`, transform: `rotateX(${90 * e}deg)` + cam(t, 11.2, CUBO.b, `translateX(${lerp(-8, 8, prog(t, 11.2, 12.5))}px)`), backfaceVisibility: "hidden", filter: by > 0.3 ? "url(#c8)" : undefined, opacity: 1 - prog(t, CUBO.b - 0.08, CUBO.b) }}>
        <Bloco>
          <LinhaG ato="claro" p={[["quem", 11.28]]} />
          <LinhaG ato="claro" p={[["aprende", 11.4]]} />
          <LinhaG ato="claro" p={[["isso,", 11.78, true]]} />
        </Bloco>
      </Camada>
    </Camada>
  );
};

// 9 · "sai do / faz um / reels aí?" — face de baixo do cubo; saída: "reels aí?" recolhe numa pílula que vira cartão
const C9: React.FC = () => {
  const t = useT();
  if (t < CUBO.a || t > 13.9) return null;
  const e = inOutCubic(prog(t, CUBO.a, CUBO.b));
  const by = Math.sin(Math.PI * e) * 10;
  const s1 = prog(t, 13.62, 13.84), s2 = prog(t, 13.66, 13.88);
  const enc = inCubic(prog(t, 13.5, 13.68));
  const fora = (p: number): React.CSSProperties => ({ transform: `translateY(${-34 * outCubic(p)}px)`, opacity: 1 - p, filter: p > 0 ? `blur(${p * 10}px)` : undefined });
  return (
    <Camada style={{ perspective: 1100, perspectiveOrigin: `270px ${CY}px` }}>
      <DirBlur id="c9" x={0} y={by} />
      <Camada style={{ transformOrigin: `270px ${CY}px ${-MEIO}px`, transform: `rotateX(${90 * e - 90}deg)` + cam(t, CUBO.a, 13.9) + ` translate(270px,${CY}px) scale(${1 + 0.05 * prog(t, 12.5, 13.7)}) translate(-270px,${-CY}px)`, backfaceVisibility: "hidden", filter: by > 0.3 ? "url(#c9)" : undefined, opacity: prog(t, CUBO.a, CUBO.a + 0.08) }}>
        <Bloco>
          <LinhaG ato="claro" style={fora(s1)} p={[["sai", 12.22], ["do", 12.38]]} />
          <LinhaG ato="claro" style={fora(s2)} p={[["faz", 12.7], ["um", 12.94]]} />
          <LinhaG ato="claro" style={{ transform: `scale(${1 - 0.65 * enc})`, opacity: 1 - prog(t, 13.6, 13.7), filter: enc > 0 ? `blur(${enc * 8}px)` : undefined }} p={[["reels", 13.14, true], ["aí?", 13.4, true]]} />
        </Bloco>
      </Camada>
    </Camada>
  );
};

// 10 + 11 · "e começa a / fechar com" + pílula → cartão "startup, ✓", depois cascata "infoprodutor ✓" e "e empresa. ✓";
// saída: os cartões se juntam num orbe roxo que cobre a tela
const BASE = CY + 120; // onde o cartão mais novo assenta
const CARTOES: { nome: Pal[]; entra: number; check: number }[] = [
  { nome: [["startup,", 14.76]], entra: 14.5, check: 14.98 },
  { nome: [["infoprodutor", 15.48]], entra: 15.4, check: 15.98 },
  { nome: [["e", 16.16], ["empresa.", 16.36]], entra: 16.08, check: 16.6 },
];
const Cartoes: React.FC = () => {
  const t = useT();
  if (t < 13.5 || t > ORBE.a + 0.12) return null;
  const pNasce = outBack(prog(t, 13.6, 13.74)); // pílula nascendo de "reels aí?"
  const pDesce = inOutCubic(prog(t, 13.7, 14.1));
  const pAbre = mola(prog(t, CARTOES[0].entra, CARTOES[0].entra + 0.5)); // pílula abre e vira cartão
  const junta = (i: number) => inOutCubic(prog(t, 16.76 + i * 0.035, 17.0));
  const nivel = (i: number) => {
    let n = 0;
    for (let j = i + 1; j < CARTOES.length; j++) n += mola(prog(t, CARTOES[j].entra, CARTOES[j].entra + 0.5));
    return n;
  };
  const sTxt = prog(t, 15.28, 15.5);
  return (
    <Camada style={{ transform: cam(t, 13.6, 17.1, `translateX(${lerp(8, -8, prog(t, 13.6, 17.1))}px)`) + ` translate(270px,${CY}px) scale(${1.04 - 0.04 * prog(t, 15.4, 17.0)}) translate(-270px,${-CY}px)` }}>
      <Bloco cy={CY - 150} style={{ opacity: 1 - sTxt, transform: `translateY(calc(-50% - ${34 * outCubic(sTxt)}px))`, filter: sTxt > 0 ? `blur(${sTxt * 10}px)` : undefined }}>
        <LinhaG ato="claro" p={[["e", 13.58], ["começa", 13.96], ["a", 14.16]]} />
        <LinhaG ato="claro" p={[["fechar", 14.36], ["com", 14.64]]} />
      </Bloco>
      <Luzes
        opacity={prog(t, 14.2, 14.6) * (1 - junta(0))}
        pontos={[
          [140 + 14 * Math.sin(t * 0.9), BASE - 40, 200, "rgba(122,90,254,.5)"],
          [420 - 12 * Math.sin(t * 0.8), BASE - 200, 180, "rgba(175,145,255,.45)"],
          [300, BASE + 110, 150, "rgba(122,90,254,.35)"],
        ]}
      />
      {CARTOES.map((c, i) => {
        if (i === 0 && t < 13.6) return null;
        if (i > 0 && t < c.entra) return null;
        const chega = i === 0 ? pAbre : mola(prog(t, c.entra, c.entra + 0.5));
        const n = nivel(i);
        const j = junta(i);
        const resp = i === 0 && pAbre === 0 ? 1 + 0.04 * Math.sin((t - 13.74) * 7) : 1;
        const w = i === 0 ? lerp(150 * resp, 460, pAbre) : 460;
        const h = i === 0 ? lerp(58, 128, pAbre) : 128;
        const cy0 = i === 0 ? lerp(Y9G, BASE, pDesce) : lerp(BASE + 170, BASE, chega);
        const cy = lerp(cy0 - 140 * n, CY, j);
        const sc = lerp((1 - 0.07 * n) * (i === 0 ? pNasce : lerp(0.92, 1, Math.min(1, chega))), 0.1, j);
        const vid = i === 0 ? Math.min(1, pAbre * 1.4) : 1;
        const ck = outCubic(prog(t, c.check + 0.04, c.check + 0.28));
        const pop = 1 + 0.12 * Math.sin(Math.PI * prog(t, c.check, c.check + 0.25));
        return (
          <div key={i} style={{ position: "absolute", left: 270 - w / 2, top: cy - h / 2, width: w, height: h, borderRadius: Math.min(h / 2, 32 + 26 * (1 - vid)), ...vidro("claro"), transform: `scale(${sc})`, opacity: (1 - 0.22 * Math.min(n, 2)) * (i === 0 ? Math.min(1, prog(t, 13.6, 13.7) * 1.2) : Math.min(1, chega * 2)), filter: i > 0 && chega < 1 ? `blur(${(1 - Math.min(1, chega)) * 8}px)` : undefined, zIndex: 10 + i }}>
            <div style={{ position: "absolute", inset: -1, borderRadius: "inherit", background: ROXO, opacity: Math.max(1 - vid, j), boxShadow: vid < 1 ? `0 10px 30px rgba(122,90,254,.45)` : undefined }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 22px", gap: 18, fontFamily: INTER, opacity: (i === 0 ? prog(t, 14.62, 14.78) : 1) * (1 - j * 2) }}>
              <div style={{ width: 70, height: 70, flex: "none", borderRadius: 18, background: "linear-gradient(145deg,#9B82FF,#6A48F5)", boxShadow: "0 6px 16px rgba(106,72,245,.35), inset 0 1px 0 rgba(255,255,255,.45)", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop})` }}>
                <svg width={38} height={38} viewBox="0 0 30 30"><path d="M7 15.5l5.2 5L23 9.5" fill="none" stroke="#fff" strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={30} strokeDashoffset={30 * (1 - ck)} /></svg>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 19, fontWeight: 600, color: "rgba(20,17,25,.55)", letterSpacing: "-.01em", marginBottom: 2 }}>
                  <span>Novo cliente</span>
                  <span>agora</span>
                </div>
                <div style={{ fontSize: 46, fontWeight: 700, letterSpacing: "-.04em", lineHeight: 1.05, color: "#141119", whiteSpace: "nowrap" }}>
                  {c.nome.map(([txt, t0], k) => (
                    <W key={k} t0={t0} espaco={k > 0} style={{ color: txt === "e" ? "#141119" : ROXO }}>{txt}</W>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </Camada>
  );
};
const Y9G = centros(CY, ["G", "G", "G"])[2];

// 12 + 13 + 14 · sobre o roxo: "não é sobre / efeito / bonito." → "é fazer o cliente" chega em cima → morph no lugar → "entender," →
// lista sobe → "querer / e comprar." → tudo recolhe em "comprar."
const Y12 = centros(CY - 10, ["G", "G", "G"]);
const C12a14: React.FC = () => {
  const t = useT();
  if (t < 17.1 || t > VIRA_BOTAO.b) return null;
  const cor = COR.roxo;
  const desceP = inOutCubic(prog(t, 19.66, 19.98)); // a linha pequena desce para cima de "entender,"
  const trocaG = prog(t, 19.66, 19.92); //            "não é sobre efeito bonito." desfoca e "entender," nasce no lugar
  const lista = outCubic(prog(t, 20.38, 20.8)); //    a lista sobe
  const recolhe = inOutCubic(prog(t, 21.3, 21.72)); // tudo recolhe em "comprar."
  const vb = inOutCubic(prog(t, VIRA_BOTAO.a, VIRA_BOTAO.b));
  const fora = (p: number, dy = -30): React.CSSProperties => ({ transform: `translateY(calc(-50% + ${dy * outCubic(p)}px)) scale(${1 - 0.06 * p})`, opacity: 1 - p, filter: p > 0 ? `blur(${p * 12}px)` : undefined });
  const recolheEst: React.CSSProperties = { opacity: 1 - recolhe, filter: recolhe > 0 ? `blur(${recolhe * 10}px)` : undefined };
  const compY = lerp(CY + 70, CY, recolhe);
  const compS = lerp(1, 1.2, outExpo(recolhe)) + 0.05 * prog(t, 21.72, VIRA_BOTAO.a);
  const bx = BOTAO.x + BOTAO.w / 2, byy = BOTAO.y + BOTAO.h / 2;
  const yP = lerp(lerp(Y12[0] - 92, CY - 112, desceP), CY - 112 - 110, lista);
  return (
    <Camada style={{ transform: cam(t, 17.15, 22.5) }}>
      <Bloco cy={yP} style={recolheEst}>
        <LinhaP ato="roxo" style={{ marginBottom: 0 }} p={[["é", 18.9], ["fazer", 18.98], ["o", 19.22], ["cliente", 19.34]]} />
      </Bloco>
      <Bloco cy={CY - 10} style={fora(trocaG, -18)}>
        <LinhaG ato="roxo" p={[["não", 17.28], ["é", 17.44], ["sobre", 17.56]]} />
        <LinhaG ato="roxo" p={[["efeito", 17.74]]} />
        <LinhaG ato="roxo" p={[["bonito.", 18.12, true]]} />
      </Bloco>
      <Bloco cy={CY - 30} style={{ transform: `translateY(calc(-50% - ${110 * lista}px)) scale(${1 - 0.25 * lista})`, opacity: (1 - 0.45 * lista) * (1 - recolhe), filter: recolhe > 0 ? `blur(${recolhe * 10}px)` : lista > 0 ? `blur(${lista * 1.5}px)` : undefined }}>
        <LinhaG ato="roxo" p={[["entender,", 19.74, true]]} />
      </Bloco>
      <Bloco cy={CY - 30} style={{ transform: `translateY(calc(-50% + ${lerp(0, -80, recolhe)}px)) scale(${1 - 0.6 * recolhe})`, ...recolheEst }}>
        <LinhaG ato="roxo" p={[["querer", 20.48]]} />
      </Bloco>
      <div style={{ position: "absolute", left: 0, width: 540, top: compY, fontFamily: INTER, transform: `translate(${(bx - 270) * vb}px, calc(-50% + ${(byy - CY) * vb}px))` }}>
        <div style={{ textAlign: "center", whiteSpace: "nowrap", fontSize: G, fontWeight: 700, letterSpacing: "-.045em", lineHeight: 1, color: cor.g }}>
          <span style={{ display: "inline-block", ...recolheEst, transform: `scale(${1 - 0.7 * recolhe})` }}>
            <W t0={20.76}>e</W>
          </span>
          <span style={{ display: "inline-block", transformOrigin: "50% 50%", transform: `translateX(${lerp(0, -0.18 * G, recolhe)}px) scale(${compS * lerp(1, 0.32, vb)})`, opacity: 1 - prog(t, 22.75, 22.95), textShadow: `0 0 ${30 * prog(t, 21.2, 21.6)}px rgba(255,255,255,.55)` }}>
            <W t0={21.2} espaco>comprar.</W>
          </span>
        </div>
      </div>
    </Camada>
  );
};

// fundo roxo que no fim encolhe e vira o botão Seguir
const FundoRoxo: React.FC = () => {
  const t = useT();
  if (t < ORBE.a - 0.05) return null;
  const r = 30 * outBack(prog(t, ORBE.a - 0.05, ORBE.a + 0.05)) + 1250 * inOutQuart(prog(t, ORBE.a, ORBE.b));
  if (t < ORBE.b) {
    return <div style={{ position: "absolute", left: 270 - r, top: CY - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: ROXO, boxShadow: "0 0 60px rgba(60,30,160,.45)" }} />;
  }
  const vb = inOutCubic(prog(t, VIRA_BOTAO.a, VIRA_BOTAO.b));
  const v = prog(t, 24.02, 24.2); // Seguir → Seguindo
  const clique = Math.sin(Math.PI * prog(t, 23.94, 24.14));
  const x = lerp(0, BOTAO.x, vb), y = lerp(0, BOTAO.y, vb), w = lerp(540, BOTAO.w, vb), h = lerp(960, BOTAO.h, vb);
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, width: w, height: h, borderRadius: lerp(0, BOTAO.h / 2, vb), zIndex: 30,
        background: `color-mix(in srgb,rgba(255,255,255,.2) ${v * 100}%,${ROXO})`, border: v > 0 ? `1px solid rgba(255,255,255,${0.35 * v})` : undefined, overflow: "hidden",
        transform: `scale(${1 - 0.08 * clique})`, boxShadow: vb > 0 ? `0 10px 30px rgba(122,90,254,${0.35 * vb})` : undefined,
      }}
    >
      {vb < 1 && <Brilho cor="rgba(255,255,255,.22)" forca={1 - vb} />}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 700, fontSize: 26, letterSpacing: "-.02em" }}>
        <span style={{ color: "#fff", opacity: prog(t, 22.98, 23.15) * (1 - v) }}>Seguir</span>
        <span style={{ position: "absolute", color: "#fff", opacity: v }}>Seguindo</span>
      </div>
    </div>
  );
};

// card do perfil abrindo em volta do botão
const Perfil: React.FC = () => {
  const t = useT();
  if (t < 22.98) return null;
  const e = outCubic(prog(t, 23.0, 23.38));
  const en = outCubic(prog(t, 23.5, 23.88)), sa = inOutCubic(prog(t, 24.45, 24.95));
  const cl = Math.sin(Math.PI * prog(t, 23.94, 24.14));
  return (
    <>
      <div style={{ position: "absolute", inset: 0, zIndex: 19, opacity: e }}>
        <Luzes pontos={[[120, 400, 200, "rgba(122,90,254,.7)"], [440, 600, 190, "rgba(150,110,255,.55)"]]} />
      </div>
      <div style={{ position: "absolute", left: 32, top: 376, width: 476, height: 224, borderRadius: 46, ...vidro("escuro"), zIndex: 20, transformOrigin: `${BOTAO.x + BOTAO.w / 2 - 32}px ${BOTAO.y + BOTAO.h / 2 - 376}px`, transform: `scale(${lerp(0.55, 1, e) * (1 + 0.025 * prog(t, 23.25, 25.5))})`, opacity: Math.min(1, e * 1.5), filter: e < 1 ? `blur(${(1 - e) * 12}px)` : undefined }}>
        <div style={{ position: "absolute", left: 30, top: 42, width: 140, height: 140, borderRadius: "50%", overflow: "hidden", background: "#ddd" }}>
          <Img src={staticFile("privado/kayke-foto.jpg")} style={{ position: "absolute", width: 250, left: -54, top: -44 }} />
        </div>
        <div style={{ position: "absolute", left: 200, top: 46, fontFamily: INTER, fontWeight: 700, fontSize: 42, letterSpacing: "-.035em", color: "#fff" }}>Kayke.hs</div>
      </div>
      <svg viewBox="0 0 64 64" style={{ position: "absolute", zIndex: 40, width: 78, height: 78, left: BOTAO.x + BOTAO.w - 48, top: BOTAO.y + BOTAO.h - 22, opacity: en * (1 - sa), transform: `translate(${(1 - en) * 120 + sa * 160}px,${(1 - en) * 240 + sa * 280}px) scale(${1 - 0.14 * cl})` }}>
        <path d="M25 5c3 0 5 2 5 5v17l2-1c3-1 5 0 6 2l1 1c3-1 5 0 6 2l1 1c3-1 6 1 6 4v12c0 9-6 15-15 15h-5c-5 0-9-2-12-6L10 38c-2-3-1-6 2-7 2-1 5 0 7 2l1 2V10c0-3 2-5 5-5z" fill="#fff" stroke="#000" strokeWidth={3} strokeLinejoin="round" />
      </svg>
    </>
  );
};

// ---------- palco ----------
export const Palco5: React.FC = () => {
  const t = useCurrentFrame() / FPS5;
  const claro = t >= IRIS.b && t < ORBE.b + 0.02;
  return (
    <AbsoluteFill style={{ background: ESCURO, overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 540, height: 960, transform: "scale(2)", transformOrigin: "0 0", overflow: "hidden" }}>
        <Tempo.Provider value={t}>
          <Brilho cor="rgba(70,45,170,.55)" />
          {claro && (
            <div style={{ position: "absolute", inset: 0, background: CLARO }}>
              <Brilho cor="rgba(255,255,255,.9)" />
            </div>
          )}
          <C1 />
          <C2 />
          <Ponto23 />
          <C34 />
          <C5 />
          <C6 />
          <C7 />
          <C8 />
          <C9 />
          <Cartoes />
          <FundoRoxo />
          {t >= ORBE.b && t < VIRA_BOTAO.a && <Camada style={{ zIndex: 31, pointerEvents: "none" }}><Brilho cor="rgba(255,255,255,.18)" /></Camada>}
          <Camada style={{ zIndex: 32 }}>
            <C12a14 />
          </Camada>
          <Perfil />
        </Tempo.Provider>
      </div>
    </AbsoluteFill>
  );
};

// ---------- som: narração + efeitos só onde a transição pede ----------
const EFEITOS5: [string, number, number, number][] = [
  ["pop-elemento.mp3", 0.0, 0.35, 0.6],
  ["pop-elemento.mp3", 3.08, 0.3, 0.5],
  ["coins.mp3", 4.9, 0.25, 1.0],
  ["whoosh-transicao.mp3", 5.78, 0.3, 0.7],
  ["whoosh-circulo.mp3", 7.9, 0.32, 0.8],
  ["swoosh-scan.mp3", 11.96, 0.25, 0.6],
  ["pop-pilula-cta.mp3", 13.55, 0.38, 0.6],
  ["ding-check.mp3", 14.98, 0.25, 0.8],
  ["ding-check.mp3", 15.98, 0.25, 0.8],
  ["ding-check.mp3", 16.6, 0.25, 0.8],
  ["whoosh-pops.wav", 16.85, 0.2, 0.8],
  ["magic-shine.wav", 21.2, 0.28, 1.3],
  ["shine.wav", 23.0, 0.12, 0.8],
  ["clique-seguir.mp3", 23.96, 0.55, 1.0],
];
export const Trilha5: React.FC = () => (
  <>
    <Audio src={staticFile("privado/narracao.wav")} />
    {EFEITOS5.map(([arq, em, vol, corte], i) => {
      const dur = Math.round(corte * FPS5);
      return (
        <Sequence key={i} from={Math.round(em * FPS5)} durationInFrames={dur} name={`sfx ${arq}`} layout="none">
          <Audio src={staticFile(`privado/sfx/${arq}`)} volume={(f) => vol * Math.min(1, Math.max(0, (dur - f) / (0.3 * FPS5)))} />
        </Sequence>
      );
    })}
  </>
);

export const EditorMotionV5: React.FC = () => (
  <>
    <Palco5 />
    <Trilha5 />
  </>
);
