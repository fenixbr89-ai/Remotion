import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

import { fonts } from "../theme";

// Permite reprogramar o tempo do vídeo (sincronizar com a narração) sem mudar as cenas
export const FrameMap = createContext<((f: number) => number) | null>(null);
const useF = () => {
  const f = useCurrentFrame();
  const map = useContext(FrameMap);
  return map ? map(f) : f;
};

// v8 — cada cena se transforma na seguinte por um movimento de câmera
// (empurrar para dentro, girar, recuar, atravessar), e as legendas entram como no vídeo KronicHost:
// linha pequena + linha grande, palavra por palavra, surgindo do desfoque no próprio lugar.
export const V8_FRAMES = 960;

const INK = "#1d1d1f";
const GREY = "#6e6e73";
const OR = "#F26A2B";
const RED = "#b3121f";
const CREAM = "#ffe2c6";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.45, 0, 0.2, 1);
const SHADOW = "drop-shadow(0 34px 30px rgba(60,20,0,.30)) drop-shadow(0 8px 10px rgba(60,20,0,.16))";

const ip = (f: number, fr: number[], v: number[]) => interpolate(f, fr, v, { ...clamp, easing: ease });

// Fundo: 0 = claro, 1 = laranja
const BG: [number, number][] = [
  [0, 0], [114, 0], [140, 1], [200, 1], [218, 0], [300, 0], [316, 1], [410, 1], [434, 0], [492, 0], [512, 1], [588, 1], [612, 0],
];

