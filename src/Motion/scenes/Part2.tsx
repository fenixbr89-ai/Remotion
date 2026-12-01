import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { useSceneFrame } from "../camera";
import { Background, Check, ImageIcon, Pill, PlayIcon, Price, SendIcon, popStyle, riseStyle, usePop } from "../ui";
import { C, SANS } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const outExpo = Easing.bezier(0.16, 1, 0.3, 1);

/* 7 — "enquanto você posta foto, / ele leva o cliente." ------------ */
export const S7Cliente: React.FC = () => {
  const f = useSceneFrame();
  const left = usePop(0, 16);
  const right = usePop(50, 16);
  // the lime ball inside the competitor's video plays left→right (it's a video)
  const ball = interpolate(f % 60, [0, 30, 60], [0, 1, 0], { easing: Easing.inOut(Easing.sin) });
  const n1 = usePop(79, 12);
  const n2 = usePop(88, 12);
  const n3 = usePop(97, 12);
  const cardTop = 470;
  return (
    <AbsoluteFill>
      <Background t="dark" glowY={760} glowSize={1100} />
      {/* você — posta foto */}
      <div
        style={{
          position: "absolute",
          left: 70,
          top: cardTop + 40,
          width: 420,
          height: 560,
          borderRadius: 34,
          background: "#1a1a1a",
          border: "2px solid #262626",
          padding: 36,
          boxSizing: "border-box",
          fontFamily: SANS,
          ...popStyle(left, 0.9),
        }}
      >
        <div style={{ color: "#8a8a8a", fontSize: 26 }}>você</div>
        <div style={{ color: C.white, fontSize: 46, fontWeight: 800, letterSpacing: "-0.04em", marginTop: 4 }}>
          posta foto
        </div>
        <div
          style={{
            marginTop: 34,
            height: 300,
            borderRadius: 22,
            background: "#242424",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ImageIcon size={84} color="#5a5a5a" />
        </div>
      </div>
      {/* concorrente — posta vídeo */}
      <div
        style={{
          position: "absolute",
          left: 540 + 50,
          top: cardTop,
          width: 420,
          height: 600,
          borderRadius: 34,
          background: C.lime,
          padding: 36,
          boxSizing: "border-box",
          fontFamily: SANS,
          boxShadow: "0 0 90px rgba(208,248,93,0.25)",
          ...popStyle(right, 0.9),
        }}
      >
        <div style={{ color: "#4f5e22", fontSize: 26 }}>concorrente</div>
        <div style={{ color: C.white, fontSize: 46, fontWeight: 800, letterSpacing: "-0.04em", marginTop: 4, WebkitTextStroke: "0px" }}>
          <span style={{ color: C.black }}>posta vídeo</span>
        </div>
        <div
          style={{
            position: "relative",
            marginTop: 34,
            height: 340,
            borderRadius: 22,
            background: C.black,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 40 + ball * 150,
              top: 70,
              width: 170,
              height: 170,
              borderRadius: "50%",
              background: C.lime,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 86,
              height: 86,
              marginLeft: -43,
              marginTop: -43,
              borderRadius: "50%",
              background: C.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <PlayIcon size={40} color={C.black} />
          </div>
        </div>
      </div>
      {/* new clients stack under the competitor card */}
      {[n1, n2, n3].map((p, i) => (
        <div key={i} style={{ position: "absolute", left: 540 + 80, top: cardTop + 560 + i * 84, ...riseStyle(p, 40) }}>
          <Pill bg={C.white} color={C.black} size={30}>
            <Check size={34} />
            novo cliente
          </Pill>
        </div>
      ))}
    </AbsoluteFill>
  );
};

/* 8 — "isso é um motion. hoje ele sai de / cem a trezentos." ------- */
/**
 * "cem a trezentos": both numbers start rolling as soon as the card is up and
 * climb steadily through "isso é um motion, hoje ele sai de", landing on 100
 * when "cem" is said (frame 80) and on 300 on "trezentos" (frame 101).
 * Exported so the tick sound can follow the same curve.
 */
const countEase = Easing.bezier(0.25, 0.1, 0.25, 1);
export const cemCount = (f: number) => ({
  a: Math.round(interpolate(f, [10, 80], [0, 100], { ...clamp, easing: countEase })),
  b: Math.round(interpolate(f, [10, 101], [0, 300], { ...clamp, easing: countEase })),
});

export const S8CemATrezentos: React.FC = () => {
  const f = useSceneFrame();
  const card = usePop(0, 16);
  const { a, b } = cemCount(f);
  return (
    <AbsoluteFill>
      <Background t="light" glowY={700} glowSize={1000} />
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 520,
          width: 860,
          height: 400,
          borderRadius: 40,
          background: C.white,
          boxShadow: "0 40px 90px rgba(0,0,0,0.10)",
          padding: 48,
          boxSizing: "border-box",
          fontFamily: SANS,
          ...popStyle(card, 0.9),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: C.black,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PlayIcon size={34} color={C.white} />
            </div>
            <div>
              <div style={{ fontSize: 22, color: "#8a8a8a" }}>1 vídeo</div>
              <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-0.03em", color: C.black }}>motion</div>
            </div>
          </div>
          <Pill bg={C.black} color={C.white} size={24}>
            no mercado
          </Pill>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            gap: 26,
            marginTop: 56,
            color: C.black,
            fontWeight: 800,
          }}
        >
          <span style={{ fontSize: 56, letterSpacing: "-0.03em" }}>R$</span>
          <span style={{ fontSize: 170, letterSpacing: "-0.06em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{a}</span>
          <span style={{ fontSize: 46, fontWeight: 500, color: "#8a8a8a" }}>a</span>
          <span style={{ fontSize: 170, letterSpacing: "-0.06em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{b}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 9 — "mas o seu, eu faço / de graça." ----------------------------- */
export const S9DeGraca: React.FC = () => {
  const f = useSceneFrame();
  const card = usePop(0, 16);
  const badge = usePop(10, 12);
  const v = Math.round(interpolate(f, [16, 38], [89, 0], { ...clamp, easing: Easing.bezier(0.5, 0, 0.2, 1) }));
  return (
    <AbsoluteFill>
      <Background t="dark" glowY={800} glowSize={1100} />
      <div
        style={{
          position: "absolute",
          left: 190,
          top: 600,
          width: 700,
          height: 340,
          borderRadius: 40,
          background: "#1a1c16",
          border: "2px solid #2a2e22",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 0 120px rgba(208,248,93,0.18)",
          ...popStyle(card, 0.9),
        }}
      >
        <Price value={String(v)} color={C.lime} size={210} />
        <div style={{ position: "absolute", right: -26, top: -26, ...popStyle(badge, 0.7) }}>
          <Pill bg={C.lime} color={C.black} size={28}>
            pra você
          </Pill>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 10 — "é só fazer isso: / segue e comenta." ----------------------- */
export const S10SegueComenta: React.FC = () => {
  const f = useSceneFrame();
  const card = usePop(0, 16);
  const on = (s: number) => interpolate(f, [s, s + 8], [0, 1], clamp);
  const rows: { n: string; sup: string; main: React.ReactNode; at: number }[] = [
    { n: "01", sup: "você", main: "me segue", at: 34 },
    {
      n: "02",
      sup: "no meu último vídeo",
      main: (
        <>
          comenta{" "}
          <span style={{ background: C.lime, padding: "0 10px", borderRadius: 8 }}>MOTION</span>
        </>
      ),
      at: 60,
    },
    { n: "03", sup: "eu", main: "faço o seu", at: 95 },
  ];
  return (
    <AbsoluteFill>
      <Background t="light" glowY={700} glowSize={1000} />
      <div
        style={{
          position: "absolute",
          left: 130,
          top: 470,
          width: 820,
          borderRadius: 40,
          background: C.white,
          boxShadow: "0 40px 90px rgba(0,0,0,0.10)",
          padding: "52px 54px",
          boxSizing: "border-box",
          fontFamily: SANS,
          display: "flex",
          flexDirection: "column",
          gap: 46,
          ...popStyle(card, 0.9),
        }}
      >
        {rows.map((r) => {
          const p = on(r.at);
          return (
            <div key={r.n} style={{ display: "flex", alignItems: "center", gap: 30 }}>
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: 20,
                  background: interpolate(p, [0, 1], [0, 1]) > 0.5 ? C.black : "#e6e8e6",
                  color: p > 0.5 ? C.white : "#9a9c9a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {r.n}
              </div>
              <div style={{ opacity: 0.35 + 0.65 * p }}>
                <div style={{ fontSize: 22, color: "#8a8a8a" }}>{r.sup}</div>
                <div style={{ fontSize: 50, fontWeight: 800, letterSpacing: "-0.035em", color: C.black, lineHeight: 1.15 }}>
                  {r.main}
                </div>
                {r.n === "01" ? <div style={{ fontSize: 24, color: "#8a8a8a" }}>@kayke.hs</div> : null}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* 11 — "só que vale só pras / dez primeiras." ---------------------- */
export const S11DezPrimeiras: React.FC = () => {
  const f = useSceneFrame();
  const num = usePop(0, 16);
  const grid = usePop(6, 16);
  const box = 118;
  const gap = 22;
  return (
    <AbsoluteFill>
      <Background t="dark" glowY={720} glowSize={1100} />
      <div
        style={{
          position: "absolute",
          top: 330,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 300,
          letterSpacing: "-0.07em",
          lineHeight: 1,
          color: C.lime,
          textShadow: "0 0 80px rgba(208,248,93,0.45)",
          ...popStyle(num, 0.85),
        }}
      >
        10
      </div>
      <div
        style={{
          position: "absolute",
          top: 740,
          left: (1080 - (box * 5 + gap * 4)) / 2,
          display: "grid",
          gridTemplateColumns: `repeat(5, ${box}px)`,
          gap,
          ...popStyle(grid, 0.92),
        }}
      >
        {Array.from({ length: 10 }).map((_, i) => {
          const p = interpolate(f, [4 + i * 3, 9 + i * 3], [0, 1], clamp);
          return (
            <div
              key={i}
              style={{
                width: box,
                height: box,
                borderRadius: 26,
                background: p > 0.5 ? C.lime : "#1c1c1c",
                border: p > 0.5 ? "none" : "2px solid #2c2c2c",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: SANS,
                fontWeight: 700,
                fontSize: 30,
                color: "#5a5a5a",
                boxShadow: p > 0.5 ? "0 0 36px rgba(208,248,93,0.35)" : undefined,
              }}
            >
              {p > 0.5 ? (
                <div style={{ transform: `scale(${0.6 + 0.4 * p})` }}>
                  <Check size={70} bg="transparent" />
                </div>
              ) : (
                String(i + 1).padStart(2, "0")
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* 12 — "acabou a vaga? relaxa: / só trinta reais." ----------------- */
export const S12TrintaReais: React.FC = () => {
  const f = useSceneFrame();
  const card = usePop(0, 16);
  const badge = usePop(10, 12);
  const v = Math.round(interpolate(f, [57, 75], [0, 30], { ...clamp, easing: outExpo }));
  // the old price gets struck through (line across the middle, not under)
  const strike = interpolate(f, [8, 20], [0, 1], { ...clamp, easing: outExpo });
  return (
    <AbsoluteFill>
      <Background t="lime" glowY={760} glowSize={1100} />
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 540,
          width: 780,
          height: 440,
          borderRadius: 40,
          background: C.black,
          boxShadow: "0 50px 100px rgba(0,0,0,0.25)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: SANS,
          ...popStyle(card, 0.9),
        }}
      >
        <div style={{ position: "relative", fontSize: 46, fontWeight: 700, color: "#6a6a6a", letterSpacing: "-0.02em" }}>
          R$ 100 – 300
          <div
            style={{
              position: "absolute",
              left: -6,
              top: "52%",
              height: 5,
              width: `calc(${strike * 100}% + 12px)`,
              background: "#ff4d4d",
              borderRadius: 3,
            }}
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <Price value={String(v)} color={C.lime} size={220} />
        </div>
        <div style={{ position: "absolute", right: -24, top: -26, ...popStyle(badge, 0.7) }}>
          <Pill bg={C.white} color={C.black} size={28}>
            qualquer motion
          </Pill>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 13 — "corre: / segue e comenta agora." --------------------------- */
export const S13Agora: React.FC = () => {
  const f = useSceneFrame();
  const card = usePop(0, 16);
  const following = f >= 72;
  const typed = "MOTION".slice(0, Math.max(0, Math.min(6, Math.floor((f - 88) / 3))));
  const sent = usePop(110, 12);
  const handle = usePop(118, 12);
  const caretOn = Math.floor(f / 8) % 2 === 0;
  return (
    <AbsoluteFill>
      <Background t="lime" glowY={760} glowSize={1100} />
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 560,
          width: 860,
          height: 400,
          borderRadius: 40,
          background: C.black,
          boxShadow: "0 50px 100px rgba(0,0,0,0.25)",
          padding: 46,
          boxSizing: "border-box",
          fontFamily: SANS,
          ...popStyle(card, 0.9),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: "50%",
              border: "3px solid #fff",
              color: C.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 800,
              boxSizing: "border-box",
            }}
          >
            K
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: C.white, fontSize: 38, fontWeight: 800, letterSpacing: "-0.03em" }}>kayke.hs</div>
            <div style={{ color: "#8a8a8a", fontSize: 22 }}>motion e sites para empresas</div>
          </div>
          <Pill bg={following ? "#2a2a2a" : C.lime} color={following ? "#d8d8d8" : C.black} size={26}>
            {following ? "Seguindo" : "Seguir"}
          </Pill>
        </div>
        {/* sent comment */}
        <div style={{ position: "absolute", right: 46, top: 182, ...popStyle(sent, 0.8) }}>
          <Pill bg={C.lime} color={C.black} size={28}>
            MOTION 🔥
          </Pill>
        </div>
        {/* where the comment goes: the latest video */}
        <div style={{ position: "absolute", left: 46, top: 190, color: "#8a8a8a", fontSize: 24, fontWeight: 500 }}>
          comentar no último vídeo
        </div>
        {/* comment input */}
        <div
          style={{
            position: "absolute",
            left: 46,
            right: 46,
            bottom: 46,
            height: 84,
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              flex: 1,
              height: "100%",
              borderRadius: 42,
              background: "#1d1d1d",
              display: "flex",
              alignItems: "center",
              padding: "0 32px",
              color: C.white,
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            {f < 110 ? typed : ""}
            <span style={{ width: 3, height: 38, background: C.lime, marginLeft: 3, opacity: caretOn ? 1 : 0 }} />
          </div>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: "50%",
              background: C.lime,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SendIcon size={38} color={C.black} />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 1712, left: 0, right: 0, display: "flex", justifyContent: "center", ...popStyle(handle, 0.7) }}>
        <Pill bg={C.black} color={C.white} size={30}>
          @kayke.hs
        </Pill>
      </div>
    </AbsoluteFill>
  );
};
