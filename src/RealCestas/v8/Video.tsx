import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";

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
      {(() => {
        // linhas digitadas em sequência: cada linha começa quando a anterior terminou
        const parsed = lines.map((l) => {
          const chars: { c: string; hi: boolean }[] = [];
          l.t.split(/(\*[^*]+\*)/).forEach((part) => {
            const hi = part.startsWith("*");
            for (const c of part.replace(/\*/g, "")) chars.push({ c, hi });
          });
          return chars;
        });
        const total = parsed.reduce((a, c) => a + c.length, 0);
        const speed = out === undefined ? 1.6 : Math.min(1.6, Math.max(0.5, (out - lines[0].at - 12) / total));
        let cursorT = lines[0].at;
        const starts = lines.map((l, i) => {
          const st = Math.max(l.at, cursorT);
          cursorT = st + parsed[i].length * speed + 2;
          return st;
        });
        return lines.map((l, li) => {
        // máquina de escrever: letra por letra, com cursor piscando enquanto digita
        const chars = parsed[li];
        const typed = Math.floor((f - starts[li]) / speed);
        const typing = typed >= 0 && typed < chars.length;
        const cursorOn = typing || (typed >= chars.length && li === lines.length - 1 && Math.floor(f / 8) % 2 === 0 && (out === undefined || f < out));
        return (
          <div key={li} style={{ fontSize: l.size, fontWeight: l.weight ?? 700, letterSpacing: l.size > 70 ? "-0.045em" : "-0.02em", lineHeight: 1.12, color: l.color, whiteSpace: "pre" }}>
            {chars.map((ch, ci) => (
              <span key={ci} style={{ opacity: ci < typed ? 1 : 0, color: ch.hi ? l.accent ?? OR : undefined, position: "relative" }}>
                {ch.c}
                {cursorOn && ci === Math.min(typed, chars.length) - 1 ? (
                  <span style={{ position: "absolute", left: "100%", top: "8%", width: Math.max(3, l.size * 0.06), height: "84%", marginLeft: 2, background: ch.hi ? l.accent ?? OR : l.color, opacity: 1 }} />
                ) : null}
              </span>
            ))}
          </div>
        );
      });
      })()}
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