// ---------------- legendas (estilo KronicHost) ----------------
type L = { t: string; size: number; weight?: number; color: string; accent?: string; at: number };
const Cap: React.FC<{ lines: L[]; top: number; out?: number }> = ({ lines, top, out }) => {
  const f = useF();
  const o = out === undefined ? 0 : ip(f, [out, out + 14], [0, 1]);
  if (out !== undefined && f > out + 16) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 30,
        right: 30,
        top,
        textAlign: "center",
        fontFamily: fonts.inter,
        opacity: 1 - o,
        filter: o > 0.01 ? `blur(${o * 14}px)` : undefined,
        scale: 1 + o * 0.04,
      }}
    >
      {lines.map((l, li) => {
        const words = l.t.split(" ");
        return (
          <div key={li} style={{ fontSize: l.size, fontWeight: l.weight ?? 700, letterSpacing: l.size > 70 ? "-0.045em" : "-0.02em", lineHeight: 1.12, color: l.color, whiteSpace: "nowrap" }}>
            {words.map((w, wi) => {
              const s = l.at + wi * 4;
              const v = ip(f, [s, s + 12], [0, 1]);
              const hi = w.startsWith("*");
              return (
                <span key={wi} style={{ display: "inline-block", marginRight: "0.24em", opacity: v, filter: v < 0.99 ? `blur(${(1 - v) * 12}px)` : undefined, color: hi ? l.accent ?? OR : undefined }}>
                  {w.replace(/\*/g, "")}
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

// ---------------- objetos com trajetória (para "transformar" um no outro) ----------------
type K = [number, number, number, number, number, number?, number?]; // frame, cx, cy, largura, opacidade, rotY, blur
const Obj: React.FC<{ src: string; keys: K[]; shadow?: boolean; aspect: number }> = ({ src, keys, shadow = true, aspect }) => {
  const f = useF();
  const fr = keys.map((k) => k[0]);
  const g = (i: number, d = 0) => ip(f, fr, keys.map((k) => (k[i] as number | undefined) ?? d));
  const op = g(4);
  if (op <= 0.002) return null;
  const w = g(3);
  const h = w * aspect;
  const cx = g(1);
  const cy = g(2);
  const ry = g(5);
  const bl = g(6);
  return (
    <div style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, opacity: op, transform: `perspective(1800px) rotateY(${ry}deg)` }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", filter: `${shadow ? SHADOW : ""}${bl > 0.2 ? ` blur(${bl}px)` : ""}` || undefined }} />
    </div>
  );
};

const Floor: React.FC<{ y: number; w: number; o: number }> = ({ y, w, o }) =>
  o > 0.01 ? <div style={{ position: "absolute", left: 540 - w / 2, top: y, width: w, height: 80, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(60,20,0,.28),rgba(60,20,0,0))", opacity: o }} /> : null;

// Luzes de Natal desfocadas (ambiente) — atrás de tudo
const Lights: React.FC<{ f: number; orange: number }> = ({ f, orange }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {new Array(16).fill(0).map((_, i) => {
      const r = 30 + ((i * 37) % 70);
      const x = (i * 263) % 1080;
      const y = ((i * 431 + f * (0.25 + (i % 5) * 0.08)) % 2100) - 100;
      const c = orange > 0.5 ? "255,236,200" : i % 3 === 0 ? "242,106,43" : "217,174,91";
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x - r,
            top: 1920 - y - r,
            width: r * 2,
            height: r * 2,
            borderRadius: "50%",
            background: `radial-gradient(circle,rgba(${c},.55) 0%,rgba(${c},.15) 55%,rgba(${c},0) 72%)`,
            opacity: 0.35 + 0.35 * Math.sin(f / 25 + i),
          }}
        />
      );
    })}
  </AbsoluteFill>
);

/** Camadas de profundidade: cestas desfocadas na frente e no fundo, com parallax. */
const Depth: React.FC<{ f: number; cam: number; on: number; items: { src: string; x: number; y: number; w: number; blur: number; z: number; aspect: number }[] }> = ({ cam, on, items }) =>
  on > 0.01 ? (
    <>
      {items.map((it, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: it.x - it.w / 2,
            top: it.y - (it.w * it.aspect) / 2,
            width: it.w,
            opacity: on * (it.z > 1 ? 0.9 : 0.55),
            filter: `blur(${it.blur}px)`,
            scale: 1 + (cam - 1) * it.z * 2,
            
          }}
        >
          <Img src={staticFile(it.src)} style={{ width: "100%" }} />
        </div>
      ))}
    </>
  ) : null;

/** Cartão de informação (vidro claro/escuro), entra do desfoque subindo. */
const Info: React.FC<{ f: number; at: number; out: number; top: number; dark?: boolean; icon: string; title: string; sub?: string; right?: React.ReactNode }> = ({
  f,
  at,
  out,
  top,
  dark,
  icon,
  title,
  sub,
  right,
}) => {
  const o2 = Math.max(out, at + 17);
  const v = ip(f, [at, at + 16, o2, o2 + 12], [0, 1, 1, 0]);
  if (v <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 140,
        width: 800,
        top,
        display: "flex",
        alignItems: "center",
        gap: 24,
        padding: "22px 28px",
        borderRadius: 30,
        background: dark ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.92)",
        border: dark ? "1.5px solid rgba(255,255,255,.35)" : "1.5px solid rgba(0,0,0,.05)",
        boxShadow: "0 30px 60px -30px rgba(60,20,0,.35)",
        backdropFilter: "blur(10px)",
        fontFamily: fonts.inter,
        opacity: v,
        translate: `0px ${(1 - v) * 30}px`,
        filter: v < 0.99 ? `blur(${(1 - v) * 10}px)` : undefined,
      }}
    >
      <div style={{ width: 76, height: 76, borderRadius: 22, flex: "none", background: dark ? "#fff" : "linear-gradient(160deg,#ff9a5c,#F26A2B)", color: dark ? OR : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 800 }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em", color: dark ? "#fff" : INK }}>{title}</div>
        {sub ? <div style={{ fontSize: 26, fontWeight: 500, color: dark ? "rgba(255,255,255,.8)" : GREY, marginTop: 2 }}>{sub}</div> : null}
      </div>
      {right}
    </div>
  );
};

const A = { trio: 1099 / 2000, verde: 1152 / 1100, verm: 1163 / 1100, bau: 826 / 1258, logoH: 488 / 3308, logoV: 625 / 634 };

export const RealCestasV8: React.FC = () => {
  const f = useF();
  const orange = ip(f, BG.map((k) => k[0]), BG.map((k) => k[1]));
  // câmera: deriva lenta + pulsos de desfoque/zoom nas passagens
  const pulses = [126, 168, 210, 248, 306, 376, 500, 600, 700, 802];
  const bump = pulses.reduce((a, p) => Math.max(a, Math.max(0, 1 - Math.abs(f - p) / 12)), 0);
  const camScale = 1 + 0.03 * (f / 960) + 0.015 * bump;
  const camRot = 0;

  // logo → mergulho no símbolo laranja (vira o fundo da cena seguinte)
  const dive = ip(f, [292, 316], [0, 1]);
  // pílula "poucos minutos" → balão do WhatsApp
  const m = ip(f, [588, 612], [0, 1]);
  const draw = ip(f, [512, 540], [0, 1]);

  return (
    <AbsoluteFill style={{ background: "#f5f5f7" }}>
      <AbsoluteFill style={{ background: "radial-gradient(90% 60% at 50% 45%,#ffffff 0%,#f5f5f7 60%,#ececf0 100%)" }} />
      <AbsoluteFill style={{ opacity: orange, background: "radial-gradient(90% 60% at 50% 38%,#ff8a3d 0%,#F26A2B 52%,#d9531a 100%)" }} />

      <Lights f={f} orange={orange} />
      <AbsoluteFill style={{ scale: camScale, rotate: `${camRot}deg`, filter: bump > 0.05 ? `blur(${bump * 3}px)` : undefined }}>
        {/* profundidade: cestas desfocadas no fundo (z<1) e na frente (z>1) */}
        <Depth
          f={f}
          cam={camScale}
          on={ip(f, [20, 50, 100, 120], [0, 1, 1, 0])}
          items={[
            { src: "img/mock_verde.png", x: 60, y: 560, w: 260, blur: 8, z: 0.6, aspect: A.verde },
            { src: "img/mock_vermelha.png", x: 1040, y: 1520, w: 360, blur: 14, z: 1.6, aspect: A.verm },
          ]}
        />
        <Depth
          f={f}
          cam={camScale}
          on={ip(f, [320, 340, 470, 490], [0, 1, 1, 0])}
          items={[
            { src: "img/17prestigio.png", x: 40, y: 1620, w: 420, blur: 16, z: 1.7, aspect: A.bau },
            { src: "img/mock_verde.png", x: 1010, y: 620, w: 220, blur: 8, z: 0.6, aspect: A.verde },
          ]}
        />
        <Depth
          f={f}
          cam={camScale}
          on={ip(f, [716, 736, 786, 800], [0, 1, 1, 0])}
          items={[
            { src: "img/mock_vermelha.png", x: 40, y: 760, w: 240, blur: 9, z: 0.6, aspect: A.verm },
            { src: "img/15luxo.png", x: 1030, y: 1650, w: 420, blur: 16, z: 1.7, aspect: A.bau },
          ]}
        />
        {/* ---------- 1. Neste Natal ---------- */}
        <Cap
          top={280}
          out={112}
          lines={[
            { t: "Neste *Natal*", size: 128, color: INK, accent: RED, at: 10 },
            { t: "presenteie quem faz parte", size: 54, weight: 500, color: GREY, at: 36 },
            { t: "da sua *história*", size: 54, weight: 500, color: GREY, at: 52 },
          ]}
        />
        <Floor y={1300} w={900} o={ip(f, [16, 40, 108, 122], [0, 1, 1, 0])} />
        {/* empurra a câmera para dentro da caixa verde do trio */}
        <Obj src="img/mock_tres.png" aspect={A.trio} keys={[[8, 540, 1100, 920, 0, 0, 14], [34, 540, 1080, 960, 1, 0, 0], [112, 540, 1070, 990, 1], [140, -420, 1000, 2900, 0, 0, 10]]} />

        {/* ---------- 2. família → colaboradores (a caixa gira e vira a outra) ---------- */}
        <Cap top={300} out={160} lines={[{ t: "a sua", size: 54, weight: 500, color: "#fff", at: 128 }, { t: "*família*", size: 132, color: "#fff", accent: CREAM, at: 134 }]} />
        <Obj src="img/mock_verde.png" aspect={A.verde} keys={[[118, 560, 1090, 380, 0, 0, 10], [140, 540, 1080, 620, 1, 0, 0], [150, 540, 1080, 640, 1, 0], [190, 540, 1160, 1500, 0, 0, 18]]} />
        <Cap top={300} out={198} lines={[{ t: "seus", size: 54, weight: 500, color: "#fff", at: 168 }, { t: "*colaboradores*", size: 118, color: "#fff", accent: CREAM, at: 172 }]} />
        <Obj src="img/mock_vermelha.png" aspect={A.verm} keys={[[150, 540, 1050, 300, 0, 0, 10], [192, 540, 1080, 640, 1, 0, 0], [198, 540, 1080, 660, 1, 0], [218, 540, 1060, 980, 0, 0, 8]]} />
        <Floor y={1360} w={680} o={ip(f, [128, 140, 200, 214], [0, 1, 1, 0])} />

        {/* ---------- 3. clientes (a caixa cresce e vira o baú) ---------- */}
        <Cap top={300} out={238} lines={[{ t: "e os seus", size: 54, weight: 500, color: GREY, at: 210 }, { t: "*clientes*", size: 132, color: INK, accent: RED, at: 216 }]} />
        {/* o baú encolhe até virar o símbolo da logo */}
        <Obj src="img/18extravaganza.png" aspect={A.bau} keys={[[200, 540, 1070, 700, 0, 0, 8], [218, 540, 1060, 980, 1, 0, 0], [238, 540, 1060, 1000, 1], [258, 186, 880, 170, 0, 0, 4]]} />
        <Floor y={1330} w={940} o={ip(f, [210, 222, 236, 250], [0, 1, 1, 0])} />

        {/* ---------- 4. Conheça a Real Cestas → mergulho no símbolo ---------- */}
        <div
          style={{
            position: "absolute",
            left: 540 - 430,
            top: 880 - 63,
            width: 860,
            transformOrigin: "76px 63px",
            scale: 1 + dive * dive * 40,
            opacity: ip(f, [244, 262, 300, 314], [0, 1, 1, 0]),
            filter: f < 262 ? `blur(${ip(f, [244, 262], [12, 0])}px)` : undefined,
          }}
        >
          <Img src={staticFile("img/logo_h.png")} style={{ width: 860, display: "block" }} />
        </div>
        <Cap top={740} out={290} lines={[{ t: "conheça a", size: 58, weight: 500, color: GREY, at: 248 }]} />

        {/* ---------- 5. 14 cestas → 4 cestas baú (o trio vira o baú) ---------- */}
        <Cap top={370} out={368} lines={[ { t: "cestas de Natal", size: 108, color: "#fff", accent: CREAM, at: 330 }]} />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 120,
            textAlign: "center",
            fontFamily: fonts.inter,
            fontWeight: 800,
            fontSize: 220,
            letterSpacing: "-0.06em",
            color: "#fff",
            opacity: ip(f, [318, 330, 366, 378], [0, 1, 1, 0]),
            filter: f > 366 ? `blur(${ip(f, [366, 378], [0, 12])}px)` : undefined,
          }}
        >
          {Math.round(ip(f, [320, 350], [0, 14]))}
        </div>
        <Obj src="img/mock_tres.png" aspect={A.trio} keys={[[310, 540, 1100, 1300, 0, 0, 16], [332, 540, 1080, 960, 1, 0, 0], [368, 540, 1080, 990, 1], [388, 540, 1060, 900, 0, 0, 8]]} />
        <Cap top={300} out={408} lines={[{ t: "e", size: 54, weight: 500, color: "#fff", at: 380 }, { t: "*4* cestas baú", size: 118, color: "#fff", accent: CREAM, at: 384 }]} />
        {/* o mesmo baú fica; a câmera aproxima e depois atravessa */}
        <Obj src="img/16premium.png" aspect={A.bau} keys={[[370, 540, 1060, 900, 0, 0, 8], [388, 540, 1060, 980, 1, 0, 0], [424, 540, 1050, 1000, 1], [446, 540, 860, 860, 1], [494, 540, 850, 900, 1], [514, 540, 900, 2600, 0, 0, 18]]} />
        <Floor y={1330} w={940} o={ip(f, [326, 340, 424, 446], [0, 1, 1, 0])} />
        <Floor y={1100} w={820} o={ip(f, [430, 446, 488, 500], [0, 1, 1, 0])} />

        {/* ---------- 6. produtos selecionados ---------- */}
        {[
          ["🎄", "Panetones e chocotones", 452],
          ["🍷", "Vinhos e espumantes", 460],
          ["🍫", "Chocolates e doces", 468],
          ["🥜", "Snacks e salgados", 476],
        ].map(([ic, t, at], i) => (
          <Info key={t as string} f={f} at={at as number} out={490} top={1200 + i * 124} icon={ic as string} title={t as string} right={<div style={{ width: 46, height: 46, borderRadius: "50%", background: OR, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 800 }}>✓</div>} />
        ))}
        <Cap
          top={290}
          out={490}
          lines={[
            { t: "produtos", size: 56, weight: 500, color: GREY, at: 430 },
            { t: "*selecionados*", size: 118, color: INK, at: 434 },
            { t: "e as marcas que todo mundo ama", size: 46, weight: 500, color: GREY, at: 452 },
          ]}
        />

        {/* ---------- 7. poucos minutos → a pílula vira o balão do WhatsApp ---------- */}
        <Cap top={640} out={586} lines={[{ t: "aqui, você faz seu pedido em", size: 56, weight: 500, color: "#fff", at: 498 }]} />
        <div
          style={{
            position: "absolute",
            left: ip(f, [588, 612], [190, 180]),
            top: ip(f, [588, 612], [740, 700]),
            width: ip(f, [588, 612], [700, 720]),
            height: ip(f, [588, 612], [150, 210]),
            borderRadius: ip(f, [588, 612], [75, 40]),
            background: `rgba(220,248,198,${m})`,
            boxShadow: m > 0.05 ? `0 24px 50px -24px rgba(0,0,0,${0.25 * m})` : undefined,
            opacity: ip(f, [506, 522, 690, 704], [0, 1, 1, 0]),
          }}
        >
          <div style={{ position: "absolute", inset: 0, border: "6px solid #fff", borderRadius: 999, clipPath: `inset(0 ${(1 - draw) * 100}% 0 0)`, opacity: 1 - m }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.inter, fontWeight: 700, fontSize: 96, letterSpacing: "-0.045em", color: "#fff", opacity: 1 - m * 2, filter: m > 0.02 ? `blur(${m * 12}px)` : undefined }}>
            poucos minutos
          </div>
          <div style={{ position: "absolute", inset: 0, padding: "30px 38px", fontFamily: fonts.inter, fontSize: 42, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.3, color: INK, opacity: ip(f, [604, 620], [0, 1]) }}>
            Olá! Quero um orçamento de Cestas de Natal 🎄
          </div>
        </div>
        <Info
          f={f}
          at={548}
          out={586}
          top={1080}
          dark
          icon="⏱"
          title="Pedido em andamento"
          sub={`${Math.min(100, Math.round(ip(f, [552, 584], [0, 100])))}% concluído`}
          right={
            <div style={{ width: 170, height: 14, borderRadius: 7, background: "rgba(255,255,255,.25)", overflow: "hidden" }}>
              <div style={{ width: `${ip(f, [552, 584], [0, 100])}%`, height: "100%", background: "#fff", borderRadius: 7 }} />
            </div>
          }
        />
        <Cap top={930} out={586} lines={[{ t: "direto pelo WhatsApp", size: 56, weight: 500, color: "rgba(255,255,255,.9)", at: 540 }]} />

        {/* ---------- 8. proposta exclusiva ---------- */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, translate: `0px ${ip(f, [660, 676, 688, 700], [-260, 0, 0, -260])}px` }}>
          <Info f={f} at={660} out={688} top={1360} icon="✓" title="Proposta enviada" sub="Real Cestas · WhatsApp · agora" />
        </div>
        <Cap top={300} out={688} lines={[{ t: "nossa equipe prepara", size: 54, weight: 500, color: GREY, at: 616 }, { t: "uma proposta *exclusiva*", size: 92, color: INK, at: 622 }]} />
        <div
          style={{
            position: "absolute",
            left: 120,
            top: 950,
            width: 760,
            padding: "30px 38px",
            borderRadius: "40px 40px 40px 10px",
            background: "#fff",
            boxShadow: "0 24px 50px -24px rgba(0,0,0,.25)",
            fontFamily: fonts.inter,
            fontSize: 42,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            lineHeight: 1.3,
            color: INK,
            opacity: ip(f, [640, 658, 690, 704], [0, 1, 1, 0]),
            filter: f < 658 ? `blur(${ip(f, [640, 658], [10, 0])}px)` : undefined,
          }}
        >
          Claro! Nossa equipe já está preparando uma proposta exclusiva para você. 😊
        </div>

        {/* ---------- 9. 26 anos → final (a logo desce e vira a logo vertical) ---------- */}
        <Obj src="img/logo_h.png" shadow={false} aspect={A.logoH} keys={[[696, 540, 420, 700, 0, 0, 12], [716, 540, 400, 760, 1, 0, 0], [792, 540, 400, 760, 1], [816, 540, 560, 600, 0, 0, 6]]} />
        <Cap
          top={520}
          out={792}
          lines={[
            { t: "há mais de 26 anos", size: 54, weight: 500, color: GREY, at: 716 },
            { t: "alimentando *histórias*", size: 96, color: INK, at: 722 },
          ]}
        />
        <Obj src="img/mock_tres.png" aspect={A.trio} keys={[[704, 540, 1260, 860, 0, 0, 12], [726, 540, 1160, 920, 1, 0, 0], [792, 540, 1150, 950, 1], [816, 540, 1400, 900, 0, 0, 12]]} />
        <Floor y={1390} w={880} o={ip(f, [712, 730, 790, 806], [0, 1, 1, 0])} />

        <Obj src="img/logo_v.png" shadow={false} aspect={A.logoV} keys={[[796, 540, 560, 260, 0, 0, 8], [818, 540, 600, 330, 1, 0, 0], [960, 540, 600, 340, 1]]} />
        <Cap
          top={880}
          lines={[
            { t: "acesse", size: 54, weight: 500, color: GREY, at: 812 },
            { t: "realcestas.com.br", size: 100, color: INK, at: 818 },
            { t: "e faça já o seu pedido", size: 54, weight: 500, color: GREY, at: 846 },
          ]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1240, textAlign: "center", opacity: ip(f, [872, 890], [0, 1]), filter: f < 890 ? `blur(${ip(f, [872, 890], [12, 0])}px)` : undefined }}>
          <span style={{ display: "inline-block", fontFamily: fonts.inter, fontWeight: 600, fontSize: 42, letterSpacing: "-0.02em", color: "#fff", background: OR, padding: "24px 50px", borderRadius: 999 }}>
            WhatsApp (11) 92746-9715
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