// Bolas de Natal desfocadas no fundo (toque natalino): pequenas, só nas bordas,
// em posições sorteadas diferentes para cada cena, paradas.
const SCENE_CUTS = [0, 124, 200, 248, 316, 384, 430, 500, 600, 700, 800, 960];
const ZONES = [
  // [xMin, xMax, yMin, yMax] — cantos e bordas, longe dos textos e das cestas
  [20, 110, 60, 260],
  [970, 1060, 60, 260],
  [20, 100, 1460, 1880],
  [980, 1060, 1460, 1880],
  [180, 300, 1760, 1890],
  [780, 900, 1760, 1890],
];
const COLORS = ["#b3121f", "#d9ae5b", "#b3121f", "#d9ae5b", "#ffffff"];
const ballsFor = (scene: number) => {
  const n = 4 + Math.floor(random(`n${scene}`) * 2);
  const zones = [...ZONES].sort((p, q) => random(`z${scene}${p[0]}${p[2]}`) - random(`z${scene}${q[0]}${q[2]}`)).slice(0, n);
  return zones.map((z, i) => ({
    x: z[0] + random(`x${scene}${i}`) * (z[1] - z[0]),
    y: z[2] + random(`y${scene}${i}`) * (z[3] - z[2]),
    r: 22 + random(`r${scene}${i}`) * 26,
    c: COLORS[Math.floor(random(`c${scene}${i}`) * COLORS.length)],
    b: 4 + random(`b${scene}${i}`) * 6,
  }));
};
const Ornaments: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {SCENE_CUTS.slice(0, -1).map((a0, si) => {
      const b0 = SCENE_CUTS[si + 1];
      const v = interpolate(f, [a0 - 10, a0 + 14, b0 - 10, b0 + 14], [si === 0 ? 1 : 0, 1, 1, si === SCENE_CUTS.length - 2 ? 1 : 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      if (v <= 0.01) return null;
      return ballsFor(si).map((o, i) => (
        <div key={`${si}-${i}`} style={{ position: "absolute", left: o.x - o.r, top: o.y - o.r * 1.25, filter: `blur(${o.b}px)`, opacity: 0.8 * v }}>
          <svg width={o.r * 2} height={o.r * 2.3} viewBox="0 0 200 230">
            <defs>
              <radialGradient id={`orn${si}-${i}`} cx="35%" cy="40%" r="70%">
                <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
                <stop offset="0.18" stopColor={o.c} />
                <stop offset="1" stopColor="#000" stopOpacity="0.5" />
              </radialGradient>
            </defs>
            <rect x="82" y="2" width="36" height="26" rx="5" fill="#c9a04a" />
            <circle cx="100" cy="130" r="98" fill={o.c} />
            <circle cx="100" cy="130" r="98" fill={`url(#orn${si}-${i})`} />
          </svg>
        </div>
      ));
    })}
  </AbsoluteFill>
);


/** Família → colaboradores → clientes: as caixas giram num círculo em 3D;
 * a próxima entra pelo lado, vindo de trás, enquanto a atual sai pelo outro lado. */
const ORBIT = [
  { src: "img/mock_verde.png", w: 620, aspect: 1152 / 1100 },
  { src: "img/mock_vermelha.png", w: 620, aspect: 1163 / 1100 },
  { src: "img/18extravaganza.png", w: 980, aspect: 826 / 1258 },
];
const Orbit: React.FC<{ f: number }> = ({ f }) => {
  if (f < 116 || f >= 228) return null;
  const rot = ip(f, [118, 150, 192, 198, 226], [0, 0, 120, 120, 240]);
  const speed = Math.abs(rot - ip(f - 1, [118, 150, 192, 198, 226], [0, 0, 120, 120, 240]));
  const on = ip(f, [118, 140], [0, 1]);
  const R = 560;
  const items = ORBIT.map((it, i) => {
    const th = ((i * 120 - rot) * Math.PI) / 180;
    const z = Math.cos(th);
    const k = (z + 1) / 2; // 1 = frente, 0 = atrás
    return { ...it, i, x: 540 + R * Math.sin(th), k, z };
  }).sort((a, b) => a.z - b.z);
  return (
    <>
      {items.map((it) => {
        const sc = 0.42 + 0.58 * it.k;
        const w = it.w * sc;
        const h = w * it.aspect;
        const cy = 1070 - (1 - it.k) * 150;
        return (
          <div
            key={it.src}
            style={{
              position: "absolute",
              left: it.x - w / 2,
              top: cy - h / 2,
              width: w,
              height: h,
              opacity: on * Math.max(0, (it.k - 0.25) / 0.75) ** 1.5,
              filter: `${SHADOW}${it.k < 0.97 || speed > 0.5 ? ` blur(${(1 - it.k) * 6 + speed * 0.25}px)` : ""}`,
              transform: `perspective(1800px) rotateY(${-Math.sin(((it.i * 120 - rot) * Math.PI) / 180) * 35}deg)`,
            }}
          >
            <Img src={staticFile(it.src)} style={{ width: "100%", height: "100%" }} />
          </div>
        );
      })}
    </>
  );
};


/** Contador que rola como odômetro (cada dígito numa coluna). */
const Odometer: React.FC<{ value: number }> = ({ value }) => {
  const digits = [Math.floor(value / 10), value % 10];
  return (
    <span style={{ display: "inline-flex", height: "1em", overflow: "hidden", lineHeight: 1 }}>
      {digits.map((d, i) => (
        <span key={i} style={{ display: i === 0 && value < 9.6 ? "none" : "inline-flex", flexDirection: "column", translate: `0px ${-d}em`, filter: Math.abs(d - Math.round(d)) > 0.05 ? `blur(${Math.abs(d - Math.round(d)) * 6}px)` : undefined }}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, k) => (
            <span key={k} style={{ height: "1em" }}>
              {n}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};

/** As três caixas caem uma a uma e se empilham (26 anos). */
const STACK = [
  { src: "img/mock_vermelha.png", x: 330, y: 1130, w: 430, aspect: 1163 / 1100, at: 704 },
  { src: "img/mock_azul.png", x: 560, y: 1150, w: 400, aspect: 1156 / 1100, at: 714 },
  { src: "img/mock_verde.png", x: 770, y: 1180, w: 350, aspect: 1152 / 1100, at: 724 },
];
const Stack: React.FC<{ f: number }> = ({ f }) => {
  if (f < 700 || f > 820) return null;
  return (
    <>
      {STACK.map((b) => {
        const drop = interpolate(f, [b.at, b.at + 20], [0, 1], { ...clamp, easing: Easing.bounce });
        const out = ip(f, [792, 814], [0, 1]);
        const h = b.w * b.aspect;
        return (
          <div
            key={b.src}
            style={{
              position: "absolute",
              left: b.x - b.w / 2,
              top: b.y - h / 2 - (1 - drop) * 320 + out * 260,
              width: b.w,
              height: h,
              opacity: interpolate(f, [b.at, b.at + 8], [0, 1], clamp) * (1 - out),
              rotate: `${(1 - drop) * (b.x < 540 ? -10 : 10)}deg`,
              filter: `${SHADOW}${out > 0.01 || drop < 0.6 ? ` blur(${out * 12 + Math.max(0, 0.6 - drop) * 14}px)` : ""}`,
            }}
          >
            <Img src={staticFile(b.src)} style={{ width: "100%", height: "100%" }} />
          </div>
        );
      })}
    </>
  );
};

/** Cartão de informação (vidro claro/escuro), entra do desfoque subindo. */
const Info: React.FC<{ f: number; at: number; out: number; top: number; dark?: boolean; icon: string; img?: string; title: string; sub?: string; right?: React.ReactNode }> = ({
  f,
  at,
  out,
  top,
  dark,
  icon,
  img,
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
      {img ? (
        <Img src={staticFile(img)} style={{ width: 92, height: 92, borderRadius: 20, flex: "none", objectFit: "cover", boxShadow: "0 8px 16px -8px rgba(0,0,0,.35)" }} />
      ) : (
      <div style={{ width: 76, height: 76, borderRadius: 22, flex: "none", background: dark ? "#fff" : "linear-gradient(160deg,#ff9a5c,#F26A2B)", color: dark ? OR : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 800 }}>
        {icon}
      </div>
      )}
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: dark ? "#fff" : INK,
            whiteSpace: "nowrap",
            clipPath: `inset(-10% ${(1 - ip(f, [at + 4, at + 16], [0, 1])) * 100}% -10% 0)`,
          }}
        >
          {title}
        </div>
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
  const camScale = 1;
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

      <Ornaments f={f} />
      <AbsoluteFill style={{ scale: camScale, rotate: `${camRot}deg`, filter: undefined }}>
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
        <Obj src="img/mock_tres.png" aspect={A.trio} keys={[[8, 540, 1100, 920, 0, 0, 14], [34, 540, 1080, 960, 1, 0, 0], [112, 540, 1080, 960, 1], [140, -420, 1000, 2900, 0, 0, 10]]} />

        {/* ---------- 2. família → colaboradores (a caixa gira e vira a outra) ---------- */}
        <Cap top={300} out={160} lines={[{ t: "a sua", size: 54, weight: 500, color: "#fff", at: 128 }, { t: "*família*", size: 132, color: "#fff", accent: CREAM, at: 134 }]} />
        <Orbit f={f} />
        <Cap top={300} out={198} lines={[{ t: "seus", size: 54, weight: 500, color: "#fff", at: 168 }, { t: "*colaboradores*", size: 118, color: "#fff", accent: CREAM, at: 172 }]} />
        <Floor y={1360} w={680} o={ip(f, [128, 140, 200, 214], [0, 1, 1, 0])} />

        {/* ---------- 3. clientes (a caixa cresce e vira o baú) ---------- */}
        <Cap top={300} out={238} lines={[{ t: "e os seus", size: 54, weight: 500, color: GREY, at: 210 }, { t: "*clientes*", size: 132, color: INK, accent: RED, at: 216 }]} />
        {/* o baú encolhe até virar o símbolo da logo */}
        <Obj src="img/18extravaganza.png" aspect={A.bau} keys={[[226, 540, 1070, 980, 0], [227, 540, 1070, 980, 1], [240, 540, 1066, 980, 1], [258, 186, 880, 170, 0, 0, 4]]} />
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
        <Cap top={370} out={368} lines={[{ t: "modelos de", size: 54, weight: 500, color: "#fff", at: 330 }, { t: "Cesta de Natal", size: 108, color: "#fff", accent: CREAM, at: 336 }]} />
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
          <Odometer value={ip(f, [320, 352], [0, 14])} />
        </div>
        <Obj src="img/mock_tres.png" aspect={A.trio} keys={[[310, 540, 1100, 1300, 0, 0, 16], [332, 540, 1080, 960, 1, 0, 0], [368, 540, 1080, 960, 1], [388, 540, 1060, 900, 0, 0, 8]]} />
        <Cap top={300} out={408} lines={[{ t: "e 4 modelos de", size: 54, weight: 500, color: "#fff", at: 380 }, { t: "Baú Artesanal", size: 112, color: "#fff", accent: CREAM, at: 388 }]} />
        {/* o mesmo baú fica; a câmera aproxima e depois atravessa */}
        <Obj src="img/16premium.png" aspect={A.bau} keys={[[370, 540, 1060, 900, 0, 0, 8], [388, 540, 1060, 980, 1, 0, 0], [424, 540, 1060, 980, 1], [446, 540, 860, 860, 1], [494, 540, 860, 860, 1], [514, 540, 900, 2600, 0, 0, 18]]} />
        <Floor y={1330} w={940} o={ip(f, [326, 340, 424, 446], [0, 1, 1, 0])} />
        <Floor y={1100} w={820} o={ip(f, [430, 446, 488, 500], [0, 1, 1, 0])} />

        {/* ---------- 6. produtos selecionados ---------- */}
        {[
          ["img/prod_panetone.jpg", "Panetones e chocotones", 446],
          ["img/prod_vinho.jpg", "Vinhos e espumantes", 458],
          ["img/prod_chocolate.jpg", "Chocolates e doces", 470],
          ["img/prod_snacks.jpg", "Snacks e salgados", 482],
        ].map(([ic, t, at], i) => (
          <Info key={t as string} f={f} at={at as number} out={490} top={1180 + i * 140} icon="" img={ic as string} title={t as string} right={<div style={{ width: 46, height: 46, borderRadius: "50%", background: OR, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 800 }}>✓</div>} />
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
            left: ip(f, [588, 612], [130, 180]),
            top: ip(f, [588, 612], [740, 700]),
            width: ip(f, [588, 612], [820, 720]),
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
          top={1160}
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
        <Cap top={930} out={586} lines={[{ t: "direto pelo WhatsApp", size: 56, weight: 500, color: "rgba(255,255,255,.9)", at: 540 }, { t: "(11) 92746-9715", size: 84, color: "#fff", at: 548 }]} />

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
            { t: "Há mais de 26 anos", size: 54, weight: 600, color: OR, at: 716 },
            { t: "Transformando o *Natal*", size: 84, color: "#0F4677", at: 722 },
            { t: "de milhares de *famílias!*", size: 84, color: "#0F4677", at: 738 },
          ]}
        />
        <Stack f={f} />
        <Floor y={1390} w={880} o={ip(f, [712, 730, 790, 806], [0, 1, 1, 0])} />

        <Obj src="img/logo_v.png" shadow={false} aspect={A.logoV} keys={[[796, 540, 560, 260, 0, 0, 8], [818, 540, 600, 330, 1, 0, 0], [960, 540, 600, 330, 1]]} />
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
